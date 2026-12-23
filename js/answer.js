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
      return { section: 'exp', to: job.id, title: `${job.co}, ${job.y}`, lines: [impact, ...rows.map((r) => `${r[1]} ${r[2]}`), job.tags.join(', ')] };
    }),
    ...PROJECTS.map((p) => ({ section: 'proj', to: p.id, title: `${p.id} (${t[p.kind ?? 'lab']})`, lines: [`${p[lang].p} ${p[lang].d}`, p[lang].l, p[lang].t, p[lang].st, p.tags.join(', ')] })),
    ...CASES.map((c) => { const [title, parts] = c[lang]; return { section: 'proj', to: c.id, title: `${c.project}: ${title}`, lines: Object.values(parts) }; }),
    ...Object.entries(SKILLS).map(([key, list]) => ({ section: 'skills', to: 'skills', title: t['tab_' + key], lines: [list.join(', ')] })),
    { section: 'skills', to: 'skills', title: t.st2, lines: [t.st2p] },
    { section: 'skills', to: 'skills', title: t.daily, lines: [t.dailyp] },
    { section: 'skills', to: 'skills', title: t.ms, lines: [t.msp] },
    { section: 'about', to: 'about', title: t.ab_h, lines: [t.ab_p, t.ab_gap] },
    { section: 'about', to: 'about', title: t.edu_t, lines: [t.edu] },
    { section: 'about', to: 'about', title: t.lng_t, lines: [t.lng] },
    { section: 'about', to: 'contact', title: t.ct_h, lines: [t.ct_p] },
    { section: 'about', to: 'cv', title: t.cvd_t, lines: [t.cvd] },
  ];
  // Projects are also typed as one word: LatinoMigra, TrainerFlow.
  const joined = (title) => title.replace(/(\w)-(?=\w)/g, '$1');
  return docs.map((doc, i) => ({ ...doc, id: 'd' + i, lines: doc.lines.map((text) => ({ text })), text: [doc.title, joined(doc.title), ...doc.lines].join(' ') }));
}

/** The assistant for one language. Every answer is { text, blocks?, foot?, link?, keep? }. */
export function createAssistant(lang) {
  const t = UI[lang];
  const docs = passages(lang);
  const index = createIndex(docs);
  const matches = (level, text) => TERMS.filter(([pattern, , l]) => l === level && pattern.test(text));
  const named = (level, text) => matches(level, text).map(([, name, , like]) => (like ? `${name} (${like})` : name));

  function ask(question, filter = 'all') {
    const text = question.slice(0, MAX_QUESTION);
    const fact = filter === 'all' && FACTS.find((f) => f.ask.test(text));
    if (fact) return { text: [fact[lang]], link: goTo(fact.to) };

    const missing = named('n', text);
    if (missing.length) return { text: [t.absent(missing.join(', '))], link: write };
    const [near] = matches('t', text);
    if (near) return { text: [t.near(near[1], near[3])], link: goTo('skills') };

    const bare = text.replace(GENERIC, ' ');
    const query = tokenize(bare).length ? bare : text;
    const found = search(index, query, { limit: 6, cutoff: 0.3, sections: filter === 'all' ? undefined : [filter] }).hits;
    // A passage with the word you typed beats one that only has a synonym.
    const typed = found.filter((hit) => hit.matched.length > hit.synonyms.length);
    const hits = (typed.length ? typed : found).filter((hit, i, all) => hit.score >= all[0].score * 0.55).slice(0, 2);
    if (!hits.length) return filter === 'all' ? { text: [t.none], link: write } : { text: [t.none_here] };

    const quoted = hits.map((hit) => docs.find((doc) => doc.id === hit.id));
    const [first] = quoted;
    // Say the level too: having used Java once is not the same as knowing it today.
    const level = ['b', 'p', 'm', 'l'].find((l) => named(l, text).length);
    return {
      text: [],
      blocks: quoted.map((doc, i) => [doc.title, hits[i].lines.map((n) => doc.lines[n].text).join(' ')]),
      foot: level && `${named(level, text).join(', ')}: ${t['fit_' + level].toLowerCase()}.`,
      link: first.to === 'cv' ? { href: LINKS.cv[lang], label: 'cvd_a' } : goTo(first.to),
    };
  }

  /** Sorts a job post's technologies by evidence. It counts; it does not judge the fit. */
  function fit(offer) {
    if (offer.length > MAX_OFFER) return { text: [t.fit_long(offer.length.toLocaleString(lang))], keep: true };
    const groups = ['s', 'b', 'p', 'm', 'l', 't', 'n'].map((level) => [level, named(level, offer)]).filter(([, names]) => names.length);
    if (!groups.length) return { text: [t.fit_none], link: write, keep: true };
    const total = groups.reduce((sum, [, names]) => sum + names.length, 0);
    return { text: [t.fit_count(total, named('s', offer).length)], blocks: groups.map(([level, names]) => [t['fit_' + level], names.join(', ')]), foot: t.fit_end, link: write };
  }

  const chips = CHIPS.map((chip) => ({ key: chip.k, label: chip[lang], answer: chip.a ? { text: [chip.a[lang]], link: goTo(chip.to) } : { text: [t.fit_ask] } }));
  return { ask, fit, chips, t };
}
