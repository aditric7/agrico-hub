const Order = require("../models/Order");
const Cart = require("../models/Cart");

// Place Order
const placeOrder = async (req, res) => {

    try {

        const { shippingAddress, paymentMethod } = req.body;

        // Get User Cart
        const cartItems = await Cart.find({
            user: req.user.id
        }).populate("product");

        if (cartItems.length === 0) {

            return res.status(400).json({
                message: "Cart is Empty"
            });

        }

        // Calculate Total Price
        let totalPrice = 0;

        const products = cartItems.map(item => {

            totalPrice += item.product.price * item.quantity;

            return {

                product: item.product._id,
                quantity: item.quantity

            };

        });

        // Create Order
        const order = await Order.create({

            user: req.user.id,
            products,
            totalPrice,
            shippingAddress,
            paymentMethod

        });

        // Clear Cart
        // Clear Cart

console.log("Logged In User:", req.user.id);

const deleted = await Cart.deleteMany({
    user: req.user.id
});

console.log("Delete Result:", deleted);

res.status(201).json(order);
    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Get Logged-in User Orders
const getMyOrders = async (req, res) => {

    try {

        const orders = await Order.find({
            user: req.user.id
        }).populate("products.product");

        res.status(200).json(orders);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Get Single Order
const getOrderById = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id)
            .populate("products.product")
            .populate("user", "name email");

        if (!order) {

            return res.status(404).json({
                message: "Order Not Found"
            });

        }

        res.status(200).json(order);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {

    placeOrder,
    getMyOrders,
    getOrderById

};