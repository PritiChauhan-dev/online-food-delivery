import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { FaTrash } from "react-icons/fa";
import "./Users.css";

const Users = () => {

    const url = "http://localhost:4000";

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");

    // ================= Fetch Users =================

    const fetchUsers = async () => {

        try {

            const response = await axios.get(`${url}/api/user/list`);

            if (response.data.success) {
                setUsers(response.data.data);
            }

        } catch (error) {

            console.log(error);
            toast.error("Unable to load users");

        }

    };

    // ================= Delete User =================

    const deleteUser = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) return;

        try {

            const response = await axios.post(
                `${url}/api/user/delete`,
                { id }
            );

            if (response.data.success) {

                toast.success(response.data.message);

                fetchUsers();

            } else {

                toast.error(response.data.message);

            }

        } catch (error) {

            console.log(error);

            toast.error("Delete Failed");

        }

    };

    useEffect(() => {

        fetchUsers();

    }, []);

    const filteredUsers = users.filter((user) => {

        const name = user.name || "";
        const email = user.email || "";

        return (
            name.toLowerCase().includes(search.toLowerCase()) ||
            email.toLowerCase().includes(search.toLowerCase())
        );

    });

    return (

        <div className="users">

            <h1>👥 Customer Management</h1>

            <div className="users-top">

                <input
                    type="text"
                    placeholder="🔍 Search Customer..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <div className="total-users">
                    Total Users : {users.length}
                </div>

            </div>

            <table>

                <thead>

                    <tr>

                        <th>#</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Joined</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        filteredUsers.length > 0 ? (

                            filteredUsers.map((user, index) => (

                                <tr key={user._id}>

                                    <td>{index + 1}</td>

                                    <td>{user.name}</td>

                                    <td>{user.email}</td>

                                    <td>
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </td>

                                    <td>

                                        <button
                                            className="delete-user-btn"
                                            onClick={() => deleteUser(user._id)}
                                        >
                                            <FaTrash />
                                        </button>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan="5"
                                    style={{
                                        textAlign: "center",
                                        padding: "20px",
                                    }}
                                >
                                    No Users Found
                                </td>

                            </tr>

                        )

                    }

                </tbody>

            </table>

        </div>

    );

};

export default Users;