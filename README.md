# Café Faro

Landing de una marca ficticia de café por suscripción. El faro de la marca es una cafetera moka, y su luz es la forma de moverse por la página: **enciende la mañana**. Proyecto de portfolio de **GenthimDeV**; todos los datos son inventados.

**Demo:** <https://cafe-faro.pages.dev>, en `/es/` y `/en/`

> La suscripción es una simulación en el navegador: no hay servidor, no se cobra nada y no se guarda ningún dato. La propia página lo avisa.

![La portada: el haz del faro convierte la noche en día](screenshots/portada.jpg)

## Qué se puede hacer

| Sección | Qué pasa |
|---|---|
| **Portada** | La escena está pintada dos veces, de noche y de día, y el haz recorta una sobre otra. Se gira con el ratón o el dedo; al tocar la lámpara, amanece. |
| **Los cafés** | Tres orígenes. Al elegir uno, la pantalla entera se tiñe de su color. |
| **Molienda** | Cuatro cafeteras de la misma familia, de más fino a más grueso, con su receta. |
| **Un mes en el faro** | Un calendario que se gira como el faro: cuándo se tuesta, cuándo llega y cuántas tazas quedan. |
| **El plan** | Un precio y lo que trae la caja. |
| **Cierre** | Se llega de día y, al bajar, anochece. |

La suscripción tiene tres pasos (café y molienda, entrega, resumen) y llega con lo que se estaba mirando ya marcado.

![El calendario del mes](screenshots/calendario.jpg)

## Cómo está hecho

- **Astro 6 y TypeScript estricto**, sin framework de interfaz ni librerías de animación. Salida estática.
- **CSS propio**, con los estilos de cada sección dentro de su componente.
- **Dos idiomas con textos escritos para cada uno.** El inglés se tipa con la forma del español: si falta una clave, no compila.
- **Objetos 3D** modelados y renderizados en Blender para este proyecto. Se guardan como imágenes, así que la página no carga ningún motor 3D.

```
src/
├── assets/       imágenes originales (Astro genera los tamaños en AVIF y WebP)
├── components/   una sección por archivo; Tower.astro es la escena que comparten portada y cierre
├── data/         precio, cafés, moliendas, fases del mes y anclas
├── i18n/         textos en español e inglés
├── scripts/      beam.ts, la luz del faro, y las secciones que la usan
└── pages/        /es/ y /en/ salen de la misma página
```

### El haz de luz

`src/scripts/beam.ts` calcula un polígono que sale de la lámpara y lo aplica como `clip-path` a la capa de día. No hay lienzo ni vídeo: el titular, el menú y el mar cambian de color justo por donde pasa la luz, y el texto sigue siendo texto. La misma función abre el amanecer al confirmar la suscripción.

### Decisiones

- **Peso:** la portada baja unos 200 KB, con las dos escenas y las tipografías incluidas. El resto de imágenes se piden al acercarse.
- **Conexiones lentas:** nada se ve a medias. Cada foto enseña una miniatura borrosa hasta que está entera; el haz ya sale en su sitio con el primer trazo, porque su posición la calcula el CSS, y el texto aparece de una vez con sus letras, que van dentro de la página.
- **Accesibilidad:** el calendario es un control deslizante que se maneja con las flechas; las moliendas son botones de opción nativos; la suscripción usa `<dialog>`, con errores enlazados a su campo. axe no encuentra fallos en la página.
- **Movimiento:** con `prefers-reduced-motion` la luz aparece ya en su sitio y nada se mueve solo.
- **Sin JavaScript** la página se lee entera y los enlaces siguen funcionando.

## Ponerlo en marcha

Hace falta Node 22 y pnpm.

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm check     # tipos
pnpm build     # genera dist/
```
