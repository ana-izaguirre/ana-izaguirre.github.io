// Dictation and reading aloud with the Web Speech API. Both are extras: where
// the browser lacks them, or refuses, the caller gets a reason it can show.
const TAG = { es: 'es-ES', en: 'en-US' };
/** Browser error codes to the message that says what to do about them. */
const REASON = {
  'not-allowed': 'mic_denied', 'service-not-allowed': 'mic_denied', 'language-not-supported': 'mic_lang', 'no-speech': 'mic_quiet', network: 'mic_net',
};

/** One dictation at a time. `on` receives text, state changes and errors. */
export function createDictation(lang, on) {
  let recognition = null;

  function stop() {
    recognition?.abort();
    recognition = null;
    on.state(false);
  }

  function toggle() {
    if (recognition) { recognition.stop(); return; }
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) { on.error('mic_no'); return; }
    try {
      recognition = new Recognition();
      recognition.lang = TAG[lang];
      recognition.onresult = (event) => on.text([...event.results].map((r) => r[0].transcript).join(' '));
      recognition.onerror = ({ error }) => { if (error !== 'aborted') on.error(REASON[error] ?? 'mic_busy'); };
      recognition.onend = () => { recognition = null; on.state(false); };
      recognition.start();
      on.state(true);
    } catch {
      recognition = null;
      on.error('mic_busy');
    }
  }

  return { toggle, stop };
}

/** Reads answers aloud. `changed(id)` says which one is speaking, or null. */
export function createReader(lang, changed, failed) {
  const synth = window.speechSynthesis;
  let current = null;

  function stop() {
    synth?.cancel();
    current = null;
    changed(null);
  }

  function toggle(id, text) {
    const again = current === id;
    stop();
    if (again) return;
    if (!synth) { failed(); return; }
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = TAG[lang];
    const finish = () => { if (current === id) { current = null; changed(null); } };
    speech.onend = finish;
    speech.onerror = ({ error }) => {
      finish();
      if (error !== 'canceled' && error !== 'interrupted') failed();
    };
    current = id;
    changed(id);
    synth.speak(speech);
  }

  return { toggle, stop };
}
