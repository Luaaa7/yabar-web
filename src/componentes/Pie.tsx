import Image from "next/image";
import Link from "next/link";
import { FACEBOOK, HORARIO, SEDES } from "@/datos/negocio";

export function Pie() {
  return (
    <footer className="fijo sobre-oscuro bg-tinta text-white">
      <div className="contenedor grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Image src="/marca/logo-blanco.png" alt="Yabar" width={737} height={111} className="h-6 w-auto" />
          <p className="mt-5 max-w-xs text-white/75">Materiales de construcción en Nasca y Acarí, con entrega en tu obra.</p>
          <p className="mt-4 flex gap-6">
            <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:no-underline">
              Facebook
            </a>
            <Link href="/contacto" className="underline underline-offset-4 hover:no-underline">
              Contacto
            </Link>
          </p>
        </div>
        {Object.values(SEDES).map((s) => (
          <address key={s.nombre} className="not-italic">
            <h2 className="titular text-xl">{s.nombre}</h2>
            <p className="mt-3 text-white/75">{s.direccion}</p>
            <a href={`tel:+${s.whatsapp}`} className="mt-2 inline-block text-lg font-semibold tabular-nums hover:underline">
              {s.telefono}
            </a>
          </address>
        ))}
        <p className="text-white/75 md:col-start-2 md:col-end-4">{HORARIO}</p>
      </div>
    </footer>
  );
}
