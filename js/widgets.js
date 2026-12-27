// The small interactive pieces: copy email, download the CV, signposts
// and the title that greets when the tab goes to the background.
import { $, $$, copyText, el, toast } from './dom.js';

async function copyEmail(button) {
  const { mail, done, fail } = button.dataset;
  toast(await copyText(mail, button) ? done : fail);
}

/**
 * Fetches the file before saying it arrived: a plain link cannot tell. Without
 * this script, or with a modified click, the link downloads by itself.
 */
async function downloadCv(event) {
  const link = event.currentTarget;
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  if (link.ariaBusy === 'true') return; // one download per press
  link.ariaBusy = 'true';
  const { busy, done, fail } = link.dataset;
  toast(busy);
  try {
    const response = await fetch(link.href);
    if (!response.ok) throw new Error(String(response.status));
    const url = URL.createObjectURL(await response.blob());
    el('a', { href: url, download: link.pathname.slice(1) }).click();
    setTimeout(URL.revokeObjectURL, 60_000, url);
    toast(done);
  } catch { toast(fail); }
  link.ariaBusy = null;
}

function initSigns() {
  const box = $('.signs');
  const show = (visible) => {
    $('#tip').hidden = !visible;
    for (const sign of $$('.sign')) sign.setAttribute('aria-expanded', visible);
  };
  for (const sign of $$('.sign')) {
    sign.addEventListener('click', () => show(true));
    sign.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') show(true); });
  }
  box.addEventListener('pointerleave', () => show(false));
  document.addEventListener('click', (event) => { if (!box.contains(event.target)) show(false); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') show(false); });
}

function initTitle() {
  const { title } = document;
  document.addEventListener('visibilitychange', () => {
    document.title = document.hidden ? document.documentElement.dataset.away : title;
  });
}

export function initWidgets() {
  for (const button of $$('[data-act=copy]')) button.addEventListener('click', () => copyEmail(button));
  for (const link of $$('a[download]')) link.addEventListener('click', downloadCv);
  initSigns();
  initTitle();
}
