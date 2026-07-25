const express = require("express");

const router = express.Router();

const {
    subscribeNewsletter,
    getAllSubscribers
} = require("../controllers/newsletterController");

// Subscribe
router.post("/", subscribeNewsletter);

// View All Subscribers
router.get("/", getAllSubscribers);

module.exports = router;