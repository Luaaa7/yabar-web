import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cierre } from "@/componentes/Bloques";
import { Buscador } from "@/componentes/Buscador";
import { MARCAS, REPARTO } from "@/datos/negocio";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const CATEGORIAS = [
  { ancla: "barra-construccion", nombre: "Fierro", texto: "Barras de 4.7 mm a 1 pulgada", foto: "/fotos/rebar-stack.jpg", clase: "md:col-span-7", ajuste: "object-cover object-[50%_80%]" },
  { ancla: "ladrillo", nombre: "Ladrillo", texto: "King Kong, pandereta, techo y pastelero", foto: "/productos/ladrillo-king-kong-18-huecos-lark.webp", clase: "md:col-span-5", ajuste: "object-contain p-8 pb-24" },
  { ancla: "tubo-agua-fria", nombre: "Tuberías", texto: "Agua fría, agua caliente, desagüe y luz", foto: "/productos/tubo-desague-6-x-5m-pavco.webp", clase: "border-2 border-linea md:col-span-5", ajuste: "object-cover" },
  { ancla: "cemento", nombre: "Cemento", texto: "Apu, Sol y Andino", foto: "/fotos/cemento-obra.jpg", clase: "md:col-span-7", ajuste: "object-cover" },
];

const PASOS = [
  { titulo: "Arma tu lista", texto: "Cuéntanos qué necesitas y para cuándo. Si algo no aparece, escríbelo con tus palabras." },
  { titulo: "Envíala por WhatsApp", texto: "Te respondemos con precio y disponibilidad al instante. También te asesoramos en cantidades." },
  { titulo: "Recíbela en tu obra", texto: "Preparamos tu pedido a la medida y gestionamos la logística para que llegue directamente." },
];

const COMPROMISOS = [
  "Operamos hace más de 5 años. Somos tu ferretería de confianza en Nasca.",
  "Entregamos en Nasca, Marcona, Lomas, Acarí, Bella Unión y Chala.",
  "Coordinamos la entrega directamente en tu obra. Ahorra tiempo y traslados.",
  "Catálogo = realidad: lo que ves, lo tenemos.",
];

export default function Inicio() {
  return (
    <>
      <section className="fijo overflow-hidden bg-coral text-tinta">
        <div className="contenedor grid md:grid-cols-[1.25fr_1fr]">
          <div className="relative z-10 pt-10 pb-12 md:pt-16 md:pb-20">
            <h1 className="titular text-[clamp(2.35rem,5.3vw,4.75rem)]">No vendemos materiales, construimos contigo.</h1>
            <p className="mt-5 max-w-xl text-lg md:text-xl">
              Productos de construcción. Llevamos todo tu material a sitios donde otros no pueden, al mejor precio.
            </p>
            <div className="mt-7 max-w-xl md:mt-10">
              <Buscador />
            </div>
          </div>
          <div className="entra-foto relative -mx-[clamp(1.25rem,4vw,3rem)] h-96 md:mr-[calc(-1*(clamp(1.25rem,4vw,3rem)+max(100vw-80rem,0rem)/2))] md:ml-0 md:h-auto">
            <Image
              src="/fotos/hero-obrero.jpg"
              alt="Maestro de obra con casco amarillo y chaleco de Yabar"
              fill
              preload
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover object-[60%_30%]"
            />
          </div>
        </div>
      </section>
      <div className="fleje" aria-hidden="true" />

      <section aria-label="Por qué Yabar" className="contenedor pt-12 md:pt-16">
        <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {COMPROMISOS.map((c) => (
            <li key={c} className="border-t-2 border-tinta py-5 text-lg leading-snug font-semibold">
              {c}
            </li>
          ))}
        </ul>
      </section>

      <section className="contenedor py-16 md:py-24">
        <h2 className="titular text-[clamp(2rem,4.5vw,3.5rem)]">Lo que hay en almacén</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-12">
          {CATEGORIAS.map((c) => (
            <Link key={c.nombre} href={`/productos#${c.ancla}`} className={`group relative block h-72 overflow-hidden bg-polvo md:h-96 ${c.clase}`}>
              <Image src={c.foto} alt="" fill sizes="(min-width: 768px) 55vw, 100vw" className={`${c.ajuste} foto-zoom`} />
              <span className="absolute bottom-0 left-0 max-w-[90%] bg-white py-4 pr-6 pl-5 group-hover:bg-tinta group-hover:text-white">
                <span className="titular block text-2xl">{c.nombre}</span>
                <span className="mt-1.5 block">{c.texto}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-polvo">
        <div className="contenedor py-16 md:py-24">
          <h2 className="titular max-w-3xl text-[clamp(2rem,4.5vw,3.5rem)]">Cotiza en un solo mensaje</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {PASOS.map((p, i) => (
              <li key={p.titulo} className="border-t-4 border-tinta pt-5">
                <span className="titular text-5xl text-coral" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-bold">{p.titulo}</h3>
                <p className="mt-2 text-lg text-tierra">{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <div className="relative min-h-80">
          <Image src="/fotos/hero-camion.jpg" alt="Camión de Yabar en la carretera hacia Acarí" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="fijo sobre-oscuro bg-tinta px-[clamp(1.25rem,4vw,3rem)] py-16 text-white md:py-24">
          <h2 className="titular text-[clamp(2rem,4vw,3.25rem)]">Dónde entregamos</h2>
          <p className="mt-5 max-w-md text-lg text-white/75">Llevamos materiales de construcción más allá de Nasca, hasta tu obra.</p>
          <ol className="ruta mt-8 max-w-md">
            {REPARTO.map((z) => (
              <li key={z.nombre} className="relative py-2.5 pl-9">
                <strong className="block text-xl">{z.nombre}</strong>
                <span className="text-white/75">{z.detalle}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="contenedor py-16 md:py-24">
        <h2 className="titular text-[clamp(2rem,4.5vw,3.5rem)]">Marcas que conoces</h2>
        <ul className="mt-10 grid grid-cols-3 border-t border-l border-linea sm:grid-cols-4 lg:grid-cols-6">
          {MARCAS.map((m) => (
            <li key={m.nombre} className="placa grid h-28 place-items-center border-r border-b border-linea p-5">
              <Image src={`/marcas/${m.archivo}`} alt={m.nombre} width={160} height={80} className="max-h-14 w-auto object-contain" />
            </li>
          ))}
        </ul>
      </section>

      <Cierre titulo="¿Ya sabes qué te falta?" texto="Arma tu lista y pide tu cotización a la sede más cercana." />
    </>
  );
}
