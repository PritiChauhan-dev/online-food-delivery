import { useState } from "react";
import axios from "axios";
import "./Login.css";

const Login = () => {

    const url = "http://localhost:4000";

    const [data, setData] = useState({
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

        try {

            const response = await axios.post(
                `${url}/api/admin/login`,
                data
            );

            if (response.data.success) {

                localStorage.setItem(
                    "adminToken",
                    response.data.token
                );

                window.location.reload();

            } else {

                alert(response.data.message);

            }

        } catch (error) {

            console.log(error);

            alert("Server Error");

        }

    };

    return (
        <div className="login">

            <form
                className="login-container"
                onSubmit={onSubmitHandler}
            >

                <h2>Admin Login</h2>

                <input
                    type="email"
                    name="email"
                    placeholder="Admin Email"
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

                <button type="submit">
                    Login
                </button>

            </form>

        </div>
    );
};

export default Login;