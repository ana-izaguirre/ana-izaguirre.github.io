// Theme and lights. Both are applied before the first paint by the inline
// script in <head>; here they only change and get remembered.
import { $, $$, toast } from './dom.js';

const root = document.documentElement;

function remember(key, value) {
  try { localStorage.setItem(key, value); } catch { /* private mode: the choice lasts for this page */ }
}

function toggleTheme(event) {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  $('meta[name=theme-color]').content = root.dataset.theme === 'light' ? '#F5F2FB' : '#16122B';
  remember('theme', root.dataset.theme);
  toast(event.currentTarget.dataset[root.dataset.theme]);
}

function showLights() {
  const button = $('.lights');
  $('span', button).textContent = root.dataset.lights === 'off' ? button.dataset.on : button.dataset.off;
}

function toggleLights() {
  root.dataset.lights = root.dataset.lights === 'off' ? 'on' : 'off';
  remember('lights', root.dataset.lights);
  showLights();
}

export function initPreferences() {
  for (const button of $$('[data-act=theme]')) button.addEventListener('click', toggleTheme);
  $('.lights').addEventListener('click', toggleLights);
  showLights();
}
