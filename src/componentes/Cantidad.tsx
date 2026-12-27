"use client";

import { useEffect, useRef, useState } from "react";
import type { Presentacion } from "@/datos/catalogo";
import { ponerCantidad, useLista } from "@/lib/lista";

type Props = {
  id: string;
  presentaciones: Presentacion[];
  descripcion: string;
  /** "fila" acomoda la unidad al costado en pantallas anchas; "resumen" deja solo lo necesario para corregir. */
  modo?: "fila" | "resumen";
  /** Se llama justo antes de que el producto salga de la lista. */
  alQuitar?: () => void;
};

/** Botón "Agregar" que se convierte en contador cuando el producto ya está en la lista. */
export function Cantidad({ id, presentaciones, descripcion, modo, alQuitar }: Props) {
  const lista = useLista();
  const cantidad = lista.cantidades[id] ?? 0;
  const indice = lista.presentacion[id] ?? 0;
  const actual = presentaciones[indice] ?? presentaciones[0];
  const { paso, saltos } = actual;
  const unidades = actual.unidad[1];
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

  const cambiarUnidad = (i: number) => {
    if (i === indice) return;
    const nueva = presentaciones[i];
    // Si se sabe cuántas piezas trae cada una, se convierte: 3000 unidades son 3 millares.
    const convertida = actual.piezas && nueva.piezas ? Math.ceil((cantidad * actual.piezas) / nueva.piezas) : nueva.paso;
    ponerCantidad(id, convertida, i);
  };

  if (!enLista) {
    return (
      <button
        ref={agregar}
        type="button"
        onClick={() => poner(paso)}
        aria-label={`Agregar ${descripcion}`}
        className="h-11 w-36 shrink-0 cursor-pointer border-2 border-tinta font-semibold hover:bg-tinta hover:text-white active:bg-tinta active:text-white"
      >
        Agregar
      </button>
    );
  }

  return (
    <div className={`grid w-36 shrink-0 gap-1 ${modo === "fila" && presentaciones.length > 1 ? "lg:w-auto lg:grid-cols-[11rem_9rem]" : ""}`}>
      <div className="flex h-11 bg-tinta text-white lg:col-start-[-2]">
        <button
          type="button"
          onClick={() => poner(cantidad - paso)}
          aria-label={cantidad > paso ? `Quitar ${paso} de ${descripcion}` : `Sacar ${descripcion} de la lista`}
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
          onClick={() => poner(cantidad + paso)}
          aria-label={`Agregar ${paso} de ${descripcion}`}
          className="w-11 shrink-0 cursor-pointer text-xl hover:bg-tierra active:bg-tierra"
        >
          +
        </button>
      </div>
      {presentaciones.length > 1 && (
        <div role="group" aria-label={`Unidad de ${descripcion}`} className={`flex ${modo === "fila" ? "lg:row-start-1" : ""}`}>
          {presentaciones.map((p, i) => (
            <button
              key={p.unidad[0]}
              type="button"
              aria-pressed={i === indice}
              onClick={() => cambiarUnidad(i)}
              className="h-11 flex-1 cursor-pointer border-2 border-borde text-[0.8125rem] font-semibold first-letter:uppercase not-first:-ml-0.5 hover:border-tinta aria-pressed:relative aria-pressed:border-tinta aria-pressed:bg-tinta aria-pressed:text-white"
            >
              {p.unidad[1]}
            </button>
          ))}
        </div>
      )}
      {modo !== "resumen" && saltos.length > 0 && (
        <div role="group" aria-label="Sumar por mayor" className="flex gap-1 lg:col-start-[-2]">
          {saltos.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => poner(cantidad + s)}
              aria-label={`Sumar ${s} ${unidades}, ${descripcion}`}
              className="h-11 flex-1 cursor-pointer bg-polvo text-sm font-semibold tabular-nums hover:bg-linea active:translate-y-px"
            >
              +{s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
