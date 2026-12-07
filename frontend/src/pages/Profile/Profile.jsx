import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { StoreContext } from "../../context/StoreContext";
import "./Profile.css";

const Profile = () => {

    const { url, token } = useContext(StoreContext);

    const [image, setImage] = useState(null);

    const [preview, setPreview] = useState("");

    const [data, setData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
    });

    // ================= Fetch Profile =================

    const fetchProfile = async () => {

        try {

            const response = await axios.get(
                `${url}/api/profile`,
                {
                    headers: {
                        token,
                    },
                }
            );

            if (response.data.success) {

                const user = response.data.user;

                setData({
                    name: user.name || "",
                    email: user.email || "",
                    phone: user.phone || "",
                    address: user.address || "",
                    city: user.city || "",
                    state: user.state || "",
                    pincode: user.pincode || "",
                });

                if (user.image) {
                    setPreview(`${url}/images/${user.image}`);
                }

            }

        } catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        if (token) {

            fetchProfile();

        }

    }, [token]);

    // ================= Input Change =================

    const changeHandler = (event) => {

        const { name, value } = event.target;

        setData((prev) => ({
            ...prev,
            [name]: value,
        }));

    };

    // ================= Update Profile =================

    const updateProfile = async (event) => {

        event.preventDefault();

        const formData = new FormData();

        Object.keys(data).forEach((key) => {

            formData.append(key, data[key]);

        });

        if (image) {

            formData.append("image", image);

        }

        try {

            const response = await axios.put(

                `${url}/api/profile/update`,

                formData,

                {
                    headers: {
                        token,
                    },
                }

            );

            if (response.data.success) {

                alert("✅ Profile Updated Successfully");

                fetchProfile();

            }

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="profile">

            <div className="profile-card">

                <div className="profile-image">

                    <img
                        src={
                            image
                                ? URL.createObjectURL(image)
                                : preview || "https://via.placeholder.com/200"
                        }
                        alt="Profile"
                    />

                </div>

                <h1>👤 My Profile</h1>

                <form
                    className="profile-form"
                    onSubmit={updateProfile}
                >

                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                            setImage(e.target.files[0])
                        }
                    />

                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={data.name}
                        onChange={changeHandler}
                    />

                    <input
                        type="email"
                        value={data.email}
                        disabled
                    />

                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone Number"
                        value={data.phone}
                        onChange={changeHandler}
                    />

                    <textarea
                        name="address"
                        placeholder="Address"
                        value={data.address}
                        onChange={changeHandler}
                    />

                    <div className="row">

                        <input
                            type="text"
                            name="city"
                            placeholder="City"
                            value={data.city}
                            onChange={changeHandler}
                        />

                        <input
                            type="text"
                            name="state"
                            placeholder="State"
                            value={data.state}
                            onChange={changeHandler}
                        />

                    </div>

                    <input
                        type="text"
                        name="pincode"
                        placeholder="Pincode"
                        value={data.pincode}
                        onChange={changeHandler}
                    />

                    <button type="submit">
                        💾 Save Changes
                    </button>

                </form>

            </div>

        </div>

    );

};

export default Profile;