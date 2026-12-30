import type { Fechas } from "../datos/avisos";

export const CLAVE_FRANJA = "yabar-franja";

/** La fecha de hoy en Perú, como "2027-01-31". */
export function hoyEnPeru(ahora = new Date()) {
  return ahora.toLocaleDateString("en-CA", { timeZone: "America/Lima" });
}

/** El primer aviso de la lista que está dentro de sus fechas. */
export function vigente<T extends Fechas>(avisos: T[], hoy: string) {
  return avisos.find((a) => a.desde <= hoy && hoy <= a.hasta);
}

/** "2027-01-31" se lee "31 de enero". */
export function fechaCorta(fecha: string) {
  return new Date(`${fecha}T12:00:00Z`).toLocaleDateString("es-PE", { day: "numeric", month: "long", timeZone: "UTC" });
}

/** Nombre único de una franja: si cambia el texto, vuelve a salir aunque hayan cerrado la anterior. */
export function claveFranja(texto: string) {
  return texto.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-");
}
