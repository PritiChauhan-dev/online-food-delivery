import { useState, useContext } from "react";
import axios from "axios";
import { StoreContext } from "../../context/StoreContext";
import "./LoginPopup.css";

const LoginPopup = ({ setShowLogin }) => {

    const url = "http://localhost:4000";

    const {
        setToken,
        loadCartData,
    } = useContext(StoreContext);

    const [currState, setCurrState] = useState("Login");

    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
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

        let newUrl = "";

        if (currState === "Login") {
            newUrl = `${url}/api/user/login`;
        } else {
            newUrl = `${url}/api/user/register`;
        }

        try {

            const response = await axios.post(newUrl, data);

            if (response.data.success) {

                const token = response.data.token;

                // Save Token
                localStorage.setItem("token", token);

                setToken(token);

                // Load User Cart
                await loadCartData(token);

                alert(`${currState} Successful 🎉`);

                setShowLogin(false);

            } else {

                alert(response.data.message);

            }

        } catch (error) {

            console.log(error);

            alert("Server Error");

        }

    };

    return (
        <div className="login-popup">

            <form
                className="login-popup-container"
                onSubmit={onSubmitHandler}
            >

                <div className="login-popup-title">

                    <h2>{currState}</h2>

                    <span
                        className="close"
                        onClick={() => setShowLogin(false)}
                    >
                        ✖
                    </span>

                </div>

                <div className="login-popup-inputs">

                    {currState === "Sign Up" && (

                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={data.name}
                            onChange={onChangeHandler}
                            required
                        />

                    )}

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

                </div>

                <button type="submit">
                    {currState === "Sign Up"
                        ? "Create Account"
                        : "Login"}
                </button>

                {currState === "Login" ? (

                    <p>
                        Create a new account?{" "}
                        <span
                            onClick={() => setCurrState("Sign Up")}
                        >
                            Click Here
                        </span>
                    </p>

                ) : (

                    <p>
                        Already have an account?{" "}
                        <span
                            onClick={() => setCurrState("Login")}
                        >
                            Login Here
                        </span>
                    </p>

                )}

            </form>

        </div>
    );
};

export default LoginPopup;