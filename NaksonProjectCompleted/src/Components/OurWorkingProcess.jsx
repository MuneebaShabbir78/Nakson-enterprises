import React from "react";
import "../css/OurWorkingProcess.css";

const processSteps = [
  {
    number: "01",
    title: "Understand",
    icon: "manage_search",
    description:
      "We understand your business requirements, goals and objectives to establish a clear foundation for success.",
  },
  {
    number: "02",
    title: "Strategise",
    icon: "route",
    description:
      "We develop a thoughtful, practical and effective strategy tailored to your specific business needs.",
  },
  {
    number: "03",
    title: "Execute",
    icon: "engineering",
    description:
      "We bring plans to life through professional execution, careful coordination and attention to detail.",
  },
  {
    number: "04",
    title: "Improve",
    icon: "trending_up",
    description:
      "We focus on quality, performance and continuous improvement to deliver lasting results.",
  },
];

const OurWorkingProcess = () => {
  return (
    <section className="nakson-process-section">
      <div className="nakson-process-container">
        {/* Section Heading */}
        <div className="nakson-process-heading">
          <div className="nakson-process-eyebrow">
            <span></span>
            <p>Our Working Process</p>
          </div>

          <h2>
            A Clear Approach.
            <br />
            <span>Exceptional Execution.</span>
          </h2>

          <p className="nakson-process-intro">
            Every successful outcome begins with a thoughtful approach. Our
            structured process ensures clarity, precision and excellence at
            every stage.
          </p>
        </div>

        {/* Process Cards */}
        <div className="nakson-process-grid">
          {/* Connecting Line */}
          <div className="nakson-process-connector"></div>

          {processSteps.map((step) => (
            <article className="nakson-process-card" key={step.number}>
              <div className="nakson-process-card-top">
                <span className="nakson-process-number">{step.number}</span>

                <span
                  className="material-symbols-outlined nakson-process-icon"
                  aria-hidden="true"
                >
                  {step.icon}
                </span>
              </div>

              <div className="nakson-process-card-content">
                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </div>

              <div className="nakson-process-card-bottom">
                <span className="nakson-process-line"></span>
                <span>STEP {step.number}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurWorkingProcess;
