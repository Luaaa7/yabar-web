import type { MetadataRoute } from "next";
import { URL_SITIO } from "@/datos/negocio";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/productos", "/servicios", "/nosotros", "/contacto"].map((ruta) => ({ url: `${URL_SITIO}${ruta}` }));
}
