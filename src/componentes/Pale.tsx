import type { Familia } from "@/datos/catalogo";

export type Carga = Familia["categoria"] | "Otro";

const ANCHO = 88;
const ALTO = 42;
const POR_FILA = 3;
const MAXIMO = 9;

const circulos = (r: number, relleno: string, centro: string) =>
  [0, 1, 2].flatMap((fila) => {
    const paso = r * 2 + 1;
    const cuantos = Math.floor(ANCHO / paso) - (fila % 2);
    const inicio = (ANCHO - cuantos * paso) / 2 + paso / 2;
    return Array.from({ length: cuantos }, (_, i) => (
      <g key={`${fila}-${i}`}>
        <circle cx={inicio + i * paso} cy={ALTO - r - fila * r * 1.8} r={r} fill={relleno} />
        <circle cx={inicio + i * paso} cy={ALTO - r - fila * r * 1.8} r={r * 0.68} fill={centro} />
      </g>
    ));
  });

/** El dibujo de cada tipo de material, en un bloque de 88×42. */
const DIBUJOS: Record<Carga, React.ReactNode> = {
  Fierro: circulos(7.4, "#8a7d73", "#b9aea5"),
  Tubería: circulos(7.4, "#c9d1d3", "#3b4346"),
  Cemento: [0, 14, 28].map((y) => (
    <g key={y}>
      <rect x={y === 14 ? 3 : 0} y={y} width={85} height={13} rx={4} fill="#f4f1ee" />
      <rect x={y === 14 ? 32 : 29} y={y} width={26} height={13} fill="#f2b81f" />
    </g>
  )),
  Ladrillo: [0, 1, 2].map((f) =>
    [0, 1, 2].map((c) => (
      <g key={`${f}-${c}`} transform={`translate(${c * 29.5} ${f * 14.2})`}>
        <rect width={28.5} height={13.2} fill="#c4512f" />
        {[4, 11.5, 19].map((x) => (
          <rect key={x} x={x} y={3.6} width={5.5} height={6} fill="#5c2212" />
        ))}
      </g>
    )),
  ),
  Otro: (
    <>
      <rect width={ANCHO} height={ALTO} fill="#b08a5e" />
      <path d={`M0 14h${ANCHO}M0 28h${ANCHO}`} stroke="#6e5232" strokeWidth={1.5} />
    </>
  ),
};

/** Los materiales de la lista, cargados y amarrados en un palé. Es un dibujo: la lista de abajo dice lo mismo. */
export function Pale({ cargas }: { cargas: Carga[] }) {
  const sobran = cargas.length > MAXIMO ? cargas.length - MAXIMO + 1 : 0;
  const visibles = sobran ? cargas.slice(0, MAXIMO - 1) : cargas;
  const bloques = visibles.length + (sobran ? 1 : 0);
  const filas = Math.ceil(bloques / POR_FILA);
  const alto = filas * (ALTO + 3) + 12;
  const lugar = (i: number) => ({ x: 26 + (i % POR_FILA) * (ANCHO + 2), y: alto - (Math.floor(i / POR_FILA) + 1) * (ALTO + 3) });
  // Cada columna se amarra hasta donde llega su carga.
  const columnas = Array.from({ length: Math.min(bloques, POR_FILA) }, (_, c) => Math.ceil((bloques - c) / POR_FILA));

  return (
    <div className="fijo bg-tinta px-4 pt-4 pb-3" aria-hidden="true">
      <svg viewBox={`0 0 320 ${alto + 20}`} className="mx-auto block max-h-44 w-full overflow-visible">
        <path d={`M14 ${alto}h292v6H14zM20 ${alto + 6}h30v9H20zM145 ${alto + 6}h30v9h-30zM270 ${alto + 6}h30v9h-30zM14 ${alto + 15}h292v5H14z`} fill="#b08a5e" />
        {visibles.map((c, i) => {
          const { x, y } = lugar(i);
          return (
            <g key={`${i}-${c}`} transform={`translate(${x} ${y + 3})`}>
              <g className="cae" style={{ animationDelay: `${120 + i * 70}ms` }}>
                {DIBUJOS[c]}
              </g>
            </g>
          );
        })}
        <g key={cargas.length} className="amarra" style={{ animationDelay: `${300 + bloques * 70}ms` }}>
          {columnas.map((f, c) => (
            <rect key={c} x={lugar(c).x + ANCHO / 2 - 3.5} y={alto - f * (ALTO + 3) + 1} width={7} height={f * (ALTO + 3) + 5} fill="#f7472f" stroke="#16100c" strokeWidth={1} />
          ))}
        </g>
        {sobran > 0 && (
          <g transform={`translate(${lugar(MAXIMO - 1).x} ${lugar(MAXIMO - 1).y + 3})`}>
            <rect width={ANCHO} height={ALTO} fill="#fff" />
            <text x={ANCHO / 2} y={28} textAnchor="middle" fontSize={20} fontWeight={800} fill="#16100c">
              +{sobran}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
