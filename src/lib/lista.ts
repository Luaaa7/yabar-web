"use client";

import { useSyncExternalStore } from "react";
import type { SedeId } from "@/datos/negocio";

export type Lista = {
  cantidades: Record<string, number>;
  /** En qué unidad se pide cada producto (posición en sus presentaciones). Si falta, es la primera. */
  presentacion: Record<string, number>;
  otros: string[];
  sede: SedeId;
  entrega: "obra" | "tienda";
  zona: string;
};

const CLAVE = "yabar-lista";
const VACIA: Lista = { cantidades: {}, presentacion: {}, otros: [], sede: "nasca", entrega: "obra", zona: "Nasca" };
const MAXIMO = 99999;

let estado: Lista | null = null;
const oyentes = new Set<() => void>();

function leer(): Lista {
  if (estado) return estado;
  try {
    estado = { ...VACIA, ...JSON.parse(localStorage.getItem(CLAVE) ?? "{}") } as Lista;
  } catch {
    estado = VACIA;
  }
  return estado;
}

function guardar(cambio: Partial<Lista>) {
  estado = { ...leer(), ...cambio };
  try {
    localStorage.setItem(CLAVE, JSON.stringify(estado));
  } catch {
    // Sin almacenamiento, la lista dura mientras la página siga abierta.
  }
  oyentes.forEach((avisar) => avisar());
}

function suscribir(avisar: () => void) {
  const alCambiarOtraPestana = (e: StorageEvent) => {
    if (e.key !== CLAVE) return;
    estado = null;
    avisar();
  };
  oyentes.add(avisar);
  window.addEventListener("storage", alCambiarOtraPestana);
  return () => {
    oyentes.delete(avisar);
    window.removeEventListener("storage", alCambiarOtraPestana);
  };
}

export function useLista() {
  return useSyncExternalStore(suscribir, leer, () => VACIA);
}

export function ponerCantidad(id: string, cantidad: number, indice = leer().presentacion[id] ?? 0) {
  const cantidades = { ...leer().cantidades };
  const presentacion = { ...leer().presentacion, [id]: indice };
  const limpia = Math.min(MAXIMO, Math.max(0, Math.floor(cantidad) || 0));
  if (limpia === 0) {
    delete cantidades[id];
    delete presentacion[id];
  } else cantidades[id] = limpia;
  guardar({ cantidades, presentacion });
}

export function agregarOtro(texto: string) {
  const limpio = texto.trim();
  if (limpio) guardar({ otros: [...leer().otros, limpio] });
}

export function quitarOtro(indice: number) {
  guardar({ otros: leer().otros.filter((_, i) => i !== indice) });
}

export const elegirSede = (sede: SedeId) => guardar({ sede });
export const elegirEntrega = (entrega: Lista["entrega"]) => guardar({ entrega });
export const elegirZona = (zona: string) => guardar({ zona });
export const vaciarLista = () => guardar({ cantidades: {}, presentacion: {}, otros: [] });
export type Materiales = Pick<Lista, "cantidades" | "presentacion" | "otros">;
export const restaurarMateriales = ({ cantidades, presentacion, otros }: Materiales) => guardar({ cantidades, presentacion, otros });

export function contar(lista: Lista) {
  return Object.keys(lista.cantidades).length + lista.otros.length;
}

/** Abre el panel de la lista desde cualquier componente. */
export const EVENTO_ABRIR = "yabar:abrir-lista";
export const abrirLista = () => window.dispatchEvent(new Event(EVENTO_ABRIR));
