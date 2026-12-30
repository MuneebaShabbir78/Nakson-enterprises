import React from "react";
import "../css/ServicesSectionOne.css";
import { Link } from "react-router-dom";
import tech1 from "../assets/images/tech1.jpeg";
import const1 from "../assets/images/const1.jpeg";
import sec1 from "../assets/images/sec1.jpeg";
import rest1 from "../assets/images/rest1.jpeg";

const services = [
  {
    id: "hospitality",
    number: "01",
    title: "Restaurant & Hospitality",
    icon: "restaurant",
    image: rest1,
    description:
      "Professional hospitality solutions, restaurant operations and food service management designed to improve customer experiences and operational excellence.",
    features: [
      "Restaurant Operations Support",
      "Hospitality Management",
      "Food Service Solutions",
      "Customer Experience Excellence",
    ],
    path: "/restaurant",
  },
  {
    id: "construction",
    number: "02",
    title: "Construction",
    icon: "architecture",
    image: const1,
    description:
      "Reliable construction and renovation solutions focused on quality, efficiency and professional project execution.",
    features: [
      "Building & Development",
      "Renovation Solutions",
      "Project Management",
      "Quality & Site Coordination",
    ],
    path: "/construction",
  },
  {
    id: "technology",
    number: "03",
    title: "IT & Technology Awareness",
    icon: "hub",
    image: tech1,
    description:
      "Modern digital solutions, IT support and technology awareness services helping businesses adapt to an evolving digital environment.",
    features: [
      "Digital Solutions",
      "IT Support",
      "Technology Awareness",
      "Digital Transformation Guidance",
    ],
    path: "/tech",
  },
  {
    id: "security",
    number: "04",
    title: "Security",
    icon: "security",
    image: sec1,
    description:
      "Professional security management and protection solutions designed to support safer environments and effective risk management.",
    features: [
      "Security Management",
      "Risk Assessment",
      "Protection Solutions",
      "Safety & Security Planning",
    ],
    path: "/security",
  },
];

const ServicesSectionOne = () => {
  return (
    <section className="nakson-services-section" id="services">
      {services.map((service, index) => (
        <article
          className={`nakson-service-item ${
            index % 2 !== 0 ? "nakson-service-dark" : ""
          }`}
          id={service.id}
          key={service.id}
        >
          <div className="nakson-service-container">
            <div
              className={`nakson-service-image ${
                index % 2 !== 0 ? "nakson-image-right" : ""
              }`}
            >
              <div className="nakson-service-image-wrapper">
                <img src={service.image} alt={service.alt} loading="lazy" />
              </div>
            </div>

            <div
              className={`nakson-service-content ${
                index % 2 !== 0 ? "nakson-content-left" : ""
              }`}
            >
              <div className="nakson-service-meta">
                <span>{service.number} — Service</span>

                <span
                  className="material-symbols-outlined nakson-service-icon"
                  aria-hidden="true"
                >
                  {service.icon}
                </span>
              </div>

              <h2>{service.title}</h2>

              <p className="nakson-service-description">
                {service.description}
              </p>

              <ul className="nakson-service-features">
                {service.features.map((feature) => (
                  <li key={feature}>
                    <span
                      className="material-symbols-outlined"
                      aria-hidden="true"
                    >
                      check_small
                    </span>

                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="nakson-service-button-wrapper">
                <Link to={service.path} className="nakson-service-button">
                  <span>Learn More</span>

                  <span
                    className="material-symbols-outlined"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
};

export default ServicesSectionOne;
