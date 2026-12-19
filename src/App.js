import React, { useEffect, useState } from "react";
import axios from "axios";
import { Routes, Route, useNavigate, Navigate } from "react-router-dom";
import "./App.css";

import Header from "./component/Header";
import Footer from "./component/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Vehicles from "./pages/Vehicles";
import Login from "./pages/Login";
import Register from "./pages/Register";

import BuyerDashboard from "./pages/BuyerDashboard";
import SellerDashboard from "./pages/SellerDashboard";
import AdminDashboard from "./pages/AdminDashboard";

const API_URL = "http://localhost:5000";

function App() {
  const navigate = useNavigate();

  // Main data
  const [users, setUsers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);

  // Logged in user
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("driveEaseUser")) || null;
    } catch {
      return null;
    }
  });

  // Messages
  const [message, setMessage] = useState("");

  // Modal
  const [activeModal, setActiveModal] = useState("");

  // Selected vehicle
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [editingVehicle, setEditingVehicle] = useState(null);

  // Search filters
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("");

  // Login form
  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  // Registration form
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "Buyer"
  });

  // Empty vehicle form
  const emptyVehicle = {
    name: "",
    type: "Car",
    image: "",
    vehicleNumber: "",
    price: "",
    location: "",
    seats: "",
    fuel: "",
    description: ""
  };

  const [vehicleData, setVehicleData] = useState(emptyVehicle);

  // Booking form
  const [bookingData, setBookingData] = useState({
    pickupDate: "",
    returnDate: ""
  });

  // Contact form
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  // Load data from JSON Server
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [
        usersResponse,
        vehiclesResponse,
        bookingsResponse
      ] = await Promise.all([
        axios.get(`${API_URL}/users`),
        axios.get(`${API_URL}/vehicles`),
        axios.get(`${API_URL}/bookings`)
      ]);

      setUsers(usersResponse.data);
      setVehicles(vehiclesResponse.data);
      setBookings(bookingsResponse.data);
    } catch (error) {
      console.error("Data loading error:", error);
      setMessage(
        "Cannot connect to JSON Server. Please start JSON Server on port 5000."
      );
    }
  };

  // Close modal
  const closeModal = () => {
    setActiveModal("");
    setSelectedVehicle(null);
    setEditingVehicle(null);
  };

  // Login
  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.get(`${API_URL}/users`, {
        params: {
          email: loginData.email,
          password: loginData.password
        }
      });

      const user = response.data[0];

      if (!user) {
        setMessage("Invalid email or password.");
        return;
      }

      setCurrentUser(user);
      localStorage.setItem("driveEaseUser", JSON.stringify(user));

      setLoginData({
        email: "",
        password: ""
      });

      setMessage("Login successful!");
      navigate("/");
    } catch (error) {
      console.error(error);
      setMessage("Login failed. Please try again.");
    }
  };

  // Registration
  const handleRegister = async (event) => {
    event.preventDefault();

    try {
      const existingUser = await axios.get(`${API_URL}/users`, {
        params: {
          email: registerData.email
        }
      });

      if (existingUser.data.length > 0) {
        setMessage("This email is already registered.");
        return;
      }

      const response = await axios.post(
        `${API_URL}/users`,
        registerData
      );

      setUsers((previous) => [
        ...previous,
        response.data
      ]);

      setCurrentUser(response.data);

      localStorage.setItem(
        "driveEaseUser",
        JSON.stringify(response.data)
      );

      setRegisterData({
        name: "",
        email: "",
        phone: "",
        password: "",
        role: "Buyer"
      });

      setMessage("Registration successful!");
      navigate("/");
    } catch (error) {
      console.error(error);
      setMessage("Registration failed. Please try again.");
    }
  };

  // Open Login Page
  const openLogin = () => {
    setMessage("");
    navigate("/login");
  };

  // Open Registration Page
  const openRegister = () => {
    setMessage("");

    setRegisterData((previous) => ({
      ...previous,
      role: "Buyer"
    }));

    navigate("/register");
  };

  // Become Seller
  const handleBecomeSeller = () => {
    setMessage("");

    setRegisterData((previous) => ({
      ...previous,
      role: "Seller"
    }));

    navigate("/register");
  };

  // Logout
  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("driveEaseUser");

    setActiveModal("");
    setMessage("You have logged out.");

    navigate("/");
  };

  // Dashboard
  const handleDashboard = () => {
    if (!currentUser) {
      openLogin();
      return;
    }

    navigate("/dashboard");
  };

  const handleBackHome = () => {
    navigate("/");
  };

  // Vehicle filtering
  const filteredVehicles = vehicles.filter((vehicle) => {
    const approved =
      vehicle.approvalStatus === "Approved";

    const available =
      vehicle.status === "Available";

    const matchesCategory =
      category === "All" ||
      vehicle.type?.toLowerCase() === category.toLowerCase();

    const matchesLocation =
      !location ||
      vehicle.location?.toLowerCase().includes(location.toLowerCase());

    return (
      approved &&
      available &&
      matchesCategory &&
      matchesLocation
    );
  });

  // Add Vehicle
  const handleAddVehicle = () => {
    if (!currentUser || currentUser.role !== "Seller") {
      openLogin();
      return;
    }

    setEditingVehicle(null);
    setVehicleData(emptyVehicle);
    setMessage("");
    setActiveModal("vehicle");
  };

  // Edit Vehicle
  const handleEditVehicle = (vehicle) => {
    setEditingVehicle(vehicle);

    setVehicleData({
      name: vehicle.name || "",
      type: vehicle.type || "Car",
      image: vehicle.image || "",
      vehicleNumber: vehicle.vehicleNumber || "",
      price: vehicle.price || "",
      location: vehicle.location || "",
      seats: vehicle.seats || "",
      fuel: vehicle.fuel || "",
      description: vehicle.description || ""
    });

    setMessage("");
    setActiveModal("vehicle");
  };

  // Save Vehicle
  const handleSaveVehicle = async (event) => {
    event.preventDefault();

    try {
      const vehiclePayload = {
        ...vehicleData,
        price: Number(vehicleData.price),
        seats: Number(vehicleData.seats),
        sellerId: currentUser.id,
        sellerName: currentUser.name,
        status: "Available",
        approvalStatus: editingVehicle
          ? editingVehicle.approvalStatus
          : "Pending"
      };

      if (editingVehicle) {
        const response = await axios.put(
          `${API_URL}/vehicles/${editingVehicle.id}`,
          {
            ...editingVehicle,
            ...vehiclePayload
          }
        );

        setVehicles((previous) =>
          previous.map((vehicle) =>
            vehicle.id === editingVehicle.id
              ? response.data
              : vehicle
          )
        );

        setMessage("Vehicle updated successfully.");
      } else {
        const response = await axios.post(
          `${API_URL}/vehicles`,
          vehiclePayload
        );

        setVehicles((previous) => [
          ...previous,
          response.data
        ]);

        setMessage(
          "Vehicle added successfully. Waiting for Admin approval."
        );
      }

      setVehicleData(emptyVehicle);
      setEditingVehicle(null);
      setActiveModal("");
    } catch (error) {
      console.error(error);
      setMessage("Unable to save vehicle.");
    }
  };

  // Delete Vehicle
  const handleDeleteVehicle = async (vehicleId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this vehicle?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/vehicles/${vehicleId}`);

      setVehicles((previous) =>
        previous.filter(
          (vehicle) => vehicle.id !== vehicleId
        )
      );

      setMessage("Vehicle deleted successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Unable to delete vehicle.");
    }
  };

  // Book Vehicle
  const handleBookVehicle = (vehicle) => {
    if (!currentUser) {
      setMessage("Please login before booking a vehicle.");
      openLogin();
      return;
    }

    if (currentUser.role !== "Buyer") {
      setMessage("Only Buyers can book vehicles.");
      return;
    }

    setSelectedVehicle(vehicle);

    setBookingData({
      pickupDate: "",
      returnDate: ""
    });

    setMessage("");
    setActiveModal("booking");
  };

  // Submit Booking
  const handleBookingSubmit = async (event) => {
    event.preventDefault();

    if (!selectedVehicle) return;

    const pickup = new Date(bookingData.pickupDate);
    const returning = new Date(bookingData.returnDate);

    if (
      !bookingData.pickupDate ||
      !bookingData.returnDate ||
      Number.isNaN(pickup.getTime()) ||
      Number.isNaN(returning.getTime())
    ) {
      setMessage("Please select valid pickup and return dates.");
      return;
    }

    if (returning <= pickup) {
      setMessage("Return date must be after pickup date.");
      return;
    }

    const days = Math.ceil(
      (returning - pickup) / (1000 * 60 * 60 * 24)
    );

    const overlappingBooking = bookings.some((booking) => {
      const sameVehicle =
        String(booking.vehicleId) === String(selectedVehicle.id);

      const activeBooking = [
        "Pending",
        "Approved"
      ].includes(booking.status);

      if (!sameVehicle || !activeBooking) return false;

      const existingPickup = new Date(booking.pickupDate);
      const existingReturn = new Date(booking.returnDate);

      return (
        pickup < existingReturn &&
        returning > existingPickup
      );
    });

    if (overlappingBooking) {
      setMessage(
        "This vehicle is already booked for the selected dates."
      );
      return;
    }

    const pricePerDay = Number(
      selectedVehicle.pricePerDay ||
      selectedVehicle.price ||
      selectedVehicle.rentPerDay ||
      0
    );

    const newBooking = {
      buyerId: currentUser.id,
      buyerName: currentUser.name,
      buyerEmail: currentUser.email,
      vehicleId: selectedVehicle.id,
      vehicleName: selectedVehicle.name,
      sellerId: selectedVehicle.sellerId,
      pickupDate: bookingData.pickupDate,
      returnDate: bookingData.returnDate,
      totalAmount: days * pricePerDay,
      status: "Pending",
      createdAt: new Date().toISOString()
    };

    try {
      const response = await axios.post(
        `${API_URL}/bookings`,
        newBooking
      );

      setBookings((previous) => [
        ...previous,
        response.data
      ]);

      setActiveModal("");
      setSelectedVehicle(null);
      setMessage("Booking request submitted successfully.");

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      setMessage("Booking failed. Please try again.");
    }
  };

  // Cancel Buyer Booking
  const handleCancelBooking = async (bookingId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
      const booking = bookings.find(
        (item) => String(item.id) === String(bookingId)
      );

      if (!booking || booking.status !== "Pending") {
        setMessage("Only pending bookings can be cancelled.");
        return;
      }

      const response = await axios.patch(
        `${API_URL}/bookings/${bookingId}`,
        { status: "Cancelled" }
      );

      setBookings((previous) =>
        previous.map((item) =>
          String(item.id) === String(bookingId)
            ? response.data
            : item
        )
      );

      setMessage("Booking cancelled successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Unable to cancel booking.");
    }
  };

  // Admin Vehicle Approval
  const updateVehicleApproval = async (vehicleId, status) => {
    try {
      const response = await axios.patch(
        `${API_URL}/vehicles/${vehicleId}`,
        { approvalStatus: status }
      );

      setVehicles((previous) =>
        previous.map((item) =>
          String(item.id) === String(vehicleId)
            ? response.data
            : item
        )
      );

      setMessage(`Vehicle ${status.toLowerCase()} successfully.`);
    } catch (error) {
      console.error(error);
      setMessage("Unable to update vehicle approval.");
    }
  };

  const handleApproveVehicle = (vehicleId) => {
    updateVehicleApproval(vehicleId, "Approved");
  };

  const handleRejectVehicle = (vehicleId) => {
    updateVehicleApproval(vehicleId, "Rejected");
  };

  // Admin Booking Approval
  const updateBookingStatus = async (bookingId, status) => {
    try {
      const response = await axios.patch(
        `${API_URL}/bookings/${bookingId}`,
        { status }
      );

      setBookings((previous) =>
        previous.map((booking) =>
          String(booking.id) === String(bookingId)
            ? response.data
            : booking
        )
      );

      setMessage(`Booking ${status.toLowerCase()} successfully.`);
    } catch (error) {
      console.error(error);
      setMessage("Unable to update booking status.");
    }
  };

  const handleApproveBooking = (bookingId) => {
    updateBookingStatus(bookingId, "Approved");
  };

  const handleRejectBooking = (bookingId) => {
    updateBookingStatus(bookingId, "Rejected");
  };

  // Contact Form
  const handleContactSubmit = async (event) => {
    event.preventDefault();

    try {
      await axios.post(`${API_URL}/contacts`, {
        ...contactData,
        createdAt: new Date().toISOString()
      });

      setContactData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });

      setMessage("Your message has been submitted successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Unable to submit your message.");
    }
  };

  // Dashboard
  const renderDashboard = () => {
    if (!currentUser) {
      return (
        <div className="dashboard-container">
          <h2>Please Login First</h2>
          <button className="login-btn" onClick={openLogin}>
            Login
          </button>
        </div>
      );
    }

    if (currentUser.role === "Buyer") {
      return (
        <BuyerDashboard
          currentUser={currentUser}
          bookings={bookings}
          vehicles={vehicles}
          onCancelBooking={handleCancelBooking}
          onBack={handleBackHome}
        />
      );
    }

    if (currentUser.role === "Seller") {
      return (
        <SellerDashboard
          currentUser={currentUser}
          vehicles={vehicles}
          bookings={bookings}
          onAddVehicle={handleAddVehicle}
          onEditVehicle={handleEditVehicle}
          onDeleteVehicle={handleDeleteVehicle}
          onBack={handleBackHome}
        />
      );
    }

    if (currentUser.role === "Admin") {
      return (
        <AdminDashboard
          users={users}
          vehicles={vehicles}
          bookings={bookings}
          onApproveVehicle={handleApproveVehicle}
          onRejectVehicle={handleRejectVehicle}
          onApproveBooking={handleApproveBooking}
          onRejectBooking={handleRejectBooking}
          onDeleteVehicle={handleDeleteVehicle}
          onBack={handleBackHome}
        />
      );
    }

    return <p>Invalid user role.</p>;
  };

  return (
    <div className="app">
      <Header
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/about"
            element={
              <About onBecomeSeller={handleBecomeSeller} />
            }
          />

          <Route path="/services" element={<Services />} />

          <Route
            path="/vehicles"
            element={
              <Vehicles
                vehicles={filteredVehicles}
                category={category}
                setCategory={setCategory}
                location={location}
                setLocation={setLocation}
                onBookVehicle={handleBookVehicle}
              />
            }
          />

          <Route
            path="/contact"
            element={
              <Contact
                contactData={contactData}
                setContactData={setContactData}
                onContactSubmit={handleContactSubmit}
              />
            }
          />

          <Route
            path="/login"
            element={
              <Login
                loginData={loginData}
                setLoginData={setLoginData}
                onLogin={handleLogin}
              />
            }
          />

          <Route
            path="/register"
            element={
              <Register
                registerData={registerData}
                setRegisterData={setRegisterData}
                onRegister={handleRegister}
              />
            }
          />

          <Route
            path="/dashboard"
            element={renderDashboard()}
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </main>

      <Footer />

      {/* General Message */}
      {message && (
        <div className="app-message">
          <p>{message}</p>
          <button onClick={() => setMessage("")}>×</button>
        </div>
      )}

      {/* Add / Edit Vehicle Modal */}
      {activeModal === "vehicle" && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button
              className="modal-close"
              onClick={closeModal}
            >
              ×
            </button>

            <h2>
              {editingVehicle ? "Edit Vehicle" : "Add New Vehicle"}
            </h2>

            <form onSubmit={handleSaveVehicle}>
              <input
                type="text"
                placeholder="Vehicle Name"
                value={vehicleData.name}
                onChange={(event) =>
                  setVehicleData({
                    ...vehicleData,
                    name: event.target.value
                  })
                }
                required
              />

              <label>Vehicle Type</label>
              <select
                value={vehicleData.type}
                onChange={(event) =>
                  setVehicleData({
                    ...vehicleData,
                    type: event.target.value
                  })
                }
              >
                <option value="Car">Car</option>
                <option value="Bike">Bike</option>
              </select>

              <input
                type="text"
                placeholder="Vehicle Image URL"
                value={vehicleData.image}
                onChange={(event) =>
                  setVehicleData({
                    ...vehicleData,
                    image: event.target.value
                  })
                }
              />

              <input
                type="text"
                placeholder="Vehicle Number"
                value={vehicleData.vehicleNumber}
                onChange={(event) =>
                  setVehicleData({
                    ...vehicleData,
                    vehicleNumber: event.target.value
                  })
                }
                required
              />

              <input
                type="number"
                min="1"
                placeholder="Rental Price Per Day"
                value={vehicleData.price}
                onChange={(event) =>
                  setVehicleData({
                    ...vehicleData,
                    price: event.target.value
                  })
                }
                required
              />

              <input
                type="text"
                placeholder="Location"
                value={vehicleData.location}
                onChange={(event) =>
                  setVehicleData({
                    ...vehicleData,
                    location: event.target.value
                  })
                }
                required
              />

              <input
                type="number"
                min="1"
                placeholder="Number of Seats"
                value={vehicleData.seats}
                onChange={(event) =>
                  setVehicleData({
                    ...vehicleData,
                    seats: event.target.value
                  })
                }
                required
              />

              <input
                type="text"
                placeholder="Fuel Type"
                value={vehicleData.fuel}
                onChange={(event) =>
                  setVehicleData({
                    ...vehicleData,
                    fuel: event.target.value
                  })
                }
              />

              <textarea
                placeholder="Vehicle Description"
                value={vehicleData.description}
                onChange={(event) =>
                  setVehicleData({
                    ...vehicleData,
                    description: event.target.value
                  })
                }
                rows="3"
              />

              <button type="submit" className="signup-btn">
                {editingVehicle ? "Update Vehicle" : "Add Vehicle"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Booking Modal */}
      {activeModal === "booking" && selectedVehicle && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button
              className="modal-close"
              onClick={closeModal}
            >
              ×
            </button>

            <h2>Book Your Vehicle</h2>
            <h3>{selectedVehicle.name}</h3>

            <p>
              Rental Price: ₹
              {selectedVehicle.pricePerDay ||
                selectedVehicle.price ||
                selectedVehicle.rentPerDay ||
                0} / day
            </p>

            <form onSubmit={handleBookingSubmit}>
              <label>Pickup Date</label>
              <input
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={bookingData.pickupDate}
                onChange={(event) =>
                  setBookingData({
                    ...bookingData,
                    pickupDate: event.target.value
                  })
                }
                required
              />

              <label>Return Date</label>
              <input
                type="date"
                min={
                  bookingData.pickupDate ||
                  new Date().toISOString().split("T")[0]
                }
                value={bookingData.returnDate}
                onChange={(event) =>
                  setBookingData({
                    ...bookingData,
                    returnDate: event.target.value
                  })
                }
                required
              />

              <button type="submit" className="signup-btn">
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
