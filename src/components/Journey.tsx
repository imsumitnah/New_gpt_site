
import { journey } from "../data/portfolio";

export default function Journey() {
  return (
    <section id="journey" className="section journey-section">
      <div className="section-heading reveal">
        <span className="section-label">06 — MY JOURNEY</span>
        <h2>Learning. Building. <span className="gradient-text">Growing.</span></h2>
        <p>Every project is another step forward.</p>
      </div>

      <div className="journey-timeline">
        {journey.map((item, index) => (
          <div className="journey-item reveal" key={item.year}>
            <div className="journey-marker">
              <span />
            </div>

            <div className="journey-content">
              <span className="section-label">{item.year}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>

            <span className="journey-index">
              0{index + 1}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
