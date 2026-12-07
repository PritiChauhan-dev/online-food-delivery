import "./ExploreMenu.css";

const menuList = [
    "All",
    "Salad",
    "Rolls",
    "Desserts",
    "Sandwich",
    "Cake",
    "Pure Veg",
    "Pasta",
    "Noodles",
];

const ExploreMenu = ({ category, setCategory }) => {
    return (
        <div className="explore-menu" id="menu">
            <h2>Explore Our Menu</h2>

            <p>
                Choose from a variety of delicious dishes prepared with fresh
                ingredients.
            </p>

            <div className="explore-menu-list">
                {menuList.map((item) => (
                    <div
                        key={item}
                        className={`menu-item ${category === item ? "active" : ""
                            }`}
                        onClick={() =>
                            setCategory(category === item ? "All" : item)
                        }
                    >
                        {item}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ExploreMenu;