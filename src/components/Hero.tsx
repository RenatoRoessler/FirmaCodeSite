import { heroStats, whatsappUrl } from "@/content/site";

// Trecho decorativo em C#. É HTML fixo, sem nenhum dado externo.
const snippet = `<span class="c">// firmacode.cs</span>
<span class="k">public class</span> <span class="f">FirmaCode</span>
{
  <span class="k">public</span> Produto <span class="f">Construir</span>(Problema p)
  {
    <span class="k">var</span> solucao = <span class="f">Entender</span>(p)
      .<span class="f">Prototipar</span>()
      .<span class="f">Validar</span>(<span class="s">"com clientes reais"</span>)
      .<span class="f">Escalar</span>();

    <span class="k">return</span> solucao; <span class="c">// pronto pra assinatura ✓</span>
  }
}`;

// Cada linha vira um bloco com sua posição, para o CSS "digitar" uma de cada vez.
const typedSnippet = [...snippet.split("\n"), '<span class="s">✓ build concluído</span><span class="cursor"></span>']
  .map((line, index) => `<span class="line" style="--i:${index}">${line || " "}</span>`)
  .join("");

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <span className="eyebrow">✦ Software house brasileira</span>
          <h1>
            Software que{" "}
            <span className="sign">
              vira produto
              <svg viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true">
                <path
                  d="M4 20 C 40 6, 70 26, 110 14 S 180 4, 214 18 S 270 26, 296 8"
                  fill="none"
                  stroke="#C8F23A"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            e resolve o dia a dia.
          </h1>
          <p className="lead">
            Criamos plataformas próprias por assinatura e desenvolvemos soluções sob medida para
            empresas que querem ganhar tempo, controle e escala.
          </p>
          <div className="hero-ctas">
            <a href="#servicos" className="btn btn-primary">
              Conheça nossos serviços →
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Tenho um projeto
            </a>
          </div>
          <div className="hero-stats">
            {heroStats.map((stat) => (
              <div key={stat.value}>
                <strong>{stat.value}</strong>
                {stat.label}
              </div>
            ))}
          </div>
        </div>

        <div className="terminal" aria-hidden="true">
          <div className="terminal-bar">
            <span />
            <span />
            <span />
          </div>
          <pre dangerouslySetInnerHTML={{ __html: typedSnippet }} />
        </div>
      </div>
    </section>
  );
}
