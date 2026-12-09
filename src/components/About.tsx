import { strengths } from "@/content/site";
import { Icon } from "./Icon";
import { revealDelay } from "./reveal";

export function About() {
  return (
    <section id="time">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="tag">Quem somos</span>
          <h2>Tecnologia com cara de produto</h2>
          <p>
            A FirmaCode é uma empresa brasileira de desenvolvimento de software e consultoria em TI.
            Criamos produtos completos, do servidor à tela, pensando sempre em quem vai usar no dia a
            dia.
          </p>
        </div>
        <div className="grid-4">
          {strengths.map((item, index) => (
            <div key={item.title} className="card" data-reveal style={revealDelay(index)}>
              <Icon name={item.icon} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
