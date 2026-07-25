const Newsletter = require("../models/Newsletter");

// Subscribe to Newsletter
const subscribeNewsletter = async (req, res) => {

    try {

        const { email } = req.body;

        // Check if already subscribed
        const existingSubscriber = await Newsletter.findOne({ email });

        if (existingSubscriber) {

            return res.status(400).json({
                message: "Email already subscribed"
            });

        }

        const subscriber = await Newsletter.create({

            email

        });

        res.status(201).json({

            message: "Subscribed Successfully",
            subscriber

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// View All Subscribers
const getAllSubscribers = async (req, res) => {

    try {

        const subscribers = await Newsletter.find().sort({ createdAt: -1 });

        res.status(200).json(subscribers);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {

    subscribeNewsletter,
    getAllSubscribers

};