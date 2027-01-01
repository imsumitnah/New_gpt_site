
import { motion } from "framer-motion";
import { Code2, Lightbulb, Workflow } from "lucide-react";

const features = [
  {
    icon: Lightbulb,
    number: "01",
    title: "AI & Automation",
    description: "Creating intelligent and automated solutions."
  },
  {
    icon: Code2,
    number: "02",
    title: "Software Development",
    description: "Building functional and scalable applications."
  },
  {
    icon: Workflow,
    number: "03",
    title: "Creative Problem Solving",
    description: "Turning complex ideas into simple experiences."
  }
];

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="section-heading reveal">
        <span className="section-label">01 — ABOUT ME</span>
        <h2>A Little About <span className="gradient-text">Me.</span></h2>
      </div>

      <div className="about-grid">
        <div className="about-text reveal">
          <p className="about-lead">
            I believe great technology should make life simpler,
            smarter, and more meaningful.
          </p>

          <p>
            I'm an AI Software Developer passionate about building
            intelligent digital products and transforming complex
            ideas into simple, meaningful experiences.
          </p>

          <p>
            My work combines software development, artificial
            intelligence, thoughtful design, and problem-solving
            to create products that are useful, intuitive, and scalable.
          </p>

          <a href="#contact" className="text-link">
            More About My Work ↗
          </a>
        </div>

        <motion.div
          className="about-card"
          whileHover={{ rotateY: 5, rotateX: -5 }}
          transition={{ type: "spring", stiffness: 150 }}
        >
          <div className="card-orb" />
          <span className="mono-label">THE DEVELOPER</span>
          <div className="about-card-center">
            <div className="about-monogram">YN<span>.</span></div>
            <p>Ideas into digital reality.</p>
          </div>
          <div className="about-card-footer">
            <span>CREATIVITY × TECHNOLOGY</span>
            <span>001</span>
          </div>
        </motion.div>
      </div>

      <div className="feature-grid">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div className="feature-card reveal" key={feature.number}>
              <div className="feature-top">
                <Icon size={23} />
                <span>{feature.number}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
