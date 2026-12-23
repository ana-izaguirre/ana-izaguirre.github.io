# Ana Izaguirre — Portafolio y CV

[English](README.md) · **Español**

En línea: [anaizaguirre.com](https://anaizaguirre.com/) y [anaizaguirre.com/en](https://anaizaguirre.com/en/). HTML, CSS y JavaScript, sin frameworks ni dependencias en producción.

## Qué mirar

- **Un asistente que no puede inventar.** Busca en el CV dentro del navegador y lo cita. Si pegas una vacante, dice qué encaja, qué está aprendiendo y qué falta.
- **Producción y laboratorio, por separado.** Los puestos se leen como contexto, decisión y resultado. Los proyectos propios llevan la etiqueta PoC / Lab.
- **Completa sin JavaScript.** Todo el contenido está en el HTML; el asistente se carga al abrirlo.
- **Un solo archivo de contenido.** `js/content.js` alimenta los dos idiomas, el asistente y los datos estructurados.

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
```

## Publicar

Cloudflare Workers sirve el repositorio como archivos estáticos (`wrangler.jsonc`), sin lo que indica `.assetsignore`. No necesita comando de build. Al subir a `main` se publica; las demás ramas generan una vista previa.
