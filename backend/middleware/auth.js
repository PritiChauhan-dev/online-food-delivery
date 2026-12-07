const jwt = require("jsonwebtoken");

const authMiddleware = async (req, res, next) => {

    try {

        const token = req.headers.token;

        if (!token) {
            return res.json({
                success: false,
                message: "Please Login First",
            });
        }

        const token_decode = jwt.verify(
            token,
            process.env.JWT_SECRET || "mysecretkey"
        );

        // ✅ Store userId on the request object, not req.body
        req.userId = token_decode.id;

        next();

    } catch (error) {

        console.log(error);

        res.status(401).json({
            success: false,
            message: "Invalid Token",
        });

    }

};

module.exports = authMiddleware;