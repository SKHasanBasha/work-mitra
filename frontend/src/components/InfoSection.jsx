import React from "react";
import "../styles/InfoSection.css";

import image08 from "../assets/image08.jpg";
import { FaUserCheck, FaChartBar, FaClock, FaShieldAlt } from "react-icons/fa";

function InfoSection() {
  return (
    <div className="info-section">

      {/* Left Side Image */}
      <div className="info-image">
        <img src={image08} alt="Work Management" />
      </div>

      {/* Right Side Content */}
      <div className="info-content">
        <h2>Transform the Way You Manage Your Workforce</h2>

        <p className="info-description">
          Work Mitra provides an intelligent and efficient way to handle task assignments, 
          worker performance, attendance, and real-time monitoring — ensuring maximum productivity 
          and minimum hassle. Built for construction teams, contractors, agencies, and industries.
        </p>

        {/* Highlight Features */}
        <div className="info-features">
          <div className="feature">
            <FaUserCheck className="feature-icon" />
            <span>Smart Worker Assignment</span>
          </div>

          <div className="feature">
            <FaClock className="feature-icon" />
            <span>Real-time Tracking</span>
          </div>

          <div className="feature">
            <FaShieldAlt className="feature-icon" />
            <span>Secure & Reliable System</span>
          </div>

          <div className="feature">
            <FaChartBar className="feature-icon" />
            <span>Productivity Insights</span>
          </div>
        </div>

        {/* Achievement Badges */}
        <div className="info-stats">
          <div className="stat-card">
            <h3>12K+</h3>
            <p>Workers Managed</p>
          </div>
          <div className="stat-card">
            <h3>98%</h3>
            <p>Task Completion Rate</p>
          </div>
          <div className="stat-card">
            <h3>500+</h3>
            <p>Companies Trust Us</p>
          </div>
        </div>

        {/* CTA Button */}
        <button className="info-btn">Explore Features</button>
      </div>

    </div>
  );
}

export default InfoSection;
