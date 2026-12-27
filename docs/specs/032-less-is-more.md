# 032 — Less on the page

**Status:** done.

## Problem

Ana's manual test on a phone: too much text, the same facts repeated, the theme
seemed not to change, no way back to the top, and an assistant without a clear use.

The theme did change, but Chrome's automatic dark mode on Android repainted the
light theme in dark grey. The switch was also hidden in the menu, next to a light
bulb that looked like it and only turned the fireflies off.

## Scope

- Removed from the page: technical cases, the row of personal facts, the team
  block, skill tabs, badges, status dots, introductions to sections, filters in
  the assistant, and the long footer.
- Each fact once per page. The 30-second summary repeats on purpose: it stands alone.
- Icons, each with a name, for LinkedIn, GitHub, the CV, copy and project links.
- Phones: theme in the header, assistant in the bottom bar instead of floating over
  the text, and back to top.
- Light theme: `color-scheme: only light`, tested with automatic dark mode on.
- Assistant: a job post is recognised when pasted. The answer names the companies
  where each technology was used, what is missing, years, English, place and
  permit, and can be copied. The technical cases stay as its source.
- SEO: the `h1` holds name and role, titles use the words people search for, and the
  structured data has the occupation.

## Out of scope

Palette, portrait, CVs, professional facts.

## Risks

An icon says less than a word. Each one has an accessible name, and a tooltip with
a mouse or keyboard. The main action keeps its text.

## Acceptance

No text defined and unused. Main action on the first screen at 360×640. A light
pixel under Android's automatic dark mode. axe, coverage and Lighthouse as before.

## Later, from Ana

The slogan and the Honduras and Zaragoza signposts are gone: name and role lead the
page. PostgreSQL (Allergan) and MySQL (Intel) are professional experience, on the
pages, in both CVs and in the assistant.

The title is now Full Stack Engineer, Backend & AI, everywhere. The previous one,
Software Engineer, Backend & AI, hid the frontend work at Intel, AutoFi and Laureate.
