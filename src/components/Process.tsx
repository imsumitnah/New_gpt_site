
import { processSteps } from "../data/portfolio";

export default function Process() {
  return (
    <section className="section process-section">
      <div className="section-heading reveal">
        <span className="section-label">05 — MY APPROACH</span>
        <h2>From Idea to <span className="gradient-text">Reality.</span></h2>
        <p>A structured approach to creating meaningful digital products.</p>
      </div>

      <div className="process-grid">
        {processSteps.map((step, index) => (
          <div className="process-step reveal" key={step.number}>
            <div className="process-number">{step.number}</div>

            <div className="process-line">
              <span />
            </div>

            <h3>{step.title}</h3>
            <p>{step.description}</p>

            {index !== processSteps.length - 1 && (
              <span className="process-arrow">↗</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
