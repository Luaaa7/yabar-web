"use client";

import { useState } from "react";
import { Cantidad } from "@/componentes/Cantidad";
import { buscar } from "@/datos/catalogo";
import { abrirLista, agregarOtro } from "@/lib/lista";

const EJEMPLOS = ["fierro 1/2", "cemento", "pandereta"];

export function Buscador() {
  const [consulta, setConsulta] = useState("");
  const resultados = buscar(consulta);
  const buscando = consulta.trim().length > 0;

  return (
    <div>
      <label htmlFor="buscador" className="block text-lg font-semibold">
        ¿Qué necesitas para tu obra?
      </label>
      <input
        id="buscador"
        type="search"
        autoComplete="off"
        value={consulta}
        onChange={(e) => setConsulta(e.target.value)}
        placeholder="Escribe material o medida"
        className="mt-3 h-16 w-full bg-white px-5 text-lg text-tinta placeholder:text-humo"
      />
      {!buscando && (
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
          Prueba con
          {EJEMPLOS.map((e) => (
            <button
              key={e}
              type="button"
              onClick={() => setConsulta(e)}
              className="cursor-pointer py-2.5 font-semibold underline decoration-2 underline-offset-4 hover:no-underline"
            >
              {e}
            </button>
          ))}
        </p>
      )}
      <p role="status" className="sr-only">
        {buscando && `${resultados.length} ${resultados.length === 1 ? "resultado" : "resultados"}`}
      </p>
      <div>
        {buscando && (
          <div className="max-h-80 overflow-y-auto border-t-2 border-tinta bg-white text-tinta">
            {resultados.length > 0 ? (
              <ul>
                {resultados.map((p) => (
                  <li key={p.id} className="flex items-center justify-between gap-4 border-b border-linea py-3 pr-4 pl-5">
                    <span>
                      <strong className="block leading-tight">
                        {p.nombre} {p.medida}
                      </strong>
                      <span className="text-sm text-humo">{p.marca}</span>
                    </span>
                    <Cantidad modo="columna" id={p.id} unidades={p.unidad[1]} cantidades={p.cantidades} porMillar={p.porMillar} descripcion={`${p.nombre} ${p.medida}`} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-5">
                <p>No está en el catálogo web, pero podemos conseguirlo.</p>
                <button
                  type="button"
                  onClick={() => {
                    agregarOtro(consulta);
                    setConsulta("");
                    abrirLista();
                  }}
                  className="mt-3 min-h-11 cursor-pointer bg-tinta px-5 py-2 text-left font-semibold text-white hover:bg-tierra"
                >
                  Agregar “{consulta.trim()}” a mi lista
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
