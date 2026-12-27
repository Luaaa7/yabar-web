import { CLAVE_FRANJA } from "./avisos";

const CLAVE = "yabar-tema";

/** Se ejecuta antes de pintar la página: pone el modo correcto y recuerda la franja que ya cerraron. */
export const SCRIPT_TEMA = `(function(){var t,d=document.documentElement.dataset;try{t=localStorage.getItem("${CLAVE}");d.franja=localStorage.getItem("${CLAVE_FRANJA}")||""}catch(e){}
if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"oscuro":"claro";d.tema=t})()`;

export function cambiarTema() {
  const raiz = document.documentElement;
  const tema = raiz.dataset.tema === "oscuro" ? "claro" : "oscuro";
  raiz.dataset.tema = tema;
  try {
    localStorage.setItem(CLAVE, tema);
  } catch {
    // Sin almacenamiento, el cambio dura mientras la página siga abierta.
  }
}
