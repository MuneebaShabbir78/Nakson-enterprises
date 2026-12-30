import React from "react";
import "../css/OurFoundation.css";

const OurMission = () => {
  return (
    <section className="nakson-purpose">
      <div className="purpose-content">
        {/* Mission */}
        <div className="purpose-item">
          <div className="purpose-number">01</div>

          <div className="purpose-details">
            <h3>Our Mission</h3>

            <p>
              To deliver enduring architectural spaces, memorable dining
              experiences, informed technology adoption, and uncompromising
              physical security through disciplined execution and transparent
              partnership.
            </p>
          </div>
        </div>

        <div className="purpose-divider"></div>

        {/* Vision */}
        <div className="purpose-item">
          <div className="purpose-number">02</div>

          <div className="purpose-details">
            <h3>Our Vision</h3>

            <p>
              To be recognized internationally as a benchmark multi-industry
              enterprise where luxury hospitality, structural engineering,
              digital literacy, and protective intelligence converge.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurMission;
