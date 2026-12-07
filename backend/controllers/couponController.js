const Coupon = require("../models/couponModel");

// ================= ADD COUPON =================

const addCoupon = async (req, res) => {

    try {

        const {
            code,
            discount,
            discountType,
            minOrder,
            expiryDate,
        } = req.body;

        const existingCoupon = await Coupon.findOne({
            code: code.toUpperCase(),
        });

        if (existingCoupon) {
            return res.json({
                success: false,
                message: "Coupon already exists",
            });
        }

        const coupon = new Coupon({
            code: code.toUpperCase(),
            discount,
            discountType,
            minOrder,
            expiryDate,
        });

        await coupon.save();

        res.json({
            success: true,
            message: "Coupon Added Successfully",
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ================= GET ALL COUPONS =================

const getCoupons = async (req, res) => {

    try {

        const coupons = await Coupon.find().sort({
            createdAt: -1,
        });

        res.json({
            success: true,
            coupons,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ================= APPLY COUPON =================

const applyCoupon = async (req, res) => {

    try {

        const { code, total } = req.body;

        const coupon = await Coupon.findOne({
            code: code.toUpperCase(),
            active: true,
        });

        if (!coupon) {
            return res.json({
                success: false,
                message: "Invalid Coupon",
            });
        }

        if (new Date() > coupon.expiryDate) {
            return res.json({
                success: false,
                message: "Coupon Expired",
            });
        }

        if (total < coupon.minOrder) {
            return res.json({
                success: false,
                message: `Minimum order ₹${coupon.minOrder} required`,
            });
        }

        let discountAmount = 0;

        if (coupon.discountType === "percentage") {

            discountAmount = (total * coupon.discount) / 100;

        } else {

            discountAmount = coupon.discount;

        }

        res.json({
            success: true,
            discount: discountAmount,
            finalTotal: total - discountAmount,
            coupon,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ================= DELETE COUPON =================

const deleteCoupon = async (req, res) => {

    try {

        await Coupon.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Coupon Deleted Successfully",
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ================= TOGGLE ACTIVE =================

const toggleCoupon = async (req, res) => {

    try {

        const coupon = await Coupon.findById(req.params.id);

        if (!coupon) {
            return res.json({
                success: false,
                message: "Coupon not found",
            });
        }

        coupon.active = !coupon.active;

        await coupon.save();

        res.json({
            success: true,
            message: "Coupon Updated",
            coupon,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

module.exports = {
    addCoupon,
    getCoupons,
    applyCoupon,
    deleteCoupon,
    toggleCoupon,
};