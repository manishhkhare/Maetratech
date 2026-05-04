import express from "express";
import Cart from "../models/Cart.js";

const router = express.Router();

router.post("/save", async (req, res) => { 
    console.log("Received cart data:", req.body); // Debug log
    try {  
        const { userId, cartItems } = req.body;
      
        if (!cartItems || cartItems.length === 0) {
            return res.status(400).json({ message: "Cart empty" });
        }

        const totalAmount = cartItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        const cart = await Cart.create({
            userId,
            items: cartItems,
            totalAmount,
        });

        res.json({ message: "Saved", cart });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

export default router;