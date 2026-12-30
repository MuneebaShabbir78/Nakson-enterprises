import React from "react";
import "../css/ClientsMarquee.css";

const services = [
  "Restaurant & Hospitality",
  "Construction",
  "IT & Technology",
  "Security Solutions",
];

const ClientsMarquee = () => {
  return (
    <section className="marquee-section" aria-label="Our Expertise">
      <div className="marquee">
        <div className="marquee-track">
          {[...services, ...services, ...services, ...services].map(
            (item, index) => (
              <span className="marquee-item" key={index}>
                <i className="dot"></i>
                {item}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
};

export default ClientsMarquee;
