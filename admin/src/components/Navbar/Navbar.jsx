import { FaBell, FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {

    const logout = () => {

        localStorage.removeItem("adminToken");

        window.location.reload();

    };

    return (
        <div className="navbar">

            <div className="navbar-left">
                <h2>🍽️ Food Delivery</h2>
                <p>Admin Dashboard</p>
            </div>

            <div className="navbar-right">

                <div className="notification">
                    <FaBell />
                    <span className="dot"></span>
                </div>

                <div className="admin-profile">
                    <FaUserCircle />

                    <div>
                        <h4>Admin</h4>
                        <p>Administrator</p>
                    </div>
                </div>

                <button
                    className="logout-btn"
                    onClick={logout}
                >
                    <FaSignOutAlt />
                    <span>Logout</span>
                </button>
            </div>

        </div>
    );
};

export default Navbar;