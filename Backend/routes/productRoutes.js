
const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

// ==========================================
// POST API - ADD NEW PRODUCT
// ==========================================

router.post("/", async (req, res) => {
    try {
        const {
            productName,
            category,
            price,
            quantity,
            country,
            description
        } = req.body;

        // Server-side validation
        if (
            !productName?.trim() ||
            !category?.trim() ||
            !country?.trim() ||
            !description?.trim() ||
            !Number.isFinite(Number(price)) ||
            Number(price) <= 0 ||
            !Number.isInteger(Number(quantity)) ||
            Number(quantity) <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter valid product details."
            });
        }

        // Create new product
        const newProduct = new Product({
            productName: productName.trim(),
            category: category.trim(),
            price: Number(price),
            quantity: Number(quantity),
            country: country.trim(),
            description: description.trim()
        });

        // Save product in MongoDB
        const savedProduct = await newProduct.save();

        res.status(201).json({
            success: true,
            message: "Product added successfully!",
            product: savedProduct
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// ==========================================
// GET API - DISPLAY ALL PRODUCTS
// ==========================================

router.get("/", async (req, res) => {
    try {
        const products = await Product.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            products: products
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// Export Router
module.exports = router;
