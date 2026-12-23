# AGENTS.md

Permanent instructions for anyone, human or AI, changing this repository.
How the system works lives in `docs/`; this file holds the rules.

## What this is

Ana Izaguirre's portfolio and CV: a static page per language (`/` and `/en/`),
served as committed, no build on deploy, no runtime dependencies. It has to work as a portfolio and also be
evidence of how she engineers. A shortcut that would embarrass a senior
reviewer reading the source is a bug.

## Non-negotiables

1. **Never invent experience.** Every claim on the page must be backed by the
   CV content in `js/content.js`, by a public repository, or by Ana directly. The
   May 2025 to present gap is a parenting career break and is shown as such.
2. **Lighthouse 100** in all four categories, on mobile and desktop. The CI
   gate enforces floors; anything below 100 locally gets investigated
   before it is merged.
3. **Accessibility.** axe-core reports zero violations, everything works from
   the keyboard, and `prefers-reduced-motion` stops all motion.
4. **Both languages, both themes.** Every visible string exists in Spanish
   and English, and every surface works in light and dark.
5. **No frameworks, no runtime dependencies, no external requests from our
   code.** `package.json` holds test tooling only. The one exception is
   Cloudflare Web Analytics, set in `tools/analytics.js` and off without a
   token (D3, spec 028).
6. **The page stands on its own.** All content is in the HTML; scripts only add
   behaviour. Nothing may shift when they arrive; `tests/layout.spec.js`
   guards this.
7. **Each claim at its real level.** She is a Software Engineer, Backend & AI:
   not a junior, and not a Tech Lead. Jobs, personal projects (PoC / Lab),
   academic work and current learning stay apart. Python and AI are growth, not
   commercial experience. A technology counts as professional only if a job in
   `js/content.js` shows it; a test checks this. No expired certification.
8. **Language of artefacts.**
   - Code comments, commit messages, PRs, specs and docs: English.
   - Spanish only in `README.es.md` and in the Spanish UI copy.
   - Visitor-facing text is bilingual, as in rule 4.

## Workflow

Lightweight spec-driven development:

1. For any change bigger than a fix, write `docs/specs/NNN-short-name.md`
   first: problem, scope, out of scope, risks, acceptance criteria. Keep it
   short.
2. Branch from the latest `origin/main`, one branch and one PR per unit of
   work. Do not stack unrelated changes on a branch that already has a PR.
3. Make atomic conventional commits (`feat(scope): …`, `fix`, `perf`,
   `refactor`, `test`, `docs`, `ci`, `chore`), authored as
   `Ana Izaguirre <ana.cimatamoros@gmail.com>`. No AI attribution trailers.
4. Open a PR and watch CI until it is green. If it fails, find the cause,
   fix it on the same branch and watch again. Merge only when it is green,
   then confirm the deploy succeeded.
5. Update the spec's status, `docs/roadmap.md`, and the READMEs if the change
   made them inaccurate.

## Testing

- `npm test` runs Playwright: what visitors do, layout at nine widths, axe.
- `npm run test:unit` runs Node's built-in test runner over the pure modules
  in `js/`, with no dependencies.
- `npm run coverage` reports V8 coverage of the page's own JavaScript. The gate
  is 100% of code and functions, browser and Node data merged. It is a ratchet: write the test, or delete
  the dead code it exposes; never lower the minimum.
- `npm run lighthouse` runs the Lighthouse gate.
- **A test must prove its own premise.** Break the fix and watch the test
  fail before keeping it. Assert the preconditions you set up, such as an
  intercepted request, a mocked clock or a blocked script.
- Never make a branch depend on machine speed. Drive the clock
  (`page.clock`, a stubbed `performance.now`) instead.
- Timing-sensitive specs live in their own file with `trace: 'off'`, because
  recording a trace forces frames.

## Architecture in one screen

| Piece | Where | Notes |
|---|---|---|
| Every text, both languages, and CV facts | `js/content.js` | the only place to edit copy |
| Page generator | `tools/build.js` | writes `index.html`, `en/index.html`, `404.html`, `sitemap.xml`; never edit those by hand |
| Styles | `styles.css` | tokens, base, components, small screens, motion, print |
| Behaviour | `js/app.js` and small modules | `dialogs`, `navigation`, `preferences`, `widgets` |
| Assistant | `js/chat.js`, `js/voice.js` | loaded the first time it opens |
| Assistant's answers | `js/answer.js`, `js/search.js` | pure, unit-tested in Node (D9) |
| Downloadable CVs | `tools/cv/*.html` → PDFs | `npm run cv`; fails if one passes a page |
| Hosting | `wrangler.jsonc`, `.assetsignore`, `_headers`, `_redirects` | Cloudflare Workers, static assets; a new private folder must go in `.assetsignore` |

## Pitfalls that already happened

- Reads and writes of layout interleaved in a loop force a layout each time.
  Batch the reads first, then the writes.
- A rule later in the file wins: `.sh{display:flex}` beat a screen-only
  `display:none` until it got `!important`.
- `display:revert` in print undoes author styles too; scope with
  `@media screen` instead.
- A deploy that uploads and publishes the Pages artifact in the same job
  races; build and deploy are separate jobs.
- A coverage branch can depend on how fast the CI runner is. Pin both sides
  with a test.
- Playwright scrolls sticky elements "into view" before clicking them, which
  changes the current section. Click those from the page.
- `overflow: hidden` makes an element a scroll container, so every
  `view()` timeline inside it measures against that element, not the page,
  and sits at its end. Use `overflow: clip` to clip without scrolling.
- A registered custom property with `inherits: false` is not seen by its
  own `::before`. Set the counter on the element; draw it in the pseudo.
- Content that fades in on scroll is mid-animation wherever it happens to
  sit, and axe flags semi-transparent text. Check settled pages under
  reduced motion.
- A test that measures or hovers an element must centre it instantly first:
  elements arriving on scroll are shifted until they settle.

## Commands

```bash
python3 -m http.server 8000              # serve locally
npm test                                 # Playwright (needs the server or starts one)
npm run test:unit                        # pure modules, Node only
npm run coverage                         # after npm test
CHROME_PATH=… LH_RUNS=3 npm run lighthouse
npm run build                            # after editing js/, styles.css or tools/build.js
npm run cv                               # reprint both PDFs
npm run og                               # redraw og-es.png and og-en.png after changing the cover
python3 tools/font-fallback.py           # recompute the fallback-font metrics
```
