import { steps } from "@/content/site";

export function Process() {
  return (
    <section id="como" className="dark">
      <div className="wrap">
        <div className="section-head">
          <span className="tag">Como trabalhamos</span>
          <h2>Simples, próximo e transparente</h2>
        </div>
        <div className="steps">
          {steps.map((step) => (
            <div key={step.title} className="step">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
