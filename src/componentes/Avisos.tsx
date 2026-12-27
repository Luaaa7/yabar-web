import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { CerrarFranja } from "@/componentes/CerrarFranja";
import { FRANJAS, PROMOCIONES } from "@/datos/avisos";
import { enlaceWhatsapp, SEDES, type SedeId } from "@/datos/negocio";
import { claveFranja, fechaCorta, hoyEnPeru, vigente } from "@/lib/avisos";
import { medirWhatsapp } from "@/lib/medicion";

// La página se guarda ya hecha; esto la renueva para que los avisos sigan sus fechas.
const RENOVAR = { stale: 300, revalidate: 900, expire: 3600 };

/** Línea negra arriba del menú, para avisos cortos. */
export async function Franja() {
  "use cache";
  cacheLife(RENOVAR);
  const aviso = vigente(FRANJAS, hoyEnPeru());
  if (!aviso) return null;
  const clave = claveFranja(aviso.texto);

  return (
    <aside data-franja-aviso aria-label="Aviso" className="fijo sobre-oscuro bg-tinta text-white">
      <style>{`[data-franja="${clave}"] [data-franja-aviso]{display:none}`}</style>
      <div className="contenedor flex items-center gap-2">
        <p className="flex flex-1 flex-wrap items-center gap-x-4 font-semibold md:justify-center">
          <span className="py-1.5">{aviso.texto}</span>
          {aviso.enlace && (
            <Link href={aviso.enlace.href} className="flex min-h-11 items-center underline decoration-coral decoration-2 underline-offset-4 hover:decoration-white">
              {aviso.enlace.texto}
            </Link>
          )}
        </p>
        <CerrarFranja clave={clave} />
      </div>
    </aside>
  );
}

/** Promoción con foto grande, debajo de la portada. */
export async function Promocion() {
  "use cache";
  cacheLife(RENOVAR);
  const promo = vigente(PROMOCIONES, hoyEnPeru());
  if (!promo) return null;

  return (
    <section id="promocion" className="grid bg-polvo md:grid-cols-[1.1fr_1fr]">
      <div className="relative h-80 md:h-auto md:min-h-[30rem]">
        <Image src={`/fotos/${promo.foto}`} alt={promo.descripcionFoto} fill sizes="(min-width: 768px) 53vw, 100vw" className="object-cover object-[50%_35%]" />
      </div>
      <div className="self-center px-[clamp(1.25rem,4vw,3rem)] py-10 md:py-16">
        <h2 className="titular text-[clamp(2rem,3.8vw,3.25rem)]">{promo.titulo}</h2>
        <p className="mt-5 max-w-md text-lg md:text-xl">{promo.texto}</p>
        {promo.mostrarFecha && <p className="mt-3 font-semibold">Válido hasta el {fechaCorta(promo.hasta)}</p>}
        <p className="mt-7 font-semibold">Preguntar por WhatsApp a</p>
        <div className="mt-2 flex max-w-md gap-2">
          {(Object.keys(SEDES) as SedeId[]).map((id) => (
            <a
              key={id}
              {...medirWhatsapp(id, "promocion")}
              href={enlaceWhatsapp(id, promo.mensaje)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-13 flex-1 items-center justify-center bg-tinta px-6 font-semibold text-white hover:bg-tierra"
            >
              {SEDES[id].nombre}
            </a>
          ))}
        </div>
        {promo.facebook && (
          <a href={promo.facebook} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4 hover:decoration-coral">
            Ver en Facebook
          </a>
        )}
      </div>
    </section>
  );
}
