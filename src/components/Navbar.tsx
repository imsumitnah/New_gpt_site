
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { personalInfo } from "../data/portfolio";

const links = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "journey"],
  ["Contact", "contact"]
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      for (const [, id] of links) {
        const element = document.getElementById(id);

        if (
          element &&
          element.getBoundingClientRect().top <= 150 &&
          element.getBoundingClientRect().bottom > 150
        ) {
          setActive(id);
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <a href="#home" className="logo">
        {personalInfo.initials}<span>.</span>
      </a>

      <div className={`nav-links ${open ? "nav-open" : ""}`}>
        {links.map(([label, id]) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? "nav-active" : ""}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </div>

      <a href="#contact" className="nav-cta">
        Let's Talk <ArrowUpRight size={15} />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>
    </nav>
  );
}
