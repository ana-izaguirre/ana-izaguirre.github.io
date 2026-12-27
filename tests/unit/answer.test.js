// The assistant's promises: it quotes the CV, admits what is not there and
// never inflates a match.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createAssistant, looksLikeOffer, MAX_OFFER } from '../../js/answer.js';
import { CASES, JOBS, PROJECTS, TERMS } from '../../js/content.js';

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
  assert.match(en.ask('Do you know Terraform and Rust?').text[0], /Rust, Terraform isn’t/);
  for (const q of ['¿Tienes hijos?', 'xyzzy']) assert.equal(es.ask(q).text[0], es.t.none, q);
});

test('a question made only of generic words still searches', () => {
  assert.ok(es.ask('experiencia').text.length || es.ask('experiencia').blocks.length);
});

test('asking for the CV links to the file in the right language', () => {
  assert.equal(es.ask('¿Puedo descargar el PDF?').link.href, '/Ana-Izaguirre-CV-ES.pdf');
  assert.equal(en.ask('Can I download the PDF?').link.href, '/Ana-Izaguirre-CV-EN.pdf');
});

test('the matcher sorts technologies by real level', () => {
  const { text, blocks } = es.fit('Node.js, TypeScript, AWS, SonarQube. Java y PHP. PostgreSQL. SQLite. Python. C++. Kafka. Terraform.');
  assert.deepEqual(Object.fromEntries(blocks), {
    [es.t.fit_s]: 'Node.js: Allergan, Intel, AutoFi\nTypeScript: Allergan, Intel, AutoFi\nAWS: Allergan, Laureate\nPostgreSQL: Allergan\nSonarQube: Intel, AutoFi', [es.t.fit_b]: 'Java, PHP', [es.t.fit_m]: 'C++', [es.t.fit_p]: 'SQLite', [es.t.fit_l]: 'Python', [es.t.fit_t]: 'Kafka (RabbitMQ, SNS/SQS)', [es.t.fit_n]: 'Terraform',
  });
  assert.equal(text[0], 'De 12 tecnologías que reconozco, he usado 5 en el trabajo.');
});

test('the matcher counts evidence and never rates the fit', () => {
  assert.equal(en.fit('Rust and Ruby').text[0], 'Of 2 technologies I recognise, I’ve used 0 at work.');
  assert.equal(en.fit('React').text[0], 'Of 1 technology I recognise, I’ve used 1 at work.');
  assert.equal(es.fit('React').text[0], 'De 1 tecnología que reconozco, he usado 1 en el trabajo.');
  for (const a of [es, en]) assert.doesNotMatch(JSON.stringify(a.fit('Node.js, AWS and Rust')), /%|encaje|high fit|low fit/i);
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

test('something similar is offered as similar, not as experience', () => {
  assert.equal(es.ask('¿Has usado Kafka?').text[0], 'Kafka no aparece en mi CV. Lo más parecido que he usado: RabbitMQ, SNS/SQS.');
  assert.match(en.ask('Have you used Azure?').text[0], /isn’t in my CV\. The closest I’ve used: AWS/);
});

test('work authorization and place of work are plain, and never read as pending', () => {
  for (const q of ['¿Tienes permiso de trabajo?', '¿Necesitas visado?', '¿Necesitas patrocinio?']) assert.match(es.ask(q).text[0], /^Tengo autorización para trabajar en España/, q);
  for (const q of ['Do you need sponsorship?', 'Are you authorized to work in Spain?', 'Do you need a visa?']) assert.match(en.ask(q).text[0], /^I’m authorized to work in Spain/, q);
  assert.match(es.ask('¿Puedes trabajar presencial en Zaragoza?').text[0], /presencial en Zaragoza/);
  assert.match(en.ask('Can you work on-site?').text[0], /on site in Zaragoza/);
  assert.match(titles(es.ask('¿Qué guías de visado hay en latino-migra?'))[0], /latino-migra/);
});

test('it presents a software engineer, with AI as growth', () => {
  assert.match(es.ask('¿Eres Tech Lead?').text[0], /Soy ingeniera full stack/);
  assert.match(es.ask('¿Haces frontend?').text[0], /Angular.*React/);
  assert.match(en.ask('Are you full-stack?').text[0], /^Yes, I’m full stack/);
  assert.match(en.ask('Have you been a team manager?').text[0], /not looking for a management role/);
  assert.match(es.ask('¿Tienes experiencia con IA?').text[0], /No tengo experiencia comercial en machine learning/);
  assert.match(en.ask('What is your English level?').text[0], /B2\+/);
  assert.match(en.ask('How many years of experience do you have?').text[0], /More than 8 years/);
  assert.match(es.ask('¿Por qué dejaste Allergan?').text[0], /reducción de plantilla/);
  assert.match(es.ask('¿Sabes SQLite?').foot, /proyectos personales/);
});

test('projects are found however their name is written', () => {
  for (const q of ['LatinoMigra', 'latino-migra', 'latino migra']) assert.match(titles(es.ask(q))[0], /^latino-migra/, q);
  assert.match(titles(en.ask('How do you measure search quality?'))[0], /mcp-docs-search/);
});

test('every technology called professional is shown in a job', () => {
  // The words of the offer matcher against the tags of the jobs, so a level cannot drift from its evidence.
  const evidence = JSON.stringify(JOBS);
  const claimed = en.fit('Node.js TypeScript GraphQL Express Lambda SQS RabbitMQ DynamoDB MongoDB PostgreSQL MySQL React Angular Docker Kubernetes "GitHub Actions" Datadog Jest Cypress SonarQube').blocks[0];
  assert.equal(claimed[0], en.t.fit_s);
  for (const line of claimed[1].split('\n')) {
    assert.match(line, /: \S/, line); // each one names at least one company
    assert.ok(line.split(':')[0].split('/').some((x) => evidence.includes(x)), line);
  }
});

test('a job post also gets an answer on years, English, place and permit', () => {
  const conditions = (a, offer) => a.fit(offer).blocks.find(([title]) => title === a.t.cond_t)?.[1].split('\n');
  assert.deepEqual(conditions(es, 'Node.js. Mínimo 4 años de experiencia. Inglés fluido. Remoto. Permiso de trabajo en vigor.'), [es.t.cond.years('4'), es.t.cond.english, es.t.cond.place, es.t.cond.permit]);
  assert.deepEqual(conditions(en, 'Experience: 10+ years. On-site.'), ['They ask for 10 years of experience; I have more than 8.', en.t.cond.place]);
  assert.equal(conditions(en, 'React'), undefined);
  assert.deepEqual(en.fit('We are hybrid').text, []);
  assert.match(es.fit('React').report, /anaizaguirre\.com\/$/);
});

test('for something used at work it names the companies and quotes the job, not a list of skills', () => {
  const answer = es.ask('¿Has usado PostgreSQL?');
  assert.equal(answer.text[0], 'Sí, en Allergan.');
  assert.match(titles(answer)[0], /^Allergan/);
  assert.equal(answer.link.href, '#allergan');
  assert.equal(es.ask('¿Has usado MySQL?').text[0], 'Sí, en Intel, INFOP.');
  assert.equal(en.ask('Have you used React?').text[0], 'Yes, at AutoFi, Laureate.');
});

test('nothing she has used at work is ever answered as missing', () => {
  for (const [, name, level] of TERMS.filter(([, , l]) => l === 's')) for (const [a, question] of [[es, `¿Has usado ${name}?`], [en, `Have you used ${name}?`]]) {
    const [said] = a.ask(question).text;
    assert.match(said ?? '', /^(Sí|Yes|En el trabajo|At work)/, `${level} ${question}: ${said}`);
  }
});

test('a job post is told from a question', () => {
  assert.ok(looksLikeOffer('Node.js, AWS, React, Docker'));
  assert.ok(looksLikeOffer('Buscamos una persona con ganas. '.repeat(10)));
  assert.ok(!looksLikeOffer('¿Has usado Node.js con AWS?'));
});

test('open questions get a useful answer', () => {
  assert.match(es.ask('Háblame de ti').text[0], /ingeniera full stack/);
  assert.match(en.ask('Why should we hire you?').text[0], /event-driven/);
  assert.match(es.ask('¿Cómo usas la IA?').text[0], /reviso y corrijo/);
  assert.match(en.ask('What are your weaknesses?').text[0], /^Commercial experience with Python/);
  assert.match(es.ask('¿Cómo trabajas en equipo?').text[0], /mentorizado/);
  assert.match(es.ask('¿Cuál es tu salario?').text[0], /no incluye expectativas/);
});

test('each case belongs to a project and tells the same parts in both languages', () => {
  const ids = PROJECTS.map((p) => p.id);
  for (const c of CASES) {
    assert.ok(ids.includes(c.project), c.id);
    assert.deepEqual(Object.keys(c.es[1]), ['ctx', 'role', 'how', 'decs', 'rel', 'res', 'learn']);
    assert.deepEqual(Object.keys(c.es[1]), Object.keys(c.en[1]));
  }
});
