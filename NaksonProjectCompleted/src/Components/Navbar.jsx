import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../css/Navbar.css";
import logo from "../assets/images/logo.png";

const services = [
  {
    name: "Restaurant",
    desc: "Hospitality and restaurant services.",
    icon: "✦",
    link: "/restaurant",
  },
  {
    name: "Construction",
    desc: "Building and construction solutions.",
    icon: "⬡",
    link: "/construction",
  },
  {
    name: "IT & Tech Awareness",
    desc: "Technology and digital solutions.",
    icon: "⌘",
    link: "/tech",
  },
  {
    name: "Security",
    desc: "Professional security services.",
    icon: "◈",
    link: "/security",
  },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const navbarRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Close all menus
  const closeMenu = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  // Toggle mobile navigation
  const toggleMobile = () => {
    setMobileOpen((prev) => !prev);
    setServicesOpen(false);
  };

  // Desktop hover functionality
  const handleServicesEnter = () => {
    if (window.innerWidth > 1024) {
      setServicesOpen(true);
    }
  };

  const handleServicesLeave = () => {
    if (window.innerWidth > 1024) {
      setServicesOpen(false);
    }
  };

  return (
    <header className="site-nav" id="siteNav" ref={navbarRef}>
      <div className="nav-container">
        {/* LOGO */}
        <Link to="/" className="nav-brand" onClick={closeMenu}>
          <img src={logo} alt="Logo " />

          <span className="nav-brand-text">Nakson Enterprises</span>
        </Link>

        {/* NAVIGATION */}
        <nav className={`nav-links ${mobileOpen ? "mobile-active" : ""}`}>
          <ul>
            {/* HOME */}
            <li className="nav-item">
              <Link to="/" className="nav-link" onClick={closeMenu}>
                Home
              </Link>
            </li>
            {/* about */}
            <li className="nav-item">
              <Link to="/about" className="nav-link" onClick={closeMenu}>
                About
              </Link>
            </li>
            {/* SERVICES */}
            <li
              className={`nav-item has-dropdown ${
                servicesOpen ? "dropdown-open" : ""
              }`}
              onMouseEnter={handleServicesEnter}
              onMouseLeave={handleServicesLeave}
            >
              <div className="services-nav-wrapper">
                {/* Services page link */}
                <Link
                  to="/services"
                  className="nav-link services-page-link"
                  onClick={closeMenu}
                >
                  Services
                </Link>

                {/* Dropdown toggle button */}
                <button
                  type="button"
                  className="services-trigger"
                  aria-label="Toggle services dropdown"
                  aria-expanded={servicesOpen}
                  onClick={() => setServicesOpen((prev) => !prev)}
                >
                  <span
                    className={`nav-caret ${
                      servicesOpen ? "caret-active" : ""
                    }`}
                  >
                    ⌄
                  </span>
                </button>
              </div>

              {/* MEGA DROPDOWN */}
              <div className="dropdown dropdown-disciplines">
                <div className="dropdown-header">
                  <div>
                    <span className="gold-label">WHAT WE DO</span>

                    <h3>Services That Drive Growth.</h3>
                  </div>

                  <Link to="/services" onClick={closeMenu}>
                    Explore All Services ↗
                  </Link>
                </div>

                <div className="dropdown-grid">
                  {services.map((item) => (
                    <Link
                      to={item.link}
                      className="dropdown-item"
                      key={item.name}
                      onClick={closeMenu}
                    >
                      <span className="dd-icon">{item.icon}</span>

                      <span className="dd-copy">
                        <strong>
                          {item.name}
                          <span className="dd-core">CORE</span>
                        </strong>

                        <small>{item.desc}</small>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </li>
            {/* faq */}
            <li className="nav-item">
              <Link to="/faq" className="nav-link" onClick={closeMenu}>
                FAQ
              </Link>
            </li>
            {/* contact */}
            <li className="nav-item">
              <Link to="/contact" className="nav-link" onClick={closeMenu}>
                Contact
              </Link>
            </li>
            {/* OTHER NAVIGATION LINKS */}

            {/* MOBILE CTA */}
            <li className="mobile-cta">
              <Link
                to="/enquire"
                className="nav-link gold-button"
                onClick={closeMenu}
              >
                Enquire Now
                <span>↗</span>
              </Link>
            </li>
          </ul>
        </nav>

        {/* DESKTOP CTA */}
        <div className="nav-cta">
          <Link
            to="/enquire"
            className="nav-link gold-button"
            onClick={closeMenu}
          >
            Enquire Now
            <span>↗</span>
          </Link>
        </div>

        {/* MOBILE HAMBURGER */}
        <button
          className={`nav-burger ${mobileOpen ? "burger-active" : ""}`}
          onClick={toggleMobile}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          type="button"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
