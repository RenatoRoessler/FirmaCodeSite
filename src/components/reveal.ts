import type { CSSProperties } from "react";

// Atraso em cascata para itens lado a lado.
export function revealDelay(index: number) {
  return { "--delay": `${index * 120}ms` } as CSSProperties;
}
