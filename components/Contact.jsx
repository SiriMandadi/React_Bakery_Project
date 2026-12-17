
import React from 'react'
import './Contact.css'

function Contact() {
  return (
    <div className="contact-page">

      <div className="contact-heading">
        <h1>Get In Touch 💗</h1>
        <p>We'd love to hear from you! Let's make your moments sweeter.</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">
          <h2>Let's Talk!</h2>
          <p>
            Have a question or want to order something special?
            We're always happy to help!
          </p>

          <div className="contact-item">
            <span>📍</span>
            <div>
              <h3>Our Location</h3>
              <p>Hyderabad, Telangana, India</p>
            </div>
          </div>

          <div className="contact-item">
            <span>📞</span>
            <div>
              <h3>Phone Number</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-item">
            <span>✉️</span>
            <div>
              <h3>Email Address</h3>
              <p>sweetbliss@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <span>🕒</span>
            <div>
              <h3>Opening Hours</h3>
              <p>Monday - Saturday: 9 AM - 9 PM</p>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <h2>Send Us a Message</h2>

          <form onSubmit={(e) => {
            e.preventDefault()
            alert('Thank you! Your message has been sent successfully.')
            e.target.reset()
          }}>

            <input type="text" placeholder="Your Name" required />

            <input type="email" placeholder="Your Email" required />

            <input type="text" placeholder="Subject" required />

            <textarea placeholder="Write your message..." rows="5" required />

            <button type="submit">Send Message 💌</button>

          </form>
        </div>

      </div>

      <div className="contact-footer">
        <h2>Sweet moments start with us! 🧁</h2>
        <p>Thank you for choosing SweetBliss Bakery.</p>
      </div>

    </div>
  )
}

export default Contact
