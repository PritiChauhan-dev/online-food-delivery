const express = require("express");
const router = express.Router();

const upload = require("../middleware/multer");

const {
    addFood,
    listFood,
    deleteFood,
    getFood,
    updateFood,
} = require("../controllers/foodController");

// ================= FOOD ROUTES =================

// Add Food
router.post("/add", upload.single("image"), addFood);

// Get All Foods
router.get("/list", listFood);

// Get Single Food
router.get("/:id", getFood);

// Update Food
router.put("/update/:id", upload.single("image"), updateFood);

// Delete Food
router.post("/remove", deleteFood);

module.exports = router;