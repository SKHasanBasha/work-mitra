import React from "react";
import "../styles/CardSlider.css";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

// Import all 13 images
import image01 from "../assets/image01.jpg";
import image02 from "../assets/image02.jpg";
import image03 from "../assets/image03.jpg";
import image04 from "../assets/image04.jpg";
import image05 from "../assets/image05.jpg";
import image06 from "../assets/image06.jpg";
import image07 from "../assets/image07.jpg";
import image08 from "../assets/image08.jpg";
import image09 from "../assets/image09.jpg";
import image10 from "../assets/image10.jpg";
import image11 from "../assets/image11.jpg";
import image12 from "../assets/image12.jpg";
import image13 from "../assets/image13.jpg";

function CardSlider() {
  const cards = [
    { title: "Masonry Work", description: "Strong and durable brickwork and construction.", image: image01 },
    { title: "Carpentry", description: "Custom wooden furniture and repairs.", image: image02 },
    { title: "Plumbing Services", description: "Quick and reliable pipe and tap fixing.", image: image03 },
    { title: "Electrical Work", description: "Certified electricians for safe electrical repairs.", image: image04 },
    { title: "Painting Services", description: "Professional wall and home painting work.", image: image05 },
    { title: "Welding", description: "Metal welding and fabrication services.", image: image06 },
    { title: "Mechanic Services", description: "Bike and auto repair at your doorstep.", image: image07 },
    { title: "Cleaning Services", description: "Home and office cleaning made easy.", image: image08 },
    { title: "Gardening", description: "Garden maintenance and plant care.", image: image09 },
    { title: "Tile Fitting", description: "Expert floor and wall tile installation.", image: image10 },
    { title: "Roofing", description: "Quality roofing repair and installation.", image: image11 },
    { title: "Furniture Repair", description: "Repair and polish for old or damaged furniture.", image: image12 },
    { title: "Home Shifting", description: "Easy and safe packers & movers service.", image: image13 },
  ];

  return (
    <div className="card-slider-container">
      <h2 className="card-slider-title">Our Services</h2>

      <Swiper
        slidesPerView={3}
        spaceBetween={30}
        breakpoints={{
          300: { slidesPerView: 1, spaceBetween: 0 },
          640: { slidesPerView: 1, spaceBetween: 20 },
          768: { slidesPerView: 2, spaceBetween: 25 },
          1000: { slidesPerView: 3, spaceBetween: 30 },
        }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: true,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        modules={[Pagination, Autoplay]}
        className="mySwiper"
      >
        {cards.map((card, index) => (
          <SwiperSlide key={index}>
            <div className={`card-item ${index % 2 === 0 ? "zig" : "zag"}`}>
              <img src={card.image} alt={card.title} />
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default CardSlider;
