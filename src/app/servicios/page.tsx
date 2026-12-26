import type { Metadata } from "next";
import Image from "next/image";
import { Cierre, Encabezado } from "@/componentes/Bloques";
import { EnlacesSede } from "@/componentes/EnlacesSede";

export const metadata: Metadata = {
  title: "Entrega en obra y alquiler de montacargas en Nasca",
  alternates: { canonical: "/servicios" },
  description: "Entrega de materiales en obra, alquiler de montacargas por hora y asesoría para elegir materiales en Nasca, Acarí y alrededores.",
};

const SERVICIOS = [
  {
    titulo: "Entrega en obra",
    texto: "Llevamos el material hasta el frente de trabajo, para que tu equipo no pierda tiempo yendo a buscarlo. Coordinamos día y hora contigo.",
    datos: ["Nasca, Marcona, Lomas, Acarí, Bella Unión y Chala", "Conviene para pedidos grandes o seguidos"],
    foto: "/fotos/camion-obra.jpg",
    alt: "Camión de Yabar cargado con cemento, ladrillo y fierro en una obra",
    mensaje: "Hola Yabar, quisiera cotizar una entrega en obra",
  },
  {
    titulo: "Alquiler de montacargas",
    texto: "Montacargas para las etapas más pesadas de la obra. Lo revisamos antes de cada entrega y te explicamos cómo usarlo.",
    datos: ["Capacidad de 2 a 2.5 toneladas", "Se alquila por hora"],
    foto: "/fotos/patio.jpg",
    alt: "Montacargas moviendo cemento en el patio",
    mensaje: "Hola Yabar, quisiera consultar por el alquiler de montacargas",
  },
  {
    titulo: "Asesoría en materiales",
    texto: "Cuéntanos en qué etapa está tu obra y te ayudamos a elegir el material y a calcular cantidades aproximadas.",
    datos: ["En tienda o por WhatsApp", "Sin compromiso de compra"],
    foto: "/fotos/asesor.jpg",
    alt: "Asesor de Yabar atendiendo una llamada en la tienda",
    mensaje: "Hola Yabar, necesito asesoría para elegir materiales",
  },
];

export default function Servicios() {
  return (
    <>
      <Encabezado titulo="Más que materiales">Te acompañamos desde la cotización hasta que el material está en tu obra.</Encabezado>
      <div className="contenedor">
        {SERVICIOS.map((s) => (
          <section key={s.titulo} className="grid gap-8 border-b border-linea py-14 last:border-0 md:grid-cols-[1fr_1.15fr] md:gap-16 md:py-20">
            <Image src={s.foto} alt={s.alt} width={1000} height={800} sizes="(min-width: 768px) 42vw, 100vw" className="h-72 w-full object-cover object-[50%_35%] md:h-full md:max-h-112" />
            <div className="self-center">
              <h2 className="titular text-[clamp(1.9rem,3.6vw,3rem)]">{s.titulo}</h2>
              <p className="mt-4 max-w-lg text-lg text-tierra">{s.texto}</p>
              <ul className="mt-6 max-w-lg font-semibold">
                {s.datos.map((d) => (
                  <li key={d} className="border-t border-linea py-3">
                    {d}
                  </li>
                ))}
              </ul>
              <EnlacesSede mensaje={s.mensaje} />
            </div>
          </section>
        ))}
      </div>
      <Cierre titulo="¿Empezamos por el material?" texto="Arma tu lista y cuéntanos en la nota si también necesitas equipo." />
    </>
  );
}
