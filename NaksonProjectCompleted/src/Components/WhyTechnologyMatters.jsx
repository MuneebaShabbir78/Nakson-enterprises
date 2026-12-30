import React from "react";
import "../css/WhyTechnologyMatters.css";

const benefits = [
  {
    number: "01",
    title: "Smarter Business Operations.",
    description:
      "Connected systems eliminate friction across teams, giving leadership real-time visibility into every core workflow.",
  },
  {
    number: "02",
    title: "Better Decision Making.",
    description:
      "Structured data intelligence turns operational noise into clear, confident strategic action.",
  },
  {
    number: "03",
    title: "Improved Efficiency.",
    description:
      "Purpose-built automation frees skilled people from repetitive tasks to focus on high-value outcomes.",
  },
  {
    number: "04",
    title: "Future-Ready Businesses.",
    description:
      "Adaptable digital foundations ensure your organisation thrives through market shifts and technological change.",
  },
];

const WhyTechnologyMatters = () => {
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
          <span className="why-tech-eyebrow">WHY TECHNOLOGY MATTERS</span>

          <h2>
            Technology Is No Longer Optional.
            <br />
            <span>It's Essential.</span>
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

export default WhyTechnologyMatters;
