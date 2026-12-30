import React, { useState } from "react";
import "../css/Testimonial.css";
import { Link } from "react-router-dom";

const FinalCta = () => {
  return (
    <section className="testimonial-section">
      <div className="testimonial-container">
        {/* Bottom Message */}
        <div className="testimonial-bottom">
          <div>
            <span className="testimonial-bottom-label">
              YOUR NEXT PARTNERSHIP STARTS HERE
            </span>

            <h3>
              Let's Build Something
              <span> Exceptional Together.</span>
            </h3>
          </div>

          <Link to="/contact" className="testimonial-contact-btn">
            Get In Touch <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FinalCta;
