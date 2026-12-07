const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth");

const {
    addReview,
    getReviews,
} = require("../controllers/reviewController");

// Add Review (Login Required)
router.post("/add", authMiddleware, addReview);

// Get Reviews of a Food
router.get("/:foodId", getReviews);

module.exports = router;