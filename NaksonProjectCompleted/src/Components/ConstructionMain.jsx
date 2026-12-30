import React from "react";
import "../css/RestaurantHero.css";

const ConstructionMain = () => {
  return (
    <section className="hospitality-hero">
      <div className="hospitality-hero-bg">
        {/* <img
          src="https://lh3.googleusercontent.com/aida/ALJJyrAHxcdN9md3rek5tZqnxEp7GY01avX8r_BRgKy2tYSUGunfHIAOBC7PXeRlUDXgaC_9dZnOoSU1Ui_omHbSoRcTHuYnSqSlEgD67LJmRoHsa43W5QBXdrJcCeFJV6ywqQ2OZ1cwEfgjWuuVI_-c1Ih_4N72mqS5RWwLrW5IkgQLvPpl16hPE-IuT40PyImdATbBcok72ktXDdboDH_-XzFbE3WUahzUfvtnIEZplJQV0JwYvB3LkaevB0Arog"
          alt="Luxury restaurant interior"
        /> */}
        <div className="hospitality-hero-overlay"></div>
      </div>

      <div className="hospitality-hero-content">
        <span className="hospitality-hero-label">Nakson Construction</span>

        <div className="hospitality-hero-line"></div>

        <h1>
          Architectural Precision,
          <span>&amp; Built to Endure </span>
        </h1>

        <p>
          From bespoke private residences to multi-story commercial
          developments, we deliver structural integrity, disciplined timelines,
          and refined finishes.
        </p>
      </div>
    </section>
  );
};

export default ConstructionMain;
