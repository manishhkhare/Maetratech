import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

import authRoutes from "./routes/auth.js";
import cartRoutes from "./routes/Cart.js";
import productRoutes from "./routes/Product.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// static images
app.use("/uploads", express.static("uploads"));

// routes
app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
    res.send("Backend running 🚀");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});