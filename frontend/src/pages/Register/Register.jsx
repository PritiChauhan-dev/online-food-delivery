import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./Register.css";

const Register = () => {

    const navigate = useNavigate();

    const [image, setImage] = useState(null);

    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
    });

    const onChangeHandler = (event) => {

        const { name, value } = event.target;

        setData((prev) => ({
            ...prev,
            [name]: value,
        }));

    };

    const onSubmitHandler = async (event) => {

        event.preventDefault();

        const formData = new FormData();

        Object.keys(data).forEach((key) => {
            formData.append(key, data[key]);
        });

        if (image) {
            formData.append("image", image);
        }

        try {

            const response = await axios.post(

                "http://localhost:4000/api/user/register",

                formData,

                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }

            );

            if (response.data.success) {

                alert("🎉 Registration Successful");

                navigate("/");

            } else {

                alert(response.data.message);

            }

        } catch (error) {

            console.log(error);

            alert("Server Error");

        }

    };
    return (

        <div className="register">

            <h1 className="register-title">
                Create Account
            </h1>

            <form
                className="register-container"
                onSubmit={onSubmitHandler}
            >

                <div className="profile-image">

                    <label htmlFor="image">

                        <img
                            src={
                                image
                                    ? URL.createObjectURL(image)
                                    : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                            }
                            alt="Profile"
                        />

                    </label>

                    <input
                        id="image"
                        type="file"
                        hidden
                        accept="image/*"
                        onChange={(e) => setImage(e.target.files[0])}
                    />

                </div>

                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={data.name}
                    onChange={onChangeHandler}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={data.email}
                    onChange={onChangeHandler}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={data.password}
                    onChange={onChangeHandler}
                    required
                />

                <input
                    type="text"
                    name="phone"
                    placeholder="Phone Number"
                    value={data.phone}
                    onChange={onChangeHandler}
                />

                <textarea
                    name="address"
                    placeholder="Address"
                    value={data.address}
                    onChange={onChangeHandler}
                />

                <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={data.city}
                    onChange={onChangeHandler}
                />

                <input
                    type="text"
                    name="state"
                    placeholder="State"
                    value={data.state}
                    onChange={onChangeHandler}
                />

                <input
                    type="text"
                    name="pincode"
                    placeholder="Pincode"
                    value={data.pincode}
                    onChange={onChangeHandler}
                />

                <button type="submit">
                    Create Account
                </button>

                <p>
                    Already have an account?{" "}
                    <Link to="/">Login</Link>
                </p>

            </form>

        </div>

    );

};

export default Register;