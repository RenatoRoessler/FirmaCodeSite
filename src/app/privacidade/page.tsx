import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { company } from "@/content/site";

export const metadata: Metadata = {
  title: `Política de privacidade — ${company.name}`,
};

export default function PrivacyPage() {
  return (
    <>
      <header>
        <div className="wrap nav">
          <Link href="/" className="brand" aria-label="Voltar ao início">
            <Logo />
          </Link>
        </div>
      </header>
      <main className="wrap legal">
        <h1>Política de privacidade</h1>
        <p>
          Esta página explica como a {company.name} (CNPJ {company.cnpj}) trata os dados enviados
          por este site, de acordo com a Lei Geral de Proteção de Dados (Lei 13.709/2018).
        </p>

        <h2>Quais dados coletamos</h2>
        <p>
          O site não possui formulário. Se você nos escrever por e-mail ou WhatsApp, recebemos os dados
          que você mesmo informar. O servidor pode registrar o endereço IP em seus logs de acesso.
        </p>

        <h2>Para que usamos</h2>
        <p>Somente para responder ao seu contato. Não vendemos seus dados nem os usamos em publicidade.</p>

        <h2>Com quem compartilhamos</h2>
        <p>
          O site fica em um provedor de hospedagem, que processa os dados apenas para prestar
          esse serviço.
        </p>

        <h2>Por quanto tempo guardamos</h2>
        <p>Pelo tempo necessário para o atendimento ou para cumprir obrigações legais.</p>

        <h2>Seus direitos</h2>
        <p>
          Você pode pedir acesso, correção ou exclusão dos seus dados escrevendo para{" "}
          <a href={`mailto:${company.email}`}>{company.email}</a>.
        </p>
      </main>
      <Footer />
    </>
  );
}
