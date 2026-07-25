const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser,
    getUserProfile
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");

// Register Route
router.post("/register", registerUser);

// Login Route
router.post("/login", loginUser);

// Protected Profile Route
router.get("/profile", protect, getUserProfile);

module.exports = router;