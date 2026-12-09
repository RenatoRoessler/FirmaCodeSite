"use server";

import { headers } from "next/headers";
import { canSubmit } from "@/lib/contact/rate-limit";
import { contactSchema } from "@/lib/contact/schema";
import { sendContactEmail } from "@/lib/contact/send-email";
import type { ContactFields, ContactState } from "@/lib/contact/types";

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const values: ContactFields = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    subject: text(formData, "subject"),
    message: text(formData, "message"),
  };

  // Campo oculto que só robôs preenchem: finge sucesso e não envia nada.
  if (text(formData, "website") !== "") return { status: "sent" };

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "desconhecido";
  if (!canSubmit(ip)) return { status: "failed", values };

  const result = contactSchema.safeParse(values);
  if (!result.success) {
    const errors: Partial<Record<keyof ContactFields, string>> = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0] as keyof ContactFields;
      errors[field] ??= issue.message;
    }
    return { status: "invalid", errors, values };
  }

  const sent = await sendContactEmail(result.data);
  return sent ? { status: "sent" } : { status: "failed", values };
}
