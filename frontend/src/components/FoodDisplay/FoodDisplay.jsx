import { useEffect, useState } from "react";
import axios from "axios";
import FoodItem from "../FoodItem/FoodItem";
import "./FoodDisplay.css";

const FoodDisplay = ({ category, search }) => {

    const url = "http://localhost:4000";

    const [foodList, setFoodList] = useState([]);

    const fetchFoodList = async () => {

        try {

            const response = await axios.get(`${url}/api/food/list`);

            if (response.data.success) {
                setFoodList(response.data.data);
            }

        } catch (error) {
            console.log(error);
        }

    };

    useEffect(() => {
        fetchFoodList();
    }, []);

    const filteredFood = foodList.filter((item) => {

        const matchCategory =
            category === "All" || item.category === category;

        const matchSearch =
            item.name.toLowerCase().includes(search.toLowerCase()) ||
            item.description.toLowerCase().includes(search.toLowerCase()) ||
            item.category.toLowerCase().includes(search.toLowerCase());

        return matchCategory && matchSearch;

    });

    return (

        <div className="food-display" id="food-display">

            <h2>Top Dishes Near You</h2>

            <div className="food-display-list">

                {filteredFood.length > 0 ? (

                    filteredFood.map((item) => (

                        <FoodItem
                            key={item._id}
                            id={item._id}
                            name={item.name}
                            description={item.description}
                            price={item.price}
                            image={item.image}
                        />

                    ))

                ) : (

                    <div
                        style={{
                            width: "100%",
                            textAlign: "center",
                            padding: "50px",
                            color: "#777",
                            fontSize: "22px"
                        }}
                    >
                        😔 No food found.
                    </div>

                )}

            </div>

        </div>

    );

};

export default FoodDisplay;