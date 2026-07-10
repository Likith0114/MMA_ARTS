import "../styles/Testimonials.css";

const testimonials = [
    {
        name: "Priya Reddy",
        review:
            "MMA ART'S gave me the perfect bridal look. The makeup stayed flawless throughout my wedding.",
    },
    {
        name: "Sneha Sharma",
        review:
            "Beautiful mehndi designs and very professional service. Everyone appreciated the work.",
    },
    {
        name: "Anusha Patel",
        review:
            "Highly recommended! From hairstyle to saree draping, everything was done perfectly.",
    },
];

function Testimonials() {
    return (
        <section
            className="testimonials"
            id="testimonials"
            data-aos="fade-up"
        >

            <div className="testimonial-heading">
                <h2>Happy Clients</h2>
                <p>What our beautiful brides say about us.</p>
            </div>

            <div className="testimonial-grid">

                {testimonials.map((item, index) => (

                    <div className="testimonial-card" key={index}>

                        <h3>★★★★★</h3>

                        <p>"{item.review}"</p>

                        <h4>- {item.name}</h4>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default Testimonials;