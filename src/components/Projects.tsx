
import { ArrowUpRight, Github } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "../data/portfolio";

const gradients = [
  "project-art-one",
  "project-art-two",
  "project-art-three",
  "project-art-four"
];

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-heading reveal">
        <span className="section-label">03 — PORTFOLIO</span>
        <h2>Selected <span className="gradient-text">Works.</span></h2>
        <p>A collection of ideas transformed into digital experiences.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className="project-card reveal"
            key={project.number}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <div className={`project-art ${gradients[index]}`}>
              <div className="project-art-circle" />
              <div className="project-art-window">
                <div className="window-dots">
                  <i /><i /><i />
                </div>
                <div className="window-lines">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>

              <span className="project-number">{project.number}</span>
            </div>

            <div className="project-info">
              <span className="section-label">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tags">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`GitHub repository for ${project.title}`}
                >
                  <Github size={17} /> GitHub
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Preview <ArrowUpRight size={17} />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
