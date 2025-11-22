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
      <div className="relative w-full h-[85vh] overflow-hidden">
        <img
          src={image01}
          alt="Hero"
          className="w-full h-full object-cover brightness-50"
        />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 text-white">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4">
            JOIN With Us
          </h1>

          <p className="text-gray-200 max-w-xl mb-6 text-sm sm:text-base">
            Work Mitra is a smart digital assistant designed to simplify work,
            learning, and daily productivity. It provides real-time guidance,
            task management, and problem-solving support in one unified platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition">
              WORK MITRA
            </button>

            <button className="px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-black transition">
              OUR COMMUNITY
            </button>
          </div>
        </div>
      </div>

      {/* Remaining Dashboard Sections */}
      <CardSlider />
      <InfoSection />
      <WhyChooseUs />
      <Footer />
    </div>
  );
}

export default DarkVariantExample;
