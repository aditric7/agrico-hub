const mongoose = require("mongoose");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const Product = require("./models/Product");
const products = require("./data/products");

// Load .env
dotenv.config();

// Connect Database
connectDB();

const importData = async () => {

    try {

        // Delete existing products
        await Product.deleteMany();

        // Insert new products
        await Product.insertMany(products);

        console.log("✅ Products Imported Successfully");

        process.exit();

    } catch (error) {

        console.log(error);

        process.exit(1);

    }

};

importData();