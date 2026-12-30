import type { Metadata } from "next";
import Image from "next/image";
import { Cierre, Encabezado } from "@/componentes/Bloques";
import { PedirOpinion } from "@/componentes/Opiniones";

export const metadata: Metadata = {
  title: "Nosotros",
  alternates: { canonical: "/nosotros" },
  description: "Yabar es una ferretería de Nasca, con sede también en Acarí, que entiende los tiempos de una obra.",
};

const VALORES = [
  { titulo: "Cercanía", texto: "Somos parte de la comunidad que construimos. Te conocemos y sabemos lo que tu obra necesita." },
  { titulo: "Cumplimiento", texto: "Si decimos que llega, llega. La puntualidad en obra no se negocia." },
  { titulo: "Asesoría honesta", texto: "Te recomendamos lo que tu obra necesita, no lo que más nos conviene vender." },
];

export default function Nosotros() {
  return (
    <>
      <Encabezado titulo="Gente que construye">Somos una ferretería de Nasca. Contamos con personal capacitado que entiende perfectamente lo que tu obra necesita.</Encabezado>
      <section className="contenedor grid gap-10 py-16 md:grid-cols-[1.2fr_1fr] md:gap-16 md:py-24">
        <Image src="/fotos/equipo.jpg" alt="Equipo de Yabar en el almacén de la tienda, con su perro" width={1307} height={840} sizes="(min-width: 768px) 52vw, 100vw" className="w-full" />
        <div className="self-center">
          <h2 className="titular text-[clamp(1.9rem,3.6vw,3rem)]">Empezamos en Nasca, y seguimos aquí</h2>
          <div className="mt-6 max-w-prose space-y-5 text-lg text-tierra">
            <p>Yabar nació de la necesidad de contar con una ferretería que realmente entendiera los tiempos y exigencias de una obra en construcción, y no fuera simplemente un mostrador con productos.</p>
            <p>Hoy seguimos siendo un negocio local: conocemos a nuestros clientes, sabemos qué se requiere en cada etapa de tu obra y nos aseguramos de que el material llegue a tiempo y sin complicaciones.</p>
          </div>
        </div>
      </section>
      <section className="bg-polvo">
        <div className="contenedor py-16 md:py-24">
          <h2 className="titular text-[clamp(1.9rem,3.6vw,3rem)]">Lo que puedes esperar</h2>
          <dl className="mt-10">
            {VALORES.map((v) => (
              <div key={v.titulo} className="grid gap-2 border-t-2 border-tinta py-6 md:grid-cols-[1fr_1.4fr] md:gap-16">
                <dt className="text-2xl font-bold">{v.titulo}</dt>
                <dd className="max-w-prose text-lg text-tierra">{v.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <PedirOpinion />
      <Cierre titulo="Cuéntanos de tu obra" texto="Arma una lista con lo que necesitas y te asesoramos con las cantidades." />
    </>
  );
}
