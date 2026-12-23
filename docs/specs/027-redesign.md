# 027 — Redesign

**Status:** done, pending Ana's review.

## Problem

Too much on the page: 2,000 words, a landscape, three floating controls and one
long scroll. English had no URL of its own, and the canonical address pointed at
github.io instead of anaizaguirre.com.

## Scope

- Cover with one promise, availability, two actions and the portrait.
- Journey as accordions: context, decision, result. Projects labelled PoC / Lab.
- 30-second summary for recruiters. Assistant in a window, with a job matcher.
- `/en/` as a real page. Cloudflare Pages files. CVs updated and reprinted.
- On phones, a bottom bar to every section and back to the top.

## Out of scope

Architecture diagrams (tried, removed: they did not read well), analytics code,
generated answers.

## Risks

- Old tests covered removed features. They were rewritten, not loosened: the
  coverage gate stays at 100%.
- The portrait was upscaled from a small original. Replace `img/ana-*` when the
  full-size file turns up.

## Acceptance

Lighthouse 100 in both languages, mobile and desktop; axe clean in both themes;
no overflow from 320 to 1440 px; each CV on one page.
