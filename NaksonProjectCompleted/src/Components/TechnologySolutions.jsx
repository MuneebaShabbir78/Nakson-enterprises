import React from "react";
import "../css/TechnologySolutions.css";

const services = [
  {
    number: "01",
    icon: "⌘",
    title: "IT Consultancy",
    description:
      "Board-level technology advisory aligning infrastructure, software ecosystems, and investment roadmaps with measurable commercial objectives.",
  },
  {
    number: "02",
    icon: "↗",
    title: "Digital Transformation",
    description:
      "End-to-end modernisation of legacy workflows, automating manual bottlenecks and unlocking agile, data-driven operating models.",
  },
  {
    number: "03",
    icon: "✧",
    title: "Technology Awareness",
    description:
      "Executive briefings and workforce enablement programs that build confidence in adopting AI, cloud platforms, and modern digital tools.",
  },
  {
    number: "04",
    icon: "⬡",
    title: "Cybersecurity Awareness",
    description:
      "Cultivating human-layer vigilance and governance practices that safeguard sensitive enterprise data against evolving digital threats.",
  },
  {
    number: "05",
    icon: "◉",
    title: "IT Support",
    description:
      "Responsive, proactive technical stewardship ensuring uninterrupted continuity, rapid resolution, and dependable daily performance.",
  },
  {
    number: "06",
    icon: "⌘",
    title: "Digital Solutions",
    description:
      "Tailored software, web platforms, and integrated cloud architectures engineered for scale, clarity, and enduring operational value.",
  },
];

const TechnologySolutions = () => {
  return (
    <section className="tech-solutions" id="solutions">
      <div className="tech-solutions-container">
        {/* Section Heading */}
        <div className="tech-solutions-heading">
          <div className="tech-heading-left">
            <span className="tech-eyebrow">OUR TECHNOLOGY SOLUTIONS</span>

            <h2>
              Technology Solutions
              <br />
              for a <span>Smarter Future.</span>
            </h2>
          </div>

          <div className="tech-heading-right">
            <p>
              Six core disciplines designed to elevate operational clarity,
              resilience, and digital capability.
            </p>
          </div>
        </div>

        {/* Services List */}
        <div className="tech-services-list">
          {services.map((service) => (
            <article className="tech-service-row" key={service.number}>
              <div className="tech-service-number">
                <span>{service.number}</span>
                <div className="tech-number-line"></div>
              </div>

              <div className="tech-service-title">
                <span className="tech-service-icon">{service.icon}</span>

                <h3>{service.title}</h3>
              </div>

              <div className="tech-service-description">
                <p>{service.description}</p>
              </div>

              <div className="tech-service-arrow">
                <span>↗</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnologySolutions;
