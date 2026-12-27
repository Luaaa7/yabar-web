"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Buscador } from "@/componentes/Buscador";

type Vista = {
  nombre: string;
  /** Color de fondo y de letra de toda la portada. */
  clase: string;
  foto: string;
  ajuste: string;
  /** Sin esto se muestra el título principal. */
  material?: { texto: string; enlace: string; ancla: string };
};

const VISTAS: Vista[] = [
  { nombre: "Tu obra", clase: "bg-coral text-tinta", foto: "/fotos/hero-obrero.jpg", ajuste: "object-cover object-[60%_30%]" },
  {
    nombre: "Fierro",
    clase: "sobre-oscuro bg-tinta text-white",
    foto: "/fotos/rebar-stack.jpg",
    ajuste: "object-cover object-[50%_75%]",
    material: { texto: "Barras de construcción Aceros Arequipa, de 4.7 mm a 1 pulgada.", enlace: "Ver fierro", ancla: "barra-construccion" },
  },
  {
    nombre: "Cemento",
    clase: "bg-[#ddd6d0] text-tinta",
    foto: "/fotos/cemento-obra.jpg",
    ajuste: "object-cover object-[55%_50%]",
    material: { texto: "Apu, Sol y Andino, por bolsa o por mayor.", enlace: "Ver cemento", ancla: "cemento" },
  },
  {
    nombre: "Ladrillo",
    clase: "sobre-oscuro bg-tierra text-white",
    foto: "/productos/ladrillo-king-kong-18-huecos-lark.webp",
    ajuste: "muro",
    material: { texto: "King Kong, pandereta, de techo y pastelero. También por millar.", enlace: "Ver ladrillo", ancla: "ladrillo" },
  },
  {
    nombre: "Tubería",
    clase: "bg-[#f4f1ee] text-tinta",
    foto: "/fotos/tubo-pavco.jpg",
    ajuste: "object-cover object-[0%_50%] mix-blend-multiply",
    material: { texto: "Tubos Pavco para agua fría, agua caliente, desagüe y luz.", enlace: "Ver tubería", ancla: "tubo-agua-fria" },
  },
];

const LADRILLOS = Array.from({ length: 24 }, (_, i) => i);
const TAMANO = "(min-width: 768px) 45vw, 100vw";

/** Portada: al elegir un material cambian el color, la foto y el título. Al tocarlo otra vez, vuelve al inicio. */
export function Portada() {
  const [activa, setActiva] = useState(0);
  // Las otras fotos se piden recién cuando alguien se acerca a las palabras.
  const [cargar, setCargar] = useState(false);

  return (
    <section className={`fijo overflow-hidden transition-colors duration-500 ${VISTAS[activa].clase}`}>
      <div className="contenedor grid md:grid-cols-[1.25fr_1fr] md:gap-8 lg:gap-12">
        <div className="relative z-10 pt-9 pb-12 md:pt-16 md:pb-16">
          <div className="grid" aria-live="polite">
            {VISTAS.map((v, i) => {
              const visible = i === activa;
              return (
                <div key={v.nombre} className={`col-start-1 row-start-1 ${v.material ? "self-end" : ""} ${visible ? "" : v.material ? "invisible" : "pointer-events-none opacity-0"}`}>
                  {v.material ? (
                    <div className={visible ? "entra-texto" : ""}>
                      <p className="titular text-[clamp(2.75rem,14.8vw,4.5rem)] md:text-[clamp(4rem,8vw,7.25rem)]">{v.nombre}</p>
                      <p className="mt-4 max-w-xl text-lg md:mt-6 md:text-xl">{v.material.texto}</p>
                      <Link href={`/productos#${v.material.ancla}`} className="mt-2 inline-flex min-h-11 items-center text-lg font-semibold underline decoration-2 underline-offset-4 hover:no-underline">
                        {v.material.enlace}
                      </Link>
                    </div>
                  ) : (
                    <>
                      <h1 className="titular text-[clamp(2.35rem,5.3vw,4.75rem)] max-[359px]:text-[2.1rem]">No vendemos materiales, construimos contigo.</h1>
                      <p className="mt-5 max-w-xl text-lg md:text-xl">
                        Productos de construcción. Llevamos todo tu material a sitios donde otros no pueden, al mejor precio.
                      </p>
                    </>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-7 max-w-xl md:mt-10">
            <Buscador>
              <div
                role="group"
                aria-label="Mira un material"
                onPointerEnter={() => setCargar(true)}
                onFocus={() => setCargar(true)}
                className="mt-3 flex flex-wrap items-center gap-x-4 text-lg max-[359px]:gap-x-2.5 max-[359px]:text-base"
              >
                <span aria-hidden="true">Mira</span>
                {VISTAS.map((v, i) => {
                  if (!v.material) return null;
                  const elegida = i === activa;
                  return (
                    <button
                      key={v.nombre}
                      type="button"
                      aria-pressed={elegida}
                      onClick={() => {
                        setCargar(true);
                        setActiva(elegida ? 0 : i);
                      }}
                      className={`h-11 cursor-pointer font-semibold underline underline-offset-6 ${elegida ? "decoration-coral decoration-4" : "decoration-2 hover:decoration-4"}`}
                    >
                      {v.nombre.toLowerCase()}
                    </button>
                  );
                })}
              </div>
            </Buscador>
          </div>
        </div>

        <div className="entra-foto relative overflow-clip -mx-[clamp(1.25rem,4vw,3rem)] h-96 md:mr-[calc(-1*(clamp(1.25rem,4vw,3rem)+max(100vw-80rem,0rem)/2))] md:ml-0 md:h-auto">
          {VISTAS.map((v, i) => {
            if (i > 0 && !cargar) return null;
            const estado = `cambia-foto ${i === activa ? "" : "translate-x-[8%] opacity-0"}`;
            if (v.ajuste === "muro")
              return (
                <div key={v.nombre} aria-hidden="true" className={`${estado} muro absolute inset-0`}>
                  {LADRILLOS.map((n) => (
                    <Image key={n} src={v.foto} alt="" width={400} height={240} sizes="260px" />
                  ))}
                </div>
              );
            return (
              <Image
                key={v.nombre}
                src={v.foto}
                alt={i === 0 ? "Maestro de obra con casco amarillo y chaleco de Yabar" : ""}
                fill
                sizes={TAMANO}
                className={`${estado} ${v.ajuste}`}
                {...(i === 0 ? { preload: true, loading: "eager" as const, fetchPriority: "high" as const } : {})}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
