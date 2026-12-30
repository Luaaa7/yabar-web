import Image from "next/image";
import Link from "next/link";
import { Icono } from "@/componentes/Icono";
import { FACEBOOK, HORARIO, SEDES, TIKTOK } from "@/datos/negocio";

export function Pie() {
  return (
    <footer className="fijo sobre-oscuro bg-tinta text-white">
      <div className="contenedor grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Image src="/marca/isotipo-blanco.png" alt="Yabar" width={359} height={237} className="h-11 w-auto" />
          <p className="mt-5 max-w-xs text-white/75">Materiales de construcción en Nasca y Acarí, con entrega en tu obra.</p>
          <p className="mt-2 flex flex-wrap gap-x-6">
            <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-2.5 underline-offset-4 hover:underline">
              <Icono nombre="facebook" />
              Facebook
            </a>
            <a href={TIKTOK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-2.5 underline-offset-4 hover:underline">
              <Icono nombre="tiktok" />
              TikTok
            </a>
            <Link href="/contacto" className="flex items-center gap-2 py-2.5 underline-offset-4 hover:underline">
              <Icono nombre="contacto" />
              Contacto
            </Link>
          </p>
        </div>
        {Object.values(SEDES).map((s) => (
          <address key={s.nombre} className="not-italic">
            <h2 className="titular text-xl">{s.nombre}</h2>
            <p className="mt-1 text-white/75">
              <a href={s.mapa} target="_blank" rel="noopener noreferrer" className="inline-block py-2 hover:text-white hover:underline">
                {s.direccion}
              </a>
            </p>
            <a href={`tel:+${s.whatsapp}`} className="inline-block py-2 text-lg font-semibold tabular-nums hover:underline">
              {s.telefono}
            </a>
          </address>
        ))}
        <p className="text-white/75 md:col-start-2 md:col-end-4">{HORARIO}</p>
      </div>
    </footer>
  );
}
