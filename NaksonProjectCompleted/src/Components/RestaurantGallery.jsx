import React from "react";
import "../css/RestaurantGallery.css";
import rest2 from "../assets/images/rest2.jpeg";
import rest3 from "../assets/images/rest3.jpeg";
import rest4 from "../assets/images/rest4.jpeg";
import rest5 from "../assets/images/rest5.jpeg";

const galleryImages = [
  {
    image: rest2,
    title: "Fine Dining Experience",
    category: "AMBIENCE",
    className: "gallery-large",
  },
  {
    image: rest3,
    title: "Elegant Interiors",
    category: "INTERIORS",
    className: "gallery-small",
  },
  {
    image: rest4,
    title: "Culinary Art",
    category: "CUISINE",
    className: "gallery-small",
  },
  {
    image: rest5,
    title: "A Taste of Excellence",
    category: "EXPERIENCE",
    className: "gallery-wide",
  },
  {
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=900",
    title: "The Perfect Setting",
    category: "HOSPITALITY",
    className: "gallery-tall",
  },
];

const RestaurantGallery = () => {
  return (
    <section className="restaurant-gallery">
      <div className="gallery-heading">
        <span className="gallery-eyebrow">A VISUAL JOURNEY</span>
        <h2>
          Moments That <span>Inspire</span>
        </h2>
        <p>
          Discover the art of exceptional dining, thoughtfully designed spaces,
          and unforgettable hospitality.
        </p>
      </div>

      <div className="gallery-layout">
        {galleryImages.map((item, index) => (
          <div className={`gallery-item ${item.className}`} key={index}>
            <img src={item.image} alt={item.title} />

            <div className="gallery-overlay">
              <div>
                <span>{item.category}</span>
                <h3>{item.title}</h3>
              </div>
              <span className="gallery-arrow">↗</span>
            </div>
          </div>
        ))}
      </div>

      <div className="gallery-bottom">
        <span></span>
        <p>THE ART OF HOSPITALITY</p>
        <span></span>
      </div>
    </section>
  );
};

export default RestaurantGallery;
