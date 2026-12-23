// Renders index.html, en/index.html, 404.html and sitemap.xml from js/content.js.
// The output is committed: the site is served as is, with no build on deploy.
//   npm run build          write the files
//   npm run build:check    fail if they are out of date (CI runs this)
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { CASES, JOBS, LINKS, PROJECTS, SKILLS, UI } from '../js/content.js';
import { TOKEN, beacon } from './analytics.js';

const SITE = 'https://anaizaguirre.com';
/** Shown in the footer only when analytics is on. */
const PRIVACY = 'https://www.cloudflare.com/privacypolicy/';
const PATH = { es: '/', en: '/en/' };
const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Content hash: a changed file gets a new address, so it can be cached for a year. */
const versioned = (file) => `/${file}?v=${createHash('sha256').update(read(file)).digest('hex').slice(0, 10)}`;

const line = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${[d].flat().map((p) => `<path d="${p}"/>`).join('')}</svg>`;
const brand = (d) => `<svg class="solid" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const ICON = {
  right: line('M5 12h14M13 6l6 6-6 6'), down: line('M12 5v14M6 13l6 6 6-6'), up: line('M12 19V5M6 11l6-6 6 6'), file: line('M12 4v11M7 11l5 5 5-5M5 20h14'),
  close: line('M6 6l12 12M18 6L6 18'), menu: line('M4 7h16M4 12h16M4 17h16'), heart: line('M12 20S4 14.500 4 9a4 4 0 0 1 8-1.500A4 4 0 0 1 20 9c0 5.500-8 11-8 11z'),
  chat: line('M4 5h16v11H11l-5 4v-4H4zM8.500 10.500h.01M12 10.500h.01M15.500 10.500h.01'), bolt: line('M13 2.500L5 13.500h6l-1 8 8-11h-6z'),
  pin: line(['M12 21s-7-6.500-7-11.500a7 7 0 0 1 14 0C19 14.500 12 21 12 21z', 'M12 7.500a2 2 0 1 0 0 4a2 2 0 1 0 0-4z']),
  bulb: line('M9 18h6M10 21h4M8.500 15A6.500 6.500 0 1 1 15.500 15c-.6.500-.9 1.200-.9 2H9.400c0-.8-.3-1.500-.9-2z'),
  sun: line(['M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z', 'M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400']),
  home: line('M4 11l8-7 8 7M6.500 9.500V20h11V9.500'), exp: line('M4 8h16v11H4zM9 8V5h6v3M4 13h16'), proj: line('M8 7l-5 5 5 5M16 7l5 5-5 5'), skills: line('M12 3l9 5-9 5-9-5zM3 13l9 5 9-5'), mail: line('M3 6h18v12H3zM3 7l9 7 9-7'),
  bin: line('M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5'), mic: line('M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3'),
  check: line('M5 12.500l4.500 4.500L19 7.500'), ring: line('M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z'), cap: line('M3 9l9-4 9 4-9 4zM7 11v5c3 2 7 2 10 0v-5'), loop: line('M20 12a8 8 0 1 1-2.500-5.800M20 4v4h-4'),
  half: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z"/><path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor"/></svg>',
  github: brand('M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'),
  linkedin: brand('M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'),
};

const external = (href, body, cls = '') => `<a${cls && ` class="${cls}"`} href="${href}" target="_blank" rel="noopener noreferrer">${body}</a>`;
const tags = (list) => `<ul class="tags">${list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;

/** Fireflies: x%, y%, sparse and around the portrait, never behind the text. */
const FLIES = [[54, 24], [58, 46], [61, 13], [56, 70], [66, 20], [88, 15], [92, 36], [89, 55], [96, 66], [60, 86], [81, 8], [97, 86], [63, 58], [94, 24]];
const flies = FLIES.map(([x, y], i) => `<i${i % 4 === 1 ? ' class="tail"' : ''} style="left:${x}%;top:${y}%;--x:${(i % 2 ? -1 : 1) * (26 + i * 2)}px;--y:${-28 - i * 2}px;--d:${9 + (i % 5) * 2}s;--w:${3 + (i % 4)}s;--s:${(0.6 + (i % 3) * 0.35).toFixed(2)}"></i>`).join('');

/** Runs before the first paint: theme, lights and the old ?lang=en links. */
const BOOT = `(function(d){d.className='js';function g(k){try{return localStorage.getItem(k)}catch(e){}}var t=g('theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');if(t==='light'){d.dataset.theme='light';document.querySelector('meta[name=theme-color]').content='#F5F2FB'}if(g('lights')==='off')d.dataset.lights='off';if(d.lang==='es'&&/[?&]lang=en/.test(location.search))location.replace('/en/'+location.hash)})(document.documentElement)`;

const MODULES = readdirSync(new URL('../js/', import.meta.url)).filter((f) => f.endsWith('.js')).sort();
const importMap = JSON.stringify({ imports: Object.fromEntries(MODULES.map((f) => [`/js/${f}`, versioned(`js/${f}`)])) });

function head(lang, t, title, extra) {
  return `<!doctype html>
<html lang="${lang}" data-theme="dark" data-away="${esc(t.away)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${extra}
<meta name="theme-color" content="#16122B">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script>${BOOT}</script>
<link rel="preload" href="/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/nunito-2.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${versioned('styles.css')}">`;
}

function meta(lang, t) {
  const url = SITE + PATH[lang];
  const image = `${SITE}/og-${lang}.png`;
  const person = {
    '@type': 'Person', '@id': `${SITE}/#ana`, name: 'Ana Izaguirre', jobTitle: t.job, description: t.desc, url: SITE + '/', image: `${SITE}/img/ana-840.webp`, email: 'mailto:' + LINKS.mail,
    sameAs: [LINKS.in, LINKS.gh], address: { '@type': 'PostalAddress', addressLocality: 'Zaragoza', addressCountry: 'ES' }, knowsLanguage: ['es', 'en', 'pt'],
    knowsAbout: ['Node.js', 'TypeScript', 'GraphQL', 'AWS', 'React', 'Event-driven architecture', 'Observability'],
    alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Universidade da Coruña' }, { '@type': 'CollegeOrUniversity', name: 'Universidad Nacional Autónoma de Honduras' }],
  };
  // ProfilePage is the type Google documents for a page about one person.
  const site = { '@type': 'WebSite', '@id': `${SITE}/#site`, url: SITE + '/', name: 'Ana Izaguirre', inLanguage: ['es', 'en'] };
  const profile = { '@type': 'ProfilePage', url, name: t.title, inLanguage: lang, isPartOf: { '@id': site['@id'] }, mainEntity: person };
  return `<meta name="description" content="${esc(t.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es" href="${SITE}/">
<link rel="alternate" hreflang="en" href="${SITE}/en/">
<link rel="alternate" hreflang="x-default" href="${SITE}/">
<meta property="og:type" content="profile">
<meta property="og:locale" content="${lang === 'es' ? 'es_ES' : 'en_US'}">
<meta property="og:site_name" content="Ana Izaguirre">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.og_alt)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [profile, site] })}</script>
<script type="importmap">${importMap}</script>`;
}

function job(j, lang, t) {
  const [impact, rows] = j[lang];
  const cell = (k, v) => `<div><dt>${t[k]}</dt><dd>${esc(v)}</dd></div>`;
  return `<details id="${j.id}"><summary><span class="yr">${j.y}</span><div><h3>${esc(j.co)}</h3><p class="role">${j.role}</p><p class="imp">${esc(impact)}</p></div><span class="plus" aria-hidden="true"></span></summary>
<div class="open">${rows.map(([c, d, r]) => `<dl class="cdr">${cell('ctx', c)}${cell('dec', d)}${cell('res', r)}</dl>`).join('')}${tags(j.tags)}</div></details>`;
}

function caseStudy(c, lang, t) {
  const [title, parts] = c[lang];
  return `<details id="${c.id}"><summary><span class="yr">${c.project}</span><div><h4>${esc(title)}</h4></div><span class="plus" aria-hidden="true"></span></summary>
<div class="open"><dl class="cdr">${Object.entries(parts).map(([k, v]) => `<div><dt>${t[k]}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div></details>`;
}

function project(p, lang, t) {
  const study = CASES.find((c) => c.project === p.id);
  const c = p[lang];
  const pair = (k, v) => `<dt>${t[k]}</dt><dd>${esc(v)}</dd>`;
  return `<article class="card" id="${p.id}"><header><h3>${p.id}</h3><span class="lab">${t[p.kind ?? 'lab']}</span></header>
<p class="state${/^(Completo|Complete)/.test(c.st) ? ' done' : ''}"><span class="sr">${t.status}: </span>${esc(c.st)}</p>
<dl>${pair('problem', c.p)}${pair('dec', c.d)}${pair('learn', c.l)}</dl><p class="small">${esc(c.ev)}</p>${tags(p.tags)}
<p class="links2">${study ? `<a href="#${study.id}">${t.case_link}<span class="sr"> ${p.id}</span></a>` : ''}${external(p.repo, `${ICON.github}${t.repo}<span class="sr"> ${p.id}</span>`)}${p.demo ? external(p.demo, `${t.demo}<span class="sr"> ${p.id}</span>`) : ''}</p></article>`;
}

function skills(t) {
  const row = (icon, title, body) => `<li>${ICON[icon]}<div><b>${t[title]}</b>${esc(t[body])}</div></li>`;
  const panels = {
    ...Object.fromEntries(Object.entries(SKILLS).map(([k, list]) => [k, tags(list)])),
    ai: `<ul class="scale">${row('check', 'st1', 'st1p')}${row('half', 'st2', 'st2p')}${row('ring', 'st3', 'st3p')}${row('loop', 'daily', 'dailyp')}${row('cap', 'ms', 'msp')}</ul>`,
  };
  const keys = Object.keys(panels);
  return `<div class="tabs" role="tablist" aria-labelledby="h-skills">${keys.map((k, i) => `<button role="tab" id="tab-${k}" aria-controls="p-${k}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${esc(t['tab_' + k])}</button>`).join('')}</div>
${keys.map((k, i) => `<div role="tabpanel" class="panel${i ? '' : ' on'}" id="p-${k}" aria-labelledby="tab-${k}" tabindex="0">${panels[k]}</div>`).join('\n')}`;
}

function page(lang) {
  const t = UI[lang];
  const other = lang === 'es' ? 'en' : 'es';
  const copy = (cls) => `<button class="btn ${cls}" data-act="copy" data-mail="${LINKS.mail}" data-done="${t.copied}" data-fail="${t.copy_fail}" data-label="${t.copy}">${ICON.mail}<span>${t.copy}</span></button>`;
  const cvLink = (cls, body, label = '') => `<a class="btn ${cls}" href="${LINKS.cv[lang]}" download${label && ` aria-label="${label}" data-tip="${label}"`} data-busy="${t.dl_busy}" data-done="${t.dl_done}" data-fail="${t.dl_err}">${body}</a>`;
  const themeData = `data-act="theme" data-dark="${t.theme_dark}" data-light="${t.theme_light}"`;
  const bolt = `${ICON.bolt}<span>${t.tldr}</span>`;
  const closeButton = `<button class="ico" data-close aria-label="${t.close}">${ICON.close}</button>`;
  const nav = [['exp', 'nav_exp'], ['proj', 'nav_proj'], ['about', 'nav_about'], ['contact', 'nav_contact']];
  const link = ([id, key]) => `<a href="#${id}">${t[key]}</a>`;
  const srcset = (type) => [360, 560, 840, 1120].map((w) => `/img/ana-${w}.${type} ${w}w`).join(', ');
  const sizes = '(max-width: 43.75em) clamp(150px, 27svh, 230px), (max-width: 1180px) 45vw, 580px';
  const section = (id, title, lead, body) => `<section class="sec" id="${id}" aria-labelledby="h-${id}"><div class="wrap">\n<h2 id="h-${id}">${title}</h2>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}\n${body}\n</div></section>`;
  /** On paper there are no buttons: the name and addresses are written out. */
  const printed = `<p class="on-paper"><b>Ana Izaguirre</b> ${LINKS.mail} | linkedin.com/in/ana-izaguirre | github.com/ana-izaguirre</p>`;
  const facts = ['role', 'years', 'stack', 'cos', 'ops', 'av', 'lang', 'grow'];

  return `${head(lang, t, t.title, meta(lang, t))}
<link rel="modulepreload" href="${versioned('js/app.js')}">
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header class="bar"><div class="wrap">
<a class="brand" href="#top">Ana Izaguirre</a>
<nav class="links" aria-label="${t.nav_main}">${nav.map(link).join('')}</nav>
<div class="tools">
<button class="ico desk" ${themeData} aria-label="${t.theme}" data-tip="${t.theme}">${ICON.sun}</button>
<a class="ico txt" data-lang href="${PATH[other]}" hreflang="${other}" aria-label="${t.lang}"><span class="l1">${other.toUpperCase()}</span><span class="l2"><b${lang === 'es' ? ' class="on"' : ''}>ES</b> / <b${lang === 'en' ? ' class="on"' : ''}>EN</b></span></a>
${cvLink('cv', `CV${ICON.file}`, t.cv_label)}
<button class="pill desk" data-open="tldr">${bolt}</button>
<button class="ico mob" data-open="menu" aria-label="${t.menu}" data-tip="${t.menu}">${ICON.menu}</button>
</div></div></header>

<main id="main" tabindex="-1">
${printed}
<section class="hero" id="top" aria-labelledby="h1"><div class="flies" aria-hidden="true">${flies}</div><div class="wrap">
<div class="copy">
<p class="eyebrow">${esc(t.eyebrow)}</p>
<h1 id="h1"><span class="u">${t.h1a}</span> <span>${t.h1b}</span> <span>${t.h1c}</span></h1>
<p class="sub">${esc(t.sub)}</p>
<ul class="avail"><li>${ICON.pin}<span>${t.av_place}</span></li><li>${ICON.check}<span>${t.av_auth}</span></li><li><i aria-hidden="true"></i><span>${t.av_now}</span></li><li class="mob"><button data-open="tldr">${bolt}</button></li></ul>
<div class="cta"><a class="btn big" href="#contact">${t.talk}${ICON.right}</a><a class="textlink" href="#proj">${t.see_proj}${ICON.down}</a></div>
<div class="signs">${['Honduras', 'Zaragoza'].map((place, i) => `<button class="sign s${i + 1}" aria-expanded="false" aria-controls="tip">${place}${ICON.heart}</button>`).join('')}
<div id="tip" hidden><p>${esc(t.sign_tip)}</p>${external(LINKS.in, t.sign_link)}</div></div>
</div>
<div class="portrait"><span class="halo" aria-hidden="true"></span><picture><source type="image/avif" srcset="${srcset('avif')}" sizes="${sizes}"><img src="/img/ana-560.webp" srcset="${srcset('webp')}" sizes="${sizes}" width="1120" height="1125" fetchpriority="high" alt="${esc(t.portrait)}"></picture></div>
</div><button class="lights" data-on="${t.motion_on}" data-off="${t.motion_off}">${ICON.bulb}<span>${t.motion_off}</span></button></section>

${section('exp', t.exp_h, t.exp_p, `<div id="jobs" class="folds">${JOBS.map((j) => job(j, lang, t)).join('\n')}</div>`)}

${section('proj', t.proj_h, t.proj_p, `<div class="rail">${PROJECTS.map((p) => project(p, lang, t)).join('\n')}</div>
<h3 class="cases">${t.cases_h}</h3><p class="lead">${esc(t.cases_p)}</p>
<div class="folds">${CASES.map((c) => caseStudy(c, lang, t)).join('\n')}</div>`)}

${section('skills', t.sk_h, t.sk_p, skills(t))}

${section('about', t.ab_h, '', `<p class="say">${esc(t.ab_p)}</p>
<ul class="facts">${t.facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
<h3 class="cases">${t.team_h}</h3>
<dl class="cdr team">${t.team.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
<p class="gap">${esc(t.ab_gap)} <a href="#proj">${t.ab_gap_l}</a></p>`)}

${section('contact', t.ct_h, '', `<p class="say">${esc(t.ct_p)}</p>
<p class="mail"><a href="mailto:${LINKS.mail}">${LINKS.mail}</a></p>
<div class="row">${copy('big')}${external(LINKS.in, `${ICON.linkedin}LinkedIn`, 'btn ghost')}${external(LINKS.gh, `${ICON.github}GitHub`, 'btn ghost')}</div>`)}
</main>

<footer><div class="wrap"><span>© 2026 Ana Izaguirre. ${t.foot}${TOKEN && ` ${t.analytics} ${external(PRIVACY, t.analytics_a)}.`}</span><a class="up" href="#top" hidden aria-label="${t.up}" data-tip="${t.up}">${ICON.up}</a></div></footer>
<nav class="dock mob" aria-label="${t.nav_quick}">${[['top', 'home', 'home'], ['exp', 'exp', 'chip_exp'], ['proj', 'proj', 'nav_proj'], ['skills', 'skills', 'chip_skills'], ['contact', 'mail', 'nav_contact']].map(([id, icon, key]) => `<a href="#${id}">${ICON[icon]}<span>${t[key]}</span></a>`).join('')}</nav>
<button class="fab" data-open="chat" aria-haspopup="dialog">${ICON.chat}<span>${t.c_open}</span></button>
<p id="toast" role="status"></p>

<dialog id="menu" class="drawer" aria-labelledby="menu-t"><div class="dh"><h2 id="menu-t">${t.menu_t}</h2>${closeButton}</div>
${[['top', 'home'], nav[0], nav[1], ['skills', 'chip_skills'], nav[2], nav[3]].map(link).join('')}<button data-open="tldr">${t.tldr}</button><button ${themeData}>${t.theme_t}</button></dialog>

<dialog id="tldr" class="modal" aria-labelledby="tldr-t"><div class="dh"><h2 id="tldr-t">${t.tldr}</h2>${closeButton}</div>
${printed}
<dl id="tl">${facts.map((k) => `<dt>${t['t_' + k]}</dt><dd>${esc(t[`t_${k}_v`])}</dd>`).join('')}</dl>
<div class="row">${cvLink('big', t.dl)}${copy('ghost')}</div>
<p class="small">${t.dl_fail} <a href="mailto:${LINKS.mail}">${t.fail_mail}</a> ${t.fail_or} ${external(LINKS.in, 'LinkedIn')}.</p></dialog>

<dialog id="chat" aria-labelledby="chat-t"><div class="dh"><h2 id="chat-t">${t.c_t}</h2><button class="ico" data-act="clear" aria-label="${t.c_clear}" data-tip="${t.c_clear}">${ICON.bin}</button>${closeButton}</div>
<p class="note">${esc(t.c_note)}</p>
<div class="filters" role="group" aria-label="${t.c_filters}">${['all', 'exp', 'proj', 'skills'].map((k, i) => `<button type="button" data-filter="${k}" aria-pressed="${i === 0}">${t['f_' + k]}</button>`).join('')}</div>
<div id="log" role="log" aria-live="polite" tabindex="0" aria-label="${t.c_log}"></div>
<p id="mic-status" class="small" role="status"></p>
<form><button type="button" class="ico" id="mic" aria-pressed="false" aria-label="${t.c_mic}">${ICON.mic}</button><textarea id="q" rows="1" placeholder="${t.c_ph}" aria-label="${t.c_ph}"></textarea><button class="ico send" aria-label="${t.c_send}">${ICON.right}</button></form></dialog>
<script type="module" src="/js/app.js"></script>
${beacon(TOKEN)}</body>
</html>
`;
}

function notFound() {
  const block = (lang) => { const t = UI[lang]; return `<div lang="${lang}"><h${lang === 'es' ? 1 : 2}>${t.nf_t}</h${lang === 'es' ? 1 : 2}><p class="sub">${t.nf_p}</p><p class="cta"><a class="btn big" href="${PATH[lang]}">${t.nf_a}</a></p></div>`; };
  return `${head('es', UI.es, `${UI.es.nf_t} | Ana Izaguirre`, '<meta name="robots" content="noindex">')}
</head>
<body><main class="wrap lost">${block('es')}${block('en')}</main></body>
</html>
`;
}

const alternates = Object.entries(PATH).map(([lang, path]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${SITE}${path}"/>`).join('');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.values(PATH).map((path) => `<url><loc>${SITE}${path}</loc>${alternates}</url>`).join('\n')}
</urlset>
`;

const output = { 'index.html': page('es'), 'en/index.html': page('en'), '404.html': notFound(), 'sitemap.xml': sitemap };
if (process.argv.includes('--check')) {
  const stale = Object.entries(output).filter(([file, text]) => !existsSync(file) || readFileSync(file, 'utf8') !== text).map(([file]) => file);
  if (stale.length) { console.error(`Out of date: ${stale.join(', ')}. Run npm run build.`); process.exit(1); }
  console.log('Pages are up to date.');
} else {
  mkdirSync('en', { recursive: true });
  for (const [file, text] of Object.entries(output)) { writeFileSync(file, text); console.log(`${file}  ${(text.length / 1024).toFixed(1)} KB`); }
}
