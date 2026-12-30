import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import tech1 from "../assets/images/tech1.jpeg";
import const1 from "../assets/images/const1.jpeg";
import sec1 from "../assets/images/sec1.jpeg";
import rest1 from "../assets/images/rest1.jpeg";

import "../css/Divisions.css";

const divisions = [
  {
    category: "Hospitality",
    title: "Restaurant",
    description:
      "Culinary concept management, F&B operations, and refined guest experiences.",
    explore: "Explore ",
    image: rest1,
    link: "/restaurant",
  },
  {
    category: "Architecture & Build",
    title: "Construction",
    description:
      "Residential, commercial, and renovation delivery with strict safety governance.",
    explore: "Explore",
    image: const1,
    link: "/construction",
  },
  {
    category: "Digital Advisory",
    title: "IT & Tech Awareness",
    description:
      "Cloud modernization, AI readiness, IT consultancy, and cybersecurity training.",
    explore: "Explore",
    image: tech1,
    link: "/it-tech",
  },
  {
    category: "Protection & Risk",
    title: "Security",
    description:
      "CCTV surveillance, biometric access control, risk audits, and site management.",
    explore: "Explore ",
    image: sec1,
    link: "/security",
  },
];

const Divisions = () => {
  return (
    <section className="divisions-section">
      <div className="divisions-container">
        {/* Section Header */}

        <div className="divisions-header">
          <div className="divisions-heading">
            <span className="divisions-label">Our Divisions</span>

            <h2>
              Four Specialized Sectors,
              <span> One Standard of Execution</span>
            </h2>
          </div>

          <Link to="/services" className="divisions-view-all">
            View All Services
            <ArrowRight size={19} />
          </Link>
        </div>

        {/* Service Cards */}

        <div className="divisions-grid">
          {divisions.map((item, index) => (
            <Link to={item.link} className="division-card" key={index}>
              {/* Image */}

              <div className="division-image">
                <img src={item.image} alt={item.title} loading="lazy" />

                <div className="division-image-overlay"></div>

                <span className="division-number">0{index + 1}</span>
              </div>

              {/* Content */}

              <div className="division-content">
                <div>
                  <span className="division-category">{item.category}</span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>

                <div className="division-explore">
                  <span>{item.explore}</span>

                  <ArrowUpRight size={19} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Divisions;
