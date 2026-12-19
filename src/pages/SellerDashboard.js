import React from "react";

function SellerDashboard({
  currentUser,
  vehicles = [],
  bookings = [],
  onAddVehicle,
  onEditVehicle,
  onDeleteVehicle,
  onBack
}) {
  // Current Seller ni vehicles
  const sellerVehicles = vehicles.filter(
    (vehicle) =>
      String(vehicle.sellerId) === String(currentUser?.id) ||
      vehicle.sellerEmail === currentUser?.email
  );

  // Current Seller ni vehicles ni bookings
  const sellerBookings = bookings.filter((booking) =>
    sellerVehicles.some(
      (vehicle) =>
        String(vehicle.id) === String(booking.vehicleId)
    )
  );

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h2>Seller Dashboard</h2>
          <p>Welcome, {currentUser?.name}</p>
        </div>
        <button className="login-btn" onClick={onBack}>Back to Home</button>
      </div>

      {/* Vehicle Management */}
      <div className="dashboard-card">
        <div className="dashboard-header">
          <h3>My Vehicles</h3>
          <button className="signup-btn" onClick={onAddVehicle}>+ Add Vehicle</button>
        </div>

        {sellerVehicles.length === 0 ? (
          <p>You have not added any vehicles yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Vehicle Name</th>
                  <th>Type</th>
                  <th>Price / Day</th>
                  <th>Availability</th>
                  <th>Approval Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {sellerVehicles.map((vehicle) => (
                  <tr key={vehicle.id}>
                    <td>{vehicle.name}</td>

                    <td>{vehicle.type}</td>

                    <td>
                      ₹{vehicle.pricePerDay || vehicle.price || 0}
                    </td>

                    <td>
                      {vehicle.status || "Available"}
                    </td>

                    <td>
                      {vehicle.approvalStatus || "Pending"}
                    </td>

                    <td>
                      <button className="login-btn" onClick={() => onEditVehicle(vehicle)}>Edit</button>
                      <button className="delete-btn" onClick={() => onDeleteVehicle(vehicle.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Booking Requests */}

      <div className="dashboard-card">
        <h3>Vehicle Booking Requests</h3>

        {sellerBookings.length === 0 ? (
          <p>No booking requests available.</p>
        ) : (
          <div className="table-responsive">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Vehicle</th>
                  <th>Buyer</th>
                  <th>Pickup Date</th>
                  <th>Return Date</th>
                  <th>Total Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {sellerBookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.vehicleName || "Vehicle"}</td>

                    <td>
                      {booking.buyerName || booking.buyerEmail || "-"}
                    </td>

                    <td>{booking.pickupDate || "-"}</td>

                    <td>{booking.returnDate || "-"}</td>

                    <td>₹{booking.totalAmount || 0}</td>

                    <td>{booking.status || "Pending"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
export default SellerDashboard;