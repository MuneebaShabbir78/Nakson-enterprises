import React, { useState } from "react";
import "../css/Expertise.css";

const expertiseData = [
  {
    code: "CO",
    number: "01",
    title: "Complete Ownership",
    subtitle: "One Vision. One Responsible Partner.",
    description:
      "Dedicated engagement directors coordinate timelines, compliance, and quality across every division. From initial planning to final delivery, we ensure every part of your project works together seamlessly.",
  },
  {
    code: "SQ",
    number: "02",

    title: "Superior Quality",
    subtitle: "Excellence Without Compromise.",
    description:
      "International benchmarks in structural safety, culinary hygiene, cyber defense, and physical protection. We maintain consistent quality and professional standards across every service we deliver.",
  },
  {
    code: "TA",
    number: "03",
    title: "Tailored Architecture",
    subtitle: "Designed Around Your Vision.",
    description:
      "Every build, menu system, IT roadmap, and security protocol is engineered around your site and goals. Our solutions are carefully planned to match your unique operational requirements.",
  },
  {
    code: "CG",
    number: "04",
    title: "Confidential Governance",
    subtitle: "Trust. Privacy. Professionalism.",
    description:
      "Discreet project execution for private estates, corporate headquarters, and regulated enterprises. We prioritise confidentiality, responsible management, and complete professional integrity.",
  },
];

const Expertise = () => {
  const [activeTab, setActiveTab] = useState(0);

  const activeItem = expertiseData[activeTab];

  return (
    <section className="expertise-section">
      <div className="expertise-container">
        {/* Section Heading */}
        <div className="expertise-header">
          <div className="expertise-eyebrow">
            <span className="expertise-eyebrow-line"></span>
            <span>OUR EXPERTISE</span>
          </div>

          <div className="expertise-heading-row">
            <h2>
              Cross-Disciplinary Depth
              <br />
              <span>Under One Roof.</span>
            </h2>

            <p>
              Modern enterprises rarely face isolated challenges. A flagship
              restaurant requires architectural buildout, point-of-sale IT
              resilience, and perimeter security. Nakson aligns all four
              disciplines from day one.
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="expertise-stats">
          <div className="expertise-stat">
            <span className="expertise-stat-number">04</span>
            <div>
              <span className="expertise-stat-title">
                Integrated Industry Divisions
              </span>
              <span className="expertise-stat-label">
                One connected approach
              </span>
            </div>
          </div>

          <div className="expertise-stat">
            <span className="expertise-stat-number">24/7</span>
            <div>
              <span className="expertise-stat-title">
                Operational & Security Readiness
              </span>
              <span className="expertise-stat-label">Always prepared</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="expertise-tabs-wrapper">
          <div className="expertise-tabs-heading">
            <span>THE NAKSON ADVANTAGE</span>
            <span className="expertise-tabs-count">
              0{activeTab + 1} <i>/ 04</i>
            </span>
          </div>

          <div className="expertise-tabs">
            {expertiseData.map((item, index) => (
              <button
                key={item.code}
                className={`expertise-tab ${
                  activeTab === index ? "active" : ""
                }`}
                onClick={() => setActiveTab(index)}
                aria-selected={activeTab === index}
                role="tab"
                type="button"
              >
                <span className="expertise-tab-code">{item.code}</span>
                <span className="expertise-tab-title">{item.title}</span>
                {/* <span className="expertise-tab-arrow">↗</span> */}
              </button>
            ))}
          </div>
        </div>

        {/* Active Detail Panel */}
        <div className="expertise-detail" key={activeItem.code} role="tabpanel">
          <div className="expertise-detail-code">
            <span className="expertise-code-label">
              NAKSON / 0{activeTab + 1}
            </span>

            <div className="expertise-code-main">{activeItem.code}</div>

            <span className="expertise-code-bottom">OUR APPROACH</span>
          </div>

          <div className="expertise-detail-content">
            <div className="expertise-detail-top">
              <span className="expertise-detail-tag">WHY CHOOSE NAKSON</span>
              <span className="expertise-detail-number">
                0{activeTab + 1} — 04
              </span>
            </div>

            <h3>{activeItem.title}</h3>

            <h4>{activeItem.subtitle}</h4>

            <p>{activeItem.description}</p>

            <div className="expertise-detail-bottom">
              <span className="expertise-gold-dot"></span>
              <span>INTEGRATED EXPERTISE. ONE STANDARD.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
