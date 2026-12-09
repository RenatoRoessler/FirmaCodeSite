import { product } from "@/content/site";

// Painel ilustrativo, com placas e vagas fictícias.
export function Product() {
  return (
    <section id="produto" className="product-section">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="tag">Nosso produto</span>
          <h2>Software nosso, rodando de verdade</h2>
        </div>
        <div className="product" data-reveal>
          <div>
            <div className="product-label">SaaS por assinatura</div>
            <h3 className="product-logo">{product.name}</h3>
            <div className="sub">{product.tagline}</div>
            <p>{product.description}</p>
            <ul className="checks">
              {product.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <a href={product.url} className="btn btn-primary" target="_blank" rel="noopener">
              Conhecer a {product.name} →
            </a>
          </div>
          <div className="mock" aria-hidden="true">
            <div className="mock-head">
              <b>Pátio agora</b>
              <span>Ilustração</span>
            </div>
            {product.demo.map((car) => (
              <div key={car.plate} className="slot">
                <span className="plate">{car.plate}</span>
                <span>{car.detail}</span>
                <span className={`status ${car.highlight ? "st-in" : "st-key"}`}>{car.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
