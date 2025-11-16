import React from "react";
import "../styles/Footer.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Project Branding */}
        <div className="footer-section">
          <h3 className="footer-title">Work Mitra</h3>
          <p className="footer-text">
            A smart platform for managing workers, tracking tasks, and improving workplace productivity.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li>Dashboard</li>
            <li>Workers</li>
            <li>Reports</li>
            <li>Settings</li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="footer-section">
          <h4 className="footer-heading">Contact Us</h4>
          <p><FaPhoneAlt /> +91 98765 43210</p>
          <p><FaEnvelope /> support@workmitra.com</p>
          <p><FaMapMarkerAlt /> Hyderabad, India</p>
        </div>

        {/* Social Icons */}
        <div className="footer-section">
          <h4 className="footer-heading">Follow Us</h4>
          <div className="footer-social-icons">
            <FaInstagram />
            <FaFacebook />
            <FaTwitter />
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Work Mitra — All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
