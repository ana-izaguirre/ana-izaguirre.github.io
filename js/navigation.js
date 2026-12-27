// Where the visitor is: the current section in the menus, "back to top", and
// the language link, which keeps the section when it changes page.
import { $, $$ } from './dom.js';

const SECTIONS = ['top', 'exp', 'proj', 'skills', 'about', 'contact'];

function mark(current) {
  for (const link of $$('.links a, .dock a, .drawer > a')) {
    if (link.hash === '#' + current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  for (const link of $$('[data-lang]')) link.hash = current === 'top' ? '' : current;
}

/** A link to a job opens it: a closed accordion would look like a dead link. */
function openTarget() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches('details')) target.open = true;
}

export function initNavigation() {
  const visible = new Set();
  const spy = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) visible[isIntersecting ? 'add' : 'delete'](target.id);
    const current = SECTIONS.findLast((id) => visible.has(id));
    if (current) mark(current);
  }, { rootMargin: '-35% 0px -60% 0px' });
  for (const id of SECTIONS) spy.observe(document.getElementById(id));

  new IntersectionObserver(([cover]) => {
    $('.up').hidden = cover.isIntersecting;
    document.body.classList.toggle('at-cover', cover.isIntersecting); // the name is already there, large
  }, { rootMargin: '-120px 0px 0px' })
    .observe($('#top'));

  addEventListener('hashchange', openTarget);
  openTarget();
}
