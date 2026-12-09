import { cacheLife } from "next/cache";
import Link from "next/link";
import { company } from "@/content/site";

// Com Cache Components, ler a data atual no servidor exige cache explícito.
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer>
      <div className="wrap foot">
        <span>
          <b>
            Firma<span>Code</span>
          </b>{" "}
          · CNPJ {company.cnpj}
        </span>
        <span>{company.locations}</span>
        <span>
          © {year} {company.name}. Todos os direitos reservados.
        </span>
        <Link href="/privacidade">Política de privacidade</Link>
      </div>
    </footer>
  );
}
