# Architecture decisions

Short records of decisions that are easy to undo by accident. Each says what
was decided, why, and what would change the decision.

## D1. CSS stays inline in `index.html`

> Superseded by D11 (spec 027).

- **Decision.** All CSS lives in a `<style>` block in `index.html`.
- **Why.** A separate stylesheet is a render-blocking request. On Lighthouse's
  simulated slow 4G, each extra round trip before the first paint costs about
  150 ms of FCP, enough to drop mobile performance below 100. The CSS
  compresses to about 10 KB.
- **Revisit if** the CSS grows past what the first screen needs and splitting
  the non-critical part would pay for its own request.

## D2. The script loads after the first frame

> Superseded by D11 (spec 027).

- **Decision.** `app.js` is requested from a `requestAnimationFrame` plus
  `setTimeout` after the first paint.
- **What must be inline.** Whatever the first screen needs from JavaScript:
  theme, language decision (`LANG0`), and the cover's English (`EN_TOP`).
- **Why.** With the script inline, the HTML was 66 KB gzipped and mobile FCP
  was 1.55 s (performance 99). Now FCP is about 1.25 s, CLS is 0, and
  performance is 100.
- **Guarded by** `tests/first-paint.spec.js`.

## D3. No runtime dependencies, one external script

- **Decision.** No framework, CDN or web-font service. One exception since
  December 2026: Cloudflare Web Analytics.
- **Why.** It is part of the claim the page makes about its author, and it is
  what keeps the page this fast. Tooling (Playwright, axe, Lighthouse) is
  dev-only.
- **Why the exception.** Without numbers there is no telling whether anyone
  reaches the page, or how fast it is for them. This service stores nothing in
  the browser and does not profile visitors, and Cloudflare already serves the
  site, so no new company sees the traffic.
- **Limits.** Cloudflare adds it when it serves the page; nothing here loads it.
  No custom events, no second analytics service. If it is blocked or down, nothing changes.
- **Cost accepted.** A script Cloudflare can update runs on the page, and it
  cannot be pinned with `integrity`. Details and rollback: spec 028.
- **Revisit if** it starts using cookies or storage, or slows the page down.

## D4. The CV document is a data source, not a screen

> Superseded by D12 (spec 027).

- **Decision.** On screen, only "About" and "Projects" are shown. The rest of
  the CV stays in the markup with `.cv-only`: hidden by `@media screen`,
  printed in the PDF, and indexed by the search.
- **Why.** Ana did not want a second CV under the portfolio, but the PDF, the
  search and the career story all read this content. One copy of the content
  is safer than three.
- **Consequence.** Answers that quote a hidden passage carry no
  "see it in the CV" link.

## D5. One question box

> Superseded by D13 (spec 027).

- **Decision.** The cover box is the only input. The section below shows
  answers, suggestions and history.

## D6. Coverage is measured in the browser

- **Decision.** V8 coverage is collected during the Playwright run
  (`tests/fixtures.js`), merged by `scripts/coverage.mjs`, and gated at 100%
  of code and functions.
- **Why.** The page under test is the page that ships: there is no
  instrumentation step that could differ from production.

## D7. TypeScript: not now

- **Decision.** No TypeScript for now.
- **Why.** A TS source would need a build step for GitHub Pages, which the
  project avoids (D3). For the pure modules, JSDoc types checked by
  `tsc --checkJs` in CI would add type safety with no build.
- **Adopt it when** a pure module grows enough that a type error would plausibly
  ship. Until then the unit tests and the 100% coverage gate carry that load.

## D8. Deploy in two jobs

> Retired in December 2026 with the GitHub Pages copy (spec 031). Production is D15.

- **Decision.** One job builds and uploads the Pages artifact; a separate job
  publishes it.
- **Why.** Run in a single job, `deploy-pages` raced the upload: it found no
  artifact, then two on the re-run. Two jobs is also what GitHub's own Pages
  workflow does.

## D9. ES modules everywhere, with `.js`

- **Decision.** `package.json` declares `"type": "module"`, so every `.js` file
  in the repo is an ES module: the page's `js/` modules, the scripts, the
  Playwright config and the specs.
- **Why.** The search module runs in the page and in `node --test`, and has to
  load as an ES module in both. `.mjs` would have done that alone, but it left
  two module systems side by side. One is simpler to read and to extend.
- **History.** The first version used `js/search.mjs` to avoid touching the
  CommonJS specs. They were migrated in the next PR.

## D10. Motion in CSS, scroll-driven, with a switch

> Superseded by D14 (spec 027).

- **Decision.** Motion on scroll (arriving content, the cover parallax, the
  reading line, counting figures) uses CSS scroll-driven animations
  (`animation-timeline: view()` and `scroll()`), behind `@supports`,
  `prefers-reduced-motion: no-preference` and `@media screen`. Script only
  measures, as with the pointer tilt.
- **Why.** They run on the compositor with no observers or scroll handlers,
  so Lighthouse stays at 100, and where they are unsupported (Safari and
  Firefox today) the page is simply still and fully visible. Only `transform`
  and `opacity` change, so nothing shifts layout.
- **The switch.** A motion button in the bar (spec 019) gives everyone the
  still page that reduced motion gives. It is saved like the theme and
  applied before the first frame.

## D11. A stylesheet, and content in the HTML

- **Decision.** Styles live in `styles.css`; the script is a module and holds no
  content. Every text is in the HTML.
- **Why.** The redesign cut CSS from 60 KB to about 20 KB and moved the scene out,
  so the extra request no longer costs the score: Lighthouse stays at 100.
- **Revisit if** mobile performance drops below 100 on a quiet machine.

## D12. One content file, rendered by a script, committed

- **Decision.** `js/content.js` holds both languages. `tools/build.js` renders the
  pages, and the output is committed. CI fails if it is out of date.
- **Why.** Each language needs its own URL, title and preview, and hand-kept
  copies drift. Committing the output keeps the deploy free of a build.
- **Consequence.** Scripts and styles are addressed by content hash (`?v=`), with
  an import map for the modules, so they can be cached for a year.

## D13. The assistant retrieves; it does not generate

- **Decision.** A keyword search over the CV answers inside the browser. What is
  not in the CV is said so. The job matcher lists technologies by real level and
  gives no percentage.
- **Why.** A recruiter must be able to trust every line. It also keeps job posts
  private: they never leave the page. Dictation is the exception, because some
  browsers transcribe on their provider's servers, and the page says so.

## D14. Motion on the cover ends within five seconds

- **Decision.** The fireflies float in and stay lit. There is no switch, and
  `prefers-reduced-motion` shows them already in place.
- **Why.** WCAG 2.2.2 asks for a way to stop motion longer than five seconds.
  Until December 2026 they never stopped, and "Lights off" was that way.

## D15. Production is Cloudflare Workers

- **Decision.** `anaizaguirre.com` is a custom domain of the Cloudflare Worker
  `ana-izaguirre`, which publishes on every push to `main`.
- **Only one copy.** GitHub Pages published a second one until spec 031. It served
  the whole repository, and its tests gated that copy, not production.
- **Cost accepted.** Cloudflare does not wait for the tests. They run on each
  pull request, which has to be green before merging, and again on `main`.
