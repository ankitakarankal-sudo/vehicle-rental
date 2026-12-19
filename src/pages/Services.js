import React from "react";
import { Link } from "react-router-dom";

function Services() {
  return (
    <section className="services-section section-padding" id="services">

      {/* SECTION HEADING */}
      <div className="section-heading">
        <span>WHAT WE OFFER</span>
        <h2>Our Services</h2>
        <p>
          DriveEase provides simple and convenient vehicle
          rental services to make your journey comfortable.
        </p>
      </div>

      {/* SERVICES CARDS */}
      <div className="services-container">

        {/* SERVICE 1 */}
        <div className="service-card">
          <div className="service-icon">🚘</div>
          <h3>Car Rental</h3>
          <p>
            Choose from different cars for family trips,
            business travel and everyday transportation.
          </p>
          <Link to="/vehicles">Explore Cars</Link>
        </div>

        {/* SERVICE 2 */}
        <div className="service-card">
          <div className="service-icon">🏍️</div>
          <h3>Bike Rental</h3>
          <p>
            Find suitable bikes for daily travel,
            city rides and short-distance journeys.
          </p>
          <Link to="/vehicles">Explore Bikes</Link>
        </div>

        {/* SERVICE 3 */}
        <div className="service-card">
          <div className="service-icon">📅</div>
          <h3>Easy Online Booking</h3>
          <p>
            Select your preferred vehicle, choose rental
            dates and submit your booking request online.
          </p>
          <Link to="/vehicles">Book a Vehicle</Link>
        </div>

        {/* SERVICE 4 */}
        <div className="service-card">
          <div className="service-icon">🏢</div>
          <h3>Vehicle Listing</h3>
          <p>
            Vehicle owners can register and list their
            vehicles with rental prices and details.
          </p>
          <Link to="/register">Become a Seller</Link>
        </div>

        {/* SERVICE 5 */}
        <div className="service-card">
          <div className="service-icon">📋</div>
          <h3>Booking Management</h3>
          <p>
            View booking requests and manage booking
            information through your account dashboard.
          </p>
          <Link to="/login">Learn More</Link>
        </div>

        {/* SERVICE 6 */}
        <div className="service-card">
          <div className="service-icon">👨‍💼</div>
          <h3>Admin Management</h3>
          <p>
            Admin can manage users, review vehicle listings
            and monitor booking requests.
          </p>
          <Link to="/login">Learn More</Link>
        </div>
      </div>
    </section>
  );
}
export default Services;