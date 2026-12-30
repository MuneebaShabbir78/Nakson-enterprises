import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import "../css/Testimonial.css";
import { Link } from "react-router-dom";
const testimonials = [
  {
    id: 1,
    name: "Business Client",
    role: "Construction Sector",
    company: "Corporate Project",
    review:
      "The team demonstrated a professional approach throughout the project. Their communication, attention to detail and commitment to quality made the entire experience smooth.",
    initials: "BC",
  },
  {
    id: 2,
    name: "Business Client",
    role: "Hospitality Sector",
    company: "Restaurant Project",
    review:
      "We appreciate the level of coordination and dedication shown by the team. Their understanding of our requirements helped us move forward with confidence.",
    initials: "BC",
  },
  {
    id: 3,
    name: "Business Client",
    role: "Technology Sector",
    company: "IT Solutions",
    review:
      "A reliable and organised team with a clear focus on delivering practical solutions. The overall approach was professional and well coordinated.",
    initials: "BC",
  },
  {
    id: 4,
    name: "Business Client",
    role: "Security Sector",
    company: "Security Services",
    review:
      "Their attention to operational requirements and professional standards made a positive impression. We value the commitment and support provided.",
    initials: "BC",
  },
];

const Testimonial = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section className="testimonial-section">
      <div className="testimonial-container">
        {/* Header */}
        <div className="testimonial-header">
          <div className="testimonial-eyebrow">
            <span></span>
            <p>CLIENT EXPERIENCES</p>
          </div>

          <div className="testimonial-heading-row">
            <h2>
              Trusted Partnerships.
              <br />
              <span>Real Experiences.</span>
            </h2>

            <p>
              Strong partnerships are built on trust, consistency and results.
              Discover the values that shape the Nakson experience across our
              specialist divisions.
            </p>
          </div>
        </div>

        {/* Main Testimonial */}
        <div className="testimonial-main">
          {/* Left Side */}
          <div className="testimonial-visual">
            <div className="testimonial-visual-inner">
              <span className="testimonial-quote-icon">
                <Quote size={46} strokeWidth={1.2} />
              </span>

              <span className="testimonial-visual-label">
                THE NAKSON EXPERIENCE
              </span>

              <h3>
                Built on Trust.
                <br />
                <span>Driven by Excellence.</span>
              </h3>

              <div className="testimonial-visual-line"></div>

              <p>
                Every partnership is an opportunity to create something
                meaningful.
              </p>

              <div className="testimonial-visual-number">
                0{activeIndex + 1}
                <span> / 0{testimonials.length}</span>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="testimonial-content" key={activeTestimonial.id}>
            <div className="testimonial-content-top">
              <span>WHAT CLIENTS SAY</span>

              <div className="testimonial-stars">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    size={16}
                    fill="currentColor"
                    strokeWidth={1}
                  />
                ))}
              </div>
            </div>

            <div className="testimonial-review">
              <span className="testimonial-large-quote">“</span>

              <p>{activeTestimonial.review}</p>
            </div>

            <div className="testimonial-client">
              <div className="testimonial-avatar">
                {activeTestimonial.initials}
              </div>

              <div className="testimonial-client-info">
                <h4>{activeTestimonial.name}</h4>
                <p>{activeTestimonial.role}</p>
                <span>{activeTestimonial.company}</span>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="testimonial-controls">
              <div className="testimonial-dots">
                {testimonials.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    className={activeIndex === index ? "active" : ""}
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <div className="testimonial-arrows">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
