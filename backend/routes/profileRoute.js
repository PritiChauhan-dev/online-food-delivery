const express = require("express");

const authMiddleware = require("../middleware/auth");
const upload = require("../middleware/multer");

const {
    getProfile,
    updateProfile,
} = require("../controllers/profileController");

const router = express.Router();

// ================= PROFILE ROUTES =================

// Get Profile
router.get("/", authMiddleware, getProfile);

// Update Profile
router.put(
    "/update",
    authMiddleware,
    upload.single("image"),
    updateProfile
);

module.exports = router;