const express = require("express");
const { authMiddleware, adminMiddleware } = require("../controller/auth-controller");
const {
  createOrder,
  createRazorpayOrder,
  verifyRazorpayPayment,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controller/order-controller");

const router = express.Router();

router.post("/create", authMiddleware, createOrder);
router.post("/create-razorpay-order", authMiddleware, createRazorpayOrder);
router.post("/verify-payment", authMiddleware, verifyRazorpayPayment);
router.get("/user/:userId", authMiddleware, getUserOrders);
router.get("/all", authMiddleware, adminMiddleware, getAllOrders);
router.put("/:orderId/status", authMiddleware, adminMiddleware, updateOrderStatus);

module.exports = router;
