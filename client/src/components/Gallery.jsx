import { useState } from "react";
import "../styles/Gallery.css";

import bridal1 from "../assets/gallery/bridal1.jpg";
import mehndi1 from "../assets/gallery/mehndi1.jpg";
import nailart1 from "../assets/gallery/nailart1.jpg";
import saree1 from "../assets/gallery/saree1.jpg";
import hairstyle1 from "../assets/gallery/hairstyle1.jpg";
import party1 from "../assets/gallery/party1.jpg";


const galleryImages = [
    bridal1,
    mehndi1,
    nailart1,
    saree1,
    hairstyle1,
    party1,
];

function Gallery() {
    const [selectedIndex, setSelectedIndex] = useState(null);
    return (

        <section
            className="gallery"
            id="gallery"
            data-aos="zoom-in"
        >

            <div className="gallery-heading">
                <h2>Our Gallery</h2>
                <p>Some beautiful moments created by MMA ART'S</p>
            </div>

            <div className="gallery-grid">

                {galleryImages.map((image, index) => (

                    <div className="gallery-card" key={index}>
                        <img
                            src={image}
                            alt="Gallery"
                            onClick={() => setSelectedIndex(index)}
                        />
                    </div>

                ))}

            </div>
            {selectedIndex !== null && (

                <div
                    className="lightbox"
                    onClick={() => setSelectedIndex(null)}
                >

                    <button
                        className="close-btn"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedIndex(null);
                        }}
                    >
                        ✕
                    </button>

                    <button
                        className="prev-btn"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedIndex(
                                selectedIndex === 0
                                    ? galleryImages.length - 1
                                    : selectedIndex - 1
                            );
                        }}
                    >
                        ❮
                    </button>

                    <img
                        src={galleryImages[selectedIndex]}
                        alt="Selected"
                        className="lightbox-image"
                        onClick={(e) => e.stopPropagation()}
                    />

                    <button
                        className="next-btn"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedIndex(
                                selectedIndex === galleryImages.length - 1
                                    ? 0
                                    : selectedIndex + 1
                            );
                        }}
                    >
                        ❯
                    </button>

                </div>

            )}

        </section>

    );
}

export default Gallery;