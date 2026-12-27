// What the assistant can say, as pure functions: no DOM, unit-tested in Node.
// It only quotes content.js. There is no model behind it, so it cannot invent.
import { CASES, CHIPS, FACTS, JOBS, LINKS, PROJECTS, SKILLS, TERMS, UI } from './content.js';
import { createIndex, search, tokenize } from './search.js';

export const MAX_OFFER = 6000;
const MAX_QUESTION = 500;
/** Words so common in a question about a CV that they would match everything. */
const GENERIC = /\b(experiencia|experience|sabes?|know|conoces?|trabaj\w*|work\w*|manejas?|proyectos?|projects?|años|years?)(?![\p{L}])/giu;

const goTo = (id) => ({ href: '#' + id, label: 'go' });
const write = { href: 'mailto:' + LINKS.mail, label: 'write' };

/** The CV as passages the search can rank and quote. */
export function passages(lang) {
  const t = UI[lang];
  const docs = [
    ...JOBS.map((job) => {
      const [impact, rows] = job[lang];
      return { to: job.id, title: `${job.co}, ${job.y}`, lines: [impact, ...rows.map((r) => `${r[1]} ${r[2]}`), job.tags.join(', ')] };
    }),
    ...PROJECTS.map((p) => ({ to: p.id, title: `${p.id} (${t[p.kind ?? 'lab']})`, lines: [p[lang].p, p[lang].ev, p[lang].l, p[lang].t, p[lang].st, p.tags.join(', ')] })),
    ...CASES.map((c) => { const [title, parts] = c[lang]; return { to: c.project, title: `${c.project}: ${title}`, lines: Object.values(parts) }; }),
    ...Object.entries(SKILLS).map(([key, list]) => ({ to: 'skills', title: t['tab_' + key], lines: [list.join(', ')] })),
    { to: 'skills', title: t.st2, lines: [t.st2p] },
    { to: 'skills', title: t.daily, lines: [t.dailyp] },
    { to: 'skills', title: t.ms, lines: [t.msp] },
    { to: 'about', title: t.ab_h, lines: [t.ab_p, t.ab_gap] },
    { to: 'about', title: t.edu_t, lines: [t.edu] },
    { to: 'about', title: t.lng_t, lines: [t.lng] },
    { to: 'contact', title: t.ct_h, lines: [t.ct_p] },
    { to: 'cv', title: t.cvd_t, lines: [t.cvd] },
  ];
  // Projects are also typed as one word: LatinoMigra, TrainerFlow.
  const joined = (title) => title.replace(/(\w)-(?=\w)/g, '$1');
  return docs.map((doc, i) => ({ ...doc, id: 'd' + i, section: 'cv', lines: doc.lines.map((text) => ({ text })), text: [doc.title, joined(doc.title), ...doc.lines].join(' ') }));
}

const short = (company) => company.replace(/ \(.*| Data Labs.*| Education$/, '');
/** Where she used a technology: the companies whose job, in either language, names it. */
const jobsWith = (pattern) => JOBS.filter((job) => pattern.test([...job.tags, JSON.stringify([job.es, job.en])].join('\n')));
const companies = (pattern) => jobsWith(pattern).map((job) => short(job.co));

/** What a job post asks for besides technologies. */
const CONDITIONS = {
  english: /ingl[eé]s|\benglish\b/i,
  place: /remot|h[ií]brid|hybrid|presencial|on-?site|in[- ]office/i,
  permit: /permiso de trabajo|\bvisa(do)?\b|work permit|authori[sz]ed to work|right to work|eligible to work|sponsorship/i,
};
const YEARS = /(\d{1,2})\s*\+?\s*(?:años|years|yrs)[^.\n]{0,30}experien|experien[^.\n]{0,30}?(\d{1,2})\s*\+?\s*(?:años|years|yrs)/i;

/** Long, or naming several technologies: a job post, not a question. */
export const looksLikeOffer = (text) => text.length > 240 || TERMS.filter(([pattern]) => pattern.test(text)).length > 3;

/** The assistant for one language. Every answer is { text, blocks?, foot?, link?, keep?, report? }. */
export function createAssistant(lang) {
  const t = UI[lang];
  const docs = passages(lang);
  const index = createIndex(docs);
  const matches = (level, text) => TERMS.filter(([pattern, , l]) => l === level && pattern.test(text));
  const named = (level, text) => matches(level, text).map(([, name, , like]) => (like ? `${name} (${like})` : name));

  const chips = CHIPS.map((chip) => ({ key: chip.k, label: chip[lang], answer: chip.a ? { text: [chip.a[lang]], link: goTo(chip.to) } : { text: [t.fit_ask] } }));

  function ask(question) {
    const text = question.slice(0, MAX_QUESTION);
    const fact = FACTS.find((f) => f.ask.test(text));
    if (fact?.chip) return chips.find((chip) => chip.key === fact.chip).answer;
    if (fact) return { text: [fact[lang]], link: goTo(fact.to) };

    const missing = named('n', text);
    if (missing.length) return { text: [t.absent(missing.join(', '))], link: write };
    const [near] = matches('t', text);
    if (near) return { text: [t.near(near[1], near[3])], link: goTo('skills') };

    const bare = text.replace(GENERIC, ' ');
    const query = tokenize(bare).length ? bare : text;
    const found = search(index, query, { limit: 6, cutoff: 0.3 }).hits;
    // A passage with the word you typed beats one that only has a synonym.
    const typed = found.filter((hit) => hit.matched.length > hit.synonyms.length);
    const hits = (typed.length ? typed : found).filter((hit, i, all) => hit.score >= all[0].score * 0.55).slice(0, 2);
    if (!hits.length) return { text: [t.none], link: write };

    // A list of skills proves nothing: for something used at work, quote the jobs.
    const [solid] = matches('s', text);
    const where = solid ? jobsWith(solid[0]) : [];
    let quoted = hits.map((hit) => { const doc = docs.find((d) => d.id === hit.id); return { ...doc, said: hit.lines.map((n) => doc.lines[n].text).join(' ') }; });
    if (where.length && quoted[0].to === 'skills') quoted = where.slice(0, 2).map((job) => { const doc = docs.find((d) => d.to === job.id); return { ...doc, said: (doc.lines.slice(0, -1).find((line) => solid[0].test(line.text)) ?? doc.lines[0]).text }; });
    const [first] = quoted;
    // Say the level too: having used Java once is not the same as knowing it today.
    const level = ['b', 'p', 'm', 'l'].find((l) => named(l, text).length);
    return {
      text: where.length ? [t.used(where.map((job) => short(job.co)).join(', '))] : [],
      blocks: quoted.map((doc) => [doc.title, doc.said]),
      foot: level && `${named(level, text).join(', ')}: ${t['fit_' + level].toLowerCase()}.`,
      link: first.to === 'cv' ? { href: LINKS.cv[lang], label: 'cvd_a' } : goTo(first.to),
    };
  }

  /** Sorts what a job post asks for by evidence. It counts; it does not judge the fit. */
  function fit(offer) {
    if (offer.length > MAX_OFFER) return { text: [t.fit_long(offer.length.toLocaleString(lang))], keep: true };
    const solid = matches('s', offer).map(([pattern, name]) => {
      const where = companies(pattern);
      return where.length ? `${name}: ${where.slice(0, 3).join(', ')}` : name;
    });
    const groups = ['b', 'p', 'm', 'l', 't', 'n'].map((level) => [level, named(level, offer)]).filter(([, names]) => names.length);
    const years = offer.match(YEARS);
    const conditions = [years && t.cond.years(years[1] ?? years[2]), ...Object.keys(CONDITIONS).map((key) => CONDITIONS[key].test(offer) && t.cond[key])].filter(Boolean);
    const total = groups.reduce((sum, [, names]) => sum + names.length, solid.length);
    if (!total && !conditions.length) return { text: [t.fit_none], link: write, keep: true };
    const text = total ? [t.fit_count(total, solid.length)] : [];
    const blocks = [
      [t.fit_s, solid.join('\n')],
      ...groups.map(([level, names]) => [t['fit_' + level], names.join(', ')]),
      [t.cond_t, conditions.join('\n')],
    ].filter(([, body]) => body);
    const report = [t.rep_t, ...text, ...blocks.map(([title, body]) => `${title}\n${body}`), `${LINKS.mail}\nhttps://anaizaguirre.com${lang === 'en' ? '/en/' : '/'}`].join('\n\n');
    return { text, blocks, foot: t.fit_end, link: write, report };
  }

  return { ask, fit, chips, t };
}
