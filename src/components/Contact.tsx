import { company } from "@/content/site";

export function Contact() {
  return (
    <section id="contato" className="contact">
      <div className="wrap">
        <div className="cta">
          <div>
            <span className="tag">Vamos conversar</span>
            <h2>Tem um desafio? A gente transforma em software.</h2>
            <p>Conte o que você precisa. Respondemos em até 1 dia útil.</p>
            <p className="mono email">{company.email}</p>
          </div>
          <a className="btn btn-lime" href={`mailto:${company.email}`}>
            Enviar e-mail
          </a>
        </div>
      </div>
    </section>
  );
}
