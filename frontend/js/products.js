// ================= PRODUCTS =================

const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");

let allProducts = [];
let currentCategory = "all";

// ================= LOAD PRODUCTS =================

async function loadProducts() {

    try {

       const response = await fetch("https://agrico-hub-backend.onrender.com/api/products");
        allProducts = await response.json();

        const params = new URLSearchParams(window.location.search);

        const urlCategory = params.get("category");

        if (urlCategory) {

            currentCategory = urlCategory;

        }

        displayProducts();

    }

    catch (error) {

        console.log(error);

    }

}

loadProducts();


// ================= DISPLAY PRODUCTS =================

function displayProducts() {

    productsGrid.innerHTML = "";

    let products = allProducts;

    // Category Filter

    if (currentCategory !== "all") {

        products = products.filter(product => product.category === currentCategory);

    }

    // Search

    const keyword = searchInput.value.toLowerCase();

    products = products.filter(product =>
        product.name.toLowerCase().includes(keyword)
    );

    // Display Products

    products.forEach(product => {

        productsGrid.innerHTML += `

        <div class="product-card" onclick="openProduct('${product._id}')">

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <p class="price">₹${product.price}</p>

            <button class="add-cart">
                Add to Cart
            </button>

        </div>

        `;

    });

    addCartEvents();

}


// ================= OPEN PRODUCT =================

function openProduct(id) {

    window.location.href = `product.html?id=${id}`;

}


// ================= SEARCH =================

searchInput.addEventListener("keyup", displayProducts);


// ================= CATEGORY FILTER =================

document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

        currentCategory = button.dataset.category;

        displayProducts();

    });

});


// ================= ADD TO CART =================

function addCartEvents() {

    document.querySelectorAll(".add-cart").forEach((button, index) => {

        button.addEventListener("click", (e) => {

            e.stopPropagation();

            const product = document.querySelectorAll(".product-card")[index];

            const name = product.querySelector("h3").textContent;

            const price = product.querySelector(".price").textContent;

            const image = product.querySelector("img").src;

            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            const existing = cart.find(item => item.name === name);

            if (existing) {

                existing.quantity++;

            }

            else {

                cart.push({

                    name,
                    price,
                    image,
                    quantity: 1

                });

            }

            localStorage.setItem("cart", JSON.stringify(cart));

            alert(name + " Added to Cart");

        });

    });

}