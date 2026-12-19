import React from "react";
function Contact({ contactData, setContactData, onContactSubmit }) {

  const handleChange = (e) => {
    const { name, value } = e.target;

    setContactData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (onContactSubmit) {
      onContactSubmit(e);
    }
  };
  return (
    <section className="contact-section section-padding" id="contact">

      {/* SECTION HEADING */}
      <div className="section-heading">
        <span>CONTACT DRIVE EASE</span>
        <h2>Get In Touch With Us</h2>
        <p>
          Have questions about vehicle rentals, bookings or
          vehicle listings? Contact our team for assistance.
        </p>
      </div>
      <div className="contact-container">

        {/* CONTACT INFORMATION */}
        <div className="contact-info">
          <h2>Let's Talk</h2>
          <p>
            We are here to help you with vehicle rental
            services and platform-related queries.
            Send us your questions and our team will assist you.
          </p>
          <div className="contact-detail">
            <span>📍</span>
            <div>
              <h3>Our Location</h3>
              <p>Surat, Gujarat, India</p>
            </div>
          </div>
          <div className="contact-detail">
            <span>📧</span>
            <div>
              <h3>Email Address</h3>
              <p>driveease@gmail.com</p>
            </div>
          </div>
          <div className="contact-detail">
            <span>📞</span>
            <div>
              <h3>Phone Number</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>
          <div className="contact-detail">
            <span>🕒</span>
            <div>
              <h3>Working Hours</h3>
              <p>Monday - Saturday</p>
              <p>9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="contact-form">
          <h2>Send Us a Message</h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Full Name</label>
            <input type="text" id="contact-name" name="name" placeholder="Enter your full name" value={contactData?.name || ""} onChange={handleChange} required/>
            <label htmlFor="contact-email">Email Address</label>
            <input type="email" id="contact-email" name="email" placeholder="Enter your email address" value={contactData?.email || ""} onChange={handleChange} required/>
            <label htmlFor="contact-phone">Phone Number</label>
            <input type="tel" id="contact-phone" name="phone" placeholder="Enter your phone number" value={contactData?.phone || ""} onChange={handleChange} required/>
            <label htmlFor="contact-subject">Subject</label>
            <input type="text" id="contact-subject" name="subject" placeholder="Enter message subject" value={contactData?.subject || ""} onChange={handleChange} required/>
            <label htmlFor="contact-message">Your Message</label>
            <textarea id="contact-message" name="message" rows="5" placeholder="Write your message here..." value={contactData?.message || ""} onChange={handleChange} required/>
            <button type="submit" className="search-btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
export default Contact;
