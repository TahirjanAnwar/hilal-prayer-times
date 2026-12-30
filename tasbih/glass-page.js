// Page 2, istighfar: a thousand clear drops for every glass, the glasses kept, and what was
// said on every day.
import { dates, number, word } from './app.js';
import { openRecord, recordOpen } from './calendar.js';
import { createGlassScene } from './glass-scene.js';
import { addTones, award, hideAward, medalDot } from './medals.js';
import { PACE } from './pace.js';
import { done, hush, note, plip, say } from './sound.js';
import { $, bump, dayKey, DROPS, medalOf, orPlain, s, saidInAll, saidOn, save, vibrate } from './store.js';

export function glassPage(changed) {
  const page = $('tbGlass'), voice = $('tbVoice');
  addTones();
  const scene = orPlain(() => createGlassScene($('tbGlassStage'), {
    onLand: () => { if (s.sound) plip(s.read); },
    onLayout: ({ shelf }) => page.style.setProperty('--shelf', shelf + 'px'),
  }), page);
  let ready = 0; // when the next click is taken
  let silent = 0; // when the voice is surely done
  let day = dayKey(); // the day on screen
  let onShelf = s.glasses; // the glass on its way is written down at once, but shown when it arrives

  function show(pop) {
    const full = s.drops >= DROPS;
    page.classList.toggle('done', full);
    $('tbDrops').textContent = number(s.drops);
    $('tbDropsOf').textContent = `/ ${number(DROPS)}`;
    $('tbBar').style.width = (100 * s.drops) / DROPS + '%';
    $('tbDropHint').hidden = s.drops + s.glasses > 0;
    $('tbKept').textContent = word('tbGlasses', { n: number(onShelf) });
    $('tbKept').hidden = onShelf === 0;
    $('tbAll').textContent = number(saidInAll());
    day = dayKey();
    $('tbDayWord').textContent = dates().today;
    $('tbDay').textContent = number(saidOn(day));
    const medal = medalOf(saidOn(day));
    if ($('tbDayMedal').dataset.medal !== (medal?.id || '')) {
      $('tbDayMedal').dataset.medal = medal?.id || '';
      $('tbDayMedal').innerHTML = medal ? medalDot(medal.id) : '';
    }
    if (pop) bump($('tbDrops'));
    save();
  }

  /* read aloud: on or off, and heard at once. Said slowly enough to follow, it takes longer
     than the least time between two drops: it is never cut off by the next one. */
  function speak() {
    if (voice.classList.contains('talking') && performance.now() < silent) return;
    silent = performance.now() + 2500; // should a device never tell that the sound is over
    voice.classList.add('talking');
    say(() => voice.classList.remove('talking'));
  }
  function quiet() { hush(); voice.classList.remove('talking'); }
  voice.setAttribute('aria-pressed', String(s.read));
  voice.addEventListener('click', () => {
    s.read = !s.read;
    voice.setAttribute('aria-pressed', String(s.read));
    if (s.read) speak(); else quiet();
    save();
  });

  $('tbToday').addEventListener('click', openRecord);
  // At midnight the day starts again at 0; the day before stays in the calendar.
  setInterval(() => { if (day !== dayKey()) { hideAward(); show(); changed(); } }, 5000);

  scene.shelf(s.glasses);
  scene.set(s.drops / DROPS, { instant: true });
  show();
  return {
    scene,
    show,
    canUndo: () => s.drops > 0 && saidOn(dayKey()) > 0,
    count(touch) {
      if (s.drops >= DROPS) { bump($('tbNext')); return; } // this glass is clear: first Continue
      const now = performance.now();
      if (now < ready) { scene.tooSoon(); return; }
      ready = now + PACE;
      page.classList.add('wait');
      setTimeout(() => page.classList.remove('wait'), PACE);
      s.drops++;
      const today = dayKey();
      s.days[today] = saidOn(today) + 1;
      scene.drop(s.drops / DROPS);
      const full = s.drops === DROPS;
      vibrate(touch, full ? [20, 70, 20, 70, 40] : 9);
      show(true);
      if (s.read) speak();
      if (full) scene.finish();
      if (award(saidOn(today))) return; // with its own sound
      if (s.sound && full) done(true);
      else if (s.sound && s.drops % 100 === 0) note();
    },
    undo() {
      const today = dayKey();
      if (s.drops === 0 || !saidOn(today) || recordOpen()) return;
      s.drops--;
      if (!--s.days[today]) delete s.days[today];
      hideAward();
      scene.set(s.drops / DROPS);
      show();
    },
    restart() { if (scene.moving) return; s.drops = 0; scene.set(0, { instant: true }); show(); }, // the clear glasses and the calendar stay
    next() {
      if (s.drops < DROPS || scene.moving) return;
      s.glasses++;
      s.drops = 0;
      show();
      changed();
      scene.next(s.glasses, () => { onShelf = s.glasses; show(); });
      if (!scene.moving) { onShelf = s.glasses; show(); } // no 3D: nothing to wait for
    },
    leave() { quiet(); hideAward(); },
    theme: (look) => scene.setTheme(look),
  };
}
