
// ========================================
// GLOBALTRADE - BACKEND SERVER
// ========================================

// 1. Import Required Packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// 2. Create Express Application
const app = express();

// 3. Middleware
app.use(cors());
app.use(express.json());

// 4. Import Routes
const productRoutes = require("./routes/productRoutes");
// 5. Connect API Routes
app.use("/api/products", productRoutes);

// 6. MongoDB Database Connection
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        // 7. Start Server After Database Connection
        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`GlobalTrade Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });
