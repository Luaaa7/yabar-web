import type { Metadata } from "next";
import { Encabezado } from "@/componentes/Bloques";
import { enlaceWhatsapp, HORARIO, SEDES, type SedeId } from "@/datos/negocio";
import { medirWhatsapp } from "@/lib/medicion";

export const metadata: Metadata = {
  title: "Contacto en Nasca y Acarí",
  alternates: { canonical: "/contacto" },
  description: "Direcciones, teléfonos y horario de Yabar Ferretería en Nasca y Acarí.",
};

const PREGUNTAS = [
  { p: "¿Hacen entregas en obra?", r: "Sí, realizamos entrega directa de materiales en tu obra en Nasca, Marcona, Lomas, Acarí, Bella Unión y Chala. Si tu obra queda en otro lugar, consúltanos." },
  { p: "¿Por qué no veo los precios en la web?", r: "Te los damos por WhatsApp, actualizados y según lo que pidas. Envía tu lista y te respondemos con el precio y la disponibilidad. Cotizar no te obliga a comprar." },
  { p: "¿Cómo cotizo un producto?", r: "Arma tu lista en la página de productos y envíala por WhatsApp. También puedes escribirnos e indicarnos qué necesitas, las cantidades y la fecha. Te respondemos rápido con precio y disponibilidad." },
  { p: "¿Alquilan maquinaria?", r: "Sí, alquiler por hora para tu proyecto. Tenemos montacargas de 2 a 2.5 toneladas. Consulta disponibilidad y tarifas por WhatsApp." },
  { p: "¿Cuál es su horario de atención?", r: HORARIO },
  { p: "¿Y si no encuentro un producto?", r: "Escríbelo en tu lista con tus palabras. Si no lo tenemos, te ayudamos a conseguirlo." },
];

export default function Contacto() {
  return (
    <>
      <Encabezado titulo="Visítanos o escríbenos">{HORARIO}</Encabezado>
      <section className="contenedor grid gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        {(Object.keys(SEDES) as SedeId[]).map((id) => {
          const s = SEDES[id];
          return (
            <address key={id} className="border-t-4 border-tinta pt-6 not-italic">
              <h2 className="titular text-[clamp(2rem,4vw,3.25rem)]">{s.nombre}</h2>
              <p className="mt-4 max-w-sm text-lg text-tierra">
                <a href={s.mapa} target="_blank" rel="noopener noreferrer" className="inline-block py-2 underline underline-offset-4 hover:decoration-2">
                  {s.direccion}
                </a>
              </p>
              <a href={`tel:+${s.whatsapp}`} className="mt-2 inline-block py-2 text-2xl font-bold tabular-nums hover:underline">
                {s.telefono}
              </a>
              <div className="mt-6 grid max-w-md gap-2 min-[440px]:grid-cols-2 md:flex md:flex-wrap">
                <a
                  {...medirWhatsapp(id, "contacto")}
                  href={enlaceWhatsapp(id, "Hola Yabar, quisiera hacer una consulta")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center bg-tinta px-3 md:px-6 whitespace-nowrap font-semibold text-white hover:bg-tierra"
                >
                  Escribir por WhatsApp
                </a>
                <a href={s.mapa} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center border-2 border-tinta px-3 md:px-6 whitespace-nowrap font-semibold hover:bg-tinta hover:text-white">
                  Ver en el mapa
                </a>
              </div>
            </address>
          );
        })}
      </section>
      <section className="bg-polvo">
        <div className="contenedor grid gap-8 py-16 md:grid-cols-[1fr_1.4fr] md:gap-16 md:py-24">
          <h2 className="titular text-[clamp(1.9rem,3.6vw,3rem)]">Preguntas frecuentes</h2>
          <div>
            {PREGUNTAS.map(({ p, r }) => (
              <details key={p} className="desplegable group border-t-2 border-tinta">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold">
                  {p}
                  <span aria-hidden="true" className="text-2xl transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-prose pb-6 text-lg text-tierra">{r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
