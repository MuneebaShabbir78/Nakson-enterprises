import React from "react";
import "../css/RestaurantAbout.css";
import rest1 from "../assets/images/rest1.jpeg";

const RestaurantAbout = () => {
  return (
    <section className="restaurant-about" id="about">
      <div className="restaurant-about-container">
        <div className="restaurant-about-grid">
          {/* Left Side - Restaurant Image */}
          <div className="restaurant-about-image-wrapper">
            <div className="restaurant-about-image">
              <img src={rest1} alt="res11" />
            </div>

            <div className="restaurant-about-image-accent"></div>
          </div>

          {/* Right Side - Content */}
          <div className="restaurant-about-content">
            <div className="restaurant-about-label">
              <span className="restaurant-about-label-line"></span>
              <span>About Restaurant Services</span>
            </div>

            <h2>
              Creating Exceptional
              <br className="desktop-break" />
              Hospitality Experiences
            </h2>

            <div className="restaurant-about-divider"></div>

            <p className="restaurant-about-description">
              Nakson Enterprises partners with hospitality owners, hotel groups,
              and culinary concepts to structure every layer of restaurant
              management. From front-of-house choreography to back-of-house
              operational precision, we establish enduring standards that
              elevate guest perception and business resilience.
            </p>

            <p className="restaurant-about-secondary">
              Our dedicated hospitality division aligns service leadership,
              culinary workflows, and dining environment quality under a unified
              corporate framework designed for long-term operational excellence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RestaurantAbout;
