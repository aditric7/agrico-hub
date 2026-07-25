const API_URL = "https://agrico-hub-backend.onrender.com/api/products";

async function loadProducts() {

    const productsGrid = document.getElementById("productsGrid");

    if (!productsGrid) return;

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const products = await response.json();

        productsGrid.innerHTML = "";

        products.forEach(product => {

            productsGrid.innerHTML += `
                <div class="product-card">

                    <img src="${product.image}" alt="${product.name}">

                    <div class="product-info">

                        <h3>${product.name}</h3>

                        <p>${product.description}</p>

                        <h4 class="price">₹${product.price}</h4>

                        <button
                            class="product-btn addToCart"
                            data-id="${product._id}">
                            Add to Cart
                        </button>

                    </div>

                </div>
            `;

        });

    } catch (error) {

        console.error(error);

        productsGrid.innerHTML = `
            <h2 style="text-align:center;color:red;">
                Failed to load products.
            </h2>
        `;

    }

}

loadProducts();

document.addEventListener("click", async function (e) {

    if (!e.target.classList.contains("addToCart")) return;

    const token = localStorage.getItem("token");

    if (!token) {

        alert("Please login first.");

        window.location.href = "login.html";

        return;

    }

    try {

       const response = await fetch("https://agrico-hub-backend.onrender.com/api/cart", {

            method: "POST",

            headers: {

                "Content-Type": "application/json",

                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify({

                productId: e.target.dataset.id,

                quantity: 1

            })

        });

        const data = await response.json();

        if (!response.ok) {

            alert(data.message || "Failed to add to cart");

            return;

        }

        alert("Product Added Successfully!");

    } catch (err) {

        console.error(err);

        alert("Server Error");

    }

});