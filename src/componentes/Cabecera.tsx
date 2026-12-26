"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BotonTema } from "@/componentes/BotonTema";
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
  const total = contar(useLista());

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
          className="flex h-11 cursor-pointer shrink-0 items-center gap-2 bg-tinta px-3 whitespace-nowrap sm:px-4 font-semibold text-white hover:bg-tierra"
        >
          Mi lista
          {total > 0 && (
            <span className="grid h-6 min-w-6 place-items-center bg-white px-1.5 text-sm font-bold text-tinta tabular-nums">{total}</span>
          )}
        </button>
        <button
          type="button"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          onClick={() => setAbierto(!abierto)}
          className="-mr-2 grid size-11 cursor-pointer place-items-center md:hidden"
        >
          <span className="sr-only">{abierto ? "Cerrar menú" : "Abrir menú"}</span>
          <svg viewBox="0 0 24 24" className="size-7" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d={abierto ? "M5 5l14 14M19 5L5 19" : "M3 7h18M3 13h18M3 19h18"} />
          </svg>
        </button>
      </div>
      {abierto && (
        <nav id="menu-movil" aria-label="Menú" className="contenedor flex flex-col pb-6 md:hidden">
          {ENLACES.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              onClick={() => setAbierto(false)}
              className="titular border-t-2 border-tinta py-4 text-3xl"
            >
              {e.texto}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
