# 028 — Privacy-first analytics

**Status:** built, off. It turns on when the site token is set.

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

- `tools/analytics.js` holds the token and the official manual snippet.
- `tools/build.js` adds it once, last in `<body>`, to `index.html` and
  `en/index.html`. The 404 page has none.
- As a module it is deferred. No file in `js/` knows it exists.
- The script comes from `static.cloudflareinsights.com` and reports to
  `cloudflareinsights.com`.
- With a token, the footer says so in both languages. Without one, it does not.
- The token is public by design. It is not a secret, and no API key is involved.

Rejected: Cloudflare's automatic injection. It needs no code, but nothing in the
repository would show it, and it would add a second script to the page.

## Configuration

1. Cloudflare dashboard → Web Analytics → `anaizaguirre.com` → Manage site.
   Add the site first if it is not listed.
2. Choose **Enable with JS Snippet installation**. This matters: with automatic
   setup on, Cloudflare injects its own copy and the page would load two.
3. Copy the token: the 32 characters after `"token":` in the snippet.
4. Set `TOKEN` in `tools/analytics.js`, run `npm run build`, open a PR.

## Verification

1. `npm run qa`. With a token, the tests expect one script per page.
2. After the deploy, open `/` and `/en/` without an ad blocker. In the network
   panel, `beacon.min.js` appears once and `/cdn-cgi/rum` answers 204 or 200.
3. The visit shows up in Web Analytics within minutes. Only this proves that
   measuring works.
4. Filter the dashboard by Host `anaizaguirre.com`. The copy on github.io,
   previews and test runs load the same page, so they may report too.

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
- **EU visitors.** Cloudflare's option to exclude them lowers these risks, but
  only with automatic setup, and it would hide the visits from Spain.

## Rollback

Set `TOKEN` to `''`, run `npm run build` and deploy: script and footer line go.
At once, without a deploy: choose Disable in Manage site, which stops the data.
