import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../css/WhyChoose.css";

const reasons = [
  {
    number: "01",
    title: "One Trusted Partner",
    description:
      "We bring four specialist divisions together under one roof, giving businesses one reliable partner for multiple essential requirements.",
  },
  {
    number: "02",
    title: "Integrated Expertise",
    description:
      "Construction, restaurant, IT and security expertise work together. Our connected approach helps reduce complexity and keeps every discipline aligned.",
  },
  {
    number: "03",
    title: "Tailored Solutions",
    description:
      "We understand that every business is different. Our solutions are shaped around your specific requirements, operational needs and long-term objectives.",
  },
  {
    number: "04",
    title: "Accountable Delivery",
    description:
      "From the first conversation to project completion, we focus on clear communication, responsible coordination and measurable progress.",
  },
  {
    number: "05",
    title: "Quality & Standards",
    description:
      "We believe quality should never be compromised. Every service is approached with attention to detail, professional standards and consistency.",
  },
  {
    number: "06",
    title: "Long-Term Partnership",
    description:
      "Our relationship does not end with delivery. We aim to build lasting partnerships through dependable support and solutions that grow with your business.",
  },
];

const WhyChoose = () => {
  const [activeStep, setActiveStep] = useState(1);

  const activeItem = reasons[activeStep];

  return (
    <section className="why-section">
      <div className="why-container">
        {/* Section Heading */}
        <div className="why-header">
          <div className="why-eyebrow">
            <span className="why-eyebrow-line"></span>
            <span>WHY CHOOSE NAKSON</span>
          </div>

          <h2>
            One partner.
            <br />
            <span>Six reasons to choose Nakson.</span>
          </h2>

          <p>
            Every business needs more than a service provider. It needs a
            reliable partner that understands the bigger picture. Nakson brings
            expertise, accountability and four specialist divisions together to
            make that happen.
          </p>
        </div>

        {/* Timeline */}
        <div className="why-timeline">
          <div className="why-timeline-line">
            <div
              className="why-timeline-progress"
              style={{
                width: `${(activeStep / (reasons.length - 1)) * 100}%`,
              }}
            ></div>
          </div>

          <div className="why-steps">
            {reasons.map((item, index) => (
              <button
                type="button"
                key={item.number}
                className={`why-step ${activeStep === index ? "active" : ""}`}
                onClick={() => setActiveStep(index)}
                aria-label={`View ${item.title}`}
                aria-pressed={activeStep === index}
              >
                <span className="why-step-circle">{item.number}</span>

                <span className="why-step-title">{item.title}</span>

                <span className="why-step-description">{item.description}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
