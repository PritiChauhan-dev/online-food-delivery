import { useContext, useState } from "react";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./PlaceOrder.css";

const PlaceOrder = () => {

    const {
        getTotalCartAmount,
        cartItems,
        foodList,
        url,
        token,
        clearCart,
    } = useContext(StoreContext);

    const navigate = useNavigate();

    const deliveryFee = getTotalCartAmount() === 0 ? 0 : 50;
    const total = getTotalCartAmount() + deliveryFee;

    const [data, setData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        street: "",
        city: "",
        state: "",
        zipcode: "",
        country: "",
        phone: "",
    });

    const onChangeHandler = (event) => {

        const { name, value } = event.target;

        setData((prev) => ({
            ...prev,
            [name]: value,
        }));

    };

    const placeOrder = async (event) => {

        event.preventDefault();

        if (!token) {
            alert("Please Login First");
            navigate("/");
            return;
        }

        const orderItems = [];

        foodList.forEach((item) => {

            if (cartItems[item._id] > 0) {

                orderItems.push({
                    _id: item._id,
                    name: item.name,
                    price: item.price,
                    image: item.image,
                    quantity: cartItems[item._id],
                });

            }

        });

        if (orderItems.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        const orderData = {
            userData: data,
            items: orderItems,
            amount: total,
        };

        try {

            const response = await axios.post(
                `${url}/api/order/place`,
                orderData,
                {
                    headers: {
                        token: token,
                    },
                }
            );

            if (response.data.success) {

                alert("🎉 Order Placed Successfully");

                clearCart();

                navigate("/myorders");

            } else {

                alert(response.data.message);

            }

        } catch (error) {

            console.log(error);

            if (error.response) {

                alert(error.response.data.message);

            } else {

                alert("Server Error");

            }

        }

    };

    return (

        <form className="place-order" onSubmit={placeOrder}>

            <div className="place-order-left">

                <h2 className="title">
                    Delivery Information
                </h2>

                <div className="multi-fields">

                    <input
                        type="text"
                        name="firstName"
                        placeholder="First Name"
                        value={data.firstName}
                        onChange={onChangeHandler}
                        required
                    />

                    <input
                        type="text"
                        name="lastName"
                        placeholder="Last Name"
                        value={data.lastName}
                        onChange={onChangeHandler}
                        required
                    />

                </div>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={data.email}
                    onChange={onChangeHandler}
                    required
                />

                <input
                    type="text"
                    name="street"
                    placeholder="Street"
                    value={data.street}
                    onChange={onChangeHandler}
                    required
                />

                <div className="multi-fields">

                    <input
                        type="text"
                        name="city"
                        placeholder="City"
                        value={data.city}
                        onChange={onChangeHandler}
                        required
                    />

                    <input
                        type="text"
                        name="state"
                        placeholder="State"
                        value={data.state}
                        onChange={onChangeHandler}
                        required
                    />

                </div>

                <div className="multi-fields">

                    <input
                        type="text"
                        name="zipcode"
                        placeholder="Zip Code"
                        value={data.zipcode}
                        onChange={onChangeHandler}
                        required
                    />

                    <input
                        type="text"
                        name="country"
                        placeholder="Country"
                        value={data.country}
                        onChange={onChangeHandler}
                        required
                    />

                </div>

                <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={data.phone}
                    onChange={onChangeHandler}
                    required
                />

            </div>

            <div className="place-order-right">

                <div className="cart-total">

                    <h2>Cart Totals</h2>

                    <div className="cart-total-details">
                        <p>Subtotal</p>
                        <p>₹{getTotalCartAmount()}</p>
                    </div>

                    <hr />

                    <div className="cart-total-details">
                        <p>Delivery Fee</p>
                        <p>₹{deliveryFee}</p>
                    </div>

                    <hr />

                    <div className="cart-total-details">
                        <b>Total</b>
                        <b>₹{total}</b>
                    </div>

                    <button type="submit">
                        PLACE ORDER
                    </button>

                </div>

            </div>

        </form>

    );

};

export default PlaceOrder;