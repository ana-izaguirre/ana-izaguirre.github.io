// Theme and lights. Both are applied before the first paint by the inline
// script in <head>; here they only change and get remembered.
import { $, $$ } from './dom.js';

const root = document.documentElement;

function remember(key, value) {
  try { localStorage.setItem(key, value); } catch { /* private mode: the choice lasts for this page */ }
}

function showTheme() {
  for (const button of $$('[data-act=theme]')) button.setAttribute('aria-pressed', root.dataset.theme !== 'light');
}

function changeTheme() {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  $('meta[name=theme-color]').content = root.dataset.theme === 'light' ? '#F5F2FB' : '#16122B';
  remember('theme', root.dataset.theme);
  showTheme();
}

/** The whole page fades at once: one colour at a time, it flickers. */
function toggleTheme() {
  if (document.startViewTransition && matchMedia('(prefers-reduced-motion: no-preference)').matches) document.startViewTransition(changeTheme);
  else changeTheme();
}

function showLights() {
  for (const button of $$('[data-act=lights]')) $('span', button).textContent = root.dataset.lights === 'off' ? button.dataset.on : button.dataset.off;
}

function toggleLights() {
  root.dataset.lights = root.dataset.lights === 'off' ? 'on' : 'off';
  remember('lights', root.dataset.lights);
  showLights();
}

export function initPreferences() {
  for (const button of $$('[data-act=theme]')) button.addEventListener('click', toggleTheme);
  for (const button of $$('[data-act=lights]')) button.addEventListener('click', toggleLights);
  showLights();
  showTheme();
}
