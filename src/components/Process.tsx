import { steps } from "@/content/site";
import { revealDelay } from "./reveal";

export function Process() {
  return (
    <section id="como" className="dark">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="tag">Como trabalhamos</span>
          <h2>Simples, próximo e transparente</h2>
        </div>
        <div className="steps" data-reveal>
          {steps.map((step, index) => (
            <div key={step.title} className="step" style={revealDelay(index)}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
