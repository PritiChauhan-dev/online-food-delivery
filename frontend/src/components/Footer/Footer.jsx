import { Link } from "react-router-dom";
import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
} from "react-icons/fa";

import "./Footer.css";

const Footer = () => {
    return (
        <footer className="footer">

            <div className="footer-container">

                {/* Logo */}

                <div className="footer-section">

                    <h2>🍽 Food Delivery</h2>

                    <p>
                        Delicious food delivered to your doorstep with
                        fast delivery, fresh ingredients and amazing offers.
                    </p>

                    <div className="social-icons">

                        <a href="#">
                            <FaFacebookF />
                        </a>

                        <a href="#">
                            <FaInstagram />
                        </a>

                        <a href="#">
                            <FaTwitter />
                        </a>

                        <a href="#">
                            <FaLinkedinIn />
                        </a>

                    </div>

                </div>

                {/* Quick Links */}

                <div className="footer-section">

                    <h3>Quick Links</h3>

                    <Link to="/">Home</Link>
                    <Link to="/offers">Offers</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/about">About Us</Link>
                    <Link to="/contact">Contact</Link>

                </div>

                {/* Customer */}

                <div className="footer-section">

                    <h3>Customer</h3>

                    <Link to="/cart">Cart</Link>
                    <Link to="/wishlist">Wishlist</Link>
                    <Link to="/myorders">My Orders</Link>
                    <Link to="/profile">Profile</Link>

                </div>

                {/* Contact */}

                <div className="footer-section">

                    <h3>Contact Us</h3>

                    <p>
                        <FaMapMarkerAlt /> Surat, Gujarat
                    </p>

                    <p>
                        <FaPhoneAlt /> +91 9876543210
                    </p>

                    <p>
                        <FaEnvelope /> support@fooddelivery.com
                    </p>

                </div>

            </div>

            <hr />

            <div className="footer-bottom">
                © 2026 Food Delivery | All Rights Reserved.
            </div>

        </footer>
    );
};

export default Footer;