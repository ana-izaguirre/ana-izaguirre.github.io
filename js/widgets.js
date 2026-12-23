// The small interactive pieces: copy email, download the CV, skill tabs,
// signposts and the title that greets when the tab goes to the background.
import { $, $$, el, toast } from './dom.js';

/** Fallback for browsers or frames where the async clipboard is not allowed. */
function copyWithSelection(text, near) {
  const field = el('textarea', { class: 'sr' });
  field.value = text;
  near.after(field);
  field.select();
  let copied = false;
  try { copied = document.execCommand('copy'); } catch { /* reported as not copied */ }
  field.remove();
  near.focus();
  return copied;
}

async function copyEmail(button) {
  const { mail, done, fail, label } = button.dataset;
  let copied = true;
  try { await navigator.clipboard.writeText(mail); } catch { copied = copyWithSelection(mail, button); }
  const text = $('span', button);
  text.textContent = copied ? done : mail; // not copied: at least leave it in sight
  toast(copied ? done : fail);
  clearTimeout(button.timer);
  button.timer = setTimeout(() => { text.textContent = label; }, 2200);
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

function initTabs() {
  const tabs = $$('[role=tab]');
  const pick = (chosen) => {
    for (const tab of tabs) {
      const on = tab === chosen;
      tab.setAttribute('aria-selected', on);
      tab.tabIndex = on ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).classList.toggle('on', on);
    }
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => pick(tab));
    tab.addEventListener('keydown', (event) => {
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const tabNext = tabs.at(next % tabs.length);
      pick(tabNext);
      tabNext.focus();
    });
  });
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
  initTabs();
  initSigns();
  initTitle();
}
