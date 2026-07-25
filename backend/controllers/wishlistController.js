const Wishlist = require("../models/Wishlist");

// Add Product to Wishlist
const addToWishlist = async (req, res) => {

    try {

        const { productId } = req.body;

        // Check if product already exists
        const existingItem = await Wishlist.findOne({
            user: req.user.id,
            product: productId
        });

        if (existingItem) {

            return res.status(400).json({
                message: "Product already in Wishlist"
            });

        }

        const wishlistItem = await Wishlist.create({

            user: req.user.id,
            product: productId

        });

        res.status(201).json(wishlistItem);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// View Wishlist
const getWishlist = async (req, res) => {

    try {

        const wishlist = await Wishlist.find({
            user: req.user.id
        }).populate("product");

        res.status(200).json(wishlist);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Remove Product from Wishlist
const removeFromWishlist = async (req, res) => {

    try {

        const wishlistItem = await Wishlist.findById(req.params.id);

        if (!wishlistItem) {

            return res.status(404).json({
                message: "Wishlist Item Not Found"
            });

        }

        await wishlistItem.deleteOne();

        res.status(200).json({
            message: "Product Removed From Wishlist Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {

    addToWishlist,
    getWishlist,
    removeFromWishlist

};