import "./Contact.css";

const Contact = () => {
    return (
        <div className="contact">

            {/* Hero */}

            <section className="contact-hero">

                <h1>Contact Us</h1>

                <p>
                    We'd love to hear from you. Get in touch with us for any
                    questions, suggestions, or support.
                </p>

            </section>

            {/* Contact Content */}

            <section className="contact-container">

                {/* Left */}

                <div className="contact-info">

                    <h2>Get In Touch</h2>

                    <div className="info-box">
                        <span>📍</span>
                        <div>
                            <h4>Address</h4>
                            <p>Surat, Gujarat, India</p>
                        </div>
                    </div>

                    <div className="info-box">
                        <span>📞</span>
                        <div>
                            <h4>Phone</h4>
                            <p>+91 98765 43210</p>
                        </div>
                    </div>

                    <div className="info-box">
                        <span>📧</span>
                        <div>
                            <h4>Email</h4>
                            <p>support@fooddelivery.com</p>
                        </div>
                    </div>

                    <div className="info-box">
                        <span>🕒</span>
                        <div>
                            <h4>Working Hours</h4>
                            <p>Mon - Sun : 9:00 AM - 11:00 PM</p>
                        </div>
                    </div>

                </div>

                {/* Right */}

                <div className="contact-form">

                    <h2>Send Message</h2>

                    <form>

                        <input
                            type="text"
                            placeholder="Your Name"
                            required
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            required
                        />

                        <input
                            type="text"
                            placeholder="Subject"
                            required
                        />

                        <textarea
                            rows="6"
                            placeholder="Write your message..."
                            required
                        ></textarea>

                        <button type="submit">
                            Send Message
                        </button>

                    </form>

                </div>

            </section>

            {/* Map */}

            <section className="map-section">

                <h2>Our Location</h2>

                <iframe
                    title="Google Map"
                    src="https://www.google.com/maps?q=Surat,Gujarat&output=embed"
                    loading="lazy"
                ></iframe>

            </section>

        </div>
    );
};

export default Contact;