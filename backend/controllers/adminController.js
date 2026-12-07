const jwt = require("jsonwebtoken");

const loginAdmin = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (
            email === process.env.ADMIN_EMAIL &&
            password === process.env.ADMIN_PASSWORD
        ) {

            const token = jwt.sign(
                {
                    role: "admin",
                },
                process.env.JWT_SECRET || "mysecretkey",
                {
                    expiresIn: "7d",
                }
            );

            return res.json({
                success: true,
                token,
            });

        }

        res.json({
            success: false,
            message: "Invalid Email or Password",
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: "Server Error",
        });

    }

};

module.exports = {
    loginAdmin,
};