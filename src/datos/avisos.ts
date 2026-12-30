/*
 * PROMOCIONES Y AVISOS
 *
 * - Las fechas van como "año-mes-día". El día de "hasta" todavía se muestra.
 * - Si hay dos vigentes a la vez, sale el que esté primero en la lista.
 * - Si no hay ninguno vigente, el espacio desaparece de la web.
 */

export type Fechas = { desde: string; hasta: string };

export type AvisoFranja = Fechas & {
  /** Una frase corta. */
  texto: string;
  /** Opcional: a dónde lleva. */
  enlace?: { texto: string; href: string };
};

export type AvisoPromocion = Fechas & {
  titulo: string;
  texto: string;
  /** Archivo dentro de public/fotos */
  foto: string;
  /** Qué se ve en la foto, para quien no puede verla. */
  descripcionFoto: string;
  /** Lo que el cliente envía al tocar el botón de WhatsApp. */
  mensaje: string;
  /** Escribe "Válido hasta el…" en la web. Ponlo en true si es una oferta. */
  mostrarFecha?: boolean;
  /** Opcional: enlace a la publicación de Facebook. */
  facebook?: string;
};

/** Línea negra arriba del menú, en todas las páginas. */
export const FRANJAS: AvisoFranja[] = [
  {
    desde: "2026-12-27",
    hasta: "2027-01-31",
    texto: "Termina tu casa de playa",
    enlace: { texto: "Ver cemento", href: "/#promocion" },
  },
];

/** Foto grande con texto, debajo de la portada. */
export const PROMOCIONES: AvisoPromocion[] = [
  {
    desde: "2026-12-27",
    hasta: "2027-01-31",
    titulo: "Termina tu casa de playa este verano",
    texto: "Cemento Andino Ultra, con resistencia a la humedad. Ideal para zonas de playa.",
    foto: "cemento-playa.jpg",
    descripcionFoto: "Bolsa de cemento Andino Ultra de 42.5 kg en la terraza de una casa de playa",
    mensaje: "Hola Yabar, quisiera cotizar cemento Andino Ultra",
  },
];
