import "./Navbar.css";

const Navbar = () => {
    return (
        <nav className="navbar">
            <h2 className="logo">🍽️ Food Delivery Admin</h2>

            <div className="profile">
                <span>👤 Admin</span>
            </div>
        </nav>
    );
};

export default Navbar;