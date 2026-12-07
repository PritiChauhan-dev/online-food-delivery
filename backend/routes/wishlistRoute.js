const express = require("express");

const authMiddleware = require("../middleware/auth");

const {
    addWishlist,
    getWishlist,
    removeWishlist,
} = require("../controllers/wishlistController");

const router = express.Router();

router.post("/add", authMiddleware, addWishlist);

router.post("/get", authMiddleware, getWishlist);

router.post("/remove", authMiddleware, removeWishlist);

module.exports = router;