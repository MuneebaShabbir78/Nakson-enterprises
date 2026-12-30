import React from "react";
import "../css/WhyTechnologyMatters.css";

const benefits = [
  {
    number: "01",
    title: "Security Consultancy",
    description:
      "Independent advisory to help align site security posture, procedures, and resource planning with business objectives. ",
  },
  {
    number: "02",
    title: "CCTV & Surveillance",
    description:
      "Thoughtful camera coverage planning and visual monitoring frameworks designed to deter incidents and improve site visibility. ",
  },
  {
    number: "03",
    title: "Risk Assessment",
    description:
      "Methodical evaluation of physical perimeters, operational workflows, and potential vulnerabilities before issues arise. ",
  },
  {
    number: "04",
    title: "Security Management",
    description:
      " Coordinated oversight of site security policies, escalation procedures, and ongoing operational reviews. ",
  },
];

const SecuritySolutions = () => {
  return (
    <section className="why-tech-section">
      {/* Background Image */}
      <img
        src="https://lh3.googleusercontent.com/aida/ALJJyrDxezjkBeN6VJGdRdLmeiXGk-_DW5JjQTq5KFtb6OkB7CR_Ph3PCRpgvgHyW6_aR3-b9Z634rn_Tt2zAXNWgmfAzGnCFHe9-tGtuEwRAMRULkAjXDr4ijusUUYXg6QNzC4gERK5QqEyaRltE3oSJrnItTw3UwIZwYI7a_LS-ms05qeiLHF2LaP0lWpgnRqC28iMWbfkzdk1XkVDEuHb9pb76w0U7hYpSPgajBiQCqc0dSa3l2OpejsePCnOOQ"
        alt="Futuristic architectural horizon with warm golden lighting"
        className="why-tech-background"
      />

      {/* Dark Overlay */}
      <div className="why-tech-overlay"></div>

      <div className="why-tech-container">
        {/* Heading */}
        <div className="why-tech-heading">
          <span className="why-tech-eyebrow">Our Security Solutions</span>

          <h2>
            Comprehensive Security
            <br />
            <span>Solutions.</span>
          </h2>
        </div>

        {/* Benefits */}
        <div className="why-tech-grid">
          {benefits.map((benefit) => (
            <article className="why-tech-item" key={benefit.number}>
              <div className="why-tech-dot"></div>

              <div className="why-tech-content">
                <span className="why-tech-number">{benefit.number}</span>

                <h3>{benefit.title}</h3>

                <p>{benefit.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecuritySolutions;
