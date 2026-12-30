// What the tasbih borrows from the app around it. The page's own scripts are plain scripts:
// these names are theirs (renderer.js and calendar.js), and are used only when called.
/* global state, t, LOCALES, calendarWords, dateText, fabPlace */
export const word = (key, vars) => t(key, vars);

let numbers = null, forLang = '';
export function number(v) {
  const lang = state.settings.language;
  // Uyghur is not known to the browser engine: it gets the English way of writing numbers.
  if (lang !== forLang) { numbers = new Intl.NumberFormat([LOCALES[lang], 'en-GB'], { numberingSystem: 'latn' }); forLang = lang; }
  return numbers.format(v);
}

export const dates = () => calendarWords(); // weekday(0..6), month(y, m), today, weekStart
export const dayText = (key) => { const [y, m, d] = key.split('-').map(Number); return dateText(Date.UTC(y, m - 1, d, 12)); };
export const askAiMoves = () => fabPlace(); // the floating Ask AI button looks for a free place again
