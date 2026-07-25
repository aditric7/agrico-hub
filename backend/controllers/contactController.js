const Contact = require("../models/Contact");

// Submit Contact Form
const submitContact = async (req, res) => {

    try {

        const { name, email, subject, message } = req.body;

        const contact = await Contact.create({

            name,
            email,
            subject,
            message

        });

        res.status(201).json({

            message: "Contact Message Submitted Successfully",
            contact

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// View All Contact Messages
const getAllContacts = async (req, res) => {

    try {

        const contacts = await Contact.find().sort({ createdAt: -1 });

        res.status(200).json(contacts);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {

    submitContact,
    getAllContacts

};