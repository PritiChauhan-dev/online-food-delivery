import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import "./Wishlist.css";

const Wishlist = () => {

    const navigate = useNavigate();

    const {
        url,
        foodList,
        wishlistItems,
        removeFromWishlist,
        addToCart,
    } = useContext(StoreContext);

    const wishlistFoods = foodList.filter((item) =>
        wishlistItems.includes(item._id)
    );

    return (

        <div className="wishlist">

            <h1>❤️ My Wishlist</h1>

            {wishlistFoods.length === 0 ? (

                <div className="wishlist-empty">

                    <h2>Your wishlist is empty.</h2>

                    <button
                        onClick={() => navigate("/")}
                    >
                        Continue Shopping
                    </button>

                </div>

            ) : (

                <div className="wishlist-grid">

                    {wishlistFoods.map((item) => (

                        <div
                            key={item._id}
                            className="wishlist-card"
                        >

                            <img
                                src={`${url}/images/${item.image}`}
                                alt={item.name}
                            />

                            <h3>{item.name}</h3>

                            <p>{item.description}</p>

                            <h2>₹{item.price}</h2>

                            <div className="wishlist-buttons">

                                <button
                                    className="cart-btn"
                                    onClick={() =>
                                        addToCart(item._id)
                                    }
                                >
                                    Add To Cart
                                </button>

                                <button
                                    className="remove-btn"
                                    onClick={() =>
                                        removeFromWishlist(item._id)
                                    }
                                >
                                    Remove
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

};

export default Wishlist;