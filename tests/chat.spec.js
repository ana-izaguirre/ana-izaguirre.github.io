// The assistant's window, with the speech APIs replaced by stand-ins.
import { test, expect } from './fixtures.js';

const last = (page) => page.locator('.msg:not(.me)').last();
async function openChat(page, path = '/') {
  await page.goto(path);
  await page.locator('.fab').click();
  await expect(page.locator('.sug')).toBeVisible();
}
async function ask(page, text) { await page.locator('#q').fill(text); await page.keyboard.press('Enter'); }

test('answers from the CV, clears and closes', async ({ page }) => {
  await openChat(page);
  await expect(page.locator('#q')).toBeFocused();
  await ask(page, '¿Has usado RabbitMQ?');
  await expect(last(page)).toContainText('AutoFi');
  await page.locator('.acts a').last().click();
  await expect(page.locator('#autofi')).toHaveAttribute('open', '');
  await expect(page.locator('#chat')).toBeVisible();

  const before = await page.locator('.msg').count();
  await ask(page, '   ');
  await expect(page.locator('#mic-status')).toHaveText('Escribe una pregunta primero.');
  await page.locator('#q').fill('una');
  await page.keyboard.press('Shift+Enter');
  await expect(page.locator('#q')).toHaveValue('una\n');
  expect(await page.locator('.msg').count()).toBe(before);

  await page.locator('[data-act=clear]').click();
  await expect(page.locator('.msg')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(page.locator('#chat')).toBeHidden();
  await expect(page.locator('.fab')).toBeFocused();
});

test('typed markup stays text', async ({ page }) => {
  let alerted = false;
  page.on('dialog', (d) => { alerted = true; d.dismiss(); });
  await openChat(page);
  await ask(page, '<img src=x onerror=alert(1)>');
  await expect(page.locator('.me')).toContainText('<img src=x');
  await expect(page.locator('#log img')).toHaveCount(0);
  expect(alerted).toBe(false);
});

test('compares a job post, and asks again when it cannot', async ({ page }) => {
  await openChat(page, '/en/');
  await page.locator('.sug button').first().click();
  await expect(page.locator('#q')).toHaveAttribute('placeholder', 'Paste the job post');
  await ask(page, 'hello');
  await expect(page.locator('#q')).toHaveAttribute('placeholder', 'Paste the job post');
  await ask(page, 'We need Node.js, AWS and Kafka. ' + 'Great team. '.repeat(50));
  await expect(last(page)).toContainText('Not in my CV');
  await expect(page.locator('.me').last()).toContainText('…');
  await expect(page.locator('#q')).toHaveAttribute('placeholder', 'Paste a job post or ask');
  await expect(last(page)).toContainText('AWS: Allergan, Laureate');
  await page.locator('.copy-it').click();
  await expect(page.locator('#toast')).toHaveText('Report copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/^Ana Izaguirre and this role[^]*Not in my CV[^]*anaizaguirre\.com\/en\/$/);
});

test('a pasted job post is recognised without pressing anything first', async ({ page }) => {
  await openChat(page);
  await page.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { value: undefined }); document.execCommand = () => false; });
  await ask(page, 'Backend con 5 años de experiencia en Node.js, TypeScript, AWS y Python. Inglés alto. Híbrido.');
  await expect(last(page)).toContainText('Piden 5 años de experiencia; tengo más de 8.');
  await expect(last(page)).toContainText('Presencial en Zaragoza');
  await page.locator('.copy-it').click();
  await expect(page.locator('#toast')).toContainText('No se pudo copiar');
});

const speech = (page, { recognition = true, synthesis = true, startFails = false } = {}) => page.addInitScript((o) => {
  delete window.SpeechRecognition;
  window.webkitSpeechRecognition = o.recognition ? class {
    constructor() { window.rec = this; }
    start() { if (o.startFails) throw new Error('busy'); }
    stop() { this.onend(); }
    abort() { this.onerror({ error: 'aborted' }); this.onend(); }
  } : undefined;
  Object.defineProperty(window, 'speechSynthesis', { value: o.synthesis ? { cancel() {}, speak(u) { window.said = u; } } : undefined });
  window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
}, { recognition, synthesis, startFails });

test('dictates in the page language and explains errors', async ({ page }) => {
  await speech(page);
  await openChat(page);
  const mic = page.locator('#mic');
  const status = page.locator('#mic-status');
  await mic.click();
  await expect(mic).toHaveAttribute('aria-pressed', 'true');
  await expect(status).toContainText('Escuchando');
  await expect(status).toContainText('proveedor');
  expect(await page.evaluate(() => window.rec.lang)).toBe('es-ES');
  await page.evaluate(() => window.rec.onresult({ results: [[{ transcript: 'hola' }], [{ transcript: 'Ana' }]] }));
  await expect(page.locator('#q')).toHaveValue('hola Ana');
  await mic.click();
  await expect(mic).toHaveAttribute('aria-pressed', 'false');
  await expect(status).toBeEmpty();
  await mic.click();
  await page.evaluate(() => { window.rec.onerror({ error: 'not-allowed' }); window.rec.onend(); });
  await expect(status).toContainText('No hay permiso');
  await mic.click();
  await page.evaluate(() => window.rec.onerror({ error: 'audio-capture' }));
  await expect(status).toContainText('otra aplicación');
  for (const [code, message] of [['language-not-supported', 'en español'], ['no-speech', 'No se oyó'], ['network', 'conexión']]) {
    await page.evaluate((error) => window.rec.onerror({ error }), code);
    await expect(status).toContainText(message);
  }
  await page.keyboard.press('Escape');
  await expect(mic).toHaveAttribute('aria-pressed', 'false');
});

test('says so when dictation is missing or will not start', async ({ page }) => {
  await speech(page, { recognition: false });
  await openChat(page);
  await page.locator('#mic').click();
  await expect(page.locator('#mic-status')).toContainText('no permite dictar');
});

test('says so when the microphone is busy', async ({ page }) => {
  await speech(page, { startFails: true });
  await openChat(page);
  await page.locator('#mic').click();
  await expect(page.locator('#mic-status')).toContainText('otra aplicación');
});

test('reads an answer aloud, and stops', async ({ page }) => {
  await speech(page);
  await openChat(page, '/en/');
  const listen = page.locator('.say-it').first();
  await listen.click();
  await expect(listen).toHaveAttribute('aria-label', 'Stop reading');
  expect(await page.evaluate(() => [window.said.lang, window.said.text.slice(0, 2)])).toEqual(['en-US', 'Pa']);
  await listen.click();
  await expect(listen).toHaveAttribute('aria-label', 'Listen to answer');
  await page.evaluate(() => window.said.onerror({ error: 'canceled' }));
  await expect(page.locator('#mic-status')).toBeEmpty();
  await listen.click();
  await page.evaluate(() => window.said.onend());
  await expect(listen).toHaveAttribute('aria-label', 'Listen to answer');
  await listen.click();
  await page.evaluate(() => window.said.onerror({ error: 'interrupted' }));
  await listen.click();
  await page.evaluate(() => window.said.onerror({ error: 'voice-unavailable' }));
  await expect(page.locator('#mic-status')).toContainText('no voice available');
});

test('says so when the device cannot speak', async ({ page }) => {
  await speech(page, { synthesis: false });
  await openChat(page);
  await page.locator('.say-it').first().click();
  await expect(page.locator('#mic-status')).toContainText('no tiene una voz');
});
