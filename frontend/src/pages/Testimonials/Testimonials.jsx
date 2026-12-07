import "./Testimonials.css";

const testimonials = [
    {
        id: 1,
        name: "Rahul Sharma",
        role: "Regular Customer",
        image: "https://i.pravatar.cc/150?img=12",
        review:
            "Amazing food quality and super fast delivery. I order almost every weekend!",
    },
    {
        id: 2,
        name: "Priya Patel",
        role: "Food Lover",
        image: "https://i.pravatar.cc/150?img=32",
        review:
            "The ordering process is smooth and the meals always arrive fresh and hot.",
    },
    {
        id: 3,
        name: "Aman Verma",
        role: "Premium Member",
        image: "https://i.pravatar.cc/150?img=15",
        review:
            "Excellent customer support and affordable prices. Highly recommended!",
    },
];

const Testimonials = () => {
    return (
        <section className="testimonials">

            <div className="testimonials-title">
                <h1>What Our Customers Say</h1>
                <p>
                    Thousands of happy customers trust our food delivery service every day.
                </p>
            </div>

            <div className="testimonial-container">

                {testimonials.map((item) => (
                    <div className="testimonial-card" key={item.id}>

                        <img src={item.image} alt={item.name} />

                        <h3>{item.name}</h3>

                        <span>{item.role}</span>

                        <div className="stars">
                            ⭐⭐⭐⭐⭐
                        </div>

                        <p>"{item.review}"</p>

                    </div>
                ))}

            </div>

        </section>
    );
};

export default Testimonials;