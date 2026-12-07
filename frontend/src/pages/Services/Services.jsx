import "./Services.css";

const Services = () => {
    return (
        <div className="services">

            {/* Hero */}

            <section className="services-hero">
                <h1>Our Services</h1>
                <p>
                    We provide fast, reliable, and high-quality food delivery services
                    to make your dining experience enjoyable.
                </p>
            </section>

            {/* Service Cards */}

            <section className="services-container">

                <div className="service-card">
                    <div className="icon">🚚</div>
                    <h2>Fast Delivery</h2>
                    <p>
                        Get your favorite meals delivered quickly and safely to your doorstep.
                    </p>
                </div>

                <div className="service-card">
                    <div className="icon">🍔</div>
                    <h2>Fresh Food</h2>
                    <p>
                        Every meal is prepared using fresh ingredients and hygienic standards.
                    </p>
                </div>

                <div className="service-card">
                    <div className="icon">👨‍🍳</div>
                    <h2>Expert Chefs</h2>
                    <p>
                        Our partner restaurants have experienced chefs preparing every order.
                    </p>
                </div>

                <div className="service-card">
                    <div className="icon">💳</div>
                    <h2>Secure Payment</h2>
                    <p>
                        Pay securely using UPI, Cards, Net Banking, Wallets and more.
                    </p>
                </div>

                <div className="service-card">
                    <div className="icon">📱</div>
                    <h2>Easy Ordering</h2>
                    <p>
                        Browse menus, add to cart and place orders in just a few clicks.
                    </p>
                </div>

                <div className="service-card">
                    <div className="icon">⭐</div>
                    <h2>24/7 Support</h2>
                    <p>
                        Our customer support team is always available to assist you.
                    </p>
                </div>

            </section>

            {/* How It Works */}

            <section className="how-it-works">

                <h2>How It Works</h2>

                <div className="steps">

                    <div className="step">
                        <span>1️⃣</span>
                        <h3>Select Food</h3>
                        <p>Browse delicious meals from top restaurants.</p>
                    </div>

                    <div className="step">
                        <span>2️⃣</span>
                        <h3>Place Order</h3>
                        <p>Add your favorite food to the cart and checkout.</p>
                    </div>

                    <div className="step">
                        <span>3️⃣</span>
                        <h3>Fast Delivery</h3>
                        <p>Your order is delivered fresh and on time.</p>
                    </div>

                </div>

            </section>

        </div>
    );
};

export default Services;