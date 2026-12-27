"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Cantidad } from "@/componentes/Cantidad";
import { Pale } from "@/componentes/Pale";
import { PRODUCTO_POR_ID } from "@/datos/catalogo";
import { enlaceWhatsapp, SEDES, type SedeId, ZONAS } from "@/datos/negocio";
import {
  agregarOtro,
  contar,
  elegirEntrega,
  elegirSede,
  elegirZona,
  EVENTO_ABRIR,
  quitarOtro,
  restaurarMateriales,
  type Materiales,
  useLista,
  vaciarLista,
} from "@/lib/lista";
import { armarMensaje, describirCantidad } from "@/lib/mensaje";
import { medirWhatsapp } from "@/lib/medicion";

const campo = "mt-1.5 h-12 w-full border-2 border-borde bg-white px-3 placeholder:text-humo focus:border-tinta";
const opcion =
  "flex h-12 cursor-pointer items-center justify-center border-2 border-borde font-semibold has-checked:border-tinta has-checked:bg-tinta has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-tinta";

export function PanelLista() {
  const panel = useRef<HTMLDialogElement>(null);
  const lista = useLista();
  const [nombre, setNombre] = useState("");
  const [nota, setNota] = useState("");
  const [otro, setOtro] = useState("");
  const [quitado, setQuitado] = useState<{ texto: string; antes: Materiales } | null>(null);
  const total = contar(lista);
  const recordar = (texto: string) => setQuitado({ texto, antes: { cantidades: lista.cantidades, otros: lista.otros } });

  useEffect(() => {
    const abrir = () => {
      if (!panel.current?.open) panel.current?.showModal();
    };
    window.addEventListener(EVENTO_ABRIR, abrir);
    return () => window.removeEventListener(EVENTO_ABRIR, abrir);
  }, []);

  const cerrar = () => panel.current?.close();
  const productos = Object.keys(lista.cantidades).flatMap((id) => PRODUCTO_POR_ID.get(id) ?? []);
  const mensaje = armarMensaje({
    sede: SEDES[lista.sede].nombre,
    lineas: productos.map((p) => ({
      cantidad: lista.cantidades[p.id],
      unidad: p.unidad,
      porMillar: p.porMillar,
      nombre: `${p.nombre} ${p.medida} (${p.marca})`,
    })),
    otros: lista.otros,
    entrega: lista.entrega,
    zona: lista.zona,
    nombre,
    nota,
  });

  return (
    <>
      {total > 0 && (
        <button
          type="button"
          data-barra-lista
          onClick={() => panel.current?.showModal()}
          className="fijo sobre-oscuro sticky bottom-0 z-20 flex h-15 w-full cursor-pointer items-center justify-between border-t-2 border-coral bg-tinta px-5 text-lg font-semibold text-white md:hidden"
        >
          <span>
            {total} {total === 1 ? "material" : "materiales"}
          </span>
          <span className="underline underline-offset-4">Revisar y cotizar</span>
        </button>
      )}
      <dialog
        ref={panel}
        aria-labelledby="titulo-lista"
        className="panel bg-white text-tinta"
        onClose={() => setQuitado(null)}
        onClick={(e) => e.target === e.currentTarget && cerrar()}
      >
        <div className="flex h-full flex-col">
          <div className="fleje shrink-0" aria-hidden="true" />
          <div className="flex items-center justify-between px-6 pt-6 pb-3">
            <h2 id="titulo-lista" className="titular text-3xl">
              Mi lista
            </h2>
            <button type="button" onClick={cerrar} className="-mr-3 h-11 cursor-pointer px-3 font-semibold underline underline-offset-4">
              Cerrar
            </button>
          </div>

          <div role="status">
            {quitado && (
              <p className="mx-6 mb-3 flex items-center justify-between gap-4 bg-polvo pl-4">
                {quitado.texto}
                <button
                  type="button"
                  onClick={() => {
                    restaurarMateriales(quitado.antes);
                    setQuitado(null);
                  }}
                  className="h-11 shrink-0 cursor-pointer px-4 font-semibold underline underline-offset-4"
                >
                  Deshacer
                </button>
              </p>
            )}
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-6 pb-6">
            {total === 0 ? (
              <div className="border-y border-linea py-8">
                <p className="text-lg">Todavía no agregas materiales.</p>
                <Link href="/productos" onClick={cerrar} className="mt-4 inline-flex h-12 items-center bg-tinta px-5 font-semibold text-white">
                  Ver productos
                </Link>
              </div>
            ) : (
              <>
                <Pale cargas={[...productos.map((p) => p.categoria), ...lista.otros.map(() => "Otro" as const)]} />
                <ul>
                  {productos.map((p) => (
                    <li key={p.id} className="flex items-center justify-between gap-4 border-b border-linea py-3">
                      <span>
                        <strong className="block leading-tight">
                          {p.nombre} {p.medida}
                        </strong>
                        <span className="text-sm text-humo">
                          {p.marca}, {describirCantidad({ cantidad: lista.cantidades[p.id], unidad: p.unidad, porMillar: p.porMillar })}
                        </span>
                      </span>
                      <Cantidad modo="resumen" id={p.id} unidades={p.unidad[1]} cantidades={p.cantidades} porMillar={p.porMillar} descripcion={`${p.nombre} ${p.medida}`} alQuitar={() => recordar(`Quitaste ${p.nombre} ${p.medida}.`)} />
                    </li>
                  ))}
                  {lista.otros.map((texto, i) => (
                    <li key={`${texto}-${i}`} className="flex items-center justify-between gap-4 border-b border-linea py-3">
                      <strong className="leading-tight break-words">{texto}</strong>
                      <button type="button" onClick={() => {
                          recordar(`Quitaste ${texto}.`);
                          quitarOtro(i);
                        }} className="h-11 shrink-0 cursor-pointer px-2 underline underline-offset-4">
                        Quitar
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <form
              className="mt-6"
              onSubmit={(e) => {
                e.preventDefault();
                agregarOtro(otro);
                setOtro("");
              }}
            >
              <label htmlFor="otro" className="font-semibold">
                ¿Falta algo? Escríbelo
              </label>
              <div className="mt-1.5 flex">
                <input
                  id="otro"
                  value={otro}
                  maxLength={120}
                  onChange={(e) => setOtro(e.target.value)}
                  placeholder="1 balde de pintura blanca"
                  className="h-12 min-w-0 flex-1 border-2 border-r-0 border-borde px-3 placeholder:text-humo focus:border-tinta"
                />
                <button type="submit" className="cursor-pointer border-2 border-tinta px-4 font-semibold hover:bg-tinta hover:text-white">
                  Agregar
                </button>
              </div>
            </form>

            {total > 0 && (
              <>
                <fieldset className="mt-7">
                  <legend className="font-semibold">Sede que te atiende</legend>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {(Object.keys(SEDES) as SedeId[]).map((id) => (
                      <label key={id} className={opcion}>
                        <input type="radio" name="sede" checked={lista.sede === id} onChange={() => elegirSede(id)} className="sr-only" />
                        {SEDES[id].nombre}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="mt-5">
                  <legend className="font-semibold">Entrega</legend>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <label className={opcion}>
                      <input type="radio" name="entrega" checked={lista.entrega === "obra"} onChange={() => elegirEntrega("obra")} className="sr-only" />
                      En mi obra
                    </label>
                    <label className={opcion}>
                      <input type="radio" name="entrega" checked={lista.entrega === "tienda"} onChange={() => elegirEntrega("tienda")} className="sr-only" />
                      Recojo en tienda
                    </label>
                  </div>
                </fieldset>
                {lista.entrega === "obra" && (
                  <label className="mt-5 block font-semibold">
                    ¿Dónde queda la obra?
                    <select value={lista.zona} onChange={(e) => elegirZona(e.target.value)} className={`${campo} font-normal`}>
                      {[...ZONAS, "Otro lugar"].map((z) => (
                        <option key={z}>{z}</option>
                      ))}
                    </select>
                  </label>
                )}
                <label className="mt-5 block font-semibold">
                  Tu nombre (opcional)
                  <input value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="name" maxLength={80} className={`${campo} font-normal`} />
                </label>
                <label className="mt-5 block font-semibold">
                  Nota (opcional)
                  <input
                    value={nota}
                    onChange={(e) => setNota(e.target.value)}
                    maxLength={200}
                    placeholder="Lo necesito para el viernes"
                    className={`${campo} font-normal`}
                  />
                </label>
                <button type="button" onClick={() => {
                    recordar("Vaciaste tu lista.");
                    vaciarLista();
                  }} className="mt-5 h-11 cursor-pointer text-humo underline underline-offset-4 hover:text-tinta">
                  Vaciar lista
                </button>
              </>
            )}
          </div>

          {total > 0 && (
            <div className="border-t border-linea px-6 py-4">
              <a
                {...medirWhatsapp(lista.sede, "lista")}
                href={enlaceWhatsapp(lista.sede, mensaje)}
                target="_blank"
                rel="noopener noreferrer"
                className="fijo flex h-14 items-center justify-center bg-coral text-lg font-bold text-tinta hover:bg-tinta hover:text-white"
              >
                Pedir precio por WhatsApp
              </a>
              <p className="mt-2 text-center text-sm text-humo">Te respondemos ahí con el precio de tu lista. Cotizar no te obliga a comprar.</p>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
