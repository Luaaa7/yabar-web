"use client";

import { ponerCantidad, useLista } from "@/lib/lista";

type Props = { id: string; paso: number; descripcion: string; unidades: string };

/** Botón "Agregar" que se convierte en contador cuando el producto ya está en la lista. */
export function Cantidad({ id, paso, descripcion, unidades }: Props) {
  const cantidad = useLista().cantidades[id] ?? 0;

  if (cantidad === 0) {
    return (
      <button
        type="button"
        onClick={() => ponerCantidad(id, paso)}
        aria-label={`Agregar ${descripcion}`}
        className="h-11 w-36 shrink-0 cursor-pointer border-2 border-tinta font-semibold hover:bg-tinta hover:text-white"
      >
        Agregar
      </button>
    );
  }

  return (
    <div className="flex h-11 w-36 shrink-0 bg-tinta text-white">
      <button
        type="button"
        onClick={() => ponerCantidad(id, cantidad - paso)}
        aria-label={`Quitar ${paso} de ${descripcion}`}
        className="w-11 shrink-0 cursor-pointer text-xl hover:bg-tierra"
      >
        −
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={0}
        value={cantidad}
        onChange={(e) => ponerCantidad(id, e.target.valueAsNumber)}
        onFocus={(e) => e.target.select()}
        aria-label={`Cantidad de ${unidades}, ${descripcion}`}
        className="w-full min-w-0 bg-white text-center font-bold text-tinta tabular-nums outline-2 -outline-offset-2 outline-tinta"
      />
      <button
        type="button"
        onClick={() => ponerCantidad(id, cantidad + paso)}
        aria-label={`Agregar ${paso} de ${descripcion}`}
        className="w-11 shrink-0 cursor-pointer text-xl hover:bg-tierra"
      >
        +
      </button>
    </div>
  );
}
