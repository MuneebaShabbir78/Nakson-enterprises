import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../css/WhyChoose.css";

const reasons = [
  {
    number: "01",
    title: "Understand Your Needs",
    description:
      "We begin by listening to your operational priorities, site hours, and the specific assets or people you need to protect. ",
  },
  {
    number: "02",
    title: "Identify Potential Risks",
    description:
      "We examine entry points, blind spots, and procedural vulnerabilities to build a clear picture of your risk profile. ",
  },
  {
    number: "03",
    title: "Develop Security Strategies",
    description:
      "We outline proportionate, practical measures combining physical controls, surveillance concepts, and clear site protocols. ",
  },
  {
    number: "04",
    title: "Review & Improve",
    description:
      "As your business evolves, we revisit your security posture to refine controls and keep protection aligned with current needs. ",
  },
  {
    number: "05",
    title: "Monitor & Maintain",
    description:
      "We continuously monitor security measures, review their effectiveness, and identify opportunities to strengthen protection as business needs change.",
  },
  {
    number: "06",
    title: "Continuous Improvement",
    description:
      "We refine security strategies through regular evaluations, updated recommendations, and practical improvements to maintain a stronger security approach.",
  },
];

const SecurityApproach = () => {
  const [activeStep, setActiveStep] = useState(1);

  const activeItem = reasons[activeStep];

  return (
    <section className="why-section">
      <div className="why-container">
        {/* Section Heading */}
        <div className="why-header">
          <div className="why-eyebrow">
            <span className="why-eyebrow-line"></span>
            <span> Our Security Approach</span>
          </div>

          <p>A Disciplined Four-Step Methodology</p>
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

export default SecurityApproach;
