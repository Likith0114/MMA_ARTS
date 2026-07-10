import GoogleMap from "./GoogleMap";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import "../styles/Contact.css";
import {
    FaPhoneAlt,
    FaEnvelope,
    FaInstagram,
    FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {

    const [formData, setFormData] = useState({
        user_name: "",
        user_phone: "",
        service: "",
        event_date: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.send(
            "service_erqdkz6",
            "template_rjjvyml",
            formData,
            "YroCP1Phge0cHrmz1"
        )
            .then(() => {
                alert("✅ Inquiry sent successfully!");

                setFormData({
                    user_name: "",
                    user_phone: "",
                    service: "",
                    event_date: "",
                    message: ""
                });

            })
            .catch((error) => {
                console.log(error);
                alert("❌ Failed to send inquiry.");
            });
    };

    return (

        <section
            className="contact"
            id="contact"
            data-aos="fade-up"
        >

            <div className="contact-heading">
                <h2>Contact Us</h2>
                <p>Let's make your special day unforgettable.</p>
            </div>

            <div className="contact-container">

                <div className="contact-info">

                    <div className="info-card">

                        <h3>
                            <FaPhoneAlt /> Call Us
                        </h3>

                        <a href="tel:+916305665481">
                            +91 6305665481
                        </a>

                    </div>

                    <div className="info-card">

                        <h3>
                            <FaEnvelope /> Email
                        </h3>

                        <a href="mailto:mmaarts@gmail.com">
                            mmaarts@gmail.com
                        </a>

                    </div>

                    <div className="info-card">

                        <h3>
                            <FaInstagram /> Instagram
                        </h3>

                        <a
                            href="https://www.instagram.com/mma_arts_07"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            @mma_arts_07
                        </a>

                    </div>

                    <div className="info-card">

                        <h3>
                            <FaMapMarkerAlt /> Studio
                        </h3>

                        <p>Hyderabad, Telangana</p>

                    </div>

                </div>

                <form className="contact-form" onSubmit={sendEmail}>

                    <input
                        type="text"
                        name="user_name"
                        placeholder="Your Name"
                        value={formData.user_name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="tel"
                        name="user_phone"
                        placeholder="Phone Number"
                        value={formData.user_phone}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="service"
                        placeholder="Service Required"
                        value={formData.service}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="date"
                        name="event_date"
                        value={formData.event_date}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        rows="5"
                        name="message"
                        placeholder="Tell us about your event..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Send Inquiry
                    </button>

                </form>

            </div>


            <div style={{ marginTop: "60px" }}>

                <h2 style={{ textAlign: "center", marginBottom: "25px" }}>
                    Visit Our Studio
                </h2>

                <GoogleMap />

            </div>

        </section>

    );
}

export default Contact;