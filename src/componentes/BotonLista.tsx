"use client";

import { abrirLista } from "@/lib/lista";

export function BotonLista({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" onClick={abrirLista} className={className}>
      {children}
    </button>
  );
}
