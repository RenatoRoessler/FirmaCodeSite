import { services } from "@/content/site";
import { Icon } from "./Icon";
import { revealDelay } from "./reveal";

export function Services() {
  return (
    <section id="servicos">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="tag">O que fazemos</span>
          <h2>Da ideia ao produto no ar</h2>
          <p>
            Nosso foco é criar e manter produtos próprios, mas também colocamos essa experiência a
            serviço do seu negócio.
          </p>
        </div>
        <div className="grid-4">
          {services.map((service, index) => {
            const featured = "featured" in service;
            return (
              <div
                key={service.title}
                className={featured ? "card featured" : "card"}
                data-reveal
                style={revealDelay(index)}
              >
                {featured && <span className="pill">Nosso foco</span>}
                <Icon name={service.icon} />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
