import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "./List.css";

const List = () => {

    const url = "http://localhost:4000";

    const navigate = useNavigate();

    const [list, setList] = useState([]);
    const [search, setSearch] = useState("");

    const fetchList = async () => {

        try {

            const response = await axios.get(`${url}/api/food/list`);

            if (response.data.success) {

                setList(response.data.data);

            }

        } catch (error) {

            console.log(error);
            toast.error("Unable to fetch food list");

        }

    };

    const removeFood = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this food item?"
        );

        if (!confirmDelete) return;

        try {

            const response = await axios.post(
                `${url}/api/food/remove`,
                { id }
            );

            if (response.data.success) {

                toast.success(response.data.message);

                fetchList();

            } else {

                toast.error(response.data.message);

            }

        } catch (error) {

            console.log(error);

            toast.error("Server Error");

        }

    };

    useEffect(() => {

        fetchList();

    }, []);

    const filteredList = list.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="list">

            <div className="list-header">

                <h2>🍔 Food List</h2>

                <span>
                    Total Foods : {filteredList.length}
                </span>

            </div>

            <div className="search-box">

                <input
                    type="text"
                    placeholder="🔍 Search Food..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                />

            </div>

            <table>

                <thead>

                    <tr>

                        <th>Image</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {filteredList.length > 0 ? (

                        filteredList.map((item) => (

                            <tr key={item._id}>

                                <td>

                                    <img
                                        src={`${url}/images/${item.image}`}
                                        alt={item.name}
                                    />

                                </td>

                                <td>{item.name}</td>

                                <td>{item.category}</td>

                                <td>₹{item.price}</td>

                                <td className="action-buttons">

                                    <button
                                        className="edit-btn"
                                        onClick={() =>
                                            navigate(`/edit/${item._id}`)
                                        }
                                    >
                                        ✏ Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() =>
                                            removeFood(item._id)
                                        }
                                    >
                                        🗑 Delete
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
                                    padding: "25px",
                                }}
                            >
                                No Food Found 🍔
                            </td>

                        </tr>

                    )}

                </tbody>

            </table>

        </div>

    );

};

export default List;