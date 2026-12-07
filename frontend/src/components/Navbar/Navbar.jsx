import { Link } from "react-router-dom";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { FaCommentDots } from "react-icons/fa";
import { ThemeContext } from "../../context/ThemeContext";
import { FaMoon, FaSun } from "react-icons/fa";
import "./Navbar.css";

const Navbar = ({ setShowLogin }) => {

    const {
        cartItems,
        wishlistItems,
        token,
        setToken,
    } = useContext(StoreContext);

    // Logout
    const logout = () => {

        localStorage.removeItem("token");
        setToken("");

        alert("Logged out successfully");

    };

    // Total Cart Items
    const totalItems = Object.values(cartItems).reduce(
        (sum, item) => sum + item,
        0
    );
    const { darkMode, setDarkMode } = useContext(ThemeContext);
    // Wishlist Count
    const wishlistCount = wishlistItems.length;

    return (

        <nav className="navbar">

            {/* Logo */}

            <Link
                to="/"
                className="navbar-logo"
            >
                🍽️ Food Delivery
            </Link>

            {/* Menu */}

            <ul className="navbar-menu">

                <li>
                    <Link to="/">Home</Link>
                </li>

                <li>
                    <a href="#menu">Menu</a>
                </li>
                <li>
                    <Link to="/offers">Offers</Link>
                </li>
                <li>
                    <Link to="/services">Services</Link>
                </li>

                <li>
                    <Link to="/about">About Us</Link>
                </li>
                <li>
                    <Link to="/testimonials">
                        Testimonials
                    </Link>
                </li>
                <li>
                    <Link to="/contact">Contact</Link>
                </li>


            </ul>

            {/* Right Side */}

            <div className="navbar-right">

                {/* Wishlist */}

                <Link
                    to="/wishlist"
                    className="wishlist-link"
                >

                    ❤️ Wishlist

                    {wishlistCount > 0 && (

                        <span className="wishlist-count">

                            {wishlistCount}

                        </span>

                    )}

                </Link>

                {/* Cart */}

                <Link
                    to="/cart"
                    className="cart-link"
                >

                    🛒 Cart

                    {totalItems > 0 && (

                        <span className="cart-count">

                            {totalItems}

                        </span>

                    )}

                </Link>

                {/* Orders */}

                {token && (

                    <Link
                        to="/myorders"
                        className="orders-link"
                    >
                        My Orders
                    </Link>

                )}
                {/* Profile  */}
                {token && (
                    <Link to="/profile" className="profile-link">
                        👤 Profile
                    </Link>
                )}

                {/* Login / Logout */}

                {!token ? (

                    <>

                        <Link to="/register">

                            <button className="register-btn">

                                Register

                            </button>

                        </Link>

                        <button
                            className="login-btn"
                            onClick={() => setShowLogin(true)}
                        >

                            Sign In

                        </button>

                    </>

                ) : (

                    <button
                        className="logout-btn"
                        onClick={logout}
                    >

                        Logout

                    </button>

                )}
                <button
                    className="theme-btn"
                    onClick={() => setDarkMode(!darkMode)}
                >

                    {darkMode ? <FaSun /> : <FaMoon />}

                </button>

            </div>

        </nav>

    );

};

export default Navbar;