
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Scene3D from "./Scene3D";
import { personalInfo } from "../data/portfolio";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-glow" />

      <div className="hero-content">
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="status-dot" />
          {personalInfo.role.toUpperCase()}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          Building Digital
          <br />
          Experiences <span className="gradient-text">Beyond</span>
          <br />
          Imagination<span className="gradient-text">.</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {personalInfo.description}
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <a href="#projects" className="button-primary">
            Explore My Work <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="button-secondary">
            Let's Connect
          </a>
        </motion.div>

        <div className="hero-bottom">
          <span>BASED IN {personalInfo.location.toUpperCase()}</span>
          <a href="#about">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </a>
        </div>
      </div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.3 }}
      >
        <Scene3D />
        <div className="orbit-label orbit-label-one">CREATIVE</div>
        <div className="orbit-label orbit-label-two">TECHNOLOGY</div>
      </motion.div>

      <div className="hero-index">01 / 08</div>
    </section>
  );
}
