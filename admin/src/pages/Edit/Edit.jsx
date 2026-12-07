import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "./Edit.css";

const Edit = () => {

    const url = "http://localhost:4000";

    const { id } = useParams();

    const navigate = useNavigate();

    const [image, setImage] = useState(null);

    const [preview, setPreview] = useState("");

    const [data, setData] = useState({
        name: "",
        description: "",
        category: "Salad",
        price: "",
    });

    const fetchFood = async () => {

        try {

            const response = await axios.get(`${url}/api/food/${id}`);

            if (response.data.success) {

                const food = response.data.data;

                setData({
                    name: food.name,
                    description: food.description,
                    category: food.category,
                    price: food.price,
                });

                setPreview(`${url}/images/${food.image}`);

            }

        } catch (error) {

            console.log(error);

            toast.error("Unable to load food");

        }

    };

    useEffect(() => {

        fetchFood();

    }, []);

    const onChangeHandler = (event) => {

        const { name, value } = event.target;

        setData((prev) => ({
            ...prev,
            [name]: value,
        }));

    };

    const updateFood = async (event) => {

        event.preventDefault();

        const formData = new FormData();

        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("category", data.category);
        formData.append("price", data.price);

        if (image) {
            formData.append("image", image);
        }

        try {

            const response = await axios.put(
                `${url}/api/food/update/${id}`,
                formData
            );

            if (response.data.success) {

                toast.success(response.data.message);

                navigate("/list");

            } else {

                toast.error(response.data.message);

            }

        } catch (error) {

            console.log(error);

            toast.error("Update Failed");

        }

    };

    return (

        <div className="edit">

            <h2>Edit Food</h2>

            <form onSubmit={updateFood}>

                <div className="flex-col">

                    <p>Image</p>

                    <img
                        src={
                            image
                                ? URL.createObjectURL(image)
                                : preview
                        }
                        alt=""
                        className="preview-image"
                    />

                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                            setImage(e.target.files[0])
                        }
                    />

                </div>

                <div className="flex-col">

                    <p>Food Name</p>

                    <input
                        type="text"
                        name="name"
                        value={data.name}
                        onChange={onChangeHandler}
                        required
                    />

                </div>

                <div className="flex-col">

                    <p>Description</p>

                    <textarea
                        rows="6"
                        name="description"
                        value={data.description}
                        onChange={onChangeHandler}
                        required
                    />

                </div>

                <div className="edit-row">

                    <div className="flex-col">

                        <p>Category</p>

                        <select
                            name="category"
                            value={data.category}
                            onChange={onChangeHandler}
                        >
                            <option>Salad</option>
                            <option>Rolls</option>
                            <option>Desserts</option>
                            <option>Sandwich</option>
                            <option>Cake</option>
                            <option>Pure Veg</option>
                            <option>Pasta</option>
                            <option>Noodles</option>
                        </select>

                    </div>

                    <div className="flex-col">

                        <p>Price</p>

                        <input
                            type="number"
                            name="price"
                            value={data.price}
                            onChange={onChangeHandler}
                            required
                        />

                    </div>

                </div>

                <button className="update-btn">

                    Update Food

                </button>

            </form>

        </div>

    );

};

export default Edit;