import "server-only";
import nodemailer from "nodemailer";
import type { ContactFields } from "./types";

const TIMEOUT_MS = 10_000;
const DEFAULT_HOST = "smtp.zoho.com";
const DEFAULT_PORT = 465;

// Evita injeção de cabeçalho por quebras de linha.
const singleLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export async function sendContactEmail(fields: ContactFields): Promise<boolean> {
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  const to = process.env.CONTATO_DESTINO;

  if (!user || !password || !to) {
    console.error("[contato] envio não configurado: faltam variáveis de ambiente");
    return false;
  }

  const port = Number(process.env.SMTP_PORT) || DEFAULT_PORT;
  const name = singleLine(fields.name);
  const email = singleLine(fields.email);

  try {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || DEFAULT_HOST,
      port,
      secure: port === 465,
      auth: { user, pass: password },
      connectionTimeout: TIMEOUT_MS,
      greetingTimeout: TIMEOUT_MS,
      socketTimeout: TIMEOUT_MS,
    });

    await transport.sendMail({
      from: process.env.EMAIL_REMETENTE || user,
      to,
      replyTo: email,
      subject: `Contato pelo site: ${name} (${singleLine(fields.subject)})`,
      text: [
        `Nome: ${name}`,
        `E-mail: ${email}`,
        `Assunto: ${singleLine(fields.subject)}`,
        "",
        "Mensagem:",
        fields.message || "não informada",
      ].join("\n"),
    });
    return true;
  } catch (error) {
    // Sem dados pessoais no log: só o tipo e o código do erro.
    const code = error instanceof Error && "code" in error ? String(error.code) : "";
    const reason = error instanceof Error ? error.name : "desconhecido";
    console.error(`[contato] falha ao enviar pelo SMTP: ${reason} ${code}`.trim());
    return false;
  }
}
