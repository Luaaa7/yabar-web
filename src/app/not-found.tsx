import Link from "next/link";
import { Encabezado } from "@/componentes/Bloques";

export default function NoEncontrada() {
  return (
    <>
      <Encabezado titulo="Esta página no existe">Puede que el enlace sea antiguo. Los productos siguen en el catálogo.</Encabezado>
      <div className="contenedor py-16">
        <Link href="/productos" className="inline-flex h-12 items-center bg-tinta px-6 font-semibold text-white">
          Ver productos
        </Link>
      </div>
    </>
  );
}
