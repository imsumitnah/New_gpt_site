
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { services } from "../data/portfolio";

export default function Services() {
  return (
    <section id="services" className="section services-section">
      <div className="section-heading reveal">
        <span className="section-label">04 — WHAT I DO</span>
        <h2>What I Can <span className="gradient-text">Build.</span></h2>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <motion.div
            className="service-card reveal"
            key={service.number}
            whileHover={{ y: -7 }}
          >
            <div className="service-top">
              <span className="service-icon">{service.icon}</span>
              <span className="mono-label">{service.number}</span>
            </div>

            <h3>{service.title}</h3>
            <p>{service.description}</p>

            <a href="#contact" className="service-link">
              Discuss a Project <ArrowUpRight size={16} />
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
