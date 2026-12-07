const foodModel = require("../models/foodModel");
const fs = require("fs");

// ================= ADD FOOD =================

const addFood = async (req, res) => {
    try {

        if (!req.file) {
            return res.json({
                success: false,
                message: "Please upload an image",
            });
        }

        const food = new foodModel({
            name: req.body.name,
            description: req.body.description,
            category: req.body.category,
            price: Number(req.body.price),

            stock: Number(req.body.stock) || 100,
            discount: Number(req.body.discount) || 0,

            featured: req.body.featured === "true",
            available: req.body.available !== "false",

            image: req.file.filename,
        });

        await food.save();

        res.json({
            success: true,
            message: "Food Added Successfully",
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

// ================= LIST FOOD =================

const listFood = async (req, res) => {

    try {

        const foods = await foodModel.find({});

        res.json({
            success: true,
            data: foods,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ================= GET SINGLE FOOD =================

const getFood = async (req, res) => {

    try {

        const food = await foodModel.findById(req.params.id);

        if (!food) {
            return res.json({
                success: false,
                message: "Food not found",
            });
        }

        res.json({
            success: true,
            data: food,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ================= UPDATE FOOD =================

const updateFood = async (req, res) => {

    try {

        const food = await foodModel.findById(req.params.id);

        if (!food) {
            return res.json({
                success: false,
                message: "Food not found",
            });
        }

        // Update Image
        if (req.file) {

            if (food.image) {

                fs.unlink(`uploads/${food.image}`, (err) => {
                    if (err) console.log(err);
                });

            }

            food.image = req.file.filename;

        }

        // Update Basic Fields
        if (req.body.name) food.name = req.body.name;

        if (req.body.description)
            food.description = req.body.description;

        if (req.body.category)
            food.category = req.body.category;

        if (req.body.price)
            food.price = Number(req.body.price);

        // Optional Fields
        if (req.body.stock !== undefined)
            food.stock = Number(req.body.stock);

        if (req.body.discount !== undefined)
            food.discount = Number(req.body.discount);

        if (req.body.featured !== undefined)
            food.featured = req.body.featured === "true";

        if (req.body.available !== undefined)
            food.available = req.body.available === "true";

        await food.save();

        res.json({
            success: true,
            message: "Food Updated Successfully",
        });

    } catch (error) {

        console.log("UPDATE ERROR:", error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ================= DELETE FOOD =================

const deleteFood = async (req, res) => {

    try {

        const food = await foodModel.findById(req.body.id);

        if (!food) {
            return res.json({
                success: false,
                message: "Food not found",
            });
        }

        if (food.image) {

            fs.unlink(`uploads/${food.image}`, (err) => {
                if (err) console.log(err);
            });

        }

        await foodModel.findByIdAndDelete(req.body.id);

        res.json({
            success: true,
            message: "Food Deleted Successfully",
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
    addFood,
    listFood,
    getFood,
    updateFood,
    deleteFood,
};