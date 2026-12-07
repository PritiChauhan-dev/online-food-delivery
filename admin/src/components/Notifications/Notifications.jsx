import { useEffect, useState } from "react";
import axios from "axios";
import "./Notifications.css";

const Notifications = () => {

    const url = "http://localhost:4000";

    const [notifications, setNotifications] = useState([]);

    const fetchNotifications = async () => {

        try {

            const response = await axios.get(
                `${url}/api/notification/list`
            );

            if (response.data.success) {
                setNotifications(response.data.notifications);
            }

        } catch (error) {

            console.log(error);

        }

    };

    const markRead = async (id) => {

        await axios.post(
            `${url}/api/notification/read`,
            {
                id,
            }
        );

        fetchNotifications();

    };

    const deleteNotification = async (id) => {

        await axios.post(
            `${url}/api/notification/delete`,
            {
                id,
            }
        );

        fetchNotifications();

    };

    useEffect(() => {

        fetchNotifications();

        const interval = setInterval(fetchNotifications, 5000);

        return () => clearInterval(interval);

    }, []);

    const unread = notifications.filter(
        (n) => !n.read
    ).length;

    return (

        <div className="notifications">

            <div className="notification-header">

                <h2>
                    🔔 Notifications
                </h2>

                <span className="badge">
                    {unread}
                </span>

            </div>

            {

                notifications.length === 0 ?

                    <p>No Notifications</p>

                    :

                    notifications.map((item) => (

                        <div
                            className={`notification-card ${item.read ? "read" : ""}`}
                            key={item._id}
                        >

                            <h4>{item.title}</h4>

                            <p>{item.message}</p>

                            <small>
                                {new Date(item.createdAt).toLocaleString()}
                            </small>

                            <div className="buttons">

                                {
                                    !item.read &&
                                    <button
                                        onClick={() => markRead(item._id)}
                                    >
                                        Mark Read
                                    </button>
                                }

                                <button
                                    className="delete"
                                    onClick={() => deleteNotification(item._id)}
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    ))

            }

        </div>

    );

};

export default Notifications;