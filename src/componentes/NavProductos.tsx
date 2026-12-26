"use client";

import { useEffect, useRef, useState } from "react";

type Props = { secciones: { id: string; nombre: string }[] };

/** Menú de productos que queda fijo y marca la sección que estás viendo. */
export function NavProductos({ secciones }: Props) {
  const [activa, setActiva] = useState("");
  const tira = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const vigia = new IntersectionObserver(
      (entradas) => {
        const visible = entradas.find((e) => e.isIntersecting);
        if (visible) setActiva(visible.target.id);
      },
      // Una franja delgada bajo el menú: solo una sección la cruza a la vez.
      { rootMargin: "-25% 0px -74% 0px" },
    );
    secciones.forEach((s) => {
      const seccion = document.getElementById(s.id);
      if (seccion) vigia.observe(seccion);
    });
    return () => vigia.disconnect();
  }, [secciones]);

  useEffect(() => {
    const enlace = tira.current?.querySelector<HTMLElement>("[aria-current]");
    if (enlace && tira.current) tira.current.scrollTo({ left: enlace.offsetLeft - 48 });
  }, [activa]);

  return (
    <nav aria-label="Tipos de producto" className="top-18 z-20 border-b-2 border-linea bg-white [@media(min-height:500px)]:sticky">
      <ul
        ref={tira}
        className="contenedor relative flex gap-2 overflow-x-auto py-1.5 font-semibold whitespace-nowrap [scrollbar-width:none] motion-safe:scroll-smooth"
      >
        {secciones.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={activa === s.id ? "true" : undefined}
              className="flex h-11 items-center px-3 hover:underline aria-[current]:bg-tinta aria-[current]:text-white"
            >
              {s.nombre}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
