// The assistant's window: turns answers from answer.js into bubbles and wires
// the form and the voice controls.
import { createAssistant, looksLikeOffer } from './answer.js';
import { $, $$, copyText, el, icon, toast } from './dom.js';
import { createDictation, createReader } from './voice.js';

const SPEAKER = 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11';
const lang = document.documentElement.lang;
const { ask, fit, chips, t } = createAssistant(lang);

const dialog = $('#chat');
const log = $('#log');
const field = $('#q');
const mic = $('#mic');
const status = (text) => { $('#mic-status').textContent = text; };

let matching = false; // waiting for a job post instead of a question
let bubbles = 0;

const reader = createReader(lang, (id) => {
  for (const button of $$('.say-it', log)) {
    const on = button.dataset.id === id;
    button.setAttribute('aria-label', on ? t.c_stop : t.c_listen);
    button.classList.toggle('on', on);
  }
}, () => status(t.tts_no));

const dictation = createDictation(lang, {
  text(value) { field.value = value; field.focus(); },
  state(on) {
    mic.setAttribute('aria-pressed', on);
    mic.setAttribute('aria-label', on ? t.c_mic_stop : t.c_mic);
    if (on) status(`${t.mic_on} ${t.mic_priv}`);
    else if ($('#mic-status').textContent.startsWith(t.mic_on)) status('');
  },
  error: (key) => status(t[key]),
});

function mine(text) {
  const shown = text.length > 400 ? text.slice(0, 400) + '…' : text;
  log.append(el('div', { class: 'msg me', tabindex: 0 }, el('span', { class: 'sr' }, t.c_you), el('p', {}, shown)));
}

function copyButton(report) {
  const button = el('button', { type: 'button', class: 'copy-it' }, t.rep_copy);
  button.addEventListener('click', async () => toast(await copyText(report, button) ? t.rep_done : t.rep_fail));
  return button;
}

function reply({ text, blocks = [], foot, link, report }) {
  const id = String(++bubbles);
  const listen = el('button', { type: 'button', class: 'ico say-it', 'data-id': id, 'aria-label': t.c_listen }, icon(SPEAKER));
  listen.addEventListener('click', () => reader.toggle(id, [...text, ...blocks.flat(), foot].filter(Boolean).join('. ')));
  const bubble = el('div', { class: 'msg' },
    el('span', { class: 'sr' }, t.c_cv),
    ...text.map((line) => el('p', {}, line)),
    ...blocks.map(([title, body]) => el('p', {}, el('b', {}, title), body)),
    foot ? el('p', { class: 'small' }, foot) : null,
    el('div', { class: 'acts' }, report ? copyButton(report) : null, link ? el('a', { href: link.href }, t[link.label]) : null, listen));
  log.append(bubble);
  log.scrollTop = bubble.offsetTop - log.offsetTop - 60; // the question stays in sight
}

function setMatching(on) {
  matching = on;
  field.placeholder = on ? t.c_ph_fit : t.c_ph;
  field.setAttribute('aria-label', field.placeholder);
}

function suggestions() {
  const list = el('div', { class: 'sug', role: 'group', 'aria-label': t.c_sug });
  for (const chip of chips) {
    const button = el('button', { type: 'button' }, chip.label);
    button.addEventListener('click', () => {
      mine(chip.label);
      setMatching(chip.key === 'fit');
      reply(chip.answer);
      field.focus();
    });
    list.append(button);
  }
  log.append(list);
}

function reset() {
  reader.stop();
  dictation.stop();
  status('');
  log.replaceChildren();
  setMatching(false);
  reply({ text: [t.c_hi] });
  suggestions();
  log.scrollTop = 0;
}

function resize() {
  field.style.height = '';
  field.style.height = Math.min(110, field.scrollHeight + 2) + 'px';
}

$('form', dialog).addEventListener('submit', (event) => {
  event.preventDefault();
  const text = field.value.trim();
  if (!text) { status(t.q_empty); field.focus(); return; }
  status('');
  field.value = '';
  resize();
  mine(text);
  const answer = matching || looksLikeOffer(text) ? fit(text) : ask(text);
  reply(answer);
  if (!answer.keep) setMatching(false);
});
field.addEventListener('input', resize);
field.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return;
  event.preventDefault();
  $('form', dialog).requestSubmit();
});
$('[data-act=clear]').addEventListener('click', () => { reset(); field.focus(); });
mic.addEventListener('click', () => { reader.stop(); dictation.toggle(); });
dialog.addEventListener('close', () => { reader.stop(); dictation.stop(); });
reset();

/** On a touch screen the keyboard would cover the suggestions, so it waits for a tap. */
export function startChat() { (matchMedia('(pointer: coarse)').matches ? log : field).focus(); }

/** A job post sent from the page: straight to the comparison. */
export function compare(offer) {
  reset();
  mine(offer);
  reply(fit(offer));
  log.focus();
}
