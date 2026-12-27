import type { MetadataRoute } from "next";
import { URL_SITIO } from "@/datos/negocio";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${URL_SITIO}/sitemap.xml` };
}
