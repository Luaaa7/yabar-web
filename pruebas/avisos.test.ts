import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { FRANJAS, PROMOCIONES } from "../src/datos/avisos.ts";
import { claveFranja, fechaCorta, hoyEnPeru, vigente } from "../src/lib/avisos.ts";

test("un aviso sale desde su primer día hasta el último, y después no", () => {
  const avisos = [{ desde: "2027-01-02", hasta: "2027-01-31" }];
  assert.equal(vigente(avisos, "2027-01-01"), undefined);
  assert.equal(vigente(avisos, "2027-01-02"), avisos[0]);
  assert.equal(vigente(avisos, "2027-01-31"), avisos[0]);
  assert.equal(vigente(avisos, "2027-02-01"), undefined);
});

test("el día cambia a la medianoche de Perú", () => {
  assert.equal(hoyEnPeru(new Date("2027-02-01T04:59:00Z")), "2027-01-31");
  assert.equal(hoyEnPeru(new Date("2027-02-01T05:00:00Z")), "2027-02-01");
  assert.equal(fechaCorta("2027-01-31"), "31 de enero");
});

test("los avisos escritos tienen fechas válidas y su foto existe", () => {
  for (const a of [...FRANJAS, ...PROMOCIONES]) {
    for (const f of [a.desde, a.hasta]) assert.equal(new Date(`${f}T00:00:00Z`).toISOString().slice(0, 10), f);
    assert.ok(a.desde <= a.hasta, `"desde" va antes que "hasta": ${a.desde}`);
  }
  for (const p of PROMOCIONES) assert.ok(existsSync(`public/fotos/${p.foto}`), `falta la foto ${p.foto}`);
  for (const f of FRANJAS) assert.match(claveFranja(f.texto), /^[\p{L}\p{N}-]+$/u);
});
