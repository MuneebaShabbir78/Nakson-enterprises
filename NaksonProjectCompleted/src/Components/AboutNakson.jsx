import { motion } from "framer-motion";
import {
  Laptop,
  ShieldCheck,
  Utensils,
  HardHat,
  Building2,
  Users,
} from "lucide-react";
import vision from "../assets/images/vision.jpeg";

import "../css/AboutUs.css";

const divisions = [
  {
    icon: <Utensils size={30} strokeWidth={1.6} />,
    title: "Restaurant & Hospitality",
    desc: "Restaurant solutions, dining space design, and hospitality support services.",
  },
  {
    icon: <HardHat size={30} strokeWidth={1.6} />,
    title: "Construction",
    desc: "Building construction, renovation, and project execution from concept to completion.",
  },
  {
    icon: <Laptop size={30} strokeWidth={1.6} />,
    title: "IT & Tech Awareness",
    desc: "Technology services and digital awareness programs for modern businesses.",
  },
  {
    icon: <ShieldCheck size={30} strokeWidth={1.6} />,
    title: "Security Services",
    desc: "Professional security solutions to safeguard people, assets, and property.",
  },
];

const values = [
  {
    icon: <ShieldCheck size={25} />,
    number: "01",
    title: "Integrity",
    desc: "Honest and transparent practices in every client engagement.",
  },
  {
    icon: <Building2 size={25} />,
    number: "02",
    title: "Quality",
    desc: "Premium standards maintained across all services and deliverables.",
  },
  {
    icon: <Users size={25} />,
    number: "03",
    title: "Professionalism",
    desc: "Skilled teams committed to timely and reliable execution.",
  },
  {
    icon: <Building2 size={25} />,
    number: "04",
    title: "Client Focus",
    desc: "Solutions tailored to the specific needs of each client.",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

export default function AboutNakson() {
  return (
    <main className="nak-about">
      {/* WHO WE ARE */}
      <div className="nak-about-container">
        <div className="nak-about-overview-grid">
          <motion.div
            className="nak-about-overview-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <span className="nak-about-eyebrow">WHO WE ARE</span>

            <h2>
              One Vision.
              <br />
              <span>Multiple Industries.</span>
            </h2>

            <div className="nak-about-gold-line" />

            <p className="nak-about-lead">
              Nakson Enterprises is a multi-industry corporate group operating
              across four core sectors: Restaurant, Construction, IT &amp; Tech
              Awareness, and Security.
            </p>

            <p>
              Our purpose is to deliver dependable, high-quality services that
              support businesses in building, operating, protecting, and growing
              their operations. We bring together specialists from each industry
              under one group, offering clients a single point of engagement for
              diverse professional needs.
            </p>

            <p>
              Whether it is a restaurant fit-out, a construction project, a
              technology rollout, or a security deployment, our teams apply the
              same standard of precision, safety, and professionalism.
            </p>

            <div className="nak-about-trust">
              <span className="nak-about-trust-icon">
                <ShieldCheck size={24} />
              </span>
              <div>
                <strong>Built on Trust &amp; Excellence</strong>
                <span>Committed to quality in every project.</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="nak-about-image-wrap"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9 }}
          >
            <div className="nak-about-image-frame">
              <img src={vision} alt="vision" />
            </div>

            <div className="nak-about-image-badge">
              <span>NAKSON</span>
              <strong>ENTERPRISES</strong>
              <div className="nak-about-badge-line" />
              <small>YOUR TRUST. OUR COMMITMENT.</small>
            </div>

            <div className="nak-about-image-decoration" />
          </motion.div>
        </div>
      </div>
    </main>
  );
}
