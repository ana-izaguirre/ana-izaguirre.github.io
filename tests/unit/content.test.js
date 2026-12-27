// The content is one file in two languages: neither may fall behind.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { CHIPS, JOBS, LINKS, PROJECTS, TERMS, UI } from '../../js/content.js';

test('both languages define the same texts, with none empty', () => {
  assert.deepEqual(Object.keys(UI.es).sort(), Object.keys(UI.en).sort());
  for (const lang of ['es', 'en']) for (const [key, value] of Object.entries(UI[lang])) assert.ok(value.length > 0 || typeof value === 'object', `${lang}.${key}`);
});

test('every job and project tells the same story in both languages', () => {
  for (const job of JOBS) assert.equal(job.es[1].length, job.en[1].length, job.id);
  for (const p of PROJECTS) assert.deepEqual(Object.keys(p.es), Object.keys(p.en), p.id);
  for (const chip of CHIPS) assert.ok(chip.es && chip.en, chip.k);
});

test('nothing claims an expired certification', () => {
  assert.doesNotMatch(JSON.stringify([UI, JOBS, PROJECTS]), /certifi|certiprof/i);
});

test('the CVs offered for download exist', () => {
  for (const file of Object.values(LINKS.cv)) assert.ok(existsSync('.' + file), file);
});

test('each technology has one level', () => {
  const names = TERMS.map(([, name]) => name);
  assert.equal(new Set(names).size, names.length);
});

test('no page or CV claims what the projects do not offer', () => {
  // LatinoMigra's forum exists in its code but is not linked, so nobody can use it.
  for (const file of ['index.html', 'en/index.html', 'tools/cv/es.html', 'tools/cv/en.html']) assert.doesNotMatch(readFileSync(file, 'utf8'), /\b(foros?|forums?)\b/i, file);
});

test('pages and CVs agree on who she is and how she can work', () => {
  for (const [file, ...facts] of [
    ['index.html', /Full Stack Engineer[,|\s]+Backend &amp; AI/, /autorización para trabajar en España/, /B2\+/, /resencial en Zaragoza, híbrido o remoto/],
    ['en/index.html', /Full Stack Engineer[,|\s]+Backend &amp; AI/, /authorized to work in Spain/, /B2\+/, /[Oo]n site in Zaragoza, hybrid or remote/],
    ['tools/cv/es.html', /Full Stack Engineer[,|\s]+Backend &amp; AI/, /autorización para trabajar en España/, /B2\+/, /presencial en Zaragoza, híbrido o remoto/],
    ['tools/cv/en.html', /Full Stack Engineer[,|\s]+Backend &amp; AI/, /authorized to work in Spain/, /B2\+/, /on site in Zaragoza, hybrid or remote/],
  ]) for (const fact of facts) assert.match(readFileSync(file, 'utf8'), fact, file);
});

test('hybrid or remote is never said without on site', () => {
  for (const file of ['index.html', 'en/index.html', 'js/content.js', 'tools/cv/es.html', 'tools/cv/en.html']) {
    const text = readFileSync(file, 'utf8');
    const found = [...text.matchAll(/h[ií]brido|hybrid/gi)];
    assert.ok(found.length > 0, file);
    for (const { index } of found) {
      const before = text.slice(Math.max(0, index - 60), index);
      assert.match(before, /presencial|on site/i, `${file}: …${before}${text.slice(index, index + 20)}`);
    }
  }
});

test('both pages say who measures the visits', () => {
  for (const [lang, file] of [['es', 'index.html'], ['en', 'en/index.html']]) {
    const page = readFileSync(file, 'utf8');
    assert.ok(page.includes(UI[lang].analytics), file);
    assert.match(page, /cloudflare\.com\/[^"]*privacypolicy/, file);
  }
});

test('no text is defined and never used', () => {
  const code = ['tools/build.js', 'js/answer.js', 'js/chat.js', 'js/voice.js'].map((file) => readFileSync(file, 'utf8')).join('\n');
  const built = /^(t_|fit_|tab_)/; // keys put together from a name
  for (const key of Object.keys(UI.es)) if (!built.test(key) && key !== 'thesis') assert.match(code, new RegExp(`\\bt\\.${key}\\b|'${key}'`), key);
});

test('the CVs name React in the jobs where the page does', () => {
  const jobs = JOBS.filter((job) => job.tags.includes('React'));
  assert.deepEqual(jobs.map((job) => job.id), ['autofi', 'laureate']);
  for (const file of ['tools/cv/es.html', 'tools/cv/en.html']) for (const job of jobs) {
    const entry = readFileSync(file, 'utf8').split('<div class="r">').find((part) => part.includes(`, ${job.co}</h3>`));
    assert.match(entry, /React/, `${file} ${job.id}`);
  }
});
