"use client";

import { Icono } from "@/componentes/Icono";
import { enlaceWhatsapp, SEDES, type SedeId } from "@/datos/negocio";
import { contar, useLista } from "@/lib/lista";
import { medirWhatsapp } from "@/lib/medicion";

/** Botón flotante de WhatsApp. Al tocarlo se elige la sede y se abre el chat. */
export function BurbujaWhatsapp() {
  // En celular, si está la barra "Revisar y cotizar", la burbuja sube para no taparla.
  const conBarra = contar(useLista()) > 0;

  return (
    <aside data-barra-lista aria-label="WhatsApp" className="fijo">
      <button
        type="button"
        popoverTarget="chat-sedes"
        aria-label="Escribir por WhatsApp"
        className={`fixed right-4 z-20 grid size-14 cursor-pointer place-items-center rounded-full bg-whatsapp text-white shadow-[0_4px_14px_rgb(22_16_12/0.35)] md:right-6 md:bottom-6 ${conBarra ? "bottom-19" : "bottom-4"}`}
      >
        <Icono nombre="whatsapp" className="size-8" />
      </button>
      <div
        id="chat-sedes"
        popover="auto"
        className={`burbuja-sedes fixed inset-auto right-4 w-64 bg-white p-4 text-tinta shadow-[0_8px_30px_rgb(22_16_12/0.35)] md:right-6 md:bottom-24 ${conBarra ? "bottom-36" : "bottom-21"}`}
      >
        <p className="text-lg font-bold">¿Con qué sede hablas?</p>
        <ul className="mt-3 grid gap-2">
          {(Object.keys(SEDES) as SedeId[]).map((id) => (
            <li key={id}>
              <a
                {...medirWhatsapp(id, "burbuja")}
                href={enlaceWhatsapp(id, "Hola Yabar, quisiera hacer una consulta")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 items-center justify-between border-2 border-tinta px-4 font-semibold hover:bg-tinta hover:text-white"
              >
                {SEDES[id].nombre}
                <span className="font-normal tabular-nums">{SEDES[id].telefono}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
