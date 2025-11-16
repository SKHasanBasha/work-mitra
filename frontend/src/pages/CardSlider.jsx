import React from "react";
import "../styles/CardSlider.css";

import image04 from "../assets/image04.jpg";
import image05 from "../assets/image05.jpg";
import image06 from "../assets/image06.jpg";
import image07 from "../assets/image07.jpg";

const cardData = [
  { title: "Masonry Work", description: "High-quality construction services.", image: image04 },
  { title: "Carpentry", description: "Expert wooden furniture and repair.", image: image05 },
  { title: "Plumbing", description: "Fast and reliable plumbing maintenance.", image: image06 },
  { title: "Electrical Work", description: "Skilled electricians available.", image: image07 }
];

// Duplicate cards for infinite loop animation
const loopCards = [...cardData, ...cardData];

function CardSlider() {
  return (
    <div className="card-slider-container">
      <h2 className="card-slider-title">Our Services</h2>

      <div className="card-slider auto-slide">
        {loopCards.map((card, index) => (
          <div
            key={index}
            className={`card-item ${index % 2 === 0 ? "zig" : "zag"}`}
          >
            <img src={card.image} alt={card.title} />
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CardSlider;
