import { company } from "@/content/site";
import { ContactForm } from "./ContactForm";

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
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
