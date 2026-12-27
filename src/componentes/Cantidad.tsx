"use client";

import { useEffect, useRef, useState } from "react";
import { ponerCantidad, useLista } from "@/lib/lista";

type Props = {
  id: string;
  paso: number;
  saltos: number[];
  descripcion: string;
  unidades: string;
  /** Se llama justo antes de que el producto salga de la lista. */
  alQuitar?: () => void;
};

/** Botón "Agregar" que se convierte en contador cuando el producto ya está en la lista. */
export function Cantidad({ id, paso, saltos, descripcion, unidades, alQuitar }: Props) {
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
    <div className="w-36 shrink-0">
      <div className="flex h-11 bg-tinta text-white">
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
      <div role="group" aria-label="Sumar por mayor" className="mt-1 flex gap-1">
        {saltos.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => poner(cantidad + s)}
            aria-label={`Sumar ${s} ${unidades}, ${descripcion}`}
            className="h-11 flex-1 cursor-pointer bg-polvo text-sm font-semibold tabular-nums hover:bg-tinta hover:text-white active:bg-tinta active:text-white"
          >
            +{s}
          </button>
        ))}
      </div>
    </div>
  );
}
