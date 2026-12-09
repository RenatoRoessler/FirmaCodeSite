"use client";

import { useActionState } from "react";
import { submitContact } from "@/app/contact-action";
import { company, subjects } from "@/content/site";
import type { ContactState } from "@/lib/contact/types";

const initialState: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);

  if (state.status === "sent") {
    return (
      <p className="form-message" role="status">
        Mensagem enviada! Em breve entraremos em contato.
      </p>
    );
  }

  // Em caso de erro, os campos voltam preenchidos com o que a pessoa digitou.
  const values = state.status === "idle" ? undefined : state.values;
  const errors = state.status === "invalid" ? state.errors : {};

  return (
    <form action={formAction}>
      <input
        name="name"
        type="text"
        placeholder="Seu nome"
        aria-label="Seu nome"
        defaultValue={values?.name}
        maxLength={100}
        required
      />
      {errors.name && <p className="form-message" role="alert">{errors.name}</p>}
      <input
        name="email"
        type="email"
        placeholder="E-mail"
        aria-label="E-mail"
        defaultValue={values?.email}
        required
      />
      {errors.email && <p className="form-message" role="alert">{errors.email}</p>}
      {/* A key faz o select ser recriado com o valor escolhido após o reset do formulário. */}
      <select
        key={values?.subject}
        name="subject"
        aria-label="Assunto"
        defaultValue={values?.subject ?? ""}
        required
      >
        <option value="">Assunto</option>
        {subjects.map((subject) => (
          <option key={subject}>{subject}</option>
        ))}
      </select>
      {errors.subject && <p className="form-message" role="alert">{errors.subject}</p>}
      <textarea
        name="message"
        placeholder="Conte um pouco sobre o projeto"
        aria-label="Mensagem"
        defaultValue={values?.message}
        maxLength={2000}
      />
      {errors.message && <p className="form-message" role="alert">{errors.message}</p>}
      {/* Armadilha para robôs: invisível para pessoas. */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />
      <button className="btn btn-lime" type="submit" disabled={pending}>
        {pending ? "Enviando..." : "Enviar mensagem"}
      </button>
      {state.status === "failed" && (
        <p className="form-message" role="alert">
          Não foi possível enviar agora. Tente de novo em alguns minutos ou escreva para{" "}
          {company.email}.
        </p>
      )}
    </form>
  );
}
