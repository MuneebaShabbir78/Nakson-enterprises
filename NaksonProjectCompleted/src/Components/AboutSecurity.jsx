import React from "react";
import "../css/RestaurantAbout.css";
import sec1 from "../assets/images/sec1.jpeg";

const AboutSecurity = () => {
  return (
    <section className="restaurant-about" id="about">
      <div className="restaurant-about-container">
        <div className="restaurant-about-grid">
          {/* Left Side - Restaurant Image */}
          <div className="restaurant-about-image-wrapper">
            <div className="restaurant-about-image">
              <img src={sec1} alt="const1" />
            </div>

            <div className="restaurant-about-image-accent"></div>
          </div>

          {/* Right Side - Content */}
          <div className="restaurant-about-content">
            <div className="restaurant-about-label">
              <span className="restaurant-about-label-line"></span>
              <span>About Security Services</span>
            </div>

            <h2>
              Security Built
              <br className="desktop-break" />
              Around Your Needs
            </h2>

            <div className="restaurant-about-divider"></div>

            <p className="restaurant-about-description">
              Every commercial environment carries its own operational rhythm,
              physical layout, and exposure points. Effective protection begins
              long before any technology is specified—it starts with deliberate
              security planning and practical risk awareness.
            </p>

            <p className="restaurant-about-secondary">
              At Nakson Enterprises, our proposed security advisory framework
              focuses on aligning preventive measures with how your people,
              visitors, and assets move through a site each day. By identifying
              vulnerabilities early and establishing clear protocols, businesses
              can cultivate safer, calmer, and more resilient working
              environments without disrupting daily operations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSecurity;
