// ================= GET CART DATA =================
const API_URL = "https://agrico-hub-backend.onrender.com/api/cart";

const cartContainer = document.getElementById("cartItems");
const token = localStorage.getItem("token");

if (!token) {
    alert("Please Login First");
    window.location.href = "login.html";
}

// ================= LOAD CART =================

async function loadCart() {

    try {

        const response = await fetch(API_URL, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const cart = await response.json();

        displayCart(cart);

    } catch (err) {
        console.error(err);
    }

}

// ================= DISPLAY CART =================

function displayCart(cart) {

    console.log(cart);

    cartContainer.innerHTML = "";

    let totalItems = 0;
    let grandTotal = 0;

    cart.forEach(item => {

        const product = item.product;

        console.log("IMAGE =", product.image);

        totalItems += item.quantity;
        grandTotal += product.price * item.quantity;

        cartContainer.innerHTML += `

<div class="cart-card">

    <img
        src="${product.image}"
        alt="${product.name}"
        onerror="console.log('FAILED IMAGE:', this.src); this.style.border='2px solid red';"
    >

    <div class="cart-details">

        <h3>${product.name}</h3>

        <p>₹${product.price}</p>

        <div class="quantity">

            <button class="minus-btn" data-id="${item._id}">-</button>

            <span>${item.quantity}</span>

            <button class="plus-btn" data-id="${item._id}">+</button>

        </div>

        <button class="remove-btn" data-id="${item._id}">
            Remove
        </button>

    </div>

</div>

`;

    });

    document.getElementById("totalItems").textContent = totalItems;

    document.getElementById("grandTotal").textContent =
        "₹" + (grandTotal + 40);

    addEvents();
}

// ================= EVENTS =================

function addEvents() {

    document.querySelectorAll(".plus-btn").forEach(btn => {
        btn.onclick = () => updateQuantity(btn.dataset.id, 1);
    });

    document.querySelectorAll(".minus-btn").forEach(btn => {
        btn.onclick = () => updateQuantity(btn.dataset.id, -1);
    });

    document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.onclick = () => removeItem(btn.dataset.id);
    });

}

// ================= UPDATE =================

async function updateQuantity(cartId, change) {

    try {

        const response = await fetch(`${API_URL}/${cartId}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },

            body: JSON.stringify({
                change
            })

        });

        if (!response.ok) {
            throw new Error("Failed");
        }

        loadCart();

    } catch (err) {

        console.error(err);

    }

}

// ================= REMOVE =================

async function removeItem(cartId) {

    try {

        await fetch(`${API_URL}/${cartId}`, {

            method: "DELETE",

            headers: {
                Authorization: `Bearer ${token}`
            }

        });

        loadCart();

    } catch (err) {

        console.error(err);

    }

}

// ================= CHECKOUT =================

document.querySelector(".checkout-btn").onclick = () => {
    window.location.href = "checkout.html";
};

// ================= START =================

loadCart();