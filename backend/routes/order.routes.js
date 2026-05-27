import express from "express";
import Order from "../models/order.model.js";
import { protectRoute } from "../middleware/auth.middleware.js";
import { fixOldOrders } from "../controllers/payment.controller.js";

const router = express.Router();

// Admin: get all orders (no populate needed — name/image are snapshots on the order)
router.get("/admin/orders", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// User: get own orders
router.get("/user/my-orders", protectRoute, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Admin: update order status / delivery date
router.put("/admin/orders/:id", async (req, res) => {
  try {
    const { status, estimatedDeliveryDate } = req.body;
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status, estimatedDeliveryDate },
      { new: true },
    );
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Admin: delete order
router.delete("/admin/orders/:id", async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }
    res
      .status(200)
      .json({ message: "Order deleted successfully", orderId: req.params.id });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
});

// User: cancel own order
router.delete("/user/orders/:id", protectRoute, async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!order) {
      return res
        .status(404)
        .json({ message: "Order not found or unauthorized" });
    }
    if (order.status === "Delivered" || order.status === "Shipped") {
      return res.status(400).json({
        message:
          "Cannot cancel an order that has already shipped or been delivered.",
      });
    }
    await Order.findByIdAndDelete(req.params.id);
    res.status(200).json({
      message: "Order cancelled successfully",
      orderId: req.params.id,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Server error cancelling order", error: error.message });
  }
});

// Admin: backfill old orders missing name/image
router.post("/admin/fix-orders", fixOldOrders);

export default router;
