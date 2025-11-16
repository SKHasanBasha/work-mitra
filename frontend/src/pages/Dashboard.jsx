import React from "react";
import Footer from "../components/Footer";
import CardSlider from "./CardSlider";
import InfoSection from "../components/InfoSection";
import WhyChooseUs from "../components/WhyChooseUs";

import image01 from "../assets/image01.jpg";

function DarkVariantExample() {
  return (
    <div className="dashboard-page">

      {/* 🔥 HERO SECTION (Full Width Banner) */}
      <div className="hero-container">
        <img src={image01} alt="Hero" className="hero-image" />

        <div className="hero-content">
          <h1 className="hero-title">JOIN With Us</h1>
          <p className="hero-subtitle">
           Work Mitra is a smart digital assistant designed to simplify work, learning, and daily productivity.
It provides real-time guidance, task management, and problem-solving support in one unified platform.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">WORK MITRA</button>
            <button className="btn-secondary"> OUR COMMUNITY</button>
          </div>
        </div>
      </div>

      {/* Remaining dashboard sections */}
      <CardSlider />
      <InfoSection />
      <WhyChooseUs />
      <Footer />

    </div>
  );
}

export default DarkVariantExample;
