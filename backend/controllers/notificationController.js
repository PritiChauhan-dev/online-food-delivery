const Notification = require("../models/notificationModel");

// ================= GET ALL NOTIFICATIONS =================

const getNotifications = async (req, res) => {

    try {

        const notifications = await Notification.find({})
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            notifications,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ================= MARK AS READ =================

const markAsRead = async (req, res) => {

    try {

        await Notification.findByIdAndUpdate(
            req.body.id,
            {
                read: true,
            }
        );

        res.json({
            success: true,
            message: "Notification Updated",
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ================= DELETE NOTIFICATION =================

const deleteNotification = async (req, res) => {

    try {

        await Notification.findByIdAndDelete(req.body.id);

        res.json({
            success: true,
            message: "Notification Deleted",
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
    getNotifications,
    markAsRead,
    deleteNotification,
};