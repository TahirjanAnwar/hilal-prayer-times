// Page 1, the tasbih: which words, which number, and the 33 beads.
import { askAiMoves, number, word } from './app.js';
import { PACE } from './pace.js';
import { BEADS, createScene } from './scene.js';
import { done, tick } from './sound.js';
import { $, bump, orPlain, s, save, vibrate } from './store.js';

// After each prayer: 33, 33 and 33, and one sentence that makes the hundred (Sahih Muslim 597).
const ROUNDS = [
  { ar: 'سُبْحَانَ اللَّهِ', say: 'tbSubhan', n: BEADS },
  { ar: 'الْحَمْدُ لِلَّهِ', say: 'tbHamd', n: BEADS },
  { ar: 'اللَّهُ أَكْبَرُ', say: 'tbAkbar', n: BEADS },
  { ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', say: '', n: 1 },
];

export function beadsPage() {
  const page = $('tbBeads');
  const scene = orPlain(() => createScene($('tbStage'), {
    onLand: ({ soft }) => { if (s.sound) tick({ soft, wood: s.beads === 'olive' }); },
    onLayout: ({ unit, y }) => { page.style.setProperty('--unit', unit + 'px'); page.style.setProperty('--mid', y + 'px'); },
  }), page);

  const goal = () => (s.mode === 'free' ? BEADS : ROUNDS[s.round].n);
  // The last sentence is the hundredth: it is counted on the long bead, with all the others done.
  const onString = () => (goal() === 1 ? BEADS : s.n);
  const all = () => s.round * BEADS + s.n;
  let turning = 0; // set while a finished round is on show, before the next one starts
  let shown = ''; // the words on screen
  let ready = 0; // when the next click is taken

  function show(pop) {
    const r = ROUNDS[s.round], free = s.mode === 'free', last = !free && r.n === 1;
    page.classList.toggle('free', free);
    page.classList.toggle('last', last);
    $('tbArabic').textContent = free ? '' : r.ar;
    $('tbSay').textContent = free || !r.say ? '' : word(r.say);
    $('tbDone').textContent = number(last || free ? all() : s.n);
    $('tbOf').textContent = last ? '/ 100' : free ? '' : `/ ${r.n}`;
    $('tbHint').hidden = all() > 0;
    [...$('tbRounds').children].forEach((d, i) => { d.className = i < s.round ? 'full' : i === s.round ? 'now' : ''; });
    if (pop) bump($('tbDone'));
    save();
    const words = $('tbArabic').textContent;
    if (words !== shown) { shown = words; askAiMoves(); }
  }
  function stop() { clearTimeout(turning); turning = 0; }
  function nextRound() {
    stop();
    s.n = 0;
    s.round = s.mode === 'free' ? s.round + 1 : (s.round + 1) % ROUNDS.length;
    scene.setCount(onString());
    show();
  }

  scene.setBeads(s.beads);
  scene.setCount(onString(), { instant: true });
  show();
  return {
    scene,
    show,
    canUndo: () => all() > 0,
    count(touch) {
      const now = performance.now();
      if (now < ready) return;
      ready = now + PACE;
      if (turning) nextRound();
      s.n++;
      if (goal() > 1) scene.setCount(s.n);
      vibrate(touch, s.n === goal() ? [18, 60, 30] : 9);
      show(true);
      if (s.n < goal()) return;
      const end = s.mode === 'prayer' && goal() === 1;
      scene.celebrate();
      if (s.sound) done(end);
      turning = setTimeout(nextRound, end ? 3200 : 1500);
    },
    undo() {
      if (all() === 0) return;
      stop();
      if (s.n > 0) s.n--;
      else { s.round--; s.n = goal() - 1; }
      scene.setCount(onString());
      show();
    },
    restart() { stop(); s.round = s.n = 0; scene.setCount(0); show(); },
    leave() { if (turning) nextRound(); },
    theme: (look) => scene.setDark(look.dark),
  };
}
