const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const validator = require("validator");

// ======================= CREATE TOKEN =======================

const createToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET || "mysecretkey",
        {
            expiresIn: "7d",
        }
    );
};

// ======================= REGISTER USER =======================

const registerUser = async (req, res) => {
    try {

        // FormData comes through multer
        const {
            name,
            email,
            password,
            phone,
            address,
            city,
            state,
            pincode,
        } = req.body || {};

        // ================= VALIDATION =================

        if (!name || !email || !password) {
            return res.json({
                success: false,
                message: "Name, email and password are required",
            });
        }

        // ================= EMAIL VALIDATION =================

        if (!validator.isEmail(email)) {
            return res.json({
                success: false,
                message: "Please enter a valid email",
            });
        }

        // ================= PASSWORD VALIDATION =================

        if (password.length < 8) {
            return res.json({
                success: false,
                message: "Password must be at least 8 characters",
            });
        }

        // ================= CHECK USER =================

        const exists = await User.findOne({
            email: email.toLowerCase(),
        });

        if (exists) {
            return res.json({
                success: false,
                message: "User already exists",
            });
        }

        // ================= HASH PASSWORD =================

        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(
            password,
            salt
        );

        // ================= IMAGE =================

        let imageName = "";

        if (req.file) {
            imageName = req.file.filename;
        }

        // ================= CREATE USER =================

        const newUser = new User({

            name: name.trim(),

            email: email.toLowerCase().trim(),

            password: hashedPassword,

            phone: phone || "",

            address: address || "",

            city: city || "",

            state: state || "",

            pincode: pincode || "",

            image: imageName,

            cartData: {},

        });

        // ================= SAVE USER =================

        const user = await newUser.save();

        // ================= CREATE TOKEN =================

        const token = createToken(user._id);

        // ================= RESPONSE =================

        return res.json({
            success: true,
            token,
            message: "Registration Successful",
        });

    } catch (error) {

        console.log("REGISTER ERROR:", error);

        return res.json({
            success: false,
            message: error.message,
        });
    }
};

// ======================= LOGIN USER =======================

const loginUser = async (req, res) => {
    try {

        const {
            email,
            password
        } = req.body || {};

        if (!email || !password) {
            return res.json({
                success: false,
                message: "Email and password are required",
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase().trim(),
        });

        if (!user) {
            return res.json({
                success: false,
                message: "User does not exist",
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.json({
                success: false,
                message: "Invalid credentials",
            });
        }

        const token = createToken(user._id);

        return res.json({
            success: true,
            token,
            message: "Login Successful",
        });

    } catch (error) {

        console.log("LOGIN ERROR:", error);

        return res.json({
            success: false,
            message: error.message,
        });
    }
};

// ======================= LIST USERS =======================

const listUsers = async (req, res) => {

    try {

        const users = await User.find({})
            .select("-password")
            .sort({
                createdAt: -1
            });

        return res.json({
            success: true,
            data: users,
        });

    } catch (error) {

        console.log("LIST USERS ERROR:", error);

        return res.json({
            success: false,
            message: error.message,
        });
    }
};

// ======================= DELETE USER =======================

const deleteUser = async (req, res) => {

    try {

        const {
            id
        } = req.body || {};

        if (!id) {
            return res.json({
                success: false,
                message: "User ID is required",
            });
        }

        const user = await User.findById(id);

        if (!user) {
            return res.json({
                success: false,
                message: "User not found",
            });
        }

        await User.findByIdAndDelete(id);

        return res.json({
            success: true,
            message: "User deleted successfully",
        });

    } catch (error) {

        console.log("DELETE USER ERROR:", error);

        return res.json({
            success: false,
            message: error.message,
        });
    }
};

// ======================= EXPORT =======================

module.exports = {
    registerUser,
    loginUser,
    listUsers,
    deleteUser,
};