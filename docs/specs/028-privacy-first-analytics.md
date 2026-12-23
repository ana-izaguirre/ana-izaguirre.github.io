# 028 — Privacy-first analytics

**Status:** on, with Cloudflare's automatic setup (changed by spec 031).

## Purpose

Know whether people reach the site, from where, which language they read and how
fast it is for them, without following anyone.

## Data collected

By Cloudflare's script, once per page load, according to
[its documentation](https://developers.cloudflare.com/speed/observatory/rum-beacon/):

- Page address (query strings are not logged) and the page the visitor came from.
- Load timings, memory use and Core Web Vitals (LCP, INP, CLS).
- An identifier for that page load, not for the visitor.
- Country, browser, operating system and device type, as shown in the dashboard.

Cloudflare receives the IP address with the request, as any server does. It says
it discards it at the nearest data center.

## Data not collected

Cookies or anything stored in the browser; fingerprints; names, emails or form
inputs; questions to the assistant; pasted job posts; clicks, CV downloads or
copied emails; recordings or heatmaps.

## Architecture

Cloudflare adds its script to the pages when it serves `anaizaguirre.com`. The
repository has no token and no snippet. The footer says who measures, in both
languages.

This spec first chose a snippet in the pages, so the repository would show it.
Automatic setup was already measuring, and both together would load two scripts.

## Configuration

Cloudflare dashboard → Web Analytics → the site list → Manage site. Check there
whether visitors from the EU are excluded: if they are, Spain is not counted.

## Verification

1. Open `/` and `/en/` without an ad blocker. In the network panel, the script
   appears once and `/cdn-cgi/rum` answers 204 or 200.
2. The visit shows up in Web Analytics. Only this proves that measuring works.

## Privacy considerations

This is engineering judgement, not legal advice.

- **Cookie notice.** Spain's rule is article 22.2 of the LSSI, from article 5(3)
  of the ePrivacy Directive. It is about storing or *reading* information on the
  device, not only cookies. This script stores nothing, but it reads timings and
  sends them. The EDPB's
  [Guidelines 2/2023](https://www.edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf)
  read "access" broadly, and leave exemptions to be judged case by case. The
  AEPD exempts some audience measurement
  [under conditions](https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf).
  So "no cookies" does not settle the question by itself. No banner is added;
  that choice is Ana's to confirm.
- **Information.** An IP address can be personal data, and Cloudflare may process
  it outside the EU. The footer therefore says who measures and what happens to
  the address. A full privacy page is not included.
- **Processor.** Check that Cloudflare's data processing terms cover the account.
- **EU visitors.** Cloudflare's option to exclude them lowers these risks, but it
  hides the visits from Spain.

## Rollback

Choose Disable in Manage site, then remove the footer sentence in
`tools/build.js` and publish.
