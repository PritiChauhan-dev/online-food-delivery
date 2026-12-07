import "./TopFoods.css";

const TopFoods = ({ data }) => {

    return (

        <div className="top-foods">

            <h3>🏆 Top Selling Foods</h3>

            {data.length > 0 ? (

                data.map((food, index) => (

                    <div
                        className="food-item"
                        key={index}
                    >

                        <span>{food.name}</span>

                        <span>{food.orders} Orders</span>

                    </div>

                ))

            ) : (

                <p>No sales yet.</p>

            )}

        </div>

    );

};

export default TopFoods;