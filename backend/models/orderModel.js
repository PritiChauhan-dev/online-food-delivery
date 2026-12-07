const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        // Logged-in user's ID
        userId: {
            type: String,
            required: true,
        },

        // Delivery Information
        userData: {
            type: Object,
            required: true,
        },

        // Food Items
        items: {
            type: Array,
            required: true,
        },

        // Total Amount
        amount: {
            type: Number,
            required: true,
        },

        // Payment Status
        payment: {
            type: Boolean,
            default: false,
        },

        // Order Status
        status: {
            type: String,
            default: "Food Processing",
        },

        // Date
        date: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Order", orderSchema);