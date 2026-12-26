import { BotonLista } from "@/componentes/BotonLista";

/** Encabezado coral de las páginas interiores. */
export function Encabezado({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <>
      <section className="fijo bg-coral text-tinta">
        <div className="contenedor grid items-end gap-6 pt-14 pb-12 md:grid-cols-[1.5fr_1fr] md:pt-20 md:pb-16">
          <h1 className="titular text-[clamp(2.5rem,6vw,5rem)]">{titulo}</h1>
          <p className="max-w-prose text-lg md:text-xl">{children}</p>
        </div>
      </section>
      <div className="fleje" aria-hidden="true" />
    </>
  );
}

/** Cierre con acceso a la lista. */
export function Cierre({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <section className="fijo bg-coral text-tinta">
      <div className="contenedor flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-20">
        <div>
          <h2 className="titular text-[clamp(2rem,4.5vw,3.5rem)]">{titulo}</h2>
          <p className="mt-4 max-w-xl text-lg">{texto}</p>
        </div>
        <BotonLista className="h-14 shrink-0 cursor-pointer bg-tinta px-8 text-lg font-semibold text-white hover:bg-tierra">
          Abrir mi lista
        </BotonLista>
      </div>
    </section>
  );
}
