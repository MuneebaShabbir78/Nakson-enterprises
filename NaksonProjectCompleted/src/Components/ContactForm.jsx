import React, { useState } from "react";
import "../css/ContactForm.css";

const ContactForm = () => {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setResult("");

    const formData = new FormData(event.target);

    formData.append("access_key", "3e7137ff-6569-47c5-afd5-bd87f8869278");

    formData.append("subject", "New Corporate Inquiry - Nakson Enterprises");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message sent successfully! We'll get back to you soon.");
        event.target.reset();
      } else {
        setResult("Something went wrong. Please try again.");
      }
    } catch (error) {
      setResult("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-inner">
          <span className="contact-eyebrow">GET IN TOUCH</span>

          <h1>
            Corporate Offices &amp;
            <span> Direct Inquiries</span>
          </h1>

          <p>
            Reach our corporate desk for general correspondence, press, or
            division introductions. For project scoping, use our Enquire form.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="contact-container">
          {/* Left Sidebar */}
          <div className="contact-sidebar">
            {/* Contact Information */}
            <div className="contact-card">
              <h2>Contact Information</h2>

              <div className="contact-info-item">
                <span className="contact-icon">⌖</span>
                <div>
                  <h3>Location</h3>
                  <p>United Kingdom (UK)</p>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-icon">☎</span>
                <div>
                  <h3>Executive Desk</h3>
                  <p>+44 7537 893114</p>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-icon">✉</span>
                <div>
                  <h3>Email</h3>
                  <p>info@naksonenterprises.com</p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="contact-card">
              <h2>Business Hours</h2>

              <div className="hours-row">
                <span>Monday – Friday</span>
                <strong>08:30 – 10:00</strong>
              </div>

              <div className="hours-row">
                <span>Saturday</span>
                <strong>By Appointment</strong>
              </div>

              <div className="hours-row">
                <span>Security Operations Desk</span>
                <strong className="gold-text">24/7 Active</strong>
              </div>
            </div>

            {/* Social Channels */}
            <div className="contact-card">
              <h2>Social Channels</h2>

              <div className="contact-socials">
                <a href="#linkedin">LinkedIn</a>
                <a href="#instagram">Instagram</a>
                <a href="#x">X / Corporate</a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-card">
            <div className="form-heading">
              <span className="contact-eyebrow">CORPORATE INQUIRIES</span>

              <h2>Send a Direct Message</h2>

              <p>
                Have a question or business inquiry? Our team is here to assist
                you.
              </p>
            </div>

            <form className="contact-form" onSubmit={onSubmit}>
              {/* Web3Forms Email Configuration */}
              <input
                type="hidden"
                name="from_name"
                value="Nakson Enterprises Website"
              />

              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Work Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="name@company.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  name="inquiry_subject"
                  placeholder="How can we assist?"
                  required
                />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Share your inquiry details..."
                  required
                />
              </div>

              <button
                type="submit"
                className="contact-submit"
                disabled={loading}
              >
                <span>{loading ? "Sending Message..." : "Send Message"}</span>

                <span className="submit-arrow">{loading ? "..." : "↗"}</span>
              </button>

              {result && (
                <p
                  className={`contact-form-status ${
                    result.startsWith("Message sent") ? "success" : "error"
                  }`}
                >
                  {result}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactForm;
