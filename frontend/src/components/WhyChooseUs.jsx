import React from "react";
import "../styles/WhyChooseUs.css";

import { FaUserTie, FaChartLine, FaRobot, FaHeadset } from "react-icons/fa";

function WhyChooseUs() {
  return (
    <div className="why-section">

      <h2 className="why-title">Why Choose Work Mitra?</h2>
      <p className="why-subtitle">
        A powerful platform built to simplify workforce management and maximize productivity.
      </p>

      <div className="why-grid">

        <div className="why-card">
          <FaUserTie className="why-icon" />
          <h3>Dedicated Worker Insights</h3>
          <p>Get detailed analytics on worker performance, attendance, and task efficiency.</p>
        </div>

        <div className="why-card">
          <FaChartLine className="why-icon" />
          <h3>Live Productivity Tracking</h3>
          <p>Monitor tasks and projects in real-time with easy-to-read dashboards.</p>
        </div>

        <div className="why-card">
          <FaRobot className="why-icon" />
          <h3>Smart Automation</h3>
          <p>Automate task assignments, notifications, and daily updates with AI logic.</p>
        </div>

        <div className="why-card">
          <FaHeadset className="why-icon" />
          <h3>24/7 Support</h3>
          <p>We provide continuous support to ensure your business runs smoothly.</p>
        </div>

      </div>
    </div>
  );
}

export default WhyChooseUs;
