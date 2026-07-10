import "./../styles/Hero.css";
import bridalImage from "../assets/bridal/bridal1.jpg";

export default function Hero() {
    return (
        <section className="hero" id="home" data-aos="fade-up">

            <div className="hero-left">

                <span className="hero-tag">
                    ✨ Telangana's Premium Bridal Studio
                </span>

                <h1>
                    Professional Bridal Makeup
                </h1>

                <h2>
                    & Premium Mehndi Studio
                </h2>

                <p>
                    We create elegant bridal looks, traditional mehndi,
                    bridal hairstyles, saree draping and nail art that
                    make your special day unforgettable.
                </p>

                <div className="hero-buttons">

                    <a
                        href="https://wa.me/916305665481?text=Hi%20MMA%20ART'S,%20I%20want%20to%20book%20your%20services."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="primary-btn"
                    >
                        Book Appointment
                    </a>

                    <a href="#gallery" className="secondary-btn">
                        View Gallery
                    </a>

                </div>

                <div className="hero-stats">

                    <div className="stat">
                        <h3>100+</h3>
                        <p>Happy Brides</p>
                    </div>

                    <div className="stat">
                        <h3>6+</h3>
                        <p>Beauty Services</p>
                    </div>

                    <div className="stat">
                        <h3>Hyderabad</h3>
                        <p>Telangana</p>
                    </div>

                </div>

            </div>

            <div className="hero-right">

                <img
                    src={bridalImage}
                    alt="Bridal Makeup"
                />

            </div>

        </section>
    );
}