import React, { useState } from "react";
import "../css/Enquire.css";

const Enquire = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setResult("");

    const formData = new FormData(event.target);

    formData.append("access_key", "3e7137ff-6569-47c5-afd5-bd87f8869278");

    formData.append("subject", "New Project Enquiry - Nakson Enterprises");

    formData.append("from_name", "Nakson Enterprises Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult(
          "Enquiry submitted successfully! Our team will contact you soon.",
        );
        event.target.reset();
      } else {
        setResult("Something went wrong. Please try again.");
      }
    } catch (error) {
      setResult("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const sectors = [
    {
      value: "restaurant",
      icon: "restaurant",
      title: "Restaurant",
    },
    {
      value: "construction",
      icon: "architecture",
      title: "Construction",
    },
    {
      value: "it",
      icon: "memory",
      title: "IT & Tech",
    },
    {
      value: "security",
      icon: "shield_lock",
      title: "Security",
    },
  ];

  const budgets = [
    { value: "25k-50k", label: "$25k – $50k" },
    { value: "50k-150k", label: "$50k – $150k" },
    { value: "150k-500k", label: "$150k – $500k" },
    { value: "500k+", label: "$500k+" },
  ];

  return (
    <main className="enquire-page">
      {/* Hero Section */}
      <section className="enquire-hero">
        <div className="enquire-hero-inner">
          <span className="enquire-eyebrow">PROJECT SCOPING</span>

          <h1>
            Request a <span>Tailored Proposal</span>
          </h1>

          <p>
            Select your required division, share your project scope, and
            indicate an estimated budget range so our directors can prepare an
            accurate briefing.
          </p>

          <div className="enquire-hero-line"></div>
        </div>
      </section>

      {/* Enquiry Form Section */}
      <section className="enquire-section">
        <div className="enquire-container">
          <form className="enquire-form" onSubmit={onSubmit}>
            {/* Form Header */}
            <div className="enquire-form-header">
              <span className="enquire-eyebrow">LET'S WORK TOGETHER</span>

              <h2>Project Enquiry Form</h2>

              <p>
                Share your requirements with us. Our team will review your
                submission and get in touch.
              </p>
            </div>

            {/* 1. Business Sector */}
            <div className="enquire-group">
              <div className="enquire-section-heading">
                <span className="enquire-step">01</span>

                <div>
                  <h3>Select Business Sector</h3>
                  <p>Choose the division relevant to your project.</p>
                </div>
              </div>

              <div className="sector-grid">
                {sectors.map((sector) => (
                  <label className="sector-option" key={sector.value}>
                    <input
                      type="radio"
                      name="sector"
                      value={sector.value}
                      defaultChecked={sector.value === "restaurant"}
                      required
                    />

                    <div className="sector-card">
                      <span className="material-symbols-outlined sector-icon">
                        {sector.icon}
                      </span>

                      <span className="sector-title">{sector.title}</span>

                      <span className="sector-check">✓</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* 2. Budget Selection */}
            <div className="enquire-group">
              <div className="enquire-section-heading">
                <span className="enquire-step">02</span>

                <div>
                  <h3>Estimated Investment Range</h3>
                  <p>Select your approximate project budget.</p>
                </div>
              </div>

              <div className="budget-grid">
                {budgets.map((budget) => (
                  <label className="budget-option" key={budget.value}>
                    <input
                      type="radio"
                      name="budget"
                      value={budget.value}
                      defaultChecked={budget.value === "50k-150k"}
                      required
                    />

                    <span className="budget-card">{budget.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* 3. Project Details */}
            <div className="enquire-group">
              <div className="enquire-section-heading">
                <span className="enquire-step">03</span>

                <div>
                  <h3>Project & Contact Details</h3>
                  <p>
                    Provide your contact information and project requirements.
                  </p>
                </div>
              </div>

              {/* Name and Organization */}
              <div className="enquire-fields-grid">
                <div className="enquire-field">
                  <label htmlFor="enquire-name">
                    Full Name <span>*</span>
                  </label>

                  <input
                    type="text"
                    id="enquire-name"
                    name="name"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="enquire-field">
                  <label htmlFor="enquire-organization">Organization</label>

                  <input
                    type="text"
                    id="enquire-organization"
                    name="organization"
                    placeholder="Company or estate name"
                  />
                </div>

                {/* Email and Phone */}
                <div className="enquire-field">
                  <label htmlFor="enquire-email">
                    Work Email <span>*</span>
                  </label>

                  <input
                    type="email"
                    id="enquire-email"
                    name="email"
                    placeholder="name@company.com"
                    required
                  />
                </div>

                <div className="enquire-field">
                  <label htmlFor="enquire-phone">Phone Number</label>

                  <input
                    type="tel"
                    id="enquire-phone"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              {/* Project Brief */}
              <div className="enquire-field enquire-message-field">
                <label htmlFor="enquire-message">
                  Project Brief & Timeline <span>*</span>
                </label>

                <textarea
                  id="enquire-message"
                  name="message"
                  rows="5"
                  placeholder="Describe your site, target timeline, and key requirements..."
                  required
                ></textarea>
              </div>
            </div>

            {/* Submit Section */}
            <div className="enquire-submit-section">
              <div className="enquire-submit-note">
                <span className="material-symbols-outlined">verified_user</span>

                <p>Your information will be handled confidentially.</p>
              </div>

              <button
                type="submit"
                className="enquire-submit"
                disabled={loading}
              >
                <span>
                  {loading ? "Submitting Enquiry..." : "Submit Project Enquiry"}
                </span>

                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>

            {/* Form Status */}
            {result && (
              <p
                className={`enquire-status ${
                  result.startsWith("Enquiry submitted") ? "success" : "error"
                }`}
                role="status"
              >
                {result}
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
};

export default Enquire;
