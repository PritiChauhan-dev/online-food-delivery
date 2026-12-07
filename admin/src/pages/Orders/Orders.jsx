import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./Orders.css";

const Orders = () => {

    const url = "http://localhost:4000";

    const [orders, setOrders] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const fetchOrders = async () => {

        try {

            const response = await axios.get(`${url}/api/order/list`);

            if (response.data.success) {

                setOrders(response.data.data);

            } else {

                toast.error("Unable to load orders");

            }

        } catch (error) {

            console.log(error);

            toast.error("Server Error");

        }

    };

    const statusHandler = async (event, orderId) => {

        try {

            const response = await axios.post(
                `${url}/api/order/status`,
                {
                    id: orderId,
                    status: event.target.value,
                }
            );

            if (response.data.success) {

                toast.success("Order Updated");

                fetchOrders();

            } else {

                toast.error(response.data.message);

            }

        } catch (error) {

            console.log(error);

            toast.error("Update Failed");

        }

    };

    useEffect(() => {

        fetchOrders();

    }, []);

    const filteredOrders = orders.filter((order) => {

        const customer = `${order.userData?.firstName || ""} ${order.userData?.lastName || ""}`.toLowerCase();

        const searchMatch = customer.includes(search.toLowerCase());

        const statusMatch =
            filter === "All"
                ? true
                : order.status === filter;

        return searchMatch && statusMatch;

    });
    const downloadInvoice = async (orderId) => {

        try {

            const adminToken = localStorage.getItem("adminToken");

            const response = await axios.get(
                `${url}/api/invoice/${orderId}`,
                {
                    responseType: "blob",
                    headers: {
                        token: adminToken,
                    },
                }
            );

            const pdfBlob = new Blob(
                [response.data],
                {
                    type: "application/pdf",
                }
            );

            const downloadUrl = window.URL.createObjectURL(pdfBlob);

            const link = document.createElement("a");

            link.href = downloadUrl;
            link.download = `Invoice-${orderId}.pdf`;

            document.body.appendChild(link);

            link.click();

            document.body.removeChild(link);

            window.URL.revokeObjectURL(downloadUrl);

            toast.success("Invoice Downloaded Successfully");

        } catch (error) {

            console.log(error);

            toast.error("Unable to download invoice");

        }

    };

    return (

        <div className="orders">

            <h1>📦 Orders Management</h1>

            {/* Statistics */}

            <div className="order-stats">

                <div className="stat-card">
                    <h3>Total Orders</h3>
                    <h1>{orders.length}</h1>
                </div>

                <div className="stat-card">
                    <h3>Processing</h3>
                    <h1>
                        {
                            orders.filter(
                                (o) => o.status === "Food Processing"
                            ).length
                        }
                    </h1>
                </div>

                <div className="stat-card">
                    <h3>Out for Delivery</h3>
                    <h1>
                        {
                            orders.filter(
                                (o) => o.status === "Out for Delivery"
                            ).length
                        }
                    </h1>
                </div>

                <div className="stat-card">
                    <h3>Delivered</h3>
                    <h1>
                        {
                            orders.filter(
                                (o) => o.status === "Delivered"
                            ).length
                        }
                    </h1>
                </div>

            </div>

            {/* Search & Filter */}

            <div className="orders-top">

                <input
                    type="text"
                    placeholder="🔍 Search Customer..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="All">All</option>
                    <option value="Food Processing">Food Processing</option>
                    <option value="Out for Delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                </select>

            </div>

            {/* Orders */}

            {

                filteredOrders.length === 0 ? (

                    <h2 style={{ textAlign: "center", marginTop: "30px" }}>
                        No Orders Found
                    </h2>

                ) : (

                    filteredOrders.map((order) => (

                        <div
                            className="order-card"
                            key={order._id}
                        >

                            <div className="order-left">

                                <h3>
                                    👤 {order.userData?.firstName}{" "}
                                    {order.userData?.lastName}
                                </h3>

                                <p>
                                    <b>Order ID:</b> {order._id}
                                </p>

                                <p>
                                    📧 {order.userData?.email}
                                </p>

                                <p>
                                    📞 {order.userData?.phone}
                                </p>

                                <p>
                                    📍{" "}
                                    {order.userData?.street},{" "}
                                    {order.userData?.city},{" "}
                                    {order.userData?.state},{" "}
                                    {order.userData?.zipcode}
                                </p>

                                <h4>🍔 Ordered Items</h4>

                                {

                                    order.items?.map((item, index) => (

                                        <p key={index}>
                                            • {item.name} × {item.quantity}
                                        </p>

                                    ))

                                }

                            </div>

                            <div className="order-right">

                                <h2>
                                    ₹{order.amount}
                                </h2>

                                <p>
                                    Payment :
                                    {" "}
                                    {
                                        order.payment
                                            ? "✅ Paid"
                                            : "❌ Pending"
                                    }
                                </p>

                                <p>
                                    {
                                        new Date(
                                            order.createdAt
                                        ).toLocaleDateString()
                                    }
                                </p>

                                <span
                                    className={`status ${order.status
                                        .replaceAll(" ", "")
                                        .toLowerCase()}`}
                                >
                                    {order.status}
                                </span>

                                <select
                                    value={order.status}
                                    onChange={(event) =>
                                        statusHandler(
                                            event,
                                            order._id
                                        )
                                    }
                                >
                                    <option value="Food Processing">
                                        Food Processing
                                    </option>

                                    <option value="Out for Delivery">
                                        Out for Delivery
                                    </option>

                                    <option value="Delivered">
                                        Delivered
                                    </option>

                                    <option value="Cancelled">
                                        Cancelled
                                    </option>
                                </select>

                                <button
                                    className="invoice-btn"
                                    onClick={() => downloadInvoice(order._id)}
                                >
                                    📄 Download Invoice
                                </button>
                            </div>

                        </div>

                    ))

                )

            }

        </div>

    );

};

export default Orders;