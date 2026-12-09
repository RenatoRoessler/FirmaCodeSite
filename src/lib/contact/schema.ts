import { z } from "zod";
import { subjects } from "@/content/site";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome.")
    .max(100, "O nome pode ter até 100 caracteres."),
  email: z.string().trim().pipe(z.email("Esse e-mail não parece certo. Confira e tente de novo.")),
  subject: z.string().refine((value) => subjects.includes(value), "Escolha um assunto."),
  message: z.string().trim().max(2000, "A mensagem pode ter até 2000 caracteres."),
});
