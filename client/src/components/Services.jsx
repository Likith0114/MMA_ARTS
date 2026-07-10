import "../styles/Services.css";

import bridal1 from "../assets/services/bridal1.jpg";
import mehndi1 from "../assets/services/mehndi1.jpg";
import nailart1 from "../assets/services/nailart1.jpg";
import saree1 from "../assets/services/saree1.jpg";
import hairstyle1 from "../assets/services/hairstyle1.jpg";
import party1 from "../assets/services/party1.jpg";

function Services() {

    const services = [

        {
            title: "Bridal Makeup",
            image: bridal1,
            desc: "Elegant bridal makeup for weddings and receptions."
        },

        {
            title: "Mehndi Design",
            image: mehndi1,
            desc: "Traditional, Arabic and bridal mehndi designs."
        },

        {
            title: "Nail Art",
            image: nailart1,
            desc: "Trendy nail art with premium finishing."
        },

        {
            title: "Saree Draping",
            image: saree1,
            desc: "Professional saree draping for every occasion."
        },

        {
            title: "Hair Styling",
            image: hairstyle1,
            desc: "Beautiful bridal and party hairstyles."
        },

        {
            title: "Party Makeup",
            image: party1,
            desc: "Glamorous makeup for parties and events."
        }

    ];

    return (

        <section
            className="services"
            id="services"
            data-aos="fade-up"
        >

            <h2>Our Premium Services</h2>

            <p className="subtitle">
                Everything you need to look beautiful on your special day.
            </p>

            <div className="service-grid">

                {services.map((service, index) => (

                    <div className="card" key={index}>

                        <img src={service.image} alt={service.title} />

                        <h3>{service.title}</h3>

                        <p>{service.desc}</p>

                    </div>

                ))}

            </div>

        </section>

    );

}

export default Services;