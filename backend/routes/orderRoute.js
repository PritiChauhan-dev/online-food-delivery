const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth");

const {
    placeOrder,
    userOrders,
    listOrders,
    updateStatus,
} = require("../controllers/orderController");

// ================= USER ROUTES =================

// Place Order
router.post("/place", authMiddleware, placeOrder);

// Logged-in User Orders
router.post("/userorders", authMiddleware, userOrders);

// ================= ADMIN ROUTES =================

// Get All Orders
router.get("/list", listOrders);

// Update Order Status
router.post("/status", updateStatus);

module.exports = router;