export type SedeId = "nasca" | "acari";

export const SEDES: Record<
  SedeId,
  { nombre: string; direccion: string; telefono: string; whatsapp: string; mapa: string }
> = {
  nasca: {
    nombre: "Nasca",
    direccion: "Carretera Interoceánica 8450, Nasca",
    telefono: "958 345 849",
    whatsapp: "51958345849",
    mapa: "https://www.google.com/maps/search/?api=1&query=Carr.+Interoce%C3%A1nica+8450+Nazca+Peru",
  },
  acari: {
    nombre: "Acarí",
    direccion: "Calle Ricardo Palma Mz 15 Lote 17, frente al complejo deportivo",
    telefono: "945 531 058",
    whatsapp: "51945531058",
    mapa: "https://www.google.com/maps/search/?api=1&query=Calle+Ricardo+Palma+Acar%C3%AD+Arequipa+Peru",
  },
};

export const HORARIO = "Lunes a sábado, 7:30 a. m. a 6:30 p. m.";
export const FACEBOOK = "https://www.facebook.com/yabar.peru";
export const TIKTOK = "https://www.tiktok.com/@yabar.ferreteria";
export const URL_SITIO = "https://yabar-web.vercel.app";
export const REPARTO = [
  { nombre: "Nasca", detalle: "Nuestra base principal." },
  { nombre: "Marcona", detalle: "Entrega directa en obra." },
  { nombre: "Lomas", detalle: "Entrega coordinada en obra." },
  { nombre: "Acarí", detalle: "Segunda sede, atención directa." },
  { nombre: "Bella Unión", detalle: "Entrega en obra." },
  { nombre: "Chala", detalle: "Cobertura hasta la costa." },
];
export const ZONAS = REPARTO.map((z) => z.nombre);

export const MARCAS = [
  { nombre: "Aceros Arequipa", archivo: "aceros-arequipa.png" },
  { nombre: "Cemento Sol", archivo: "sol.png" },
  { nombre: "Cemento Apu", archivo: "apu.png" },
  { nombre: "Cemento Andino", archivo: "cemento-andino.png" },
  { nombre: "Pavco", archivo: "pavco.png" },
  { nombre: "Lark", archivo: "lark.png" },
  { nombre: "Truper", archivo: "truper.png" },
  { nombre: "Forte", archivo: "forte.png" },
  { nombre: "Rotoplas", archivo: "rotoplas.png" },
  { nombre: "Indeco", archivo: "indeco.png" },
  { nombre: "Bticino", archivo: "bticino.png" },
  { nombre: "CPP", archivo: "cpp.webp" },
];

export function enlaceWhatsapp(sede: SedeId, texto: string) {
  return `https://wa.me/${SEDES[sede].whatsapp}?text=${encodeURIComponent(texto)}`;
}
