import "../styles/WhatsAppButton.css";
import { FaWhatsapp } from "react-icons/fa";

function WhatsAppButton() {
    return (
        <a
            href="https://wa.me/916305665481?text=Hi%20MMA%20ART'S,%20I%20want%20to%20book%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
        >
            <FaWhatsapp />
            <span>Chat with us</span>
        </a>
    );
}

export default WhatsAppButton;