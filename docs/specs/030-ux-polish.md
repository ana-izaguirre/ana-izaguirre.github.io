# 030 — UX, feedback and responsive polish

**Status:** done.

## Problem

On phones the face was below the fold. Downloading the CV gave no sign that it
worked. With the browser's text enlarged the page scrolled sideways, and on a
phone held sideways the bars left little room. The share images still said
"hybrid or remote" without on site.

## Scope

- Cover: years, field and direction in one sentence; on site, authorization and
  availability as facts. On phones: role, face, headline, actions, facts.
- One message system (`toast` in `js/dom.js`), seen and spoken: CV download,
  copied email, theme. The CV is announced only after its file has arrived.
- Names for icon-only controls on hover and on keyboard focus; pressed and busy
  states; a message for an empty question.
- Theme: the system's preference until the visitor chooses.
- Projects: status under the name, link to the technical case. About: how she
  works in a team, from facts already in the CV.
- Widths in `em`, so enlarged text gets the small-screen layout. A layout for
  phones held sideways.
- `npm run og` draws the share images from the cover.

## Out of scope

New sections, palette or typography, professional facts, frameworks, hosting.

## Risks

A script now stands between the CV link and its file. Without the script, or with
a modifier key, it is still a plain link.

## Acceptance

No sideways scroll from 320 px and with the browser's text at 150% and 200%;
every dialog opens there. Face and main action on the first screen at 360×640.
A failed download is never announced as done. axe, coverage and Lighthouse as before.
