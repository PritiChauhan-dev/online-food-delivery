import { useState } from "react";
import axios from "axios";

const Add = () => {
    const [data, setData] = useState({
        name: "",
        description: "",
        price: "",
        category: "Salad",
        image: null,
    });

    // Handle input change
    const onChangeHandler = (event) => {
        const { name, value } = event.target;

        setData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // Handle form submit
    const onSubmitHandler = async (event) => {
        event.preventDefault();

        const formData = new FormData();

        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("price", Number(data.price));
        formData.append("category", data.category);
        formData.append("image", data.image);

        // For now, just display the data in the console
        console.log([...formData.entries()]);
    };

    return (
        <div className="add">
            <h2>Add Food Item</h2>

            <form onSubmit={onSubmitHandler}>
                <div>
                    <p>Upload Image</p>
                    <input
                        type="file"
                        onChange={(e) =>
                            setData((prevData) => ({
                                ...prevData,
                                image: e.target.files[0],
                            }))
                        }
                        required
                    />
                </div>

                <div>
                    <p>Product Name</p>
                    <input
                        type="text"
                        name="name"
                        value={data.name}
                        onChange={onChangeHandler}
                        placeholder="Enter product name"
                        required
                    />
                </div>

                <div>
                    <p>Product Description</p>
                    <textarea
                        name="description"
                        rows="5"
                        value={data.description}
                        onChange={onChangeHandler}
                        placeholder="Write description"
                        required
                    ></textarea>
                </div>

                <div>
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

                <div>
                    <p>Price</p>
                    <input
                        type="number"
                        name="price"
                        value={data.price}
                        onChange={onChangeHandler}
                        placeholder="Enter price"
                        required
                    />
                </div>

                <button type="submit">Add Food</button>
            </form>
        </div>
    );
};

export default Add;