import React from "react";
import "../css/RestaurantAbout.css";
import tech1 from "../assets/images/tech1.jpeg";

const AboutTech = () => {
  return (
    <section className="restaurant-about" id="about">
      <div className="restaurant-about-container">
        <div className="restaurant-about-grid">
          {/* Left Side - Restaurant Image */}
          <div className="restaurant-about-image-wrapper">
            <div className="restaurant-about-image">
              <img src={tech1} alt="tech1" />
            </div>

            <div className="restaurant-about-image-accent"></div>
          </div>

          {/* Right Side - Content */}
          <div className="restaurant-about-content">
            <div className="restaurant-about-label">
              <span className="restaurant-about-label-line"></span>
              <span>About IT & Tech Awareness</span>
            </div>

            <h2>
              Making Technology
              <br className="desktop-break" />
              Work for Business.
            </h2>

            <div className="restaurant-about-divider"></div>

            <p className="restaurant-about-description">
              Modern technology only creates value when an organisation truly
              understands how to apply it. Nakson Enterprises bridges the gap
              between complex digital capabilities and everyday commercial
              reality.
            </p>

            <p className="restaurant-about-secondary">
              Through structured technology awareness, strategic advisory, and
              hands-on implementation support, we help leadership teams and
              workforces demystify emerging tools, uncover high-impact digital
              opportunities, and build resilient, streamlined operations without
              unnecessary complexity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTech;
