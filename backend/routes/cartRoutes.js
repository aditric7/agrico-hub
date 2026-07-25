const express = require("express");

const router = express.Router();

const {
    addToCart,
    getCart,
    updateCart,
    removeFromCart,
    clearCart
} = require("../controllers/cartController");

const protect = require("../middleware/authMiddleware");

// Add Product to Cart
router.post("/", protect, addToCart);

// View User Cart
router.get("/", protect, getCart);

// Update Cart Quantity
router.put("/:id", protect, updateCart);

// Remove Single Item From Cart
router.delete("/:id", protect, removeFromCart);

// Clear Entire Cart
router.delete("/", protect, clearCart);

module.exports = router;