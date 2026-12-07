import { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import Review from "../../components/Review/Review";
import "./Product.css";

const Product = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const {
        foodList,
        cartItems,
        addToCart,
        removeFromCart,
        url,
    } = useContext(StoreContext);

    const product = foodList.find((item) => item._id === id);

    if (!product) {
        return (
            <div className="product-not-found">
                <h2>Product Not Found 😔</h2>
            </div>
        );
    }

    return (
        <div className="product-page">

            {/* Product Card */}

            <div className="product-container">

                {/* Left */}

                <div className="product-image">

                    <img
                        src={`${url}/images/${product.image}`}
                        alt={product.name}
                    />

                </div>

                {/* Right */}

                <div className="product-details">

                    <h1>{product.name}</h1>

                    <p className="product-category">
                        🍽 Category : {product.category}
                    </p>

                    <p className="product-description">
                        {product.description}
                    </p>

                    <h2 className="product-price">
                        ₹{product.price}
                    </h2>

                    {!cartItems[id] ? (

                        <button
                            className="cart-btn"
                            onClick={() => addToCart(id)}
                        >
                            🛒 Add To Cart
                        </button>

                    ) : (

                        <div className="quantity-box">

                            <button onClick={() => removeFromCart(id)}>
                                −
                            </button>

                            <span>{cartItems[id]}</span>

                            <button onClick={() => addToCart(id)}>
                                +
                            </button>

                        </div>

                    )}

                    <button
                        className="continue-btn"
                        onClick={() => navigate("/")}
                    >
                        ← Continue Shopping
                    </button>

                </div>

            </div>

            {/* Reviews */}

            <Review foodId={product._id} />

        </div>
    );
};

export default Product;