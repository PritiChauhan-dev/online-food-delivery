import { useState } from "react";
import axios from "axios";
import "./Add.css";

const Add = () => {

    const url = "http://localhost:4000";

    const [data, setData] = useState({
        name: "",
        description: "",
        category: "Salad",
        price: "",
        stock: 100,
        discount: 0,
        featured: false,
        available: true,
        image: null,
    });

    const onChangeHandler = (event) => {

        const { name, value } = event.target;

        setData((prev) => ({
            ...prev,
            [name]: value,
        }));

    };

    const onSubmitHandler = async (event) => {

        event.preventDefault();

        const formData = new FormData();

        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("category", data.category);
        formData.append("price", data.price);
        formData.append("stock", data.stock);
        formData.append("discount", data.discount);
        formData.append("featured", data.featured);
        formData.append("available", data.available);
        formData.append("image", data.image);

        try {

            const response = await axios.post(
                `${url}/api/food/add`,
                formData
            );

            if (response.data.success) {

                alert(response.data.message);

                setData({
                    name: "",
                    description: "",
                    category: "Salad",
                    price: "",
                    stock: 100,
                    discount: 0,
                    featured: false,
                    available: true,
                    image: null,
                });

                document.getElementById("image").value = "";

            } else {

                alert(response.data.message);

            }

        } catch (error) {

            console.log(error);

            alert("Something went wrong");

        }

    };

    return (

        <div className="add">

            <h2>Add Food Item</h2>

            <form onSubmit={onSubmitHandler}>

                <div className="flex-col">

                    <p>Upload Image</p>

                    <input
                        id="image"
                        type="file"
                        accept="image/*"
                        required
                        onChange={(e) =>
                            setData((prev) => ({
                                ...prev,
                                image: e.target.files[0],
                            }))
                        }
                    />

                </div>

                <div className="flex-col">

                    <p>Product Name</p>

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter product name"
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
                        placeholder="Write description"
                        value={data.description}
                        onChange={onChangeHandler}
                        required
                    />

                </div>

                <div className="add-category-price">

                    <div className="add-category flex-col">

                        <p>Category</p>

                        <select
                            name="category"
                            value={data.category}
                            onChange={onChangeHandler}
                        >

                            <option value="Salad">Salad</option>
                            <option value="Rolls">Rolls</option>
                            <option value="Desserts">Desserts</option>
                            <option value="Sandwich">Sandwich</option>
                            <option value="Cake">Cake</option>
                            <option value="Pure Veg">Pure Veg</option>
                            <option value="Pasta">Pasta</option>
                            <option value="Noodles">Noodles</option>

                        </select>

                    </div>

                    <div className="add-price flex-col">

                        <p>Price</p>

                        <input
                            type="number"
                            name="price"
                            placeholder="₹100"
                            value={data.price}
                            onChange={onChangeHandler}
                            required
                        />

                    </div>

                </div>

                <div className="add-category-price">

                    <div className="flex-col">

                        <p>Stock</p>

                        <input
                            type="number"
                            name="stock"
                            value={data.stock}
                            onChange={onChangeHandler}
                        />

                    </div>

                    <div className="flex-col">

                        <p>Discount (%)</p>

                        <input
                            type="number"
                            name="discount"
                            value={data.discount}
                            onChange={onChangeHandler}
                        />

                    </div>

                </div>

                <div className="add-category-price">

                    <div className="flex-col">

                        <p>Available</p>

                        <select
                            value={data.available}
                            onChange={(e) =>
                                setData({
                                    ...data,
                                    available: e.target.value === "true",
                                })
                            }
                        >

                            <option value="true">
                                Yes
                            </option>

                            <option value="false">
                                No
                            </option>

                        </select>

                    </div>

                    <div className="flex-col">

                        <p>Featured</p>

                        <select
                            value={data.featured}
                            onChange={(e) =>
                                setData({
                                    ...data,
                                    featured: e.target.value === "true",
                                })
                            }
                        >

                            <option value="false">
                                No
                            </option>

                            <option value="true">
                                Yes
                            </option>

                        </select>

                    </div>

                </div>

                <button
                    type="submit"
                    className="add-btn"
                >
                    ADD FOOD
                </button>

            </form>

        </div>

    );

};

export default Add;