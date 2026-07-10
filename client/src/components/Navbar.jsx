import logo from "../assets/logo/logo.png";
import { useState } from "react";
import '../styles/Navbar.css';
function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <nav>
            <div className="logo">
                <img src={logo} alt="MMA ART'S Logo" />
                <h2>MMA ART'S</h2>
            </div>

            <div
                className="menu-icon"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                ☰
            </div>
            <ul className={menuOpen ? "nav-links active" : "nav-links"}>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
            <a
                href="https://wa.me/916305665481?text=Hi%20MMA%20ART'S,%20I%20want%20to%20book%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="book-btn"
            >
                Book Now
            </a>
        </nav>
    );
}

export default Navbar;