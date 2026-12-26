export type LineaPedido = { cantidad: number; unidad: [string, string]; nombre: string };

export type DatosPedido = {
  sede: string;
  lineas: LineaPedido[];
  otros: string[];
  entrega: "obra" | "tienda";
  zona: string;
  nombre: string;
  nota: string;
};

export function cantidadConUnidad(cantidad: number, [uno, varios]: [string, string]) {
  return `${cantidad.toLocaleString("en-US")} ${cantidad === 1 ? uno : varios}`;
}

/** Arma el texto que se envía por WhatsApp. */
export function armarMensaje(d: DatosPedido) {
  const partes = [`Hola, Yabar ${d.sede}. Quisiera cotizar:`, ""];
  for (const l of d.lineas) partes.push(`- ${cantidadConUnidad(l.cantidad, l.unidad)}: ${l.nombre}`);
  for (const o of d.otros) partes.push(`- ${o}`);
  partes.push("", d.entrega === "obra" ? `Entrega en obra: ${d.zona}` : `Recojo en tienda: ${d.sede}`);
  if (d.nombre.trim()) partes.push(`Nombre: ${d.nombre.trim()}`);
  if (d.nota.trim()) partes.push(`Nota: ${d.nota.trim()}`);
  return partes.join("\n");
}
