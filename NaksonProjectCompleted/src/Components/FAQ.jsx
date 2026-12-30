import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../css/FAQ.css";
import tech1 from "../assets/images/tech1.jpeg";
import vision from "../assets/images/vision.jpeg";
import sec1 from "../assets/images/sec1.jpeg";
import const1 from "../assets/images/const1.jpeg";
import rest1 from "../assets/images/rest1.jpeg";

const faqData = [
  {
    number: "01",
    title: "What Services Does Nakson Enterprises Offer?",
    tag: "OVERVIEW",
    subtitle: "Discover our four core business departments.",
    description:
      "Nakson Enterprises brings together expertise across four key sectors: restaurant and hospitality, construction, IT and technology awareness, and security. Our goal is to provide professional solutions across diverse business industries.",
    tags: ["Restaurant", "Construction", "IT & Technology", "Security"],
    link: "/services",
    linkText: "Explore Our Services",
    image: vision,
  },
  {
    number: "02",
    title: "What Does Our Restaurant Department Cover?",
    tag: "HOSPITALITY",
    subtitle: "A focus on hospitality and restaurant excellence.",
    description:
      "Our restaurant department focuses on the hospitality sector. We aim to support business requirements within the restaurant industry, with an emphasis on professional standards and customer experience.",
    tags: [
      "Restaurant",
      "Hospitality",
      "Food & Beverage",
      "Customer Experience",
    ],
    link: "/restaurant",
    linkText: "Explore Restaurant",
    image: rest1,
  },
  {
    number: "03",
    title: "What Construction Solutions Do We Focus On?",
    tag: "CONSTRUCTION",
    subtitle: "Building with quality, planning and precision.",
    description:
      "Our construction department represents Nakson's commitment to the construction industry. We focus on understanding project requirements and delivering a professional approach to construction-related solutions.",
    tags: ["Construction", "Project Planning", "Building", "Development"],
    link: "/construction",
    linkText: "Explore Construction",
    image: const1,
  },
  {
    number: "04",
    title: "How Does Nakson Approach Technology?",
    tag: "TECHNOLOGY",
    subtitle: "Exploring digital possibilities and innovation.",
    description:
      "Our IT and Tech Awareness department focuses on technology, digital awareness and modern business innovation. We believe that understanding technology helps businesses make more informed decisions in an evolving digital world.",
    tags: ["IT Solutions", "Digital Awareness", "Technology", "Innovation"],
    link: "/tech",
    linkText: "Explore IT & Technology",
    image: tech1,
  },
  {
    number: "05",
    title: "Why Is Security Important for Businesses?",
    tag: "SECURITY",
    subtitle: "Making safety and protection a priority.",
    description:
      "Security plays an important role in protecting business environments, people and valuable assets. Our security department focuses on the importance of professional security awareness and protection-oriented solutions.",
    tags: ["Security", "Safety", "Protection", "Risk Awareness"],
    link: "/security",
    linkText: "Explore Security",
    image: sec1,
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="nak-faq-section">
      <div className="nak-faq-container">
        {/* INTRO */}

        <div className="nak-faq-intro">
          <span className="nak-faq-eyebrow">
            <span className="nak-faq-dot"></span>
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2>
            Everything You Need
            <br />
            <span>To Know About Us.</span>
          </h2>

          <p>
            Find answers to common questions about Nakson Enterprises, our
            business departments and the solutions we represent.
          </p>
        </div>

        {/* FAQ LIST */}

        <div className="nak-faq-list">
          {faqData.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <article
                className={`nak-faq-item ${isOpen ? "active" : ""}`}
                key={faq.number}
              >
                {/* HEADER */}

                <div className="nak-faq-header">
                  <span className="nak-faq-number">{faq.number}</span>

                  <button
                    type="button"
                    className="nak-faq-question"
                    aria-expanded={isOpen}
                    onClick={() => toggleFAQ(index)}
                  >
                    <span className="nak-faq-title">{faq.title}</span>

                    <span className="nak-faq-tag">{faq.tag}</span>

                    <span className="nak-faq-subtitle">{faq.subtitle}</span>
                  </button>

                  <button
                    type="button"
                    className="nak-faq-toggle"
                    aria-expanded={isOpen}
                    aria-label={isOpen ? "Close question" : "Open question"}
                    onClick={() => toggleFAQ(index)}
                  >
                    <span>{isOpen ? "−" : "+"}</span>
                  </button>
                </div>

                {/* EXPANDABLE CONTENT */}

                <div className="nak-faq-content" aria-hidden={!isOpen}>
                  <div className="nak-faq-content-inner">
                    <div className="nak-faq-text">
                      <p>{faq.description}</p>

                      <div className="nak-faq-tags">
                        {faq.tags.map((tag, i) => (
                          <span key={i}>{tag}</span>
                        ))}
                      </div>

                      <Link
                        to={faq.link}
                        className="nak-faq-link"
                        tabIndex={isOpen ? 0 : -1}
                      >
                        {faq.linkText}
                        <span>↗</span>
                      </Link>
                    </div>

                    <div className="nak-faq-image">
                      <img src={faq.image} alt={faq.alt} loading="lazy" />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
