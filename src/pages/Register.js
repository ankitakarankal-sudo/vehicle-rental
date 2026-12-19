import React from "react";
import { Link } from "react-router-dom";

function Register({ registerData, setRegisterData, onRegister }) {
  const handleChange = (event) => {
    const { name, value } = event.target;

    setRegisterData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onRegister(event);
  };

  return(
    <section className="auth-section">
      <div className="modal-content">
        <h2>Create DriveEase Account</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Full Name" value={registerData.name} onChange={handleChange} required/>
          <input type="email" name="email" placeholder="Email Address" value={registerData.email} onChange={handleChange} required/>
          <input type="tel" name="phone" placeholder="Phone Number" value={registerData.phone} onChange={handleChange} required/>
          <input type="password" name="password" placeholder="Create Password" value={registerData.password} onChange={handleChange} required/>
          <label>Select Account Type</label>
          <select name="role" value={registerData.role} onChange={handleChange}>
            <option value="Buyer">Buyer</option>
            <option value="Seller">Seller</option>
          </select>
          <button type="submit" className="signup-btn">Create Account</button>
        </form>
        <p>Already have an account?{" "}<Link to="/login">Login</Link></p>
      </div>
    </section>
  );
}
export default Register;