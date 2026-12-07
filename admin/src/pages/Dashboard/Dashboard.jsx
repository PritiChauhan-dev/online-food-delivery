import { useEffect, useState } from "react";
import axios from "axios";

import RevenueChart from "../../components/RevenueChart/RevenueChart";
import OrderStatusChart from "../../components/OrderStatusChart/OrderStatusChart";
import TopFoods from "../../components/TopFoods/TopFoods";
import LatestUsers from "../../components/LatestUsers/LatestUsers";

import "./Dashboard.css";

const Dashboard = () => {

    const url = "http://localhost:4000";

    const [dashboardData, setDashboardData] = useState({
        totalFoods: 0,
        totalUsers: 0,
        totalOrders: 0,
        totalRevenue: 0,
        monthlyRevenue: [],
        orderStatus: [],
        topFoods: [],
        latestUsers: [],
        recentOrders: [],
    });

    const [loading, setLoading] = useState(true);

    const fetchDashboard = async () => {

        try {

            const response = await axios.get(`${url}/api/dashboard`);

            if (response.data.success) {
                setDashboardData(response.data.data);
            }

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchDashboard();

    }, []);

    if (loading) {

        return (
            <div className="dashboard-loading">
                Loading Dashboard...
            </div>
        );

    }

    return (

        <div className="dashboard">

            <h1 className="dashboard-title">
                📊 Food Delivery Analytics Dashboard
            </h1>

            {/* KPI Cards */}

            <div className="dashboard-cards">

                <div className="card">
                    <h3>🍔 Food Items</h3>
                    <h1>{dashboardData.totalFoods}</h1>
                </div>

                <div className="card">
                    <h3>👥 Users</h3>
                    <h1>{dashboardData.totalUsers}</h1>
                </div>

                <div className="card">
                    <h3>📦 Orders</h3>
                    <h1>{dashboardData.totalOrders}</h1>
                </div>

                <div className="card">
                    <h3>💰 Revenue</h3>
                    <h1>
                        ₹{dashboardData.totalRevenue.toLocaleString()}
                    </h1>
                </div>

            </div>

            {/* Charts */}

            <div className="charts-container">

                <RevenueChart
                    data={dashboardData.monthlyRevenue}
                />

                <OrderStatusChart
                    data={dashboardData.orderStatus}
                />

            </div>

            {/* Bottom Section */}

            <div className="bottom-section">

                <TopFoods
                    data={dashboardData.topFoods}
                />

                <LatestUsers
                    data={dashboardData.latestUsers}
                />

            </div>

            {/* Recent Orders */}

            <div className="recent-orders">

                <h2>📋 Recent Orders</h2>

                <table>

                    <thead>

                        <tr>

                            <th>Customer</th>

                            <th>Total</th>

                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {dashboardData.recentOrders.length > 0 ? (

                            dashboardData.recentOrders.map((order) => (

                                <tr key={order._id}>

                                    <td>

                                        {order.userData
                                            ? `${order.userData.firstName} ${order.userData.lastName}`
                                            : "Unknown User"}

                                    </td>

                                    <td>

                                        ₹{order.amount.toLocaleString()}

                                    </td>

                                    <td>

                                        <span
                                            className={
                                                order.status === "Delivered"
                                                    ? "status delivered"
                                                    : order.status === "Out for Delivery"
                                                        ? "status delivery"
                                                        : "status processing"
                                            }
                                        >

                                            {order.status}

                                        </span>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan="3"
                                    style={{
                                        textAlign: "center",
                                        padding: "20px",
                                    }}
                                >
                                    No Orders Found
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );

};

export default Dashboard;