"use client";

import { useEffect, useState } from "react";
import { navigation, whatsappUrl } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Destaca no menu a seção que está no meio da tela.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          if (entry.isIntersecting) setActive(href);
          else setActive((current) => (current === href ? "" : current));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const item of navigation) {
      const section = document.querySelector(item.href);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header>
      <div className="wrap nav">
        <a href="#" className="brand" aria-label="FirmaCode">
          <Logo />
        </a>
        <ul id="menu" className={open ? "open" : undefined}>
          {navigation.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={active === item.href ? "true" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
          {/* O botão do topo some no celular, então o contato entra no menu. */}
          {open && (
            <li>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                Fale com a gente
              </a>
            </li>
          )}
        </ul>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Fale com a gente
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>
    </header>
  );
}
