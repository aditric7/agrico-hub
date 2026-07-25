// ================= GET ORDER =================

const order = JSON.parse(localStorage.getItem("lastOrder"));

if (order) {

    document.getElementById("orderId").textContent = order._id;

    document.getElementById("orderTotal").textContent =
        "₹" + order.totalPrice;

    document.getElementById("paymentMethod").textContent =
        order.paymentMethod;

    document.getElementById("orderDate").textContent =
        new Date(order.createdAt).toLocaleDateString();

}