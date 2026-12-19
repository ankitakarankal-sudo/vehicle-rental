import React from "react";

function BuyerDashboard({
  currentUser,
  bookings = [],
  vehicles = [],
  onCancelBooking,
  onBack
}) {
  // Current Buyer ni bookings filter karvi
  const buyerBookings = bookings.filter(
    (booking) =>
      String(booking.buyerId) === String(currentUser?.id) ||
      booking.buyerEmail === currentUser?.email
  );

  return(
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h2>Buyer Dashboard</h2>
          <p>
            Welcome, {currentUser?.name}
          </p>
        </div>
        <button className="login-btn" onClick={onBack}>Back to Home</button>
      </div>

      <div className="dashboard-card">
        <h3>My Booking History</h3>

        {buyerBookings.length === 0 ? (
          <p>You have not made any bookings yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Vehicle</th>
                  <th>Pickup Date</th>
                  <th>Return Date</th>
                  <th>Total Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {buyerBookings.map((booking) => {
                  const vehicle = vehicles.find(
                    (item) =>
                      String(item.id) === String(booking.vehicleId)
                  );

                  return (
                    <tr key={booking.id}>
                      <td>{booking.vehicleName || vehicle?.name || "Vehicle"}</td>

                      <td>{booking.pickupDate || "-"}</td>

                      <td>{booking.returnDate || "-"}</td>

                      <td>₹{booking.totalAmount || 0}</td>

                      <td>
                        <span className="booking-status">{booking.status || "Pending"}</span>
                      </td>

                      <td>
                        {booking.status === "Pending" ? (
                          <button className="delete-btn" onClick={() => onCancelBooking(booking.id)}>Cancel</button>
                        ) : (
                          "-"
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
export default BuyerDashboard;