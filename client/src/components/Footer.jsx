import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}

        <div className="footer-column">

          <h2>MMA ART'S</h2>

          <p>
            Enhancing Beauty,
            <br />
            Creating Memories.
          </p>

        </div>

        {/* Quick Links */}

        <div className="footer-column">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>

        </div>

        {/* Contact */}

        <div className="footer-column">

          <h3>Contact</h3>

          <a href="tel:+916305665481">
            📞 +91 6305665481
          </a>

          <a href="mailto:mmaarts@gmail.com">
            📧 mmaarts@gmail.com
          </a>

          <a
            href="https://www.instagram.com/mma_arts_07"
            target="_blank"
            rel="noopener noreferrer"
          >
            📷 @mma_arts_07
          </a>

          <p>📍 Hyderabad, Telangana</p>

        </div>

      </div>

      <hr />

      <div className="footer-bottom">

        <p>
          © 2026 MMA ART'S. All Rights Reserved.
        </p>

        <p>
          Designed & Developed with 🧑🏽‍💻 by <strong>Likith Varma Bhoosani</strong>
        </p>

      </div>

    </footer>
  );
}

export default Footer;