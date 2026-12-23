// The content is one file in two languages: neither may fall behind.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CHIPS, JOBS, LINKS, PROJECTS, TERMS, UI } from '../../js/content.js';

test('both languages define the same texts, with none empty', () => {
  assert.deepEqual(Object.keys(UI.es).sort(), Object.keys(UI.en).sort());
  for (const lang of ['es', 'en']) for (const [key, value] of Object.entries(UI[lang])) assert.ok(value.length > 0, `${lang}.${key}`);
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
