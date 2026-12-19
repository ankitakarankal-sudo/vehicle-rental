import React from "react";

function AdminDashboard({
  users = [],
  vehicles = [],
  bookings = [],
  onApproveVehicle,
  onRejectVehicle,
  onApproveBooking,
  onRejectBooking,
  onDeleteVehicle,
  onBack
}) {
  const buyers = users.filter(
    (user) => user.role === "Buyer"
  );

  const sellers = users.filter(
    (user) => user.role === "Seller"
  );

  return (
    <div className="dashboard-container">

      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div>
          <h2>Admin Dashboard</h2>
          <p>Welcome, Admin</p>
        </div>
        <button className="login-btn" onClick={onBack}>Back to Home</button>
      </div>

      {/* Statistics */}
      <div className="admin-stats">
        <div className="stat-card">
          <h3>{users.length}</h3>
          <p>Total Users</p>
        </div>

        <div className="stat-card">
          <h3>{buyers.length}</h3>
          <p>Total Buyers</p>
        </div>

        <div className="stat-card">
          <h3>{sellers.length}</h3>
          <p>Total Sellers</p>
        </div>

        <div className="stat-card">
          <h3>{vehicles.length}</h3>
          <p>Total Vehicles</p>
        </div>

        <div className="stat-card">
          <h3>{bookings.length}</h3>
          <p>Total Bookings</p>
        </div>
      </div>

      {/* User Management */}
      <div className="dashboard-card">
        <h3>User Management</h3>

        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <div className="table-responsive">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone || "-"}</td>
                    <td>{user.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Vehicle Management */}
      <div className="dashboard-card">
        <h3>Vehicle Management</h3>

        {vehicles.length === 0 ? (
          <p>No vehicles available.</p>
        ) : (
          <div className="table-responsive">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Vehicle</th>
                  <th>Type</th>
                  <th>Seller</th>
                  <th>Price / Day</th>
                  <th>Approval Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {vehicles.map((vehicle) => (
                  <tr key={vehicle.id}>
                    <td>{vehicle.name}</td>
                    <td>{vehicle.type}</td>
                    <td>{vehicle.sellerName || "-"}</td>
                    <td>₹{vehicle.pricePerDay || vehicle.price || 0}</td>
                    <td>{vehicle.approvalStatus || "Pending"}</td>

                    <td>
                      {vehicle.approvalStatus === "Pending" && (
                        <>
                          <button className="signup-btn" onClick={() => onApproveVehicle(vehicle.id)}>Approve</button>
                          <button className="delete-btn" onClick={() => onRejectVehicle(vehicle.id)}>Reject</button>
                        </>
                      )}
                      <button className="delete-btn" onClick={() => onDeleteVehicle(vehicle.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Booking Management */}
      <div className="dashboard-card">
        <h3>Booking Management</h3>

        {bookings.length === 0 ? (
          <p>No bookings available.</p>
        ) : (
          <div className="table-responsive">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Buyer</th>
                  <th>Vehicle</th>
                  <th>Pickup Date</th>
                  <th>Return Date</th>
                  <th>Total Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.buyerName || booking.buyerEmail || "-"}</td>
                    <td>{booking.vehicleName || "-"}</td>
                    <td>{booking.pickupDate || "-"}</td>
                    <td>{booking.returnDate || "-"}</td>
                    <td>₹{booking.totalAmount || 0}</td>
                    <td>{booking.status || "Pending"}</td>

                    <td>
                      {booking.status === "Pending" && (
                        <>
                          <button className="signup-btn" onClick={() => onApproveBooking(booking.id)}>Approve</button>
                          <button className="delete-btn" onClick={() => onRejectBooking(booking.id)}>Reject</button>
                        </>
                      )}
                    </td>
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
export default AdminDashboard;