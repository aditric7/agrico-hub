const productContainer = document.getElementById("productContainer");

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

async function loadProduct() {

    try {

       const response = await fetch(`https://agrico-hub-backend.onrender.com/api/products/${productId}`);

        if (!response.ok) {
            throw new Error("Product not found");
        }

        const product = await response.json();

        productContainer.innerHTML = `

            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h2>${product.name}</h2>

                <p>${product.description}</p>

                <p><strong>Category:</strong> ${product.category}</p>

                <p><strong>Farmer:</strong> ${product.farmer}</p>

                <p><strong>Rating:</strong> ⭐ ${product.rating}</p>

                <p class="product-price">₹${product.price}</p>

                <button class="add-cart">Add to Cart</button>

            </div>

        `;

        // ================= ADD TO CART =================

        document.querySelector(".add-cart").addEventListener("click", async () => {

            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please Login First");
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
                        productId: product._id,
                        quantity: 1
                    })

                });

                const data = await response.json();

                if (!response.ok) {
                    alert(data.message);
                    return;
                }

                alert(product.name + " Added to Cart");

            } catch (err) {

                console.error(err);

                alert("Server Error");

            }

        });

    }

    catch (error) {

        console.error(error);

        productContainer.innerHTML = "<h2>Product Not Found</h2>";

    }

}

loadProduct();