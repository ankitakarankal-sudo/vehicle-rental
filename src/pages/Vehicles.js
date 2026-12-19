import React from "react";

function Vehicles({
  vehicles = [],
  category,
  setCategory,
  location,
  setLocation,
  onBookVehicle
}) {
  return(
    <section className="vehicles-section section-padding">

      <div className="section-heading">
        <span>OUR VEHICLE COLLECTION</span>
        <h2>Find the Right Vehicle for Your Journey</h2>
        <p>
          Explore our collection of cars and bikes. Choose your vehicle
          and enjoy a simple and comfortable rental experience.
        </p>
      </div>

    {/* Vehicle Search */}
    <div className="search-container">
        <div className="search-heading">
            <h2>Find Your Vehicle</h2>
            <p>Search vehicles by category and location.</p>
        </div>
    <div className="search-form">
                
    {/* First: Vehicle Category */}
    <div className="search-field">
        <label>Vehicle Category</label>
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="All">All Vehicles</option>
            <option value="Car">Cars</option>
            <option value="Bike">Bikes</option>
        </select>
    </div>

    {/* Second: Location */}
    <div className="search-field">
      <label>Location</label>
      <input type="text" placeholder="Enter location" value={location} onChange={(event) => setLocation(event.target.value)}/>
    </div>
    </div>
    </div>

      {/* Vehicle List */}
      <div className="vehicle-list-heading">
        <div className="section-heading">
          <span>AVAILABLE FOR RENT</span>
          <h2>Explore Available Vehicles</h2>
          <p>Select a vehicle that matches your travel needs.</p>
        </div>
      </div>

      {vehicles.length === 0 ? (
        <div className="no-vehicles">
          <h3>No Vehicles Available</h3>
          <p>
            We couldn't find any vehicles matching your search.
            Please try another category or location.
          </p>
        </div>
      ) : (
        <div className="vehicle-container">
          {vehicles.map((vehicle) => (
            <div className="vehicle-card" key={vehicle.id}>
              <div className="vehicle-image">
                <img src={ vehicle.image || "https://placehold.co/600x400?text=Vehicle"}alt={vehicle.name || "Rental vehicle"}/>

                <span className="vehicle-badge">{vehicle.type || "Vehicle"}</span>
              </div>

              <div className="vehicle-info">
                <div className="vehicle-title-row">
                  <h3>{vehicle.name}</h3>
                  <span className="availability">Available</span>
                </div>

                <p className="vehicle-location">📍 {vehicle.location || "Location not specified"}</p>

                <div className="vehicle-details">
                  <span>👥 {vehicle.seats || "N/A"} Seats</span>
                  <span>⛽ {vehicle.fuel || "N/A"}</span>
                </div>

                <p className="vehicle-description">Vehicle Number: {vehicle.vehicleNumber || "Not specified"}</p>
                <div className="vehicle-bottom">
                  <h4>
                    ₹{vehicle.pricePerDay ||
                      vehicle.price ||
                      vehicle.rentPerDay ||
                      0}
                    <small> / day</small>
                  </h4>
                  <button className="book-btn" onClick={() => onBookVehicle(vehicle)}>Book Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
export default Vehicles;