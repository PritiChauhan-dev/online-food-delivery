const Review = require("../models/reviewModel");
const User = require("../models/userModel");

// ================= ADD REVIEW =================

const addReview = async (req, res) => {

    try {

        const userId = req.userId;
        const { foodId, rating, comment } = req.body;

        if (!foodId || !rating || !comment) {
            return res.json({
                success: false,
                message: "All fields are required",
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.json({
                success: false,
                message: "User not found",
            });
        }

        const review = new Review({
            foodId,
            userId,
            userName: user.name,
            rating,
            comment,
        });

        await review.save();

        res.json({
            success: true,
            message: "Review Added Successfully",
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ================= GET REVIEWS =================

const getReviews = async (req, res) => {

    try {

        const reviews = await Review.find({
            foodId: req.params.foodId,
        }).sort({
            createdAt: -1,
        });

        const totalRating = reviews.reduce(
            (sum, review) => sum + review.rating,
            0
        );

        const averageRating =
            reviews.length > 0
                ? (totalRating / reviews.length).toFixed(1)
                : 0;

        res.json({
            success: true,
            reviews,
            averageRating,
            totalReviews: reviews.length,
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
    addReview,
    getReviews,
};