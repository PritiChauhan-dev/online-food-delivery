import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { StoreContext } from "../../context/StoreContext";
import "./MyOrders.css";

const MyOrders = () => {

    const { url, token } = useContext(StoreContext);

    const [orders, setOrders] = useState([]);

    const fetchOrders = async () => {
        try {

            const response = await axios.post(
                `${url}/api/order/userorders`,
                {},
                {
                    headers: {
                        token: token,
                    },
                }
            );

            if (response.data.success) {
                setOrders(response.data.data);
            } else {
                alert(response.data.message);
            }

        } catch (error) {
            console.log(error);
            alert("Unable to fetch orders");
        }
    };

    useEffect(() => {
        if (token) {
            fetchOrders();
        }
    }, [token]);

    return (
        <div className="my-orders">

            <h2>My Orders</h2>

            {orders.length === 0 ? (
                <h3>No Orders Found</h3>
            ) : (
                orders.map((order) => (
                    <div className="my-orders-order" key={order._id}>

                        <div className="my-orders-items">
                            {order.items.map((item, index) => (
                                <p key={index}>
                                    {item.name} x {item.quantity}
                                </p>
                            ))}
                        </div>

                        <p>
                            <strong>Total:</strong> ₹{order.amount}
                        </p>

                        <p>
                            <strong>Items:</strong> {order.items.length}
                        </p>

                        <p>
                            <strong>Status:</strong> {order.status}
                        </p>

                    </div>
                ))
            )}

        </div>
    );
};

export default MyOrders;