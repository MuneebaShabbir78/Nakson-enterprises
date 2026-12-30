import React from "react";
import "../css/RestaurantExpertise.css";
import rest2 from "../assets/images/rest2.jpeg";

const expertiseItems = [
  {
    icon: "analytics",
    title: "Restaurant Operations",
    description:
      "Disciplined floor management, kitchen coordination, and repeatable operating procedures built for consistency at scale.",
  },
  {
    icon: "workspace_premium",
    title: "Service Quality",
    description:
      "Rigorous attention to table presentation, timing, and team etiquette aligned with international hospitality benchmarks.",
  },
  {
    icon: "sentiment_satisfied",
    title: "Customer Satisfaction",
    description:
      "Guest-centric hospitality workflows that cultivate trust, comfort, and lasting loyalty across every dining experience.",
  },
];

const RestaurantExpertise = () => {
  return (
    <section className="restaurant-expertise">
      <div className="restaurant-expertise-container">
        <div className="restaurant-expertise-grid">
          {/* Left Content */}
          <div className="restaurant-expertise-content">
            <div className="restaurant-expertise-label">
              <span className="expertise-label-line"></span>
              <span>Our Expertise</span>
            </div>

            <h2>Operational Precision Across Every Dining Touchpoint</h2>

            <div className="expertise-heading-divider"></div>

            <div className="expertise-list">
              {expertiseItems.map((item, index) => (
                <div className="expertise-item" key={item.title}>
                  <div className="expertise-icon">
                    <span className="material-symbols-outlined">
                      {item.icon}
                    </span>
                  </div>

                  <div className="expertise-item-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <span className="expertise-number">0{index + 1}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="restaurant-expertise-image-wrapper">
            <div className="restaurant-expertise-image">
              <img src={rest2} alt="rest2" className="rest2" />
            </div>

            <div className="expertise-image-accent"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RestaurantExpertise;
