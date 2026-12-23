# Ana Izaguirre — Portfolio and CV

**English** · [Español](README.es.md)

[![Deploy](https://github.com/ana-izaguirre/ana-izaguirre.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/ana-izaguirre/ana-izaguirre.github.io/actions/workflows/deploy.yml)
[![Coverage](https://img.shields.io/endpoint?url=https%3A%2F%2Fana-izaguirre.github.io%2Fcoverage.json)](#quality)

Live at [anaizaguirre.com](https://anaizaguirre.com/) and [anaizaguirre.com/en](https://anaizaguirre.com/en/). HTML, CSS and JavaScript, with no framework and no runtime dependencies.

## Worth a look

- **An assistant that cannot invent.** It searches the CV inside the browser and quotes it. Paste a job post and it lists what fits, what is being learned and what is missing.
- **Production and lab, kept apart.** Jobs read as context, decision and result. Personal projects are labelled PoC / Lab.
- **Complete without JavaScript.** All content is in the HTML; scripts only add behaviour, and the assistant loads when first opened.
- **One content file.** `js/content.js` feeds both languages, the assistant and the structured data.

## Quality

- **Playwright:** what visitors do, and layout from 320 to 1440 px.
- **axe-core:** no violations, in both themes and languages.
- **Lighthouse:** 100 in every category, mobile and desktop.
- **V8 coverage:** 100% of the page's JavaScript.

```bash
npm ci && npx playwright install --with-deps chromium
npm run qa
```

## Run and edit

```bash
python3 -m http.server 8000   # http://localhost:8000 (modules do not load from file://)
npm run build                 # after editing js/, styles.css or tools/build.js
npm run cv                    # reprint both PDFs from tools/cv/
```

Decisions and specs are in `docs/`.

## Deploy

Cloudflare Workers serves the repository as static assets (`wrangler.jsonc`), leaving out what `.assetsignore` lists. It needs no build command. Pushing to `main` publishes; other branches get a preview.

## Credits

Typefaces: Fraunces and Nunito (SIL OFL 1.1). GitHub and LinkedIn icons: [simple-icons](https://simpleicons.org/) (CC0).
