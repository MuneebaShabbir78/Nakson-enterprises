import React from "react";
import "../css/ConstructionQualitySafety.css";
import const1 from "../assets/images/const1.jpeg";

const safetyPoints = [
  {
    icon: "verified",
    text: "Multi-stage structural & MEP quality inspections",
  },
  {
    icon: "health_and_safety",
    text: "Certified site safety officers and environmental compliance",
  },
  {
    icon: "schedule",
    text: "Milestone-locked delivery schedules and transparent budgets",
  },
];

const ConstructionQualitySafety = () => {
  return (
    <section className="quality-safety-section">
      <div className="quality-safety-container">
        {/* Image Side */}
        <div className="quality-image-wrapper">
          <img src={const1} alt="const1" className="quality-safety-image" />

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
          <span className="quality-label">Quality & Safety</span>

          <h2>
            Zero-Compromise <br className="quality-desktop-break" />
            Site Governance
          </h2>

          <p className="quality-description">
            Every Nakson site operates under strict structural inspection gates,
            certified material sourcing, and daily occupational safety
            briefings.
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

          <div className="quality-bottom-line"></div>

          <span className="quality-footer-text">
            QUALITY IS NEVER AN ACCIDENT.
          </span>
        </div>
      </div>
    </section>
  );
};

export default ConstructionQualitySafety;
