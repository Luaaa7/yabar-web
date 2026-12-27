"use client";

import { useEffect, useRef, useState } from "react";
import { ponerCantidad, useLista } from "@/lib/lista";
import { enMillares } from "@/lib/mensaje";

type Props = {
  id: string;
  descripcion: string;
  unidades: string;
  /** Opciones del menú "Por mayor". */
  cantidades: number[];
  /** Muestra 500 y 1000 como medio millar y un millar. */
  porMillar?: boolean;
  /** "fila" pone el menú al costado en pantallas anchas; "columna" lo deja debajo y "resumen" lo oculta. */
  modo?: "fila" | "columna" | "resumen";
  /** Se llama justo antes de que el producto salga de la lista. */
  alQuitar?: () => void;
};

/** Botón "Agregar" que se convierte en contador cuando el producto ya está en la lista. */
export function Cantidad({ id, descripcion, unidades, cantidades, porMillar, modo, alQuitar }: Props) {
  const cantidad = useLista().cantidades[id] ?? 0;
  // Lo que se está escribiendo. Permite borrar el número sin que el producto desaparezca.
  const [borrador, setBorrador] = useState<string | null>(null);
  const agregar = useRef<HTMLButtonElement>(null);
  const sumar = useRef<HTMLButtonElement>(null);
  const cambioAqui = useRef(false);
  const enLista = cantidad > 0;

  // Al cambiar "Agregar" por el contador (o al revés), el foco pasa al botón nuevo.
  useEffect(() => {
    if (!cambioAqui.current) return;
    cambioAqui.current = false;
    (enLista ? sumar : agregar).current?.focus({ preventScroll: true });
  }, [enLista]);

  const poner = (nueva: number) => {
    if (nueva <= 0) alQuitar?.();
    cambioAqui.current = nueva <= 0 || !enLista;
    ponerCantidad(id, nueva);
  };

  // En las tarjetas se achica con la columna; en las filas mantiene su ancho.
  const ancho = modo ? "w-36" : "w-full max-w-36";

  if (!enLista) {
    return (
      <button
        ref={agregar}
        type="button"
        onClick={() => poner(1)}
        aria-label={`Agregar ${descripcion}`}
        className={`h-11 ${ancho} shrink-0 cursor-pointer border-2 border-tinta font-semibold hover:bg-tinta hover:text-white active:bg-tinta active:text-white`}
      >
        Agregar
      </button>
    );
  }

  const opcion = (n: number) => {
    const millares = porMillar ? enMillares(n) : "";
    const numero = n.toLocaleString("en-US");
    return millares ? `${millares[0].toUpperCase()}${millares.slice(1)} (${numero})` : `${numero} ${unidades}`;
  };

  return (
    <div className={`${ancho} shrink-0 ${modo === "fila" ? "lg:flex lg:w-auto lg:flex-row-reverse lg:gap-6" : ""}`}>
      <div className="flex h-11 bg-tinta text-white lg:w-36">
        <button
          type="button"
          onClick={() => poner(cantidad - 1)}
          aria-label={cantidad > 1 ? `Quitar 1 de ${descripcion}` : `Sacar ${descripcion} de la lista`}
          className="w-11 shrink-0 cursor-pointer text-xl hover:bg-tierra active:bg-tierra"
        >
          −
        </button>
        <input
          type="number"
          inputMode="numeric"
          min={0}
          value={borrador ?? cantidad}
          onChange={(e) => {
            setBorrador(e.target.value);
            if (e.target.valueAsNumber >= 1) ponerCantidad(id, e.target.valueAsNumber);
          }}
          onBlur={() => {
            setBorrador(null);
            if (borrador !== null && borrador !== "" && Number(borrador) < 1) poner(0);
          }}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
          onFocus={(e) => e.target.select()}
          aria-label={`Cantidad de ${unidades}, ${descripcion}`}
          className="w-full min-w-0 bg-white text-center font-bold text-tinta tabular-nums outline-2 -outline-offset-2 outline-tinta"
        />
        <button
          ref={sumar}
          type="button"
          onClick={() => poner(cantidad + 1)}
          aria-label={`Agregar 1 de ${descripcion}`}
          className="w-11 shrink-0 cursor-pointer text-xl hover:bg-tierra active:bg-tierra"
        >
          +
        </button>
      </div>
      {modo !== "resumen" && (
        <label className="relative flex h-11 cursor-pointer items-center gap-2 font-semibold has-focus-visible:outline-3 has-focus-visible:outline-tinta has-[select:open]:outline-none [&:has(select:open)>svg]:rotate-180">
          <span className="underline underline-offset-4">Por mayor</span>
          <svg viewBox="0 0 12 8" className="w-3" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m1 1 5 5 5-5" />
          </svg>
          {/* El select cubre la etiqueta sin verse. Su menú se diseña en globals.css (.menu-cantidad). */}
          <select
            value=""
            onChange={(e) => poner(Number(e.target.value))}
            aria-label={`Por mayor: cantidad de ${unidades}, ${descripcion}`}
            className="menu-cantidad absolute inset-0 h-full w-full cursor-pointer bg-white text-base text-tinta opacity-0"
          >
            <option value="" disabled hidden>
              Elige la cantidad
            </option>
            {cantidades.map((n) => (
              <option key={n} value={n}>
                {opcion(n)}
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  );
}
