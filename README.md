# Café Faro

Landing page de una marca ficticia de café de especialidad con suscripción mensual: una sola página, una sola acción (suscribirse) y ningún cobro real. Proyecto de portfolio de **GenthimDeV**, desarrollado en solitario de punta a punta (diseño, ilustración, textos en dos idiomas, front-end y despliegue). Todos los datos son ficticios.

**Demo:** <https://cafe-faro.pages.dev> · versiones `/es/` y `/en/`

> El flujo de suscripción es una simulación en el navegador: no hay backend, no cobra nada y no guarda ningún dato. La propia interfaz lo avisa en la confirmación.

![Café Faro en escritorio (versión en español)](screenshots/escritorio-es.png)

<details>
<summary>Ver la página completa (versión en inglés)</summary>

![Café Faro, página completa en inglés](screenshots/pagina-completa-en.png)

</details>

## Qué demuestra

- **Sistema de diseño propio:** tokens de marca en `@theme` de Tailwind, con tipografía y paleta coherentes y contraste AA.
- **Ilustración solo con CSS y SVG:** el faro, el mar, las estrellas, el haz de luz y las bolsas de café no usan imágenes.
- **JavaScript mínimo y sin dependencias:** solo para la URL limpia (scroll suave sin `#`) y el flujo de suscripción. Las animaciones son CSS y `prefers-reduced-motion` las desactiva todas.
- **Un flujo de suscripción accesible hecho con el navegador:** `<dialog>` modal nativo, tres pasos y validación propia con errores accesibles.
- **i18n real:** rutas `/es/` y `/en/` con textos escritos para cada idioma, no traducidos de forma literal, y tipado que impide olvidar una clave.
- **Rendimiento medido:** Lighthouse móvil en producción con rendimiento entre 90 y 98 y el resto de categorías en 100.

## Funcionalidades

La página se lee de arriba abajo y cada sección lleva a la misma acción:

| Sección | Qué contiene |
|---|---|
| **Inicio** | Escena del faro con haz de luz animado y el botón «Suscribirme». |
| **Cómo funciona** | Los pasos de la suscripción mensual. |
| **Cafés** | Tres orígenes (Colombia, Etiopía y Brasil) con puntuación SCA, perfil de acidez, cuerpo y dulzor, barra de tueste y bolsa ilustrada. |
| **Plan** | Precio único, selector de molienda y botón de suscripción. |
| **Preguntas** | FAQ con desplegables nativos y animación suave. |
| **Cierre** | Llamada final a la acción y pie de página. |

### Flujo de suscripción (demo)

1. **Café y molienda:** elección con radios nativos; si falta alguna, aparece un error accesible.
2. **Datos de entrega:** nombre, correo, dirección, código postal y ciudad, con `autocomplete`. La validación se hace al salir del campo y al pulsar «Siguiente», y el foco va al primer campo con error.
3. **Resumen:** café, molienda, entrega y precio del plan, con enlaces para editar cada parte.

Después, el botón de confirmar muestra una carga simulada de 0,9 s y aparece una pantalla de confirmación con el nombre y el aviso de demo. Al cerrar el diálogo, el formulario se reinicia. Se puede cerrar con Esc, con el botón o pulsando fuera, y el scroll de fondo queda bloqueado mientras está abierto.

## Arquitectura

```
┌──────────────────┐  astro build   ┌───────────────────────┐  push a main  ┌──────────────────┐
│ Astro + TS       │ ─────────────► │ dist/ (HTML + CSS     │ ────────────► │ Cloudflare Pages │
│ Tailwind v4      │                │ estáticos, JS mínimo) │               │ /es/  ·  /en/    │
└──────────────────┘                └───────────────────────┘               └──────────────────┘
```

No hay servidor ni base de datos: todo se genera en la compilación y se sirve como estáticos.

- **Astro 6** con salida estática, un componente por sección y un layout que concentra metadatos y SEO.
- **TypeScript estricto** y diccionarios de textos tipados (`es.ts`, `en.ts`).
- **Tailwind CSS v4** con `@tailwindcss/vite`; los tokens viven en `src/styles/global.css`.
- **Fontsource** para Bricolage Grotesque, Inter y JetBrains Mono, solo con el subconjunto latino.
- **pnpm** como gestor de paquetes.

### Estructura

```
src/
├── components/      una pieza por sección (más la escena del faro y el diálogo)
├── data/            cafés, plan, anclas y datos del sitio
├── i18n/            es.ts, en.ts e índice con el tipado
├── layouts/         BaseLayout.astro (metadatos, SEO, cabecera)
├── pages/           index.astro (redirección) y [lang]/index.astro
└── styles/          global.css (tokens y animaciones)
public/              favicon, imagen OG, robots.txt, sitemap.xml, _redirects
screenshots/         capturas del README
```

### SEO e i18n

- Rutas `/es/` y `/en/`; `/` redirige a `/es/` (español por defecto) con una regla 301 en `public/_redirects`.
- Cada idioma tiene su `canonical`, `hreflang`, Open Graph y Twitter Cards.
- Las anclas también se traducen (`#como-funciona` en español, `#how-it-works` en inglés).
- `sitemap.xml` y `robots.txt` en `public/`.

## Decisiones técnicas

| Decisión | Motivo |
| --- | --- |
| **Astro con salida estática** | Casi toda la página es contenido: se entrega HTML y CSS ya generados, con un poco de JS vanilla solo donde hace falta. |
| **`<dialog>` nativo para la suscripción** | Da foco atrapado, Esc y modalidad sin librerías; los pasos están todos en el HTML y se alternan con `hidden`. |
| **Scroll suave con `history.replaceState`** | La URL se queda en `/es/` o `/en/` sin `#`, sin crear páginas por sección. Sin JS, los enlaces de ancla siguen funcionando. |
| **TypeScript estricto** | Los textos de cada idioma se validan con `satisfies`, así que una clave que falte en `en.ts` rompe `pnpm check`. |
| **Tailwind CSS v4** (`@tailwindcss/vite`) | Los tokens viven en un único sitio, `src/styles/global.css`. |
| **Fuentes con Fontsource** | Se sirven desde el propio dominio, sin depender de Google Fonts, y solo con el subconjunto latino. |
| **Olas con `transform`** | Animar `background-position-x` repinta en cada fotograma. Con `transform` la animación pasa a la composición y mejora el rendimiento en móvil. |
| **Sitemap escrito a mano** | Son dos URLs: no compensa añadir una dependencia. |
| **`/` → `/es/` con `public/_redirects`** | Redirección 301 en Cloudflare Pages, sin JS ni lógica en servidor. |

Otras decisiones:

- **Sin imágenes para la ilustración:** todo el faro y las bolsas son CSS y SVG, así que escalan sin pérdida y no añaden peticiones.
- **CSS en línea:** la hoja de estilos se incrusta en el HTML para evitar una petición que bloquee el render.
- **Animaciones respetuosas:** el revelado al scroll, los desplegables, la barra de tueste y la entrada de los pasos se desactivan con `prefers-reduced-motion`.
- **Accesibilidad:** contraste AA, objetivos táctiles de 44 px, foco visible, foco al título de cada paso del diálogo y errores asociados a sus campos. El color `beam` se usa solo como texto sobre fondo oscuro y `rust` sobre claro.
- **Una sola fuente de verdad para el precio:** `src/data/plan.ts`.

## Cómo ejecutarlo en local

Requisitos: Node 22 (fijado en `.node-version`) y [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev        # servidor local en http://localhost:4321
```

## Calidad

```bash
pnpm check      # astro check (TypeScript y plantillas)
pnpm build      # genera dist/
pnpm preview    # sirve dist/ para probar la versión final
```

El proyecto no tiene tests automáticos: es una página estática y la verificación se hace con `astro check` (tipos y plantillas, incluida la paridad de claves entre idiomas), la compilación y Lighthouse manual. Resultado en producción (móvil): rendimiento 90–98 y accesibilidad, buenas prácticas y SEO en 100.

## Despliegue

| Pieza | Servicio | Notas |
|---|---|---|
| Sitio | Cloudflare Pages | Conectado a este repositorio: cada push a `main` genera un despliegue |
| Node | `.node-version` | Fija la versión en el build |
| Redirección | `public/_redirects` | `/` → `/es/` (301) |

No hay variables de entorno ni secretos.

## Fuera de alcance

Pagos reales, cuentas de usuario, carrito, CMS, analítica y formularios con backend.

## Autoría

Diseño y desarrollo de [GenthimDeV](https://github.com/GenthimDeV). Café Faro es una marca ficticia; cualquier parecido con una real es casual.
