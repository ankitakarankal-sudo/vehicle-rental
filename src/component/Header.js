import React from "react";
import { Link } from "react-router-dom";

function Header({ currentUser, onLogout }){
  return(
    <header className="header">
      <div className="header-container">

        {/* Logo */}
        <div className="logo">
          <Link to="/" className="logo-link">
            <span className="logo-icon">🚘</span>
            <h2>DriveEase</h2>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="navbar">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/vehicles">Vehicles</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact Us</Link>
        </nav>

        {/* User Buttons */}
        <div className="header-buttons">
          {currentUser ? (
            <>
              <span className="user-welcome">Welcome, {currentUser.name}</span>
              <Link to="/dashboard" className="login-btn">My Account</Link>
              <button className="signup-btn" onClick={onLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="login-btn">Login</Link>
              <Link to="/register" className="signup-btn">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
export default Header;