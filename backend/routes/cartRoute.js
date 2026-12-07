const express = require("express");

const authMiddleware = require("../middleware/auth");

const {
    addToCart,
    removeFromCart,
    getCart,
} = require("../controllers/cartController");

const router = express.Router();

// Add item
router.post("/add", authMiddleware, addToCart);

// Remove item
router.post("/remove", authMiddleware, removeFromCart);

// Get cart
router.post("/get", authMiddleware, getCart);

module.exports = router;