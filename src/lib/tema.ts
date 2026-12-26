const CLAVE = "yabar-tema";

/** Se ejecuta antes de pintar la página, para que no parpadee en el modo equivocado. */
export const SCRIPT_TEMA = `(function(){var t;try{t=localStorage.getItem("${CLAVE}")}catch(e){}
if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"oscuro":"claro";document.documentElement.dataset.tema=t})()`;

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
