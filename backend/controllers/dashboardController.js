const Food = require("../models/foodModel");
const User = require("../models/userModel");
const Order = require("../models/orderModel");

const getDashboardData = async (req, res) => {

    try {

        // ================= TOTAL COUNTS =================

        const [
            totalFoods,
            totalUsers,
            totalOrders,
            orders,
            latestUsers,
        ] = await Promise.all([

            Food.countDocuments(),

            User.countDocuments(),

            Order.countDocuments(),

            Order.find({}).sort({ createdAt: -1 }),

            User.find({})
                .sort({ createdAt: -1 })
                .limit(5)
                .select("name email createdAt"),

        ]);

        // ================= TOTAL REVENUE =================

        const totalRevenue = orders.reduce(
            (sum, order) => sum + order.amount,
            0
        );

        // ================= MONTHLY REVENUE =================

        const monthNames = [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
        ];

        const monthlyRevenue = monthNames.map((month) => ({
            month,
            revenue: 0,
        }));

        orders.forEach((order) => {

            const month = new Date(order.createdAt).getMonth();

            monthlyRevenue[month].revenue += order.amount;

        });

        // ================= ORDER STATUS =================

        let delivered = 0;
        let processing = 0;
        let outForDelivery = 0;
        let cancelled = 0;

        orders.forEach((order) => {

            switch (order.status) {

                case "Delivered":
                    delivered++;
                    break;

                case "Out for Delivery":
                    outForDelivery++;
                    break;

                case "Cancelled":
                    cancelled++;
                    break;

                default:
                    processing++;
                    break;

            }

        });

        const orderStatus = [

            {
                name: "Delivered",
                value: delivered,
            },

            {
                name: "Out for Delivery",
                value: outForDelivery,
            },

            {
                name: "Food Processing",
                value: processing,
            },

            {
                name: "Cancelled",
                value: cancelled,
            },

        ];

        // ================= TOP SELLING FOODS =================

        const foodMap = {};

        orders.forEach((order) => {

            order.items?.forEach((item) => {

                if (foodMap[item.name]) {

                    foodMap[item.name] += item.quantity;

                } else {

                    foodMap[item.name] = item.quantity;

                }

            });

        });

        const topFoods = Object.keys(foodMap)
            .map((food) => ({
                name: food,
                orders: foodMap[food],
            }))
            .sort((a, b) => b.orders - a.orders)
            .slice(0, 5);

        // ================= RESPONSE =================

        res.json({

            success: true,

            data: {

                totalFoods,

                totalUsers,

                totalOrders,

                totalRevenue,

                monthlyRevenue,

                orderStatus,

                topFoods,

                latestUsers,

                recentOrders: orders.slice(0, 5),

            },

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error",

        });

    }

};

module.exports = {
    getDashboardData,
};