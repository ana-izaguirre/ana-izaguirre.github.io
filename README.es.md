# Ana Izaguirre — Portafolio y CV

[English](README.md) · **Español**

En línea: [anaizaguirre.com](https://anaizaguirre.com/) y [anaizaguirre.com/en](https://anaizaguirre.com/en/). HTML, CSS y JavaScript, sin frameworks ni dependencias en producción.

## Qué mirar

- **Un asistente para quien contrata.** Pega una vacante: dice qué tecnologías ha usado Ana en el trabajo y en qué empresa, cuáles faltan, y permite copiar el resultado como informe. Funciona en el navegador y solo cita el CV, así que no puede inventar.
- **Trabajo, proyectos y aprendizaje, por separado.** Los puestos se leen como contexto, decisión y resultado. Los proyectos personales y académicos dicen qué funciona hoy, y tres se abren en casos técnicos.
- **Completa sin JavaScript.** Todo el contenido está en el HTML; el asistente se carga al abrirlo.
- **Un solo archivo de contenido.** `js/content.js` alimenta los dos idiomas, el asistente y los datos estructurados.

## Privacidad

Sin cookies, sin perfiles y sin publicidad. Las vacantes que se pegan en el asistente no salen del navegador.

Las visitas se miden de forma agregada con Cloudflare Web Analytics, que no guarda nada en el navegador. Cloudflare añade su script al servir la página, así que no está en este repositorio, y la web funciona igual si se bloquea. Qué mide, qué no y cómo quitarlo: [spec 028](docs/specs/028-privacy-first-analytics.md) (en inglés).

## Calidad

Playwright, axe-core sin errores, Lighthouse 100 en móvil y escritorio, y cobertura del 100 % del JavaScript.

```bash
npm ci && npx playwright install --with-deps chromium
npm run qa
```

## Probar y editar

```bash
python3 -m http.server 8000   # http://localhost:8000 (los módulos no cargan con file://)
npm run build                 # tras editar js/, styles.css o tools/build.js
npm run cv                    # vuelve a generar los dos PDF desde tools/cv/
npm run og                    # vuelve a dibujar las imágenes para compartir desde la portada
```

## Publicar

La web en producción es [anaizaguirre.com](https://anaizaguirre.com/), en Cloudflare Workers. Sirve este repositorio como archivos estáticos (`wrangler.jsonc`), sin lo que indica `.assetsignore`, y no necesita comando de build.

- **Fusionar en `main` publica.** Cloudflare no espera a las pruebas, así que solo se fusiona con el pull request en verde.
- **Las demás ramas generan una vista previa** en `workers.dev`, enlazada desde su pull request.
