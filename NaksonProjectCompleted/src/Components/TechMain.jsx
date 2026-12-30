import React from "react";
import "../css/RestaurantHero.css";
// import tech1 from "../assets/images/tech1.jpeg";

const ConstructionMain = () => {
  return (
    <section className="hospitality-hero">
      <div className="hospitality-hero-bg">
        {/* <img src={tech1} alt="Logo Symbol" /> */}

        <div className="hospitality-hero-overlay"></div>
      </div>

      <div className="hospitality-hero-content">
        <span className="hospitality-hero-label">Nakson Tech Awareness</span>

        <div className="hospitality-hero-line"></div>

        <h1>
          Technology solutions and digital
          <span>&amp; awareness for modern businesses. </span>
        </h1>

        <p>
          We help businesses adopt and use technology effectively through
          practical IT services and digital awareness programs. Our focus is on
          making technology accessible and useful for teams at every level.
        </p>
      </div>
    </section>
  );
};

export default ConstructionMain;
