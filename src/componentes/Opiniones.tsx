import { SEDES } from "@/datos/negocio";
import { OPINIONES } from "@/datos/opiniones";

/** Lo que dicen los clientes. Sin opiniones, no se muestra. */
export function Opiniones() {
  if (OPINIONES.length === 0) return null;
  return (
    <section className="contenedor py-16 md:py-24">
      <h2 className="titular text-[clamp(2rem,4.5vw,3.5rem)]">Lo que dicen nuestros clientes</h2>
      <ul className="mt-10 grid gap-10 md:grid-cols-[repeat(auto-fit,minmax(17rem,1fr))]">
        {OPINIONES.map((o) => (
          <li key={o.nombre + o.texto}>
            <figure className="flex h-full flex-col border-t-4 border-coral pt-5">
              <blockquote className="max-w-prose text-xl font-semibold text-pretty">“{o.texto}”</blockquote>
              <figcaption className="mt-auto pt-5">
                <span className="block font-bold">{o.nombre}</span>
                {o.detalle && <span className="text-tierra">{o.detalle}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Invita a cualquier cliente a opinar en la ficha de Google de su sede. */
export function PedirOpinion() {
  return (
    <section className="contenedor flex flex-col gap-6 py-16 md:flex-row md:items-end md:justify-between md:py-20">
      <div>
        <h2 className="titular text-[clamp(1.9rem,3.6vw,3rem)]">¿Ya compraste en Yabar?</h2>
        <p className="mt-4 max-w-md text-lg text-tierra">Cuéntanos cómo te fue. Tu opinión ayuda a otros a elegir y a nosotros a mejorar.</p>
      </div>
      <div>
        <p className="font-semibold">Opinar en Google sobre</p>
        <div className="mt-2 flex gap-2">
          {Object.values(SEDES).map((s) => (
            <a key={s.nombre} href={s.resena} target="_blank" rel="noopener noreferrer" className="flex h-12 flex-1 items-center justify-center border-2 border-tinta px-6 font-semibold hover:bg-tinta hover:text-white">
              {s.nombre}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
