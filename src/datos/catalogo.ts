export type Medida = { id: string; medida: string; detalle?: string; nota?: string; foto?: string };

/** Una forma de pedir el producto: por varilla, por tonelada, por millar… */
export type Presentacion = {
  /** Singular y plural. */
  unidad: [string, string];
  /** Cuánto sube o baja la cantidad con cada toque. También es la cantidad inicial. */
  paso: number;
  /** Botones para sumar de golpe. Vacío si las cantidades son chicas. */
  saltos: number[];
  /** Cuántas piezas trae. Solo se pone si es exacto; así se convierte al cambiar de unidad. */
  piezas?: number;
};

export type Familia = {
  id: string;
  categoria: "Fierro" | "Cemento" | "Ladrillo" | "Tubería";
  nombre: string;
  marca: string;
  uso: string;
  /** La primera es la que sale al agregar. */
  presentaciones: Presentacion[];
  foto: string;
  medidas: Medida[];
};

export const FAMILIAS: Familia[] = [
  {
    id: "barra-construccion",
    categoria: "Fierro",
    nombre: "Barra de construcción",
    marca: "Aceros Arequipa",
    uso: "Columnas, vigas, zapatas y estribos. Todas miden 9 m.",
    presentaciones: [
      { unidad: ["varilla", "varillas"], paso: 1, saltos: [10, 50, 100], piezas: 1 },
      { unidad: ["tonelada", "toneladas"], paso: 1, saltos: [] },
    ],
    foto: "/productos/barra-de-construccion-1-2-x9m-aceros-arequipa.webp",
    medidas: [
      { id: "barra-4-7mm", medida: "4.7 mm" },
      { id: "barra-6mm", medida: "6 mm" },
      { id: "barra-8mm", medida: "8 mm" },
      { id: "barra-3-8", medida: '3/8"' },
      { id: "barra-12mm", medida: "12 mm" },
      { id: "barra-1-2", medida: '1/2"' },
      { id: "barra-5-8", medida: '5/8"' },
      { id: "barra-3-4", medida: '3/4"' },
      { id: "barra-1", medida: '1"' },
    ],
  },
  {
    id: "cemento",
    categoria: "Cemento",
    nombre: "Cemento",
    marca: "Unacem",
    uso: "Apu, Sol y Andino.",
    presentaciones: [
      { unidad: ["bolsa", "bolsas"], paso: 1, saltos: [10, 50, 100], piezas: 1 },
    ],
    foto: "/productos/cemento-sol.webp",
    medidas: [
      { id: "cemento-apu", medida: "Apu", nota: "Trabajabilidad y buena resistencia.", foto: "/productos/cemento-apu.webp" },
      { id: "cemento-sol", medida: "Sol", nota: "Para todo tipo de proyecto.", foto: "/productos/cemento-sol.webp" },
      { id: "cemento-andino", medida: "Andino", nota: "Resiste la salinidad. Ideal cerca del mar.", foto: "/productos/cemento-andino.webp" },
    ],
  },
  {
    id: "ladrillo",
    categoria: "Ladrillo",
    nombre: "Ladrillo",
    marca: "Lark",
    uso: "Para muros, tabiques, techos aligerados y acabado de azoteas.",
    presentaciones: [
      { unidad: ["unidad", "unidades"], paso: 100, saltos: [500, 1000], piezas: 1 },
      { unidad: ["millar", "millares"], paso: 1, saltos: [], piezas: 1000 },
    ],
    foto: "/productos/ladrillo-king-kong-18-huecos-lark.webp",
    medidas: [
      { id: "ladrillo-king-kong", medida: "King Kong 18 huecos", foto: "/productos/ladrillo-king-kong-18-huecos-lark.webp" },
      { id: "ladrillo-pandereta", medida: "Pandereta", foto: "/productos/ladrillo-pandereta-lark.webp" },
      { id: "ladrillo-hueco-8", medida: "Hueco 8 liso", foto: "/productos/ladrillo-hueco-8-liso-lark.webp" },
      { id: "ladrillo-hueco-12", medida: "Hueco 12 liso", foto: "/productos/ladrillo-hueco-12-liso-lark.webp" },
      { id: "ladrillo-hueco-15", medida: "Hueco 15 acanalado", foto: "/productos/ladrillo-hueco-15-acanalado-lark.webp" },
      { id: "ladrillo-hueco-20", medida: "Hueco 20 liso", foto: "/productos/ladrillo-hueco-20-liso-lark.webp" },
      { id: "ladrillo-pastelero", medida: "Pastelero", foto: "/productos/ladrillo-pastelero-lark.webp" },
    ],
  },
  {
    id: "tubo-agua-fria",
    categoria: "Tubería",
    nombre: "Tubo para agua fría",
    marca: "Pavco",
    uso: "Clase 10, con rosca. Tubos de 5 m.",
    presentaciones: [
      { unidad: ["tubo", "tubos"], paso: 1, saltos: [10, 50, 100], piezas: 1 },
    ],
    foto: "/productos/tubo-1-x5m-c10-pavco.webp",
    medidas: [
      { id: "agua-1-2", medida: '1/2"' },
      { id: "agua-3-4", medida: '3/4"' },
      { id: "agua-1", medida: '1"' },
      { id: "agua-1-1-2", medida: '1 1/2"' },
      { id: "agua-2", medida: '2"' },
    ],
  },
  {
    id: "tubo-agua-caliente",
    categoria: "Tubería",
    nombre: "Tubo para agua caliente",
    marca: "Pavco",
    uso: "CPVC. Tubos de 5 m.",
    presentaciones: [
      { unidad: ["tubo", "tubos"], paso: 1, saltos: [10, 50, 100], piezas: 1 },
    ],
    foto: "/productos/tubo-cpvc-3-4-x5m-pavco.webp",
    medidas: [
      { id: "cpvc-1-2", medida: '1/2"' },
      { id: "cpvc-3-4", medida: '3/4"' },
    ],
  },
  {
    id: "tubo-desague",
    categoria: "Tubería",
    nombre: "Tubo de desagüe",
    marca: "Pavco",
    uso: "PVC, clase liviana.",
    presentaciones: [
      { unidad: ["tubo", "tubos"], paso: 1, saltos: [10, 50, 100], piezas: 1 },
    ],
    foto: "/productos/tubo-desague-4-x3m-pavco.webp",
    medidas: [
      { id: "desague-2", medida: '2"', detalle: "3 m" },
      { id: "desague-3", medida: '3"', detalle: "3 m" },
      { id: "desague-4", medida: '4"', detalle: "3 m" },
      { id: "desague-6", medida: '6"', detalle: "5 m" },
    ],
  },
  {
    id: "tubo-luz",
    categoria: "Tubería",
    nombre: "Tubo para luz",
    marca: "Pavco",
    uso: "PVC SEL para instalaciones eléctricas. Tubos de 3 m.",
    presentaciones: [
      { unidad: ["tubo", "tubos"], paso: 1, saltos: [10, 50, 100], piezas: 1 },
    ],
    foto: "/productos/tubo-luz-sel-1x3m-pavco.webp",
    medidas: [
      { id: "luz-3-4", medida: '3/4"' },
      { id: "luz-1", medida: '1"' },
      { id: "luz-2", medida: '2"' },
    ],
  },
];

export type Producto = {
  id: string;
  nombre: string;
  medida: string;
  marca: string;
  categoria: Familia["categoria"];
  presentaciones: Presentacion[];
  foto: string;
};

export const PRODUCTOS: Producto[] = FAMILIAS.flatMap((f) =>
  f.medidas.map((m) => ({
    id: m.id,
    nombre: f.nombre,
    medida: m.detalle ? `${m.medida} x ${m.detalle}` : m.medida,
    marca: f.marca,
    categoria: f.categoria,
    presentaciones: f.presentaciones,
    foto: m.foto ?? f.foto,
  })),
);

export const PRODUCTO_POR_ID = new Map(PRODUCTOS.map((p) => [p.id, p]));

const SINONIMOS: Record<Familia["categoria"], string> = {
  Fierro: "fierro varilla acero corrugado estribo columna",
  Cemento: "cemento bolsa concreto mezcla playa",
  Ladrillo: "ladrillo kk techo muro bloque",
  Tubería: "tubo tuberia pvc caño cañeria",
};

const normalizar = (t: string) =>
  t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[”“″]/g, '"');

const INDICE = PRODUCTOS.map((p) => ({
  producto: p,
  texto: normalizar(`${p.nombre} ${p.medida} ${p.marca} ${p.categoria} ${SINONIMOS[p.categoria]}`),
}));

/** Devuelve los productos que contienen todas las palabras buscadas. */
export function buscar(consulta: string): Producto[] {
  const palabras = normalizar(consulta).split(/\s+/).filter(Boolean);
  if (palabras.length === 0) return [];
  return INDICE.filter(({ texto }) => palabras.every((p) => texto.includes(p))).map((i) => i.producto);
}
