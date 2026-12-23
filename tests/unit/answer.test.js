// The assistant's promises: it quotes the CV, admits what is not there and
// never inflates a match.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createAssistant, MAX_OFFER } from '../../js/answer.js';

const es = createAssistant('es');
const en = createAssistant('en');
const titles = (answer) => (answer.blocks ?? []).map(([title]) => title);

test('answers quote the job where the technology was used', () => {
  assert.match(titles(es.ask('¿Has usado RabbitMQ?'))[0], /AutoFi/);
  assert.deepEqual(titles(es.ask('¿Has usado SonarQube?')).map((x) => x.split(/[ ,]/)[0]).sort(), ['AutoFi', 'Intel']);
  assert.match(titles(en.ask('What did you do at Intel?'))[0], /Intel/);
  assert.match(es.ask('¿Sabes CUDA?').blocks[0][1], /CUDA/);
});

test('what is not in the CV is said, not guessed', () => {
  assert.match(es.ask('¿Sabes Salesforce?').text[0], /^Salesforce no aparece/);
  assert.match(en.ask('Do you know Terraform and Kafka?').text[0], /Kafka, Terraform isn’t/);
  for (const q of ['¿Cuál es tu salario?', '¿Tienes hijos?', 'xyzzy']) assert.equal(es.ask(q).text[0], es.t.none, q);
});

test('a question made only of generic words still searches', () => {
  assert.ok(es.ask('experiencia').text.length || es.ask('experiencia').blocks.length);
});

test('a filter limits where answers come from', () => {
  assert.match(titles(es.ask('TypeScript', 'proj'))[0], /PoC \/ Lab/);
  assert.equal(es.ask('Datadog', 'proj').text[0], es.t.none);
});

test('asking for the CV links to the file in the right language', () => {
  assert.equal(es.ask('¿Puedo descargar el PDF?').link.href, '/Ana-Izaguirre-CV-ES.pdf');
  assert.equal(en.ask('Can I download the PDF?').link.href, '/Ana-Izaguirre-CV-EN.pdf');
});

test('the matcher sorts technologies by real level', () => {
  const { text, blocks } = es.fit('Node.js, TypeScript, AWS, SonarQube. Java y PHP. Python. C++. Kafka.');
  assert.deepEqual(Object.fromEntries(blocks), {
    [es.t.fit_s]: 'Node.js, TypeScript, AWS, SonarQube', [es.t.fit_b]: 'Java, PHP', [es.t.fit_m]: 'C++', [es.t.fit_l]: 'Python', [es.t.fit_n]: 'Kafka',
  });
  assert.equal(text[0], es.t.fit_mid);
});

test('the verdict follows the share of production experience', () => {
  assert.equal(en.fit('Node.js, GraphQL and React').text[0], en.t.fit_hi);
  assert.equal(en.fit('Java, Spring, Kotlin and AWS').text[0], en.t.fit_lo);
  assert.equal(en.fit('Rust and Ruby').text[0], en.t.fit_lo);
});

test('JavaScript is not Java, and "go to market" is not Go', () => {
  assert.deepEqual(en.fit('JavaScript').blocks, [[en.t.fit_s, 'JavaScript']]);
  assert.equal(en.fit('Own the go to market plan').keep, true);
});

test('an offer that is too long, or has nothing to compare, asks again', () => {
  const long = es.fit('Node.js '.repeat(MAX_OFFER));
  assert.ok(long.keep && /6\.000/.test(long.text[0]));
  assert.match(en.fit('Node.js '.repeat(MAX_OFFER)).text[0], /limit is 6,000/);
  assert.equal(es.fit('hola').text[0], es.t.fit_none);
});

test('the questions recruiters ask most get a direct answer', () => {
  const said = (a, q) => a.ask(q).text[0];
  assert.match(said(es, '¿Dónde vives?'), /Zaragoza/);
  assert.match(said(en, 'Where do you live?'), /Zaragoza/);
  assert.match(said(es, '¿Cuándo puedes empezar?'), /disponible ya/);
  assert.match(said(en, 'When can you start?'), /available now/);
  assert.match(said(es, '¿Cuál es tu email?'), /@gmail\.com/);
  assert.match(said(en, 'How can I contact you?'), /@gmail\.com/);
  assert.match(said(es, '¿Qué bases de datos usas?'), /PostgreSQL/);
});

test('it never inflates Python or certifications', () => {
  assert.match(es.ask('¿Eres senior en Python?').text[0], /aprendiendo.*[Nn]o es experiencia de producción/);
  assert.match(es.ask('¿Tienes la certificación de AWS?').text[0], /ninguna certificación/);
  assert.match(en.ask('Are you AWS certified?').text[0], /no certifications/);
  assert.deepEqual(en.fit('AWS certified engineer').blocks.at(-1), [en.t.fit_n, 'Certificación / Certification']);
});

test('technologies that are not a strength today say so', () => {
  assert.match(es.ask('¿Has usado Java?').foot, /^Java: lo he usado/);
  assert.match(es.ask('¿Has usado CUDA?').foot, /máster/);
  assert.equal(es.ask('¿Has usado Datadog?').foot, undefined);
});
