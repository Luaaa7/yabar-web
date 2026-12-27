export type LineaPedido = { cantidad: number; unidad: [string, string]; nombre: string; porMillar?: boolean };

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

/** 500 → "medio millar", 1500 → "1 millar y medio". Vacío si no es exacto. */
export function enMillares(cantidad: number) {
  if (cantidad < 500 || cantidad % 500 !== 0) return "";
  const enteros = Math.floor(cantidad / 1000);
  if (enteros === 0) return "medio millar";
  return `${enteros} ${enteros === 1 ? "millar" : "millares"}${cantidad % 1000 ? " y medio" : ""}`;
}

/** "500 varillas (medio millar)" */
export function describirCantidad({ cantidad, unidad, porMillar }: Omit<LineaPedido, "nombre">) {
  const millares = porMillar ? enMillares(cantidad) : "";
  return cantidadConUnidad(cantidad, unidad) + (millares && ` (${millares})`);
}

/** Arma el texto que se envía por WhatsApp. */
export function armarMensaje(d: DatosPedido) {
  const partes = [`Hola, Yabar ${d.sede}. Quisiera cotizar:`, ""];
  for (const l of d.lineas) partes.push(`- ${describirCantidad(l)}: ${l.nombre}`);
  for (const o of d.otros) partes.push(`- ${o}`);
  partes.push("", d.entrega === "obra" ? `Entrega en obra: ${d.zona}` : `Recojo en tienda: ${d.sede}`);
  if (d.nombre.trim()) partes.push(`Nombre: ${d.nombre.trim()}`);
  if (d.nota.trim()) partes.push(`Nota: ${d.nota.trim()}`);
  return partes.join("\n");
}
