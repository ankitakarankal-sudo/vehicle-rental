import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Company Information */}
        <div className="footer-section">
          <h2>🚘 DriveEase</h2>
          <p>
            Your trusted partner for comfortable and
            affordable car and bike rental services.
            Make every journey easy with DriveEase.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/vehicles">Vehicles</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        {/* Services */}
        <div className="footer-section">
          <h3>Our Services</h3>
          <p>Car Rental</p>
          <p>Bike Rental</p>
          <p>Online Booking</p>
          <p>Multiple Sellers</p>
        </div>

        {/* Contact Information */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: support@driveease.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Location: Surat, Gujarat, India</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} DriveEase.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
export default Footer;