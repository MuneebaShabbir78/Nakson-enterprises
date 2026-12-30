import React from "react";
import "../css/ConstructionCapabilities.css";

const capabilities = [
  {
    icon: "villa",
    title: "Residential Construction",
    description:
      "Custom luxury residences, private estates, and architectural villas executed with bespoke stonework, glazing, and smart home integration.",
  },
  {
    icon: "apartment",
    title: "Commercial Construction",
    description:
      "Corporate headquarters, retail flagships, and hospitality venues engineered for code compliance, acoustics, and longevity.",
  },
  {
    icon: "home_repair_service",
    title: "Renovation & Remodeling",
    description:
      "Structural retrofits, interior tenant improvements, and architectural restorations with minimal disruption to adjacent operations.",
  },
  {
    icon: "engineering",
    title: "Project Management",
    description:
      "Cost control, subcontractor governance, procurement scheduling, and weekly executive site reporting.",
  },
];

const ConstructionCapabilities = () => {
  return (
    <section className="capabilities-section">
      <div className="capabilities-container">
        {/* Section Heading */}
        <div className="capabilities-heading">
          <span className="capabilities-label">Core Capabilities</span>

          <h2>
            Full-Spectrum <br className="desktop-break" />
            Structural Delivery
          </h2>

          <p>
            Delivering excellence through precision, innovation, and exceptional
            construction expertise.
          </p>
        </div>

        {/* Capability Cards */}
        <div className="capabilities-grid">
          {capabilities.map((item, index) => (
            <div className="capability-card" key={index}>
              <div className="capability-icon">
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <span className="capability-number">0{index + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConstructionCapabilities;
