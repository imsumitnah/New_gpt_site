
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a href="#home" className="logo">
          {personalInfo.initials}<span>.</span>
        </a>

        <p>Designed & Developed with Curiosity.</p>

        <div className="footer-socials">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>

          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {personalInfo.name}</span>
        <span>BUILT WITH REACT & THREE.JS</span>

        <a href="#home" className="back-top">
          BACK TO TOP <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}
