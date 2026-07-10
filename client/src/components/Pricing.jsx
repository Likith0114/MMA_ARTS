import "../styles/Pricing.css";

const pricingData = [
    {
        title: "Bridal Makeup",
        price: "Starting ₹8,999",
        description: "HD & Airbrush Bridal Makeup with complete styling."
    },
    {
        title: "Party Makeup",
        price: "Starting ₹2,499",
        description: "Elegant makeup for parties and special occasions."
    },
    {
        title: "Bridal Mehndi",
        price: "Starting ₹3,999",
        description: "Traditional and Arabic bridal mehndi designs."
    },
    {
        title: "Nail Art",
        price: "Starting ₹499",
        description: "Premium nail art with trendy designs."
    },
    {
        title: "Saree Draping",
        price: "Starting ₹699",
        description: "Professional saree draping for every event."
    },
    {
        title: "Hair Styling",
        price: "Starting ₹999",
        description: "Beautiful hairstyles for brides and parties."
    }
];

function Pricing() {
    return (
        <section
            className="pricing"
            id="pricing"
            data-aos="fade-up"
        >

            <div className="pricing-heading">
                <h2>Our Pricing</h2>
                <p>Affordable beauty packages for every occasion.</p>
            </div>

            <div className="pricing-grid">

                {pricingData.map((item, index) => (

                    <div className="price-card" key={index}>

                        <h3>{item.title}</h3>

                        <h2>{item.price}</h2>

                        <p>{item.description}</p>

                        <a
                            href="https://wa.me/916305665481?text=Hi%20MMA%20ART'S,%20I%20want%20to%20book%20your%20services."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="book-btn"
                        >
                            Book Now
                        </a>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default Pricing;