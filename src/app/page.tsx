import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Promocion } from "@/componentes/Avisos";
import { Cierre } from "@/componentes/Bloques";
import { Buscador } from "@/componentes/Buscador";
import { Opiniones } from "@/componentes/Opiniones";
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

const RAZONES = [
  { titulo: "Más de 5 años en Nasca", texto: "Somos tu ferretería de confianza.", href: "/nosotros", enlace: "Conoce al equipo" },
  { titulo: `Llegamos a ${REPARTO.length} lugares`, texto: "Nasca, Marcona, Lomas, Acarí, Bella Unión y Chala.", href: "#entregas", enlace: "Mira dónde entregamos" },
  { titulo: "Directo a tu obra", texto: "Coordinamos la entrega contigo. Ahorra tiempo y traslados.", href: "/servicios", enlace: "Cómo es la entrega" },
  { titulo: "Lo que ves, lo tenemos", texto: "El catálogo muestra lo que hay en almacén.", href: "/productos", enlace: "Ver productos" },
];

export default function Inicio() {
  return (
    <>
      <section className="fijo overflow-hidden bg-coral text-tinta">
        <div className="contenedor grid md:grid-cols-[1.25fr_1fr] md:gap-8 lg:gap-12">
          <div className="relative z-10 pt-10 pb-12 md:pt-16 md:pb-20">
            <h1 className="titular text-[clamp(2.35rem,5.3vw,4.75rem)] max-[359px]:text-[2.1rem]">No vendemos materiales, construimos contigo.</h1>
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
      <Promocion />
      <div className="fleje" aria-hidden="true" />

      <section className="contenedor grid gap-10 pt-16 md:grid-cols-[1fr_1.15fr] md:gap-16 md:pt-24">
        <div>
          <h2 className="titular text-[clamp(2rem,4.5vw,3.5rem)]">Por qué comprar en Yabar</h2>
          <Image src="/fotos/equipo.jpg" alt="Equipo de Yabar en el almacén de la tienda" width={1307} height={840} sizes="(min-width: 768px) 44vw, 100vw" className="mt-8 w-full" />
        </div>
        <ul className="border-t-4 border-tinta md:self-end">
          {RAZONES.map((r) => (
            <li key={r.titulo} className="border-b border-linea">
              <Link href={r.href} className="group block py-5">
                <strong className="titular block text-[clamp(1.5rem,2.4vw,2.1rem)]">{r.titulo}</strong>
                <span className="mt-2 block text-lg text-tierra">{r.texto}</span>
                <span className="mt-2 inline-block font-semibold underline decoration-2 underline-offset-4 group-hover:decoration-coral">{r.enlace}</span>
              </Link>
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

      <section className="fijo overflow-clip bg-coral py-16 text-tinta md:py-24">
        <div className="contenedor flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="titular text-[clamp(2.5rem,7vw,5.5rem)]">Marcas que conoces</h2>
          <p className="max-w-xs text-lg font-semibold">{MARCAS.length} marcas, desde el fierro hasta la pintura.</p>
        </div>
        <div className="marcas mt-10 md:mt-14">
          {[MARCAS.slice(0, 6), MARCAS.slice(6)].map((fila) => (
            <ul key={fila[0].nombre} className="marcas-fila">
              {fila.map((m) => (
                <li key={m.nombre} className="group overflow-hidden bg-white">
                  <Image src={`/logos/${m.archivo}`} alt={m.nombre} width={560} height={320} sizes="(min-width: 768px) 21vw, 45vw" className="foto-zoom h-auto w-full" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <Opiniones />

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

      <section id="entregas" className="grid scroll-mt-18 md:grid-cols-2">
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

      <Cierre titulo="¿Ya sabes qué te falta?" texto="Arma tu lista y pide tu cotización a la sede más cercana." />
    </>
  );
}
