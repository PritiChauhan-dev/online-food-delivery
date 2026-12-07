import "./Header.css";

const Header = () => {
    return (
        <div className="header">
            <div className="header-content">
                <h1>Delicious Food Delivered To Your Door</h1>

                <p>
                    Order your favourite meals anytime, anywhere.
                    Fresh, tasty and delivered fast.
                </p>

                <button>Order Now</button>
            </div>
        </div>
    );
};

export default Header;