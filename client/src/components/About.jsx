import "../styles/About.css";
import aboutImage from "../assets/about/about.jpg";

function About() {
    return (
        <section
            className="about"
            id="about"
            data-aos="fade-up"
        >

            <div className="about-image">
                <img src={aboutImage} alt="MMA ART'S Bridal Makeup" />
            </div>

            <div className="about-content">

                <span className="about-tag">
                    ABOUT MMA ART'S
                </span>

                <h2>
                    Enhancing Beauty,
                    Creating Memories.
                </h2>

                <p>
                    MMA ART'S is a professional bridal makeup and mehndi studio
                    based in Hyderabad, Telangana. We specialize in bridal makeup,
                    bridal hairstyles, mehndi designs, nail art, saree draping,
                    and complete bridal beauty services.
                </p>

                <div className="about-list">

                    <p>✔ Professional Bridal Makeup</p>

                    <p>✔ Traditional & Arabic Mehndi</p>

                    <p>✔ Bridal Hairstyles</p>

                    <p>✔ Nail Art</p>

                    <p>✔ Saree Draping</p>

                </div>

            </div>

        </section>
    );
}

export default About;