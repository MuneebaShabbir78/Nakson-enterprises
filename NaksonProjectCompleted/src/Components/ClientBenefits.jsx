import React from "react";
import "../css/ClientBenefits.css";

const benefits = [
  {
    icon: "speed",
    title: "Aligned Timelines",
    description:
      "Parallel coordination across construction, IT and security milestones ensures smoother delivery and faster project completion.",
  },
  {
    icon: "verified_user",
    title: "Unified Compliance",
    description:
      "Consistent regulatory standards, quality checks and safety auditing across all projects and operational sites.",
  },
  {
    icon: "support_agent",
    title: "Dedicated Directors",
    description:
      "Direct access to experienced decision-makers, ensuring clear communication and professional guidance at every stage.",
  },
];

const ClientBenefits = () => {
  return (
    <section className="nakson-benefits-section">
      <div className="nakson-benefits-container">
        {/* Left Content */}
        <div className="nakson-benefits-intro">
          <div className="nakson-benefits-eyebrow">
            <span></span>
            <p>Client Benefits</p>
          </div>

          <h2>
            Why Multi-Division
            <span> Delivery Matters</span>
          </h2>

          <p className="nakson-benefits-description">
            Working with Nakson eliminates conflicting contractors, accelerates
            handovers, and ensures every technical and physical layer works in
            harmony. One coordinated approach, delivering excellence across
            every division.
          </p>

          <div className="nakson-benefits-highlight">
            <span className="material-symbols-outlined">check_circle</span>
            <p>One Partner. Multiple Solutions. Seamless Delivery.</p>
          </div>
        </div>

        {/* Right Benefit Cards */}
        <div className="nakson-benefits-grid">
          {benefits.map((benefit, index) => (
            <article className="nakson-benefit-card" key={benefit.title}>
              <div className="nakson-benefit-card-top">
                <span className="nakson-benefit-number">0{index + 1}</span>

                <span
                  className="material-symbols-outlined nakson-benefit-icon"
                  aria-hidden="true"
                >
                  {benefit.icon}
                </span>
              </div>

              <div className="nakson-benefit-content">
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>

              <div className="nakson-benefit-bottom">
                <span></span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientBenefits;
