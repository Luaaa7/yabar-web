import { enlaceWhatsapp, SEDES, type SedeId } from "@/datos/negocio";
import { medirWhatsapp } from "@/lib/medicion";

/** Dos accesos a WhatsApp, uno por sede, con el mensaje ya escrito. */
export function EnlacesSede({ mensaje }: { mensaje: string }) {
  return (
    <div className="mt-6">
      <p className="font-semibold">Consultar por WhatsApp</p>
      <div className="mt-2 flex gap-2">
        {(Object.keys(SEDES) as SedeId[]).map((id) => (
          <a
            key={id}
            {...medirWhatsapp(id, "servicios")}
            href={enlaceWhatsapp(id, mensaje)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center border-2 border-tinta px-6 font-semibold hover:bg-tinta hover:text-white"
          >
            {SEDES[id].nombre}
          </a>
        ))}
      </div>
    </div>
  );
}
