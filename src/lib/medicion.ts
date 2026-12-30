import type { SedeId } from "../datos/negocio";

/**
 * Marca los botones de WhatsApp con su sede y su lugar en la web.
 * Por ahora no se envía nada: queda listo para el contador propio.
 */
export function medirWhatsapp(sede: SedeId, desde: "lista" | "burbuja" | "contacto" | "servicios" | "promocion") {
  return { "data-evento": "whatsapp", "data-sede": sede, "data-desde": desde };
}
