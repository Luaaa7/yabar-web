"use client";

import { cambiarTema } from "@/lib/tema";

export function BotonTema({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={cambiarTema}
      aria-label="Cambiar entre modo claro y oscuro"
      title="Cambiar entre modo claro y oscuro"
      className={`grid size-11 shrink-0 cursor-pointer place-items-center hover:bg-tinta hover:text-white ${className}`}
    >
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path className="[[data-tema=oscuro]_&]:hidden" d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11Z" />
        <g className="hidden [[data-tema=oscuro]_&]:inline">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </g>
      </svg>
    </button>
  );
}
