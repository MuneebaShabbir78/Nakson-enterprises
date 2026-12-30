import React from "react";
import "../css/OurFoundation.css";

const OurFoundation = () => {
  return (
    <section className="nakson-introduction">
      {/* Premium Hero */}
      <div className="nakson-intro-hero">
        <span className="nakson-intro-eyebrow">THE STORY BEHIND NAKSON</span>

        <h1>
          An Enterprise Built on
          <br />
          <span>Craft, Governance & Trust.</span>
        </h1>

        <div className="nakson-intro-ornament">
          <span></span>
          <i></i>
          <span></span>
        </div>

        <p className="nakson-intro-subtitle">
          Bringing expertise, precision, and leadership together to shape
          excellence across industries.
        </p>
      </div>

      {/* Company Introduction */}
      <div className="nakson-intro-body">
        <div className="nakson-intro-left">
          <span className="nakson-intro-index">01 / OUR IDENTITY</span>

          <h2>
            Multi-Sector Leadership,
            <span> With a Singular Standard.</span>
          </h2>
        </div>

        <div className="nakson-intro-right">
          <p>
            Nakson Enterprises brings together seasoned directors, culinary
            leaders, and security strategists to deliver outcomes across four
            vital industries.
          </p>
          <p>
            Nakson Enterprises operates as a cohesive corporate group. Every
            division is staffed by domain specialists who adhere to shared
            operational discipline.
          </p>
        </div>
      </div>

      {/* Bottom Signature */}
      <div className="nakson-intro-signature">
        <span>NAKSON ENTERPRISES</span>
        <span>EXCELLENCE THROUGH DISCIPLINE</span>
      </div>
    </section>
  );
};

export default OurFoundation;
