const API_URL = "https://agrico-hub-backend.onrender.com/api/cart";

const checkoutItems = document.getElementById("checkoutItems");
const itemsCount = document.getElementById("checkoutItemsCount");
const checkoutTotal = document.getElementById("checkoutTotal");

const token = localStorage.getItem("token");

let grandTotal = 0;

// ================= LOAD CHECKOUT =================

async function loadCheckout() {

    try {

        const response = await fetch(API_URL, {

            headers: {
                Authorization: `Bearer ${token}`
            }

        });

        const cart = await response.json();

        displayCheckout(cart);

    } catch (err) {

        console.log(err);

    }

}

// ================= DISPLAY =================

function displayCheckout(cart) {

    checkoutItems.innerHTML = "";

    let totalItems = 0;
    grandTotal = 0;

    cart.forEach(item => {

        const product = item.product;

        const itemTotal = product.price * item.quantity;

        totalItems += item.quantity;

        grandTotal += itemTotal;

        checkoutItems.innerHTML += `

<div class="summary-row">

    <span>${product.name} × ${item.quantity}</span>

    <span>₹${itemTotal}</span>

</div>

`;

    });

    grandTotal += 40;

    itemsCount.textContent = totalItems;

    checkoutTotal.textContent = "₹" + grandTotal;

}

loadCheckout();
const placeOrderBtn = document.querySelector(".place-order");

placeOrderBtn.addEventListener("click", async function () {

    const inputs = document.querySelectorAll(".checkout-form input, .checkout-form textarea");

    let valid = true;

    inputs.forEach(input => {

        if (input.type !== "radio" && input.value.trim() === "") {
            valid = false;
        }

    });

    if (!valid) {

        alert("Please fill all billing details.");
        return;

    }

    const shippingAddress = {

        fullName: inputs[0].value,
        email: inputs[1].value,
        phone: inputs[2].value,
        address: inputs[3].value,
        city: inputs[4].value,
        state: inputs[5].value,
        pincode: inputs[6].value

    };

    const paymentMethod =
        document.querySelector('input[name="payment"]:checked').parentElement.textContent.trim();

    try {

        const response = await fetch("https://agrico-hub-backend.onrender.com/api/orders", {
            method: "POST",

            headers: {

                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify({

                shippingAddress,
                paymentMethod

            })

        });

        const order = await response.json();

        if (!response.ok) {

            alert(order.message);
            return;

        }

        localStorage.setItem("lastOrder", JSON.stringify(order));

        window.location.href = "success.html";

    } catch (err) {

        console.log(err);

        alert("Order Failed");

    }

});