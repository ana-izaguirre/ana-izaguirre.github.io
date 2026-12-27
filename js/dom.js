// Small DOM helpers. Text always goes in as text nodes, never as HTML, so
// nothing a visitor types or pastes can be parsed as markup.
const NS = 'http://www.w3.org/2000/svg';

export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
  node.append(...children.filter((child) => child != null));
  return node;
}

/** A decorative line icon from one path. */
export function icon(d) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(NS, 'path');
  path.setAttribute('d', d);
  svg.append(path);
  return svg;
}

/**
 * One short message, seen and spoken. Emptying it first makes a repeated message
 * speak again. A modal dialog hides everything outside it, so the message goes in.
 */
export function toast(text) {
  const box = $('#toast');
  ($('dialog:modal') ?? document.body).append(box);
  box.textContent = '';
  clearTimeout(box.timer);
  box.timer = setTimeout(() => {
    box.textContent = text;
    box.timer = setTimeout(() => { box.textContent = ''; }, 4000);
  }, 60);
}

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

/** Copies the text and says whether it worked. */
export async function copyText(text, near) {
  try { await navigator.clipboard.writeText(text); return true; } catch { return copyWithSelection(text, near); }
}
