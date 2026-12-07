import "./About.css";

const About = () => {
    return (
        <div className="about">

            {/* Hero */}

            <section className="about-hero">
                <h1>About Food Delivery</h1>
                <p>
                    Delicious food delivered to your doorstep quickly, safely,
                    and with love.
                </p>
            </section>

            {/* Story */}

            <section className="about-story">

                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900"
                        alt="Food"
                    />
                </div>

                <div className="about-content">

                    <h2>Our Story</h2>

                    <p>
                        We started Food Delivery with one simple goal—
                        to make delicious food available to everyone with
                        just a few clicks.
                    </p>

                    <p>
                        Today we proudly connect thousands of customers
                        with the best restaurants in the city while ensuring
                        fast delivery and excellent customer service.
                    </p>

                </div>

            </section>

            {/* Stats */}

            <section className="about-stats">

                <div className="stat">
                    <h2>10K+</h2>
                    <p>Happy Customers</p>
                </div>

                <div className="stat">
                    <h2>500+</h2>
                    <p>Food Items</p>
                </div>

                <div className="stat">
                    <h2>50+</h2>
                    <p>Restaurant Partners</p>
                </div>

                <div className="stat">
                    <h2>24/7</h2>
                    <p>Customer Support</p>
                </div>

            </section>

            {/* Why Choose Us */}

            <section className="why-us">

                <h2>Why Choose Us</h2>

                <div className="features">

                    <div className="feature">
                        <span>🚚</span>
                        <h3>Fast Delivery</h3>
                        <p>Get your favorite food delivered in minutes.</p>
                    </div>

                    <div className="feature">
                        <span>🥗</span>
                        <h3>Fresh Food</h3>
                        <p>Prepared using fresh and quality ingredients.</p>
                    </div>

                    <div className="feature">
                        <span>💳</span>
                        <h3>Secure Payment</h3>
                        <p>100% safe and secure online payments.</p>
                    </div>

                    <div className="feature">
                        <span>⭐</span>
                        <h3>24/7 Support</h3>
                        <p>Always here to help whenever you need us.</p>
                    </div>

                </div>

            </section>

        </div>
    );
};

export default About;