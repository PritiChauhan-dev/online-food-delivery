const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        // ================= BASIC USER DETAILS =================

        name: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
        },


        // ================= PROFILE DETAILS =================

        phone: {
            type: String,
            default: "",
            trim: true,
        },

        address: {
            type: String,
            default: "",
            trim: true,
        },

        city: {
            type: String,
            default: "",
            trim: true,
        },

        state: {
            type: String,
            default: "",
            trim: true,
        },

        pincode: {
            type: String,
            default: "",
            trim: true,
        },

        image: {
            type: String,
            default: "",
        },


        // ================= CART =================

        cartData: {
            type: Object,
            default: {},
        },
    },

    {
        timestamps: true,
    }
);


module.exports = mongoose.model("User", userSchema);