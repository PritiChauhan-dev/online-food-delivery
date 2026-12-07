const express = require("express");

const {
    addCoupon,
    getCoupons,
    applyCoupon,
    deleteCoupon,
    toggleCoupon,
} = require("../controllers/couponController");

const router = express.Router();

// ================= COUPON ROUTES =================

// Add Coupon
router.post("/add", addCoupon);

// Get All Coupons
router.get("/list", getCoupons);

// Apply Coupon
router.post("/apply", applyCoupon);

// Delete Coupon
router.delete("/delete/:id", deleteCoupon);

// Activate / Deactivate Coupon
router.put("/toggle/:id", toggleCoupon);

module.exports = router;