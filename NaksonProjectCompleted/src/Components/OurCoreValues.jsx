import { motion } from "framer-motion";
import {
  Laptop,
  ShieldCheck,
  Utensils,
  HardHat,
  Building2,
  Users,
} from "lucide-react";

import "../css/AboutUs.css";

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

export default function OurCoreValues() {
  return (
    <main className="nak-about">
      {/* OUR VALUES */}
      <div className="nak-about-container">
        <motion.div
          className="nak-about-section-heading"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={reveal}
        >
          <span className="nak-about-eyebrow">WHAT DEFINES US</span>

          <h2>
            Our Core <span>Values</span>
          </h2>

          <p>
            The principles that shape our decisions, relationships, and every
            project we deliver.
          </p>
        </motion.div>

        <div className="nak-about-values-grid">
          {values.map((item, i) => (
            <motion.div
              key={item.title}
              className="nak-about-value-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={reveal}
              transition={{ delay: i * 0.1 }}
            >
              <div className="nak-about-value-top">
                <span className="nak-about-value-icon">{item.icon}</span>

                <span className="nak-about-value-number">{item.number}</span>
              </div>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

              <div className="nak-about-value-line" />
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
