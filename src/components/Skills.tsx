
import { skills } from "../data/portfolio";
import { Code, Cpu, Globe, Layers } from "lucide-react";

const icons = [Code, Cpu, Globe, Layers];

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="section-heading reveal">
        <span className="section-label">02 — TECHNOLOGIES</span>
        <h2>Tools Behind My <span className="gradient-text">Work.</span></h2>
        <p>The technologies and tools I explore to bring ideas to life.</p>
      </div>

      <div className="skills-grid">
        {skills.map((group, index) => {
          const Icon = icons[index];

          return (
            <div className="skill-card reveal" key={group.category}>
              <div className="skill-icon">
                <Icon size={22} />
              </div>

              <span className="mono-label">0{index + 1}</span>
              <h3>{group.category}</h3>

              <div className="skill-tags">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
