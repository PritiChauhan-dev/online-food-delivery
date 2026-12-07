import "./Offers.css";

const offers = [
    {
        id: 1,
        title: "50% OFF",
        subtitle: "On Your First Order",
        code: "WELCOME50",
        emoji: "🎉",
    },
    {
        id: 2,
        title: "Free Delivery",
        subtitle: "Orders Above ₹499",
        code: "FREEDEL",
        emoji: "🚚",
    },
    {
        id: 3,
        title: "Buy 1 Get 1",
        subtitle: "Selected Foods",
        code: "BOGO",
        emoji: "🍕",
    },
];

const Offers = () => {
    return (
        <section className="offers">

            <div className="offers-title">
                <h1>Special Offers</h1>
                <p>Grab these exciting deals before they're gone!</p>
            </div>

            <div className="offers-container">

                {offers.map((offer) => (
                    <div className="offer-card" key={offer.id}>

                        <div className="offer-icon">
                            {offer.emoji}
                        </div>

                        <h2>{offer.title}</h2>

                        <p>{offer.subtitle}</p>

                        <button>{offer.code}</button>

                    </div>
                ))}

            </div>

        </section>
    );
};

export default Offers;