
import { useState } from "react";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { personalInfo } from "../data/portfolio";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: "Web Development",
    message: ""
  });

  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry: ${form.type}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nProject type: ${form.type}\n\nMessage:\n${form.message}`
    );

    window.location.href =
      `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-glow" />

      <div className="contact-layout">
        <div className="contact-copy reveal">
          <span className="section-label">07 — GET IN TOUCH</span>

          <h2>
            Have an Idea?
            <br />
            Let's Build Something <span className="gradient-text">Great.</span>
          </h2>

          <p>
            I'm interested in exploring innovative ideas,
            building meaningful products, and collaborating
            on interesting projects.
          </p>

          <a
            href={`mailto:${personalInfo.email}`}
            className="contact-email"
          >
            <Mail size={19} />
            {personalInfo.email}
            <ArrowUpRight size={17} />
          </a>
        </div>

        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">YOUR NAME *</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">EMAIL ADDRESS *</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="type">PROJECT TYPE</label>
            <select
              id="type"
              value={form.type}
              onChange={(e) =>
                setForm({ ...form, type: e.target.value })
              }
            >
              <option>Web Development</option>
              <option>AI Application</option>
              <option>Automation</option>
              <option>AI Chatbot</option>
              <option>Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message">YOUR MESSAGE *</label>
            <textarea
              id="message"
              rows={4}
              placeholder="Tell me about your idea..."
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              required
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="button-primary submit-button">
            Send Message <Send size={16} />
          </button>
        </form>
      </div>
    </section>
  );
}
