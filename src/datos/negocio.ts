export type SedeId = "nasca" | "acari";

export const SEDES: Record<
  SedeId,
  { nombre: string; direccion: string; telefono: string; whatsapp: string; mapa: string; ficha: string; resena: string }
> = {
  nasca: {
    nombre: "Nasca",
    direccion: "Carretera Interoceánica 8450, Nasca",
    telefono: "958 345 849",
    whatsapp: "51958345849",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Ferreteria+Yabar+Nazca&destination_place_id=ChIJhTtN81QfFJERe0tynnQHTu4",
    ficha: "https://maps.google.com/maps?cid=17171670626666171259",
    resena: "https://search.google.com/local/writereview?placeid=ChIJhTtN81QfFJERe0tynnQHTu4",
  },
  acari: {
    nombre: "Acarí",
    direccion: "Calle Ricardo Palma Mz 15 Lote 17, frente al complejo deportivo",
    telefono: "945 531 058",
    whatsapp: "51945531058",
    mapa: "https://www.google.com/maps/dir/?api=1&destination=Ferreteria+Yabar+Acari&destination_place_id=ChIJA8oXOwDHFZERFzYxYj9Moow",
    ficha: "https://maps.google.com/maps?cid=10133745946651080215",
    resena: "https://search.google.com/local/writereview?placeid=ChIJA8oXOwDHFZERFzYxYj9Moow",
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
  { nombre: "Aceros Arequipa", archivo: "aceros-arequipa.webp" },
  { nombre: "Cemento Sol", archivo: "sol.webp" },
  { nombre: "Cemento Apu", archivo: "apu.webp" },
  { nombre: "Cemento Andino", archivo: "cemento-andino.webp" },
  { nombre: "Pavco", archivo: "pavco.webp" },
  { nombre: "Lark", archivo: "lark.webp" },
  { nombre: "Truper", archivo: "truper.webp" },
  { nombre: "Forte", archivo: "forte.webp" },
  { nombre: "Rotoplas", archivo: "rotoplas.webp" },
  { nombre: "Indeco", archivo: "indeco.webp" },
  { nombre: "Bticino", archivo: "bticino.webp" },
  { nombre: "CPP", archivo: "cpp.webp" },
];

export function enlaceWhatsapp(sede: SedeId, texto: string) {
  return `https://wa.me/${SEDES[sede].whatsapp}?text=${encodeURIComponent(texto)}`;
}
