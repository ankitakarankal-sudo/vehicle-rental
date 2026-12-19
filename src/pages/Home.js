
import React from "react";
import { Link } from "react-router-dom";
import carImage from "../images/car.jpg";

function Home() {
  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-container">

          <div className="hero-content">
            <span className="hero-tag">
              YOUR JOURNEY, OUR PRIORITY
            </span>

            <h1>
              Find Your Perfect
              <span>Ride With DriveEase</span>
            </h1>

            <p>
              Explore a wide range of cars and bikes for rent.
              Enjoy a simple booking experience, affordable prices,
              and comfortable journeys with DriveEase.
            </p>

            <div className="hero-buttons">
              <Link to="/vehicles" className="primary-btn">
                Explore Vehicles
              </Link>

              <Link to="/about" className="secondary-btn">
                Learn More
              </Link>
            </div>
          </div>

          <div className="hero-image">
            <img src={carImage} alt="Car available for rent" />
          </div>

        </div>
      </section>

      {/* WHY CHOOSE DRIVE EASE */}
      <section className="home-benefits section-padding">
        <div className="section-heading">
          <span>WHY DRIVE WITH US</span>
          <h2>A Better Way to Rent Vehicles</h2>
          <p>
            We make vehicle rental simple, convenient and affordable
            for every journey.
          </p>
        </div>

        <div className="home-benefits-grid">

          <div className="home-benefit-card">
            <div className="home-benefit-icon">🚘</div>
            <h3>Wide Vehicle Choices</h3>
            <p>
              Choose from different cars and bikes according
              to your travel needs.
            </p>
          </div>

          <div className="home-benefit-card">
            <div className="home-benefit-icon">📅</div>
            <h3>Easy Booking</h3>
            <p>
              Find your preferred vehicle and submit your
              booking request with ease.
            </p>
          </div>

          <div className="home-benefit-card">
            <div className="home-benefit-icon">💰</div>
            <h3>Affordable Rentals</h3>
            <p>
              Explore rental options with clear daily pricing
              and convenient booking.
            </p>
          </div>

          <div className="home-benefit-card">
            <div className="home-benefit-icon">🤝</div>
            <h3>Multiple Sellers</h3>
            <p>
              Discover vehicles listed by different sellers
              on one platform.
            </p>
          </div>

        </div>
      </section>

      {/* VEHICLE CATEGORIES */}
      <section className="home-categories section-padding">
        <div className="section-heading">
          <span>EXPLORE OUR COLLECTION</span>
          <h2>Choose Your Perfect Ride</h2>
          <p>
            Whether you need a comfortable car or a convenient bike,
            DriveEase helps you find the right vehicle.
          </p>
        </div>

        <div className="home-category-grid">

          <Link to="/vehicles" className="home-category-card car-category">
            <div className="home-category-icon">🚘</div>
            <div>
              <span>COMFORTABLE TRAVEL</span>
              <h3>Cars for Every Journey</h3>
              <p>
                Find a suitable car for family trips,
                business travel and everyday journeys.
              </p>
              <strong>Explore Cars →</strong>
            </div>
          </Link>

          <Link to="/vehicles" className="home-category-card bike-category">
            <div className="home-category-icon">🏍️</div>
            <div>
              <span>QUICK AND CONVENIENT</span>
              <h3>Bikes for Easy Rides</h3>
              <p>
                Choose a bike for daily travel,
                city rides and short-distance journeys.
              </p>
              <strong>Explore Bikes →</strong>
            </div>
          </Link>

        </div>

        <div className="home-center-button">
          <Link to="/vehicles" className="primary-btn">
            View All Vehicles
          </Link>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="home-process section-padding">
        <div className="section-heading">
          <span>SIMPLE BOOKING PROCESS</span>
          <h2>How DriveEase Works</h2>
          <p>
            Booking your preferred vehicle is simple.
            Just follow these four steps.
          </p>
        </div>

        <div className="home-process-grid">

          <div className="home-process-card">
            <span className="process-number">01</span>
            <div className="home-process-icon">👤</div>
            <h3>Create Account</h3>
            <p>
              Register on DriveEase as a Buyer to get started.
            </p>
          </div>

          <div className="home-process-card">
            <span className="process-number">02</span>
            <div className="home-process-icon">🔍</div>
            <h3>Find a Vehicle</h3>
            <p>
              Browse available cars and bikes and compare
              their rental details.
            </p>
          </div>

          <div className="home-process-card">
            <span className="process-number">03</span>
            <div className="home-process-icon">📋</div>
            <h3>Book Your Ride</h3>
            <p>
              Select your dates and submit your booking request.
            </p>
          </div>

          <div className="home-process-card">
            <span className="process-number">04</span>
            <div className="home-process-icon">🛣️</div>
            <h3>Enjoy Your Journey</h3>
            <p>
              Get ready for a comfortable and convenient journey.
            </p>
          </div>

        </div>
      </section>

      {/* SELLER SECTION */}
      <section className="home-seller-section">
        <div className="home-seller-content">
          <span>GROW WITH DRIVE EASE</span>
          <h2>Have a Vehicle? Become a Seller!</h2>
          <p>
            List your cars or bikes on DriveEase and manage
            your vehicle listings through your Seller account.
            Connect with people looking for rental vehicles.
          </p>

          <Link to="/register" className="primary-btn">Become a Seller</Link>
        </div>
        <div className="home-seller-side">
          <div className="seller-highlight-icon">🤝</div>
          <h3>List Your Vehicle</h3>
          <p>
            Manage your listings and booking requests
            from one convenient dashboard.
          </p>
        </div>
      </section>
    </div>
  );
}
export default Home;