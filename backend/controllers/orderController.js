const Order = require("../models/orderModel");
const Notification = require("../models/notificationModel");

// =========================
// Place Order
// =========================
const placeOrder = async (req, res) => {

    try {

        const newOrder = new Order({
            userId: req.userId,
            userData: req.body.userData,
            items: req.body.items,
            amount: req.body.amount,
            payment: true,
            status: "Food Processing",
        });

        // Save Order
        await newOrder.save();

        // Create Notification
        await Notification.create({
            title: "New Order Received",
            message: `${req.body.userData.firstName} ${req.body.userData.lastName} placed an order of ₹${req.body.amount}`,
            read: false,
        });

        res.json({
            success: true,
            message: "Order Placed Successfully",
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// =========================
// User Orders
// =========================
const userOrders = async (req, res) => {

    try {

        const orders = await Order.find({
            userId: req.userId,
        }).sort({ createdAt: -1 });

        res.json({
            success: true,
            data: orders,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// =========================
// Admin - List All Orders
// =========================
const listOrders = async (req, res) => {

    try {

        const orders = await Order.find({})
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            data: orders,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// =========================
// Update Status
// =========================
const updateStatus = async (req, res) => {

    try {

        await Order.findByIdAndUpdate(
            req.body.id,
            {
                status: req.body.status,
            }
        );

        res.json({
            success: true,
            message: "Status Updated",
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
    placeOrder,
    userOrders,
    listOrders,
    updateStatus,
};