import type { Metadata } from "next";
import Image from "next/image";
import { Cierre, Encabezado } from "@/componentes/Bloques";
import { BotonLista } from "@/componentes/BotonLista";
import { Cantidad } from "@/componentes/Cantidad";
import { Icono } from "@/componentes/Icono";
import { NavProductos } from "@/componentes/NavProductos";
import { FAMILIAS } from "@/datos/catalogo";

export const metadata: Metadata = {
  title: "Fierro, cemento, ladrillo y tubería en Nasca",
  alternates: { canonical: "/productos" },
  description: "Fierro Aceros Arequipa, cemento Apu, Sol y Andino, ladrillo Lark y tubería Pavco en Nasca y Acarí. Elige medidas y cantidades y cotiza por WhatsApp.",
};

export default function Productos() {
  return (
    <>
      <Encabezado titulo="Elige medida y cantidad">
        Agrega todo lo que necesitas y envíalo junto por WhatsApp. ¿Es por mayor? Escribe la cantidad o elígela en el menú “Por mayor”.
      </Encabezado>

      <NavProductos secciones={FAMILIAS.map(({ id, nombre }) => ({ id, nombre }))} />

      <div id="productos" className="contenedor">
        <p className="mt-6 flex items-start gap-4 bg-polvo p-4 text-lg md:mt-10 md:items-center md:p-5">
          <Icono nombre="whatsapp" className="mt-0.5 size-8 text-whatsapp-texto md:mt-0" />
          <span>
            <strong>El precio te lo damos por WhatsApp.</strong> Arma tu lista, envíala y te respondemos con el precio actualizado y la disponibilidad.
          </span>
        </p>
        {FAMILIAS.map((f) => {
          const conFotos = f.medidas.some((m) => m.foto);
          return (
            <section key={f.id} id={f.id} aria-labelledby={`t-${f.id}`} className="border-b border-linea py-10 md:py-20">
              <div className={conFotos ? "" : "grid gap-8 md:grid-cols-[1fr_1.15fr] md:gap-16"}>
                <div className={conFotos ? "" : "md:sticky md:top-40 md:self-start"}>
                  <h2 id={`t-${f.id}`} className="titular text-[clamp(1.9rem,3.6vw,3rem)]">
                    {f.nombre}
                  </h2>
                  <p className="mt-3 max-w-md text-lg text-tierra">
                    <strong className="text-tinta">{f.marca}.</strong> {f.uso} Se pide por {f.unidad[0]}{f.porMillar && ", medio millar o millar"}.
                  </p>
                  {!conFotos && (
                    <Image src={f.foto} alt={`${f.nombre} ${f.marca}`} width={800} height={600} sizes="(min-width: 768px) 40vw, 100vw" className="placa mt-5 h-44 w-full object-contain object-left md:h-80" />
                  )}
                </div>

                {conFotos ? (
                  <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10 lg:grid-cols-4">
                    {f.medidas.map((m) => (
                      <li key={m.id} className="flex flex-col">
                        <Image src={m.foto ?? f.foto} alt={`${f.nombre} ${m.medida}`} width={400} height={260} sizes="(min-width: 1024px) 22vw, 45vw" className="placa h-36 w-full object-contain md:h-44" />
                        <h3 className="mt-4 text-lg leading-tight font-bold">{m.medida}</h3>
                        {m.nota && <p className="mt-1 text-tierra">{m.nota}</p>}
                        <div className="mt-auto pt-3">
                          <Cantidad id={m.id} unidades={f.unidad[1]} cantidades={f.cantidades} porMillar={f.porMillar} descripcion={`${f.nombre} ${m.medida}`} />
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="border-t-4 border-tinta">
                    {f.medidas.map((m) => (
                      <li key={m.id} className="flex items-center justify-between gap-4 border-b border-linea py-3">
                        <span className="titular text-2xl md:text-3xl">
                          {m.medida}
                          {m.detalle && <span className="ml-3 text-base font-medium tracking-normal text-humo [font-stretch:100%]">{m.detalle}</span>}
                        </span>
                        <Cantidad modo="fila" id={m.id} unidades={f.unidad[1]} cantidades={f.cantidades} porMillar={f.porMillar} descripcion={`${f.nombre} ${m.medida}`} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          );
        })}

        <section id="otros" className="grid items-center gap-8 py-12 md:grid-cols-[1.15fr_1fr] md:gap-16 md:py-20">
          <div>
            <h2 className="titular text-[clamp(1.9rem,3.6vw,3rem)]">Pintura, acabados y lo que falte</h2>
            <p className="mt-4 max-w-lg text-lg text-tierra">
              También hay selladores e impermeabilizantes Sika, plásticos y pinturas. Escríbelo en tu lista con tus palabras, por ejemplo “1 balde de pintura blanca”, y te lo cotizamos.
            </p>
            <BotonLista className="mt-6 h-12 cursor-pointer bg-tinta px-6 font-semibold text-white hover:bg-tierra">Escribir un material</BotonLista>
          </div>
          <Image src="/fotos/selladores.jpg" alt="Sellador, impermeabilizante Sika y rollo de plástico negro" width={1300} height={794} sizes="(min-width: 768px) 40vw, 100vw" className="w-full md:h-80 md:object-cover" />
        </section>
      </div>

      <Cierre titulo="¿Tienes todo?" texto="Revisa las cantidades, elige tu sede y envía la lista." />
    </>
  );
}
