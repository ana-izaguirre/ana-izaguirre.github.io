// Native <dialog>s. The menu and the summary are modal, so the browser traps
// focus and gives it back. The assistant is modal only on small screens: on a
// wide one you can read the page while you ask.
import { $, $$ } from './dom.js';

const ROOMY = '(min-width: 43.76em) and (min-height: 30.01em)'; // as in styles.css

function outside(event, dialog) {
  const box = dialog.getBoundingClientRect();
  return event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
}

async function open(id, start = (chat) => chat.startChat()) {
  const dialog = document.getElementById(id);
  if (id === 'chat') {
    // Loaded on first use: most visits never need the assistant's code.
    const chat = await import('./chat.js');
    if (matchMedia(ROOMY).matches) dialog.show(); else dialog.showModal();
    start(chat);
  } else dialog.showModal();
}

export function initDialogs() {
  for (const button of $$('[data-open]')) button.addEventListener('click', () => open(button.dataset.open));
  const offer = $('#match textarea');
  $('#match form').addEventListener('submit', (event) => {
    event.preventDefault();
    open('chat', (chat) => chat.compare(offer.value.trim()));
  });
  $('[data-act=example]').addEventListener('click', (event) => {
    offer.value = event.currentTarget.dataset.text;
    offer.form.requestSubmit();
  });
  for (const dialog of $$('dialog')) {
    dialog.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      const leaves = link && dialog.matches(':modal');
      if (event.target.closest('[data-close]') || leaves || (event.target === dialog && outside(event, dialog))) dialog.close();
    });
  }
  // Escape closes modal dialogs natively; the floating assistant needs help.
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') $('#chat').close(); });
}
