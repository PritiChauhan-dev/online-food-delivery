import { useContext, useState } from "react";
import axios from "axios";
import { StoreContext } from "../../context/StoreContext";
import { Link } from "react-router-dom";
import "./Cart.css";

const Cart = () => {

    const {
        cartItems,
        foodList,
        removeFromCart,
        url,
    } = useContext(StoreContext);

    const [couponCode, setCouponCode] = useState("");
    const [discount, setDiscount] = useState(0);

    const totalAmount = foodList.reduce((total, item) => {
        if (cartItems[item._id]) {
            return total + item.price * cartItems[item._id];
        }
        return total;
    }, 0);

    const deliveryFee = totalAmount > 0 ? 50 : 0;

    const finalTotal = totalAmount + deliveryFee - discount;

    const applyCoupon = async () => {

        if (!couponCode.trim()) {
            alert("Please enter a coupon code");
            return;
        }

        try {

            const response = await axios.post(
                `${url}/api/coupon/apply`,
                {
                    code: couponCode,
                    total: totalAmount,
                }
            );

            if (response.data.success) {

                setDiscount(response.data.discount);

                alert("Coupon Applied Successfully 🎉");

            } else {

                setDiscount(0);

                alert(response.data.message);

            }

        } catch (error) {

            console.log(error);

            alert("Something went wrong");

        }

    };

    return (

        <div className="cart">

            <h1>Your Cart</h1>

            {Object.keys(cartItems).length === 0 ? (

                <h2>Your Cart is Empty 🛒</h2>

            ) : (

                <>

                    <div className="cart-items">

                        <div className="cart-items-title">

                            <p>Image</p>
                            <p>Name</p>
                            <p>Price</p>
                            <p>Quantity</p>
                            <p>Total</p>
                            <p>Remove</p>

                        </div>

                        <hr />

                        {foodList.map((item) => {

                            if (cartItems[item._id]) {

                                return (

                                    <div key={item._id}>

                                        <div className="cart-items-item">

                                            <img
                                                src={`${url}/images/${item.image}`}
                                                alt={item.name}
                                            />

                                            <p>{item.name}</p>

                                            <p>₹{item.price}</p>

                                            <p>{cartItems[item._id]}</p>

                                            <p>
                                                ₹
                                                {item.price *
                                                    cartItems[item._id]}
                                            </p>

                                            <p
                                                className="cross"
                                                onClick={() =>
                                                    removeFromCart(item._id)
                                                }
                                            >
                                                ❌
                                            </p>

                                        </div>

                                        <hr />

                                    </div>

                                );

                            }

                            return null;

                        })}

                    </div>

                    <div className="cart-bottom">

                        <div className="cart-total">

                            <h2>Cart Totals</h2>

                            {/* Coupon */}

                            <div
                                style={{
                                    display: "flex",
                                    gap: "10px",
                                    marginBottom: "20px",
                                }}
                            >

                                <input
                                    type="text"
                                    placeholder="Enter Coupon Code"
                                    value={couponCode}
                                    onChange={(e) =>
                                        setCouponCode(e.target.value)
                                    }
                                    style={{
                                        flex: 1,
                                        padding: "12px",
                                        borderRadius: "8px",
                                        border: "1px solid #ccc",
                                    }}
                                />

                                <button
                                    onClick={applyCoupon}
                                >
                                    Apply
                                </button>

                            </div>

                            <div>

                                <div className="cart-total-details">

                                    <p>Subtotal</p>

                                    <p>₹{totalAmount}</p>

                                </div>

                                <hr />

                                <div className="cart-total-details">

                                    <p>Delivery Fee</p>

                                    <p>₹{deliveryFee}</p>

                                </div>

                                <hr />

                                <div className="cart-total-details">

                                    <p>Discount</p>

                                    <p style={{ color: "green" }}>
                                        - ₹{discount}
                                    </p>

                                </div>

                                <hr />

                                <div className="cart-total-details">

                                    <b>Total</b>

                                    <b>₹{finalTotal}</b>

                                </div>

                            </div>

                            <Link to="/order">

                                <button>
                                    PROCEED TO CHECKOUT
                                </button>

                            </Link>

                        </div>

                    </div>

                </>

            )}

        </div>

    );

};

export default Cart;