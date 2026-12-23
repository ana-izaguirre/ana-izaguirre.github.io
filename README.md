# Ana Izaguirre — Portfolio and CV

**English** · [Español](README.es.md)

[![Live](https://img.shields.io/badge/live-anaizaguirre.com-E8B572)](https://anaizaguirre.com/)
[![Coverage](https://img.shields.io/endpoint?url=https%3A%2F%2Fana-izaguirre.github.io%2Fcoverage.json)](#quality)

Live at [anaizaguirre.com](https://anaizaguirre.com/) and [anaizaguirre.com/en](https://anaizaguirre.com/en/). HTML, CSS and JavaScript, with no framework and no runtime dependencies.

## Worth a look

- **An assistant that cannot invent.** It searches the CV inside the browser and quotes it. Paste a job post and it sorts the technologies by evidence, without a score.
- **Work, projects and learning, kept apart.** Jobs read as context, decision and result. Personal and academic projects say what works today, and three of them open into technical cases.
- **Complete without JavaScript.** All content is in the HTML; scripts only add behaviour, and the assistant loads when first opened.
- **One content file.** `js/content.js` feeds both languages, the assistant and the structured data.

## Privacy

No cookies, no profiles, no advertising. Job posts pasted into the assistant stay in the browser.

Visits are measured in aggregate with Cloudflare Web Analytics, which stores nothing in the browser. It is off until a site token is set in `tools/analytics.js`, and the site works the same when it is blocked. What it measures, what it does not and how to remove it: [spec 028](docs/specs/028-privacy-first-analytics.md).

## Quality

- **Playwright:** what visitors do, and layout from 320 to 1440 px.
- **axe-core:** no violations, in both themes and languages.
- **Lighthouse:** 100 on desktop. On mobile, 100 in accessibility, best practices and SEO, and 99 in performance on the uncompressed test server.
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
npm run og                    # redraw the share images from the cover
```

Decisions and specs are in `docs/`.

## Deploy

Production is [anaizaguirre.com](https://anaizaguirre.com/), on Cloudflare Workers. It serves this repository as static assets (`wrangler.jsonc`), without what `.assetsignore` lists, and needs no build command.

- **Merging to `main` publishes.** Cloudflare does not wait for the tests, so merge only when the pull request is green.
- **Every other branch gets a preview** on `workers.dev`, linked from its pull request.

## Credits

Typefaces: Fraunces and Nunito (SIL OFL 1.1). GitHub and LinkedIn icons: [simple-icons](https://simpleicons.org/) (CC0).
