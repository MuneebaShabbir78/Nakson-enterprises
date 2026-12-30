import React from "react";
import "../css/RestaurantOffer.css";

const services = [
  {
    icon: "restaurant",
    title: "Restaurant Management",
    description:
      "End-to-end operational leadership, venue governance, and daily service oversight tailored to maintain consistent brand standards.",
  },
  {
    icon: "concierge",
    title: "Hospitality Services",
    description:
      "Refined front-of-house protocols, guest welcoming standards, and corporate hospitality execution across dining environments.",
  },
  {
    icon: "local_dining",
    title: "Food & Beverage Operations",
    description:
      "Structured culinary coordination, inventory discipline, and beverage program management engineered for quality and reliability.",
  },
  {
    icon: "verified",
    title: "Customer Experience",
    description:
      "Thoughtful service pacing, ambiance alignment, and attentive guest engagement that turn every visit into a memorable occasion.",
  },
  {
    icon: "groups",
    title: "Staff & Operations Support",
    description:
      "Dedicated team training, shift structuring, and operational support systems that empower hospitality personnel to perform at their best.",
  },
];

const RestaurantOffer = () => {
  return (
    <section className="restaurant-services" id="services">
      <div className="restaurant-services-container">
        {/* Section Heading */}
        <div className="restaurant-services-heading">
          <div className="restaurant-services-label">
            <span className="restaurant-services-label-line"></span>
            <span>What We Offer</span>
          </div>

          <h2>Comprehensive Restaurant &amp; Hospitality Solutions</h2>
        </div>

        {/* Service Cards */}
        <div className="restaurant-services-grid">
          {services.map((service, index) => (
            <article
              className={`restaurant-service-card ${
                index < 3
                  ? "restaurant-service-card-top"
                  : "restaurant-service-card-bottom"
              }`}
              key={service.title}
            >
              <div className="restaurant-service-icon">
                <span className="material-symbols-outlined">
                  {service.icon}
                </span>
              </div>

              <div className="restaurant-service-card-content">
                <h3>{service.title}</h3>

                <p>{service.description}</p>
              </div>

              <span className="restaurant-service-card-number">
                0{index + 1}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RestaurantOffer;
