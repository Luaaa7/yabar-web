/*
 * OPINIONES DE CLIENTES
 *
 * Solo opiniones reales, con las palabras del cliente y con su permiso para publicarlas.
 * Mientras la lista esté vacía, la sección no aparece en la web. Con 3 se ve completa.
 *
 * Para agregar una, copia esto dentro de los corchetes:
 *
 *   { texto: "Lo que escribió el cliente", nombre: "Rosa M.", detalle: "Casa en Marcona" },
 */

export type Opinion = {
  texto: string;
  /** Como el cliente aceptó aparecer. Puede ser solo el nombre. */
  nombre: string;
  /** Opcional: qué compró o dónde fue la obra. */
  detalle?: string;
};

export const OPINIONES: Opinion[] = [];
