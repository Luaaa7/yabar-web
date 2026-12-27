"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BotonTema } from "@/componentes/BotonTema";
import { HORARIO, SEDES } from "@/datos/negocio";
import { abrirLista, contar, useLista } from "@/lib/lista";

const ENLACES = [
  { href: "/productos", texto: "Productos" },
  { href: "/servicios", texto: "Servicios" },
  { href: "/nosotros", texto: "Nosotros" },
  { href: "/contacto", texto: "Contacto" },
];

export function Cabecera() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const [arriba, setArriba] = useState(0);
  const total = contar(useLista());
  const botonMenu = useRef<HTMLButtonElement>(null);

  // Con el menú abierto, lo de atrás no recibe foco; Escape cierra y devuelve el foco al botón.
  useEffect(() => {
    if (!abierto) return;
    const fondo = document.querySelectorAll<HTMLElement>("main, footer, [data-barra-lista], [data-franja-aviso]");
    const escritorio = window.matchMedia("(min-width: 48rem)");
    const cerrar = () => setAbierto(false);
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      cerrar();
      botonMenu.current?.focus();
    };
    fondo.forEach((e) => (e.inert = true));
    window.addEventListener("keydown", tecla);
    escritorio.addEventListener("change", cerrar);
    return () => {
      fondo.forEach((e) => (e.inert = false));
      window.removeEventListener("keydown", tecla);
      escritorio.removeEventListener("change", cerrar);
    };
  }, [abierto]);

  return (
    <header className="fijo sticky top-0 z-30 bg-coral text-tinta">
      <div className="contenedor flex h-18 items-center gap-1 sm:gap-3 lg:gap-6">
        <Link href="/" aria-label="Yabar, inicio" className="shrink-0 py-3.5" onClick={() => setAbierto(false)}>
          <Image src="/marca/logo-negro.png" alt="Yabar" width={736} height={111} className="h-4 w-auto min-[400px]:h-5 sm:h-6" loading="eager" />
        </Link>
        <nav aria-label="Principal" className="ml-auto hidden gap-4 font-semibold md:flex lg:gap-7">
          {ENLACES.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              aria-current={ruta === e.href ? "page" : undefined}
              className="py-2 decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              {e.texto}
            </Link>
          ))}
        </nav>
        <BotonTema className="ml-auto md:-mx-2 md:ml-0" />
        <button
          type="button"
          onClick={abrirLista}
          className="flex h-11 cursor-pointer shrink-0 items-center gap-2 bg-tinta px-3 whitespace-nowrap max-[359px]:gap-1.5 max-[359px]:px-2 sm:px-4 font-semibold text-white hover:bg-tierra"
        >
          Mi lista
          {total > 0 && (
            <span key={total} className="cuenta grid h-6 min-w-6 place-items-center bg-white px-1.5 text-sm font-bold text-tinta tabular-nums">{total}</span>
          )}
        </button>
        <button
          ref={botonMenu}
          type="button"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          onClick={(e) => {
            // Si la franja de avisos está a la vista, el menú empieza más abajo.
            setArriba(e.currentTarget.closest("header")!.getBoundingClientRect().bottom);
            setAbierto(!abierto);
          }}
          className="-mr-2 grid size-11 cursor-pointer place-items-center md:hidden"
        >
          <span className="sr-only">{abierto ? "Cerrar menú" : "Abrir menú"}</span>
          <svg viewBox="0 0 24 24" className="size-7" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d={abierto ? "M5 5l14 14M19 5L5 19" : "M3 7h18M3 13h18M3 19h18"} />
          </svg>
        </button>
      </div>
      {abierto && (
        <div
          id="menu-movil"
          style={{ height: `calc(100dvh - ${arriba}px)` }}
          className="menu-movil sobre-oscuro absolute inset-x-0 top-full flex flex-col justify-between gap-8 overflow-y-auto overscroll-contain bg-tinta px-5 pt-3 pb-8 text-white md:hidden"
        >
          <nav aria-label="Menú">
            {ENLACES.map((e) => (
              <Link
                key={e.href}
                href={e.href}
                onClick={() => setAbierto(false)}
                aria-current={ruta === e.href ? "page" : undefined}
                className="titular block border-b border-white/25 py-5 text-4xl aria-[current=page]:text-coral"
              >
                {e.texto}
              </Link>
            ))}
          </nav>
          <div>
            <p className="text-white/75">{HORARIO}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {Object.values(SEDES).map((s) => (
                <a key={s.nombre} href={`tel:+${s.whatsapp}`} className="border-2 border-white/60 px-3 py-2.5 font-semibold">
                  Llamar a {s.nombre}
                  <span className="block font-normal text-white/75 tabular-nums">{s.telefono}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
