const Cart = require("../models/Cart");

// Add Product to Cart

const addToCart = async (req, res) => {

    try {
        console.log("User:", req.user);
console.log("Body:", req.body);

        const { productId, quantity } = req.body;

        // Check if product already exists in cart
        const existingItem = await Cart.findOne({
            user: req.user.id,
            product: productId
        });

        if (existingItem) {

            existingItem.quantity += quantity;

            await existingItem.save();

            return res.status(200).json(existingItem);
        }

        const cartItem = await Cart.create({

            user: req.user.id,
            product: productId,
            quantity

        });
        console.log("Created Cart:", cartItem);

const allCart = await Cart.find();
console.log("All Cart Documents:", allCart);

        res.status(201).json(cartItem);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// View Cart

const getCart = async (req, res) => {

    try {

        const cart = await Cart.find({
            user: req.user.id
        }).populate("product");

        res.status(200).json(cart);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Update Cart Quantity

const updateCart = async (req, res) => {

    try {

        const { change } = req.body;

        const cartItem = await Cart.findById(req.params.id);

        if (!cartItem) {

            return res.status(404).json({
                message: "Cart Item Not Found"
            });

        }

        cartItem.quantity += change;

        if (cartItem.quantity < 1) {
            cartItem.quantity = 1;
        }

        await cartItem.save();

        res.status(200).json(cartItem);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Remove Item From Cart

const removeFromCart = async (req, res) => {

    try {

        const cartItem = await Cart.findById(req.params.id);

        if (!cartItem) {

            return res.status(404).json({
                message: "Cart Item Not Found"
            });

        }

        await cartItem.deleteOne();

        res.status(200).json({
            message: "Item Removed From Cart Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Clear Entire Cart

const clearCart = async (req, res) => {

    try {

        await Cart.deleteMany({
            user: req.user.id
        });

        res.status(200).json({
            message: "Cart Cleared Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
module.exports = {
    addToCart,
    getCart,
    updateCart,
    removeFromCart,
    clearCart
};