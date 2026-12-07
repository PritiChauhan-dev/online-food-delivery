const express = require("express");

const router = express.Router();

const {
    getNotifications,
    markAsRead,
    deleteNotification,
} = require("../controllers/notificationController");

// Get all notifications
router.get("/list", getNotifications);

// Mark notification as read
router.post("/read", markAsRead);

// Delete notification
router.post("/delete", deleteNotification);

module.exports = router;