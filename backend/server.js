const express = require("express");
const cors = require("cors");
const userRouter = require("./routes/userRoute");
require("dotenv").config();
const cartRouter = require("./routes/cartRoute");
const connectDB = require("./config/db");

// Routes
const foodRouter = require("./routes/foodRoute");
const orderRouter = require("./routes/orderRoute");
const adminRouter = require("./routes/adminRoute");
const app = express();
const dashboardRouter = require("./routes/dashboardRoute");
const reviewRouter = require("./routes/reviewRoute");
const wishlistRouter = require("./routes/wishlistRoute");
const profileRouter = require("./routes/profileRoute");
const couponRouter = require("./routes/couponRoute");
const notificationRoute = require("./routes/notificationRoute");
const invoiceRouter = require("./routes/invoiceRoute");

// Connect MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded images
app.use("/images", express.static("uploads"));

// API Routes
app.use("/api/food", foodRouter);
app.use("/api/order", orderRouter);
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/admin", adminRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/review", reviewRouter);
app.use("/api/wishlist", wishlistRouter);
app.use("/api/profile", profileRouter);
app.use("/api/coupon", couponRouter);
app.use("/api/notification", notificationRoute);
app.use("/api/invoice", invoiceRouter);

// Test Route
app.get("/", (req, res) => {
    res.send("🍔 Food Delivery API is Running...");
});

// Start Server
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});