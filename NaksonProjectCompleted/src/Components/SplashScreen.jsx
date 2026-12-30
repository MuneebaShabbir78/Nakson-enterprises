import React, { useEffect, useState } from "react";
import "../css/SplashScreen.css";
import symbol from "../assets/images/symbol.png";

function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => {
      setExit(true);
    }, 2100);

    const removeTimer = setTimeout(() => {
      setVisible(false);
    }, 2700);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`splash-screen ${exit ? "splash-exit" : ""}`}>
      {/* Background Effects */}
      <div className="splash-glow"></div>
      <div className="splash-orbit orbit-one"></div>
      <div className="splash-orbit orbit-two"></div>

      {/* Center Content */}
      <div className="splash-content">
        {/* Logo */}
        <div className="splash-logo-wrapper">
          <div className="splash-logo-ring"></div>

          <img src={symbol} alt="Logo Symbol" className="splash-logo" />
        </div>

        {/* Brand Name */}
        <h1 className="splash-title">
          Nakson <span>Enterprises</span>
        </h1>

        {/* Golden Divider */}
        <div className="splash-divider">
          <span></span>
          <i></i>
          <span></span>
        </div>

        {/* Tagline */}

        <p className="splash-tagline">
          BUILDING TRUST.
          <span> POWERING THE FUTURE.</span>
        </p>
        {/* Loading */}
        <div className="splash-loading">
          <div className="splash-loading-track">
            <div className="splash-loading-progress"></div>
          </div>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="splash-bottom">
        <span>STRATEGY</span>
        <i></i>
        <span>CREATIVITY</span>
        <i></i>
        <span>GROWTH</span>
      </div>
    </div>
  );
}

export default SplashScreen;
