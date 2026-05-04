import express from "express";
import Product from "../models/Product.js";
import { upload } from "../middlewares/upload.js";

const router = express.Router();

// GET
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// ADD WITH IMAGE
router.post("/", upload.single("image"), async (req, res) => { 
  console.log("Received product data:", req.body); // Debug log
  try {
    const { name, price } = req.body;

    const product = await Product.create({
      name,
      price,
      image: `/uploads/${req.file.filename}`, // ✅ save path
    });

    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Error" });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;