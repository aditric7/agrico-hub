const token = localStorage.getItem("token");

const ordersContainer = document.getElementById("ordersContainer");

async function loadOrders() {

    try {

       const response = await fetch("https://agrico-hub-backend.onrender.com/api/orders", {

            headers: {
                Authorization: `Bearer ${token}`
            }

        });

        const orders = await response.json();

        ordersContainer.innerHTML = "";

        if (orders.length === 0) {

            ordersContainer.innerHTML = "<h2>No Orders Found</h2>";

            return;

        }

        orders.forEach(order => {

            ordersContainer.innerHTML += `

            <div class="order-card">

                <h3>Order ID: ${order._id}</h3>

                <p><strong>Total:</strong> ₹${order.totalPrice}</p>

                <p><strong>Payment:</strong> ${order.paymentMethod}</p>

                <p><strong>Status:</strong> ${order.orderStatus}</p>

                <p><strong>Date:</strong>
                ${new Date(order.createdAt).toLocaleDateString()}
                </p>

            </div>

            `;

        });

    }

    catch (err) {

        console.log(err);

    }

}

loadOrders();