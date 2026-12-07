const Wishlist = require("../models/wishlistModel");

// ================= ADD TO WISHLIST =================

const addWishlist = async (req, res) => {

    try {

        const userId = req.userId;
        const { foodId } = req.body;

        const exists = await Wishlist.findOne({
            userId,
            foodId,
        });

        if (exists) {
            return res.json({
                success: false,
                message: "Already in wishlist",
            });
        }

        const wishlist = new Wishlist({
            userId,
            foodId,
        });

        await wishlist.save();

        res.json({
            success: true,
            message: "Added to Wishlist",
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ================= GET WISHLIST =================

const getWishlist = async (req, res) => {

    try {

        const wishlist = await Wishlist.find({
            userId: req.userId,
        }).populate("foodId");

        res.json({
            success: true,
            wishlist,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ================= REMOVE FROM WISHLIST =================

const removeWishlist = async (req, res) => {

    try {

        const userId = req.userId;
        const { foodId } = req.body;

        await Wishlist.findOneAndDelete({
            userId,
            foodId,
        });

        res.json({
            success: true,
            message: "Removed from Wishlist",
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
    addWishlist,
    getWishlist,
    removeWishlist,
};