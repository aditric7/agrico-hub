const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");

// ==============================
// Get All Users (Admin)
// ==============================

const getAllUsers = async (req, res) => {

    try {

        const users = await User.find().select("-password");

        res.status(200).json(users);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// ==============================
// Add Product (Admin)
// ==============================

const addProduct = async (req, res) => {

    try {

        const {
            name,
            category,
            description,
            price,
            image,
            stock,
            farmer,
            rating
        } = req.body;

        const product = await Product.create({

            name,
            category,
            description,
            price,
            image,
            stock,
            farmer,
            rating

        });

        res.status(201).json(product);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// ==============================
// Update Product (Admin)
// ==============================

const updateProduct = async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);

        if (!product) {

            return res.status(404).json({
                message: "Product Not Found"
            });

        }

        product.name = req.body.name || product.name;
        product.category = req.body.category || product.category;
        product.description = req.body.description || product.description;
        product.price = req.body.price || product.price;
        product.image = req.body.image || product.image;
        product.stock = req.body.stock || product.stock;
        product.farmer = req.body.farmer || product.farmer;
        product.rating = req.body.rating || product.rating;

        const updatedProduct = await product.save();

        res.status(200).json(updatedProduct);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// ==============================
// Delete Product (Admin)
// ==============================

const deleteProduct = async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);

        if (!product) {

            return res.status(404).json({
                message: "Product Not Found"
            });

        }

        await product.deleteOne();

        res.status(200).json({
            message: "Product Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// ==============================
// Get All Orders (Admin)
// ==============================

const getAllOrders = async (req, res) => {

    try {

        const orders = await Order.find()
            .populate("user", "name email")
            .populate("products.product");

        res.status(200).json(orders);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// ==============================
// Update Order Status (Admin)
// ==============================

const updateOrderStatus = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id);

        if (!order) {

            return res.status(404).json({
                message: "Order Not Found"
            });

        }

        order.orderStatus = req.body.orderStatus || order.orderStatus;

        const updatedOrder = await order.save();

        res.status(200).json(updatedOrder);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {

    getAllUsers,
    addProduct,
    updateProduct,
    deleteProduct,
    getAllOrders,
    updateOrderStatus

};