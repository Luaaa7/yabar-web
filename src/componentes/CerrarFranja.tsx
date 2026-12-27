"use client";

import { CLAVE_FRANJA } from "@/lib/avisos";

/** Oculta la franja y lo recuerda en este navegador. */
export function CerrarFranja({ clave }: { clave: string }) {
  function cerrar() {
    document.documentElement.dataset.franja = clave;
    try {
      localStorage.setItem(CLAVE_FRANJA, clave);
    } catch {
      // Sin almacenamiento, vuelve a salir en la próxima visita.
    }
  }

  return (
    <button type="button" onClick={cerrar} aria-label="Cerrar aviso" className="-mr-2.5 grid size-11 shrink-0 cursor-pointer place-items-center">
      <svg viewBox="0 0 24 24" className="size-5" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <path d="M5 5l14 14M19 5L5 19" />
      </svg>
    </button>
  );
}
