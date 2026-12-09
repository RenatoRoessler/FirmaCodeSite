import { company } from "@/content/site";

// Só aparece quando company.whatsapp estiver preenchido em src/content/site.ts.
export function WhatsAppButton() {
  if (!company.whatsapp) return null;

  const message = encodeURIComponent("Olá! Vim pelo site da FirmaCode.");

  return (
    <a
      href={`https://wa.me/${company.whatsapp}?text=${message}`}
      className="whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z" />
      </svg>
    </a>
  );
}
