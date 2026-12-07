import { useEffect, useState } from "react";
import axios from "axios";
import "./Coupon.css";

const url = "http://localhost:4000";

const Coupon = () => {

    const [data, setData] = useState({
        code: "",
        discount: "",
        discountType: "percentage",
        minOrder: "",
        expiryDate: "",
    });

    const [coupons, setCoupons] = useState([]);

    const changeHandler = (e) => {

        setData({
            ...data,
            [e.target.name]: e.target.value,
        });

    };

    const fetchCoupons = async () => {

        const response = await axios.get(`${url}/api/coupon/list`);

        if (response.data.success) {
            setCoupons(response.data.coupons);
        }

    };

    useEffect(() => {
        fetchCoupons();
    }, []);

    const submitHandler = async (e) => {

        e.preventDefault();

        const response = await axios.post(
            `${url}/api/coupon/add`,
            data
        );

        if (response.data.success) {

            alert(response.data.message);

            setData({
                code: "",
                discount: "",
                discountType: "percentage",
                minOrder: "",
                expiryDate: "",
            });

            fetchCoupons();

        } else {

            alert(response.data.message);

        }

    };

    const deleteCoupon = async (id) => {

        await axios.delete(`${url}/api/coupon/delete/${id}`);

        fetchCoupons();

    };

    const toggleCoupon = async (id) => {

        await axios.put(`${url}/api/coupon/toggle/${id}`);

        fetchCoupons();

    };

    return (

        <div className="coupon">

            <h2>Coupon Management</h2>

            <form
                className="coupon-form"
                onSubmit={submitHandler}
            >

                <input
                    type="text"
                    name="code"
                    placeholder="Coupon Code"
                    value={data.code}
                    onChange={changeHandler}
                    required
                />

                <input
                    type="number"
                    name="discount"
                    placeholder="Discount"
                    value={data.discount}
                    onChange={changeHandler}
                    required
                />

                <select
                    name="discountType"
                    value={data.discountType}
                    onChange={changeHandler}
                >
                    <option value="percentage">
                        Percentage
                    </option>

                    <option value="fixed">
                        Fixed
                    </option>
                </select>

                <input
                    type="number"
                    name="minOrder"
                    placeholder="Minimum Order"
                    value={data.minOrder}
                    onChange={changeHandler}
                />

                <input
                    type="date"
                    name="expiryDate"
                    value={data.expiryDate}
                    onChange={changeHandler}
                    required
                />

                <button type="submit">
                    Add Coupon
                </button>

            </form>

            <div className="coupon-list">

                {coupons.map((item) => (

                    <div
                        key={item._id}
                        className="coupon-card"
                    >

                        <h3>{item.code}</h3>

                        <p>
                            Discount :
                            {" "}
                            {item.discount}
                            {item.discountType === "percentage"
                                ? "%"
                                : "₹"}
                        </p>

                        <p>
                            Min Order : ₹{item.minOrder}
                        </p>

                        <p>
                            Status :
                            {" "}
                            {item.active
                                ? "Active"
                                : "Inactive"}
                        </p>

                        <button
                            onClick={() =>
                                toggleCoupon(item._id)
                            }
                        >
                            Toggle
                        </button>

                        <button
                            onClick={() =>
                                deleteCoupon(item._id)
                            }
                        >
                            Delete
                        </button>

                    </div>

                ))}

            </div>

        </div>

    );

};

export default Coupon;