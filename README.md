# Yabar Ferretería

Web de una ferretería con sedes en Nasca y Acarí, Perú. El cliente arma una lista de materiales y la envía por WhatsApp a la sede que lo atiende, en un solo mensaje.

![Página de inicio con buscador de materiales](docs/inicio.jpg)

## Qué se puede hacer

- **Buscar** un material por nombre, marca o medida. Entiende tildes y sinónimos: "fierro 1/2" encuentra la barra de construcción.
- **Armar una lista** con cantidades por varilla, tubo o ladrillo. Se guarda en el navegador.
- **Pedir algo que no está en el catálogo**, escribiéndolo con sus propias palabras.
- **Usar modo claro u oscuro.** Sigue la preferencia del equipo y recuerda el cambio.
- **Elegir sede y lugar de entrega**, y enviar la cotización ya redactada por WhatsApp.

<p>
  <img src="docs/lista.jpg" width="70%" alt="Panel con la lista de materiales">
  <img src="docs/celular.jpg" width="26%" alt="Catálogo en celular">
</p>

## Tecnologías

Next.js 16 (App Router), React 19, TypeScript y Tailwind CSS 4. Todas las páginas se generan al compilar. No necesita backend ni base de datos.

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
| `npm test` | Pruebas del mensaje, la búsqueda y el catálogo |
| `npm run lint` | Revisión del código |

## Dónde cambiar cada cosa

| Quiero cambiar | Archivo |
|---|---|
| Productos y medidas | `src/datos/catalogo.ts` |
| Teléfonos, direcciones, horario, zonas y marcas | `src/datos/negocio.ts` |
| Texto del mensaje de WhatsApp | `src/lib/mensaje.ts` |
| Cómo se guarda la lista | `src/lib/lista.ts` |
| Colores, letra y modo oscuro | `src/app/globals.css` |

## Autora

[Luana Barrientos](https://github.com/Luaaa7)
