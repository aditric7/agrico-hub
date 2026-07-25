const express = require("express");

const router = express.Router();

const {
    submitContact,
    getAllContacts
} = require("../controllers/contactController");

// Submit Contact Form
router.post("/", submitContact);

// View All Contact Messages
router.get("/", getAllContacts);

module.exports = router;