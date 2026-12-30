import React, { useState } from "react";
import "../css/TechnologyInnovation.css";

const technologies = [
  {
    id: "ai",
    number: "01",
    category: "INTELLIGENCE",
    title: "Artificial Intelligence (AI)",
    detailTitle: "Intelligent Automation & Decision Systems",
    description:
      "Practical AI integration that automates repetitive analysis, accelerates customer responsiveness, and equips decision-makers with clear, actionable foresight across every department.",
    icon: (
      <svg viewBox="0 0 80 80" fill="none">
        <polygon
          points="40,10 66,25 66,55 40,70 14,55 14,25"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="rgba(197,164,109,0.06)"
        />
        <polyline
          points="14,25 40,40 66,25"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <line
          x1="40"
          y1="40"
          x2="40"
          y2="70"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <circle cx="40" cy="40" r="4.5" fill="#E5C188" />
        <circle cx="40" cy="10" r="2.5" fill="currentColor" />
        <circle cx="66" cy="55" r="2.5" fill="currentColor" />
        <circle cx="14" cy="55" r="2.5" fill="currentColor" />
      </svg>
    ),
  },

  {
    id: "cloud",
    number: "02",
    category: "INFRASTRUCTURE",
    title: "Cloud Computing",
    detailTitle: "Flexible & Connected Digital Infrastructure",
    description:
      "Cloud technology helps businesses access data, applications and digital resources more flexibly while supporting collaboration, scalability and operational efficiency.",
    icon: (
      <svg viewBox="0 0 80 80" fill="none">
        <ellipse
          cx="40"
          cy="28"
          rx="24"
          ry="10"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="rgba(197,164,109,0.06)"
        />
        <ellipse
          cx="40"
          cy="40"
          rx="28"
          ry="11"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeOpacity="0.8"
        />
        <ellipse
          cx="40"
          cy="52"
          rx="20"
          ry="8"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeOpacity="0.55"
        />
        <line
          x1="40"
          y1="18"
          x2="40"
          y2="60"
          stroke="#E5C188"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
        <circle cx="40" cy="28" r="3" fill="#E5C188" />
      </svg>
    ),
  },

  {
    id: "cyber",
    number: "03",
    category: "RESILIENCE",
    title: "Cybersecurity",
    detailTitle: "Protecting Digital Assets & Business Systems",
    description:
      "Build awareness of digital threats, strengthen security practices and help protect valuable business information through responsible cybersecurity awareness.",
    icon: (
      <svg viewBox="0 0 80 80" fill="none">
        <path
          d="M40 10L64 20V40C64 55 53 65 40 70C27 65 16 55 16 40V20L40 10Z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="rgba(197,164,109,0.06)"
        />
        <path
          d="M40 18L56 25V39C56 49 48 56 40 60C32 56 24 49 24 39V25L40 18Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.7"
        />
        <line
          x1="40"
          y1="10"
          x2="40"
          y2="70"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <circle cx="40" cy="38" r="4" fill="#E5C188" />
      </svg>
    ),
  },

  {
    id: "innovation",
    number: "04",
    category: "EVOLUTION",
    title: "Digital Innovation",
    detailTitle: "Building Smarter Digital Experiences",
    description:
      "Explore modern digital solutions and emerging technologies that help businesses adapt to changing demands, improve processes and discover new opportunities.",
    icon: (
      <svg viewBox="0 0 80 80" fill="none">
        <polygon
          points="40,12 68,40 40,68 12,40"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="rgba(197,164,109,0.06)"
        />
        <circle
          cx="40"
          cy="40"
          r="16"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeOpacity="0.75"
        />
        <line
          x1="12"
          y1="40"
          x2="68"
          y2="40"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.5"
        />
        <line
          x1="40"
          y1="12"
          x2="40"
          y2="68"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.5"
        />
        <circle cx="40" cy="40" r="4" fill="#E5C188" />
      </svg>
    ),
  },
];

function TechnologyInnovation() {
  const [activeTech, setActiveTech] = useState("ai");

  const selectedTech = technologies.find((tech) => tech.id === activeTech);

  return (
    <section className="tech-innovation" id="innovation">
      {/* Ambient Background */}
      <div className="tech-ambient-light"></div>

      <div className="tech-container">
        {/* Section Heading */}
        <div className="tech-heading">
          <div className="tech-heading-left">
            <span className="tech-eyebrow">TECHNOLOGY & INNOVATION</span>

            <h2>
              Technology That Moves
              <br />
              Your Business <span>Forward.</span>
            </h2>
          </div>

          <div className="tech-heading-right">
            <p>
              Discover the technologies shaping tomorrow and creating smarter
              opportunities for modern businesses.
            </p>
          </div>
        </div>

        {/* Technology Nodes */}
        <div className="tech-stage">
          {/* Connection Line */}
          <svg
            className="tech-connection-line"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M150 60 C300 10 450 110 600 60 C750 10 900 110 1050 60"
              stroke="#C5A46D"
              strokeOpacity="0.4"
              strokeWidth="1"
              strokeDasharray="4 6"
            />

            <line
              x1="150"
              y1="60"
              x2="1050"
              y2="60"
              stroke="#C5A46D"
              strokeOpacity="0.15"
              strokeWidth="1"
            />
          </svg>

          <div className="tech-nodes">
            {technologies.map((tech, index) => (
              <button
                key={tech.id}
                type="button"
                data-active={activeTech === tech.id}
                className={`tech-node ${
                  activeTech === tech.id ? "active" : ""
                }`}
                onMouseEnter={() => setActiveTech(tech.id)}
                onFocus={() => setActiveTech(tech.id)}
                onClick={() => setActiveTech(tech.id)}
                aria-pressed={activeTech === tech.id}
              >
                {/* Animated Icon */}
                <div className="tech-icon-wrapper">
                  <div className="tech-icon-ring"></div>

                  <div className="tech-icon-orbit"></div>

                  <div
                    className="tech-icon"
                    style={{
                      animationDelay: `${index * 0.8}s`,
                    }}
                  >
                    {tech.icon}
                  </div>
                </div>

                {/* Node Text */}
                <span className="tech-node-number">
                  {tech.number} — {tech.category}
                </span>

                <h3>{tech.title}</h3>

                <span className="tech-node-indicator">
                  EXPLORE <span>↗</span>
                </span>
              </button>
            ))}
          </div>

          {/* Dynamic Description Panel */}
          <div className="tech-detail-panel" key={selectedTech.id}>
            <div className="tech-detail-heading">
              <span className="tech-detail-index">
                {selectedTech.number} — {selectedTech.title}
              </span>

              <h4>{selectedTech.detailTitle}</h4>
            </div>

            <div className="tech-detail-description">
              <p>{selectedTech.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TechnologyInnovation;
