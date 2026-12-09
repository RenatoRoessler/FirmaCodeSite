"use client";

import { useState } from "react";
import { navigation } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <div className="wrap nav">
        <a href="#" className="brand" aria-label="FirmaCode">
          <Logo />
        </a>
        <ul id="menu" className={open ? "open" : undefined}>
          {navigation.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
          {/* O botão do topo some no celular, então o contato entra no menu. */}
          {open && (
            <li>
              <a href="#contato" onClick={() => setOpen(false)}>
                Fale com a gente
              </a>
            </li>
          )}
        </ul>
        <a href="#contato" className="btn btn-primary">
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
