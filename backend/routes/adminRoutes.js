const express = require("express");

const router = express.Router();

const {
    getAllUsers,
    addProduct,
    updateProduct,
    deleteProduct,
    getAllOrders,
    updateOrderStatus
} = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// ==============================
// Users
// ==============================

router.get("/users", protect, admin, getAllUsers);

// ==============================
// Products
// ==============================

router.post("/products", protect, admin, addProduct);

router.put("/products/:id", protect, admin, updateProduct);

router.delete("/products/:id", protect, admin, deleteProduct);

// ==============================
// Orders
// ==============================

router.get("/orders", protect, admin, getAllOrders);

router.put("/orders/:id", protect, admin, updateOrderStatus);

module.exports = router;