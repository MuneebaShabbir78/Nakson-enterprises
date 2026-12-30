import React from "react";
import "../css/Footer.css";

const Footer = () => {
  const exploreLinks = [
    { name: "About", link: "http://localhost:5173/about" },
    { name: "Services", link: "http://localhost:5173/services" },
    { name: "Faq", link: "http://localhost:5173/faq" },
    { name: "Contact", link: "http://localhost:5173/contact" },
  ];

  const socialLinks = [
    {
      name: "Instagram",
      link: "#",
      icon: (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <path d="M17.2 6.8h.01" />
        </>
      ),
    },
    {
      name: "Facebook",
      link: "#",
      icon: (
        <path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v6h4v-6h3l1-4h-4V9a1 1 0 0 1 1-1z" />
      ),
    },
    {
      name: "LinkedIn",
      link: "#",
      icon: (
        <>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 10v7" />
          <path d="M8 7v.01" />
          <path d="M12 17v-4a3 3 0 0 1 6 0v4" />
        </>
      ),
    },
    {
      name: "TikTok",
      link: "#",
      icon: (
        <>
          <path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5" />
          <path d="M14 4c.5 2.5 2.3 4.2 5 4.5" />
        </>
      ),
    },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Footer Main Grid */}

        <div className="footer-grid">
          {/* Brand Section */}

          <div className="footer-brand">
            <a className="footer-logo" href="http://localhost:5173/">
              Nakson <span>Enterprises</span>
            </a>

            <p className="footer-description">
              Building trust. Delivering excellence. Nakson Enterprises brings
              together four key industries — RESTAURANT, CONSTRUCTION, TECH and
              SECURITY—delivering professional solutions through innovation,
              quality and expertise.
            </p>

            {/* Social Links */}

            <nav
              className="footer-socials"
              aria-label="Follow us on social media"
            >
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {social.icon}
                  </svg>
                </a>
              ))}
            </nav>
          </div>

          {/* Explore Links */}

          <nav className="footer-col footer-nav" aria-label="Footer navigation">
            <h4>Explore</h4>

            <ul className="footer-links">
              {exploreLinks.map((item) => (
                <li key={item.name}>
                  <a href={item.link}>{item.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Section */}

          <div className="footer-col footer-contact">
            <h4>Let's talk</h4>

            <ul>
              <li>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>

                <a href="mailto:info@naksonenterprises.co.uk">
                  info@naksonenterprises.co.uk
                </a>
              </li>

              <li>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" />
                </svg>

                <a href="tel:+44 7537 893114">+44 7537 893114</a>
              </li>

              <li>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" />
                  <circle cx="12" cy="10" r="2.6" />
                </svg>

                <span>United Kingdom (UK)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}

        <div className="footer-bottom">
          <p>© 2026 Nakson Enterprises. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
