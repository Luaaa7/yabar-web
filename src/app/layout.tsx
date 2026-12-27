import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Franja } from "@/componentes/Avisos";
import { BurbujaWhatsapp } from "@/componentes/BurbujaWhatsapp";
import { Cabecera } from "@/componentes/Cabecera";
import { PanelLista } from "@/componentes/PanelLista";
import { Pie } from "@/componentes/Pie";
import { SCRIPT_TEMA } from "@/lib/tema";
import { FACEBOOK, SEDES, TIKTOK, URL_SITIO, ZONAS } from "@/datos/negocio";
import "./globals.css";

const archivo = localFont({
  src: "../fuentes/archivo.woff2",
  weight: "100 900",
  variable: "--fuente-archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITIO),
  title: { default: "Yabar Ferretería | Materiales de construcción en Nasca y Acarí", template: "%s | Yabar Ferretería" },
  description:
    "Fierro, cemento, ladrillo y tubería en Nasca y Acarí. Arma tu lista de materiales y pide tu cotización por WhatsApp. Entregamos en tu obra.",
  openGraph: { locale: "es_PE", type: "website", siteName: "Yabar Ferretería", images: [{ url: "/compartir.jpg", width: 1200, height: 630, alt: "Yabar Ferretería: cotiza tus materiales en Nasca y Acarí" }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f7472f" };

const negocio = Object.values(SEDES).map((s) => ({
  "@context": "https://schema.org",
  "@type": "HardwareStore",
  "@id": `${URL_SITIO}/#${s.nombre}`,
  image: `${URL_SITIO}/fotos/equipo.jpg`,
  name: `Yabar Ferretería ${s.nombre}`,
  url: URL_SITIO,
  telephone: `+${s.whatsapp}`,
  address: { "@type": "PostalAddress", streetAddress: s.direccion, addressLocality: s.nombre, addressCountry: "PE" },
  areaServed: ZONAS,
  hasMap: s.ficha,
  sameAs: [FACEBOOK, TIKTOK],
}));

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <a href="#contenido" className="sr-only z-50 bg-white p-3 focus:not-sr-only focus:fixed">
          Ir al contenido
        </a>
        <Franja />
        <Cabecera />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Pie />
        <PanelLista />
        <BurbujaWhatsapp />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(negocio) }} />
      </body>
    </html>
  );
}
