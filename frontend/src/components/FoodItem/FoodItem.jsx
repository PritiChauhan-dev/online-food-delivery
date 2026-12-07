import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import "./FoodItem.css";

const FoodItem = ({ id, name, description, price, image }) => {

    const navigate = useNavigate();

    const {
        url,
        cartItems,
        addToCart,
        removeFromCart,
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
    } = useContext(StoreContext);

    return (

        <div
            className="food-item"
            onClick={() => navigate(`/product/${id}`)}
        >

            <div className="food-item-img-container">

                <img
                    className="food-item-image"
                    src={`${url}/images/${image}`}
                    alt={name}
                />

                {/* ❤️ Wishlist */}

                <div
                    className="wishlist-btn"
                    onClick={(e) => {
                        e.stopPropagation();

                        if (wishlistItems.includes(id)) {
                            removeFromWishlist(id);
                        } else {
                            addToWishlist(id);
                        }
                    }}
                >
                    {wishlistItems.includes(id) ? (
                        <FaHeart />
                    ) : (
                        <FaRegHeart />
                    )}
                </div>

                {!cartItems[id] ? (

                    <button
                        className="add-btn"
                        onClick={(e) => {
                            e.stopPropagation();
                            addToCart(id);
                        }}
                    >
                        Add To Cart
                    </button>

                ) : (

                    <div
                        className="food-item-counter"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            className="counter-btn"
                            onClick={() => removeFromCart(id)}
                        >
                            −
                        </button>

                        <p>{cartItems[id]}</p>

                        <button
                            className="counter-btn"
                            onClick={() => addToCart(id)}
                        >
                            +
                        </button>

                    </div>

                )}

            </div>

            <div className="food-item-info">

                <h3>{name}</h3>

                <p>{description}</p>

                <h4>₹{price}</h4>

            </div>

        </div>

    );

};

export default FoodItem;