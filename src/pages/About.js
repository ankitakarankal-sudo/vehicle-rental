import React from "react";
import { Link } from "react-router-dom";
import landscapeImage from "../images/horizontal landscape.jpg";

function About({ onBecomeSeller }) {
  return (
    <>
      <section className="how-section section-padding" id="about">
        {/* ABOUT DRIVE EASE */}
        <div className="section-heading">
          <span>ABOUT DRIVE EASE</span>
          <h2>Your Journey Starts With Us</h2>
          <p>
            DriveEase makes vehicle rental simple, convenient
            and comfortable for everyone.
          </p>
        </div>
        <div className="about-content">
          <div className="about-image">
            <img src={landscapeImage} alt="About DriveEase" />
          </div>
          <div className="about-text">
            <h2>Welcome to DriveEase</h2>
            <p>
              DriveEase is a vehicle rental platform that helps
              people find and rent cars and bikes easily.
              Users can explore available vehicles, check
              rental prices and book vehicles according to
              their needs.
            </p>
            <p>
              Our platform also allows vehicle owners to list
              their vehicles and manage booking requests.
              We aim to make the rental process easy,
              reliable and convenient.
            </p>
            <Link to="/vehicles" className="primary-btn">Explore Vehicles</Link>
          </div>
        </div>

        {/* HOW IT WORKS */}
        <div className="section-heading">
          <span>SIMPLE PROCESS</span>
          <h2>How It Works</h2>
          <p>Rent your favourite vehicle in just four simple steps.</p>
        </div>
        <div className="steps-container">
          <div className="step-card">
            <div className="step-icon">👤</div>
            <h3>Create Account</h3>
            <p>
              Register on DriveEase to access vehicle rental services.
            </p>
          </div>
          <div className="step-card">
            <div className="step-icon">🔍</div>
            <h3>Choose Vehicle</h3>
            <p>
              Browse available cars and bikes and select
              your preferred vehicle.
            </p>
          </div>
          <div className="step-card">
            <div className="step-icon">📅</div>
            <h3>Book Vehicle</h3>
            <p>
              Select your rental dates and submit your
              booking request.
            </p>
          </div>
          <div className="step-card">
            <div className="step-icon">🚗</div>
            <h3>Enjoy Your Ride</h3>
            <p>
              After booking approval, get ready for your
              comfortable journey.
            </p>
          </div>
        </div>

        {/* WHY CHOOSE US */}
        <div className="section-heading">
          <span>OUR ADVANTAGES</span>
          <h2>Why Choose DriveEase?</h2>
          <p>
            We focus on making vehicle rentals easier
            and more convenient.
          </p>
        </div>
        <div className="why-container">
          <div className="why-card">
            <div>💰</div>
            <h3>Affordable Pricing</h3>
            <p>
              Find vehicles with rental prices that suit
              your budget.
            </p>
          </div>
          <div className="why-card">
            <div>🚘</div>
            <h3>Wide Vehicle Options</h3>
            <p>
              Explore different cars and bikes in one place.
            </p>
          </div>
          <div className="why-card">
            <div>⚡</div>
            <h3>Easy Booking</h3>
            <p>
              Search vehicles and submit booking requests
              with simple steps.
            </p>
          </div>
          <div className="why-card">
            <div>🛡️</div>
            <h3>Reliable Service</h3>
            <p>
              Vehicle listings and booking requests are
              managed through our platform.
            </p>
          </div>
        </div>

        {/* BECOME A SELLER */}
        <div className="seller-section">
          <div className="seller-container">
            <div className="seller-content">
              <span>GROW WITH DRIVE EASE</span>
              <h2>
                Have a Vehicle?
                <br />
                Start Earning With Us!
              </h2>
              <p>
                List your car or bike on DriveEase.
                Manage your vehicle details, rental prices
                and booking requests through your account.
              </p>
              <button className="seller-btn" onClick={onBecomeSeller}>Become a Seller</button>
            </div>
            <div className="seller-image">
              <img src={landscapeImage} alt="Become a DriveEase seller"/>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default About;