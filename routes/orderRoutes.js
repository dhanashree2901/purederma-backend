const express = require("express");
const Order = require("../models/order");

const router = express.Router();


// =============================
// CREATE ORDER
// =============================
router.post("/", async (req, res) => {
  try {

    const { userEmail, products, totalAmount, shippingDetails } = req.body;

    const newOrder = new Order({
      userEmail,
      products,
      totalAmount,
      shippingDetails
    });

    await newOrder.save();

    res.status(201).json({
      message: "Order created successfully",
      order: newOrder
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


// =============================
// GET ALL ORDERS (ADMIN)
// =============================
router.get("/", async (req, res) => {
  try {

    const orders = await Order.find().sort({ createdAt: -1 });

    res.status(200).json(orders);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


// =============================
// GET USER ORDERS
// =============================
router.get("/:email", async (req, res) => {
  try {

    const orders = await Order.find({ userEmail: req.params.email });

    res.status(200).json(orders);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;