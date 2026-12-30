import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../css/Hero.css";

const phrases = [
  "Innovation & Excellence.",
  "Excellence in Every Industry.",
  "Solutions That Create Impact.",
];

const SectorIcon = ({ type }) => {
  const icons = {
    restaurant: (
      <>
        <path d="M7 2v8M4 2v5a3 3 0 0 0 6 0V2M7 10v12" />
        <path d="M17 2v20M17 2c4 3 4 9 0 12" />
      </>
    ),
    construction: (
      <>
        <path d="M3 21V8l9-5 9 5v13" />
        <path d="M7 21v-7h10v7M3 8h18M12 3v5" />
      </>
    ),
    technology: (
      <>
        <rect x="3" y="3" width="18" height="14" rx="2" />
        <path d="M8 21h8M12 17v4M7 8h10M7 12h6" />
      </>
    ),
    security: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  };

  return (
    <svg
      width="25"
      height="25"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[type]}
    </svg>
  );
};

const Hero = () => {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Premium Typewriter Animation
  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    let timeout;

    if (!deleting && text === currentPhrase) {
      timeout = setTimeout(() => {
        setDeleting(true);
      }, 2200);
    } else if (deleting && text === "") {
      setDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    } else {
      timeout = setTimeout(
        () => {
          setText(
            currentPhrase.substring(0, text.length + (deleting ? -1 : 1)),
          );
        },
        deleting ? 35 : 75,
      );
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIndex]);

  return (
    <section className="hero" id="home">
      {/* Background */}

      <div className="hero-background">
        <div className="hero-overlay" />
        <div className="hero-glow" />
      </div>

      {/* Main Content */}
      <div className="container hero-inner">
        <div className="hero-content">
          {/* Eyebrow */}
          <div className="hero-eyebrow">
            <span className="eyebrow-dot" />
            <span>NAKSON ENTERPRISES</span>
          </div>

          {/* Animated Heading */}
          <h1 className="hero-title">
            Building Stronger
            <br />
            Businesses Through
            <br />
            <span className="hero-highlight typing-text">
              {text}
              <span className="typing-cursor" />
            </span>
          </h1>

          {/* Description */}
          <p className="hero-sub">
            One vision. Multiple industries. Endless possibilities.
            <br className="desktop-break" />
            Nakson Enterprises brings together expertise across hospitality,
            construction, technology, and security to create meaningful
            solutions and build a stronger future.
          </p>

          {/* Buttons */}
          <div className="hero-ctas">
            <Link to="/services" className="hero-btn hero-btn-primary">
              <span>Explore Our Services</span>

              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </Link>

            <Link to="/contact" className="hero-btn hero-btn-ghost">
              Get in Touch
            </Link>
          </div>

          {/* Trust Line */}
          <div className="hero-trust">
            <span className="trust-line" />
            <span>Driven by Vision. Defined by Excellence.</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
