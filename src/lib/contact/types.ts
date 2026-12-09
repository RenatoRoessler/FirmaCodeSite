export type ContactFields = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<keyof ContactFields, string>>; values: ContactFields }
  | { status: "failed"; values: ContactFields }
  | { status: "sent" };
