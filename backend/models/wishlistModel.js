const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true,
        },

        foodId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "food",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

wishlistSchema.index({ userId: 1, foodId: 1 }, { unique: true });

module.exports = mongoose.model("wishlist", wishlistSchema);