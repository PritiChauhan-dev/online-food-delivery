const User = require("../models/userModel");

// =====================
// Add Item to Cart
// =====================
const addToCart = async (req, res) => {

    try {

        const userId = req.userId;
        const { itemId } = req.body;

        const userData = await User.findById(userId);

        if (!userData) {
            return res.json({
                success: false,
                message: "User not found",
            });
        }

        let cartData = userData.cartData || {};

        if (!cartData[itemId]) {
            cartData[itemId] = 1;
        } else {
            cartData[itemId] += 1;
        }

        await User.findByIdAndUpdate(userId, { cartData });

        res.json({
            success: true,
            message: "Item Added",
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// =====================
// Remove Item from Cart
// =====================
const removeFromCart = async (req, res) => {

    try {

        const userId = req.userId;
        const { itemId } = req.body;

        const userData = await User.findById(userId);

        if (!userData) {
            return res.json({
                success: false,
                message: "User not found",
            });
        }

        let cartData = userData.cartData || {};

        if (cartData[itemId] > 1) {
            cartData[itemId] -= 1;
        } else {
            delete cartData[itemId];
        }

        await User.findByIdAndUpdate(userId, { cartData });

        res.json({
            success: true,
            message: "Item Removed",
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// =====================
// Get Cart
// =====================
const getCart = async (req, res) => {

    try {

        const userData = await User.findById(req.userId);

        if (!userData) {
            return res.json({
                success: false,
                message: "User not found",
            });
        }

        res.json({
            success: true,
            cartData: userData.cartData || {},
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
    addToCart,
    removeFromCart,
    getCart,
};