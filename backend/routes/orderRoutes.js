const express = require("express");

const router = express.Router();

const {
    placeOrder,
    getMyOrders,
    getOrderById
} = require("../controllers/orderController");

const protect = require("../middleware/authMiddleware");

// Place Order
router.post("/", protect, placeOrder);

// Get Logged-in User Orders
router.get("/", protect, getMyOrders);

// Get Single Order
router.get("/:id", protect, getOrderById);

module.exports = router;