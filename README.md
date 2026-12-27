# Yabar Ferretería

Web de una ferretería con sedes en Nasca y Acarí, Perú. El cliente arma una lista de materiales y la envía por WhatsApp a la sede que lo atiende, en un solo mensaje.

![Página de inicio con buscador de materiales](docs/inicio.jpg)

## Qué se puede hacer

- **Elegir un material en la portada**, que cambia de color, foto y título.
- **Buscar** un material por nombre, marca o medida. Entiende tildes y sinónimos: "fierro 1/2" encuentra la barra de construcción.
- **Armar una lista** con cantidades por varilla, tubo o ladrillo. Se carga en un palé dibujado y se guarda en el navegador.
- **Pedir algo que no está en el catálogo**, escribiéndolo con sus propias palabras.
- **Ver promociones y avisos** que aparecen y desaparecen según sus fechas.
- **Usar modo claro u oscuro.** Sigue la preferencia del equipo y recuerda el cambio.
- **Elegir sede y lugar de entrega**, y enviar la cotización ya redactada por WhatsApp.

<p>
  <img src="docs/lista.jpg" width="70%" alt="Panel con la lista de materiales">
  <img src="docs/celular.jpg" width="26%" alt="Catálogo en celular">
</p>

## Tecnologías

Next.js 16 (App Router), React 19, TypeScript y Tailwind CSS 4. Las páginas se generan al compilar y se renuevan solas para respetar las fechas de los avisos. No necesita backend ni base de datos.

## Cómo ejecutarlo

Necesitas Node.js 22.

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Versión de producción |
| `npm test` | Pruebas del mensaje, la búsqueda, el catálogo y los avisos |
| `npm run lint` | Revisión del código |

## Dónde cambiar cada cosa

| Quiero cambiar | Archivo |
|---|---|
| Productos y medidas | `src/datos/catalogo.ts` |
| Teléfonos, direcciones, horario, zonas y marcas | `src/datos/negocio.ts` |
| Promoción y franja de avisos, con sus fechas | `src/datos/avisos.ts` |
| Opiniones de clientes | `src/datos/opiniones.ts` |
| Texto del mensaje de WhatsApp | `src/lib/mensaje.ts` |
| Cómo se guarda la lista | `src/lib/lista.ts` |
| Colores, letra y modo oscuro | `src/app/globals.css` |

## Autora

[Luana Barrientos](https://github.com/Luaaa7)
