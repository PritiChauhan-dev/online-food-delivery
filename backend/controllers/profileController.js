const User = require("../models/userModel");

// ================= GET PROFILE =================

const getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.userId).select("-password");

        if (!user) {
            return res.json({
                success: false,
                message: "User not found",
            });
        }

        res.json({
            success: true,
            user,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ================= UPDATE PROFILE =================

const updateProfile = async (req, res) => {

    try {

        const userId = req.userId;

        const user = await User.findById(userId);

        if (!user) {

            return res.json({
                success: false,
                message: "User not found",
            });

        }

        // Update fields
        user.name = req.body.name ?? user.name;
        user.phone = req.body.phone ?? user.phone;
        user.address = req.body.address ?? user.address;
        user.city = req.body.city ?? user.city;
        user.state = req.body.state ?? user.state;
        user.pincode = req.body.pincode ?? user.pincode;

        // Update image
        if (req.file) {
            user.image = req.file.filename;
        }

        await user.save();

        res.json({
            success: true,
            message: "Profile Updated Successfully",
            user,
        });

    } catch (error) {

        console.log("PROFILE UPDATE ERROR:", error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

module.exports = {
    getProfile,
    updateProfile,
};