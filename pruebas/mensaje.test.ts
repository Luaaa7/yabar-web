import assert from "node:assert/strict";
import { test } from "node:test";
import { buscar, PRODUCTOS } from "../src/datos/catalogo.ts";
import { armarMensaje, enMillares } from "../src/lib/mensaje.ts";

const base = { sede: "Nasca", lineas: [], otros: [], entrega: "tienda" as const, zona: "", nombre: "", nota: "" };

test("el mensaje lista cantidades, extras y lugar de entrega", () => {
  const texto = armarMensaje({
    ...base,
    lineas: [
      { cantidad: 1, unidad: ["varilla", "varillas"], nombre: 'Barra 1/2"' },
      { cantidad: 1500, unidad: ["unidad", "unidades"], nombre: "Ladrillo Pandereta" },
    ],
    otros: ["10 bolsas de cemento Sol"],
    entrega: "obra",
    zona: "Marcona",
    nombre: " Rosa ",
  });
  assert.equal(
    texto,
    [
      "Hola, Yabar Nasca. Quisiera cotizar:",
      "",
      '- 1 varilla: Barra 1/2"',
      "- 1,500 unidades: Ladrillo Pandereta",
      "- 10 bolsas de cemento Sol",
      "",
      "Entrega en obra: Marcona",
      "Nombre: Rosa",
    ].join("\n"),
  );
});

test("sin nombre ni nota no aparecen líneas vacías de más", () => {
  assert.ok(armarMensaje(base).endsWith("Recojo en tienda: Nasca"));
});

test("la búsqueda ignora tildes y entiende sinónimos", () => {
  assert.equal(buscar("tuberia desague 4").length, 1);
  assert.equal(buscar("FIERRO 1/2").length, 1);
  assert.deepEqual(buscar("cemento").map((p) => p.medida), ["Apu", "Sol", "Andino"]);
  assert.equal(buscar("   ").length, 0);
});

test("no hay productos repetidos", () => {
  assert.equal(new Set(PRODUCTOS.map((p) => p.id)).size, PRODUCTOS.length);
});

test("los millares se escriben como los pide el cliente", () => {
  assert.deepEqual([500, 1000, 1500, 2000, 12500, 750, 100].map(enMillares), ["medio millar", "1 millar", "1 millar y medio", "2 millares", "12 millares y medio", "", ""]);
  const linea = (porMillar: boolean) => armarMensaje({ ...base, lineas: [{ cantidad: 500, unidad: ["bolsa", "bolsas"], nombre: "X", porMillar }] });
  assert.match(linea(true), /- 500 bolsas \(medio millar\): X/);
  assert.match(linea(false), /- 500 bolsas: X/);
});
