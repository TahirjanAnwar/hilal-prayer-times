// Everything that is remembered between visits, for both pages.
import { STYLES } from './scene.js';

export const DROPS = 1000; // clear drops for one glass
// What a day of istighfar can earn. The count starts again every day.
export const MEDALS = [
  { id: 'bronze', name: 'tbBronze', at: 25000 },
  { id: 'silver', name: 'tbSilver', at: 50000 },
  { id: 'gold', name: 'tbGold', at: 75000 },
  { id: 'diamond', name: 'tbDiamond', at: 100000 },
];
export const medalOf = (n) => MEDALS.filter((m) => n >= m.at).pop();
const KEY = 'hilalTasbih';

export const s = {
  page: 'beads', sound: true,
  mode: 'prayer', round: 0, n: 0, beads: 'jade', // the tasbih
  drops: 0, glasses: 0, // istighfar: drops in this glass, glasses made clear so far
  days: {}, // istighfar said on each day: { '2026-12-30': 1234 }
  read: false, // say the istighfar aloud with every drop
};

// A day is a day on this device's clock: the day of the person who counts, also when the
// prayer times are shown for another city.
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const saidOn = (key) => s.days[key] || 0;
export const saidInAll = () => Object.values(s.days).reduce((a, b) => a + b, 0);

const whole = (v, max = Infinity) => Number.isInteger(v) && v >= 0 && v <= max;
try {
  const old = JSON.parse(localStorage.getItem(KEY)) || {};
  if (old.page === 'glass') s.page = 'glass';
  if (old.sound === false) s.sound = false;
  if (old.mode === 'free') s.mode = 'free';
  if (whole(old.round, s.mode === 'free' ? Infinity : 3)) s.round = old.round;
  if (whole(old.n, 32)) s.n = old.n;
  if (STYLES[old.beads]) s.beads = old.beads;
  if (whole(old.drops, DROPS)) s.drops = old.drops;
  if (whole(old.glasses)) s.glasses = old.glasses;
  if (old.read === true) s.read = true;
  for (const [key, n] of Object.entries(old.days || {})) if (/^\d{4}-\d\d-\d\d$/.test(key) && whole(n) && n > 0) s.days[key] = n;
} catch { /* first start, or storage is blocked */ }

export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* kept for this visit only */ } };
export const $ = (id) => document.getElementById(id);
export const vibrate = (touch, pattern) => { if (touch && navigator.vibrate && navigator.userActivation?.hasBeenActive) navigator.vibrate(pattern); };
// Without 3D on a device the number, the record and the buttons still work.
export function orPlain(make, box) {
  try { return make(); } catch (e) {
    console.warn('Tasbih: this device cannot draw the 3D picture, the counter works without it.', e);
    box.classList.add('flat');
    return new Proxy({}, { get: (_, k) => (k === 'moving' ? false : () => {}) });
  }
}
export const bump = (el) => { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); };
