import React from "react";
import "../css/ConstructionQualitySafety.css";
import sec2 from "../assets/images/sec2.jpeg";

const safetyPoints = [
  {
    icon: "verified",
    text: "Pinpointing physical, perimeter, and procedural exposures across your premises.",
  },
  {
    icon: "health_and_safety",
    text: "Evaluating likelihood and potential operational impact to prioritize action.",
  },
  {
    icon: "schedule",
    text: "Designing layered deterrents and clear access protocols before incidents occur.",
  },
];

const SecurityRiskManagement = () => {
  return (
    <section className="quality-safety-section">
      <div className="quality-safety-container">
        {/* Image Side */}
        <div className="quality-image-wrapper">
          <img src={sec2} alt="sec2" className="quality-safety-image" />

          <div className="quality-image-overlay"></div>

          <div className="quality-image-caption">
            <span>OUR COMMITMENT</span>
            <h3>
              Built on Quality.
              <br />
              Driven by Safety.
            </h3>
          </div>
        </div>

        {/* Content Side */}
        <div className="quality-content">
          <span className="quality-label">Risk Management</span>

          <h2>
            Proactive Risk Clarity
            <br className="quality-desktop-break" />
            Across Every Layer
          </h2>

          <p className="quality-description">
            Effective risk management replaces guesswork with structured
            foresight. We focus on four continuous disciplines that help
            organizations anticipate disruption and protect continuity.
          </p>

          {/* Safety Points */}
          <div className="quality-points">
            {safetyPoints.map((point, index) => (
              <div className="quality-point" key={index}>
                <div className="quality-point-icon">
                  <span className="material-symbols-outlined">
                    {point.icon}
                  </span>
                </div>

                <p>{point.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecurityRiskManagement;
