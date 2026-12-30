// The Tasbih tab of Hilal Prayer Times: a tasbih of 33 beads, and an istighfar page where
// every istighfar is a clear drop in a glass of black water.
//
// Bundled with three.js into src/tasbih.js by `npm run tasbih`; change the files here, never
// that one. The page (src/renderer.js) fetches it when the tab is first opened, and calls
//   tasbihOnView(name)  when another tab is opened
//   tasbihOnState()     after a change of settings or language
/* global currentView */
import { askAiMoves } from './app.js';
import { beadsPage } from './beads-page.js';
import { drawRecord, recordOpen } from './calendar.js';
import { glassPage } from './glass-page.js';
import { tick, unlock } from './sound.js';
import { $, s, save } from './store.js';

const root = $('tasbih'), menu = $('tbMenu');
const make = { beads: beadsPage, glass: () => glassPage(refresh) };
const box = { beads: $('tbBeads'), glass: $('tbGlass') };
const pages = {}; // made when first opened
const page = () => pages[s.page];
let on = false; // the Tasbih tab is open

function refresh() { $('tbUndo').disabled = !page() || !page().canUndo(); }

// The colours of the app's look. Dark or light is read from the text colour, so any look works.
function look() {
  const css = getComputedStyle(root), v = (name) => css.getPropertyValue(name).trim();
  const [r, g, b] = (css.color.match(/[\d.]+/g) || [255, 255, 255]).map(Number);
  return { bg1: v('--bg1'), bg2: v('--bg2'), accent: v('--accent'), dark: r * 0.3 + g * 0.59 + b * 0.11 > 140 };
}
new MutationObserver(() => { for (const p of Object.values(pages)) p.theme(look()); })
  .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

// How much room there is, for tasbih.css: a phone's browser or a small window leaves less
// for the picture. Set before the picture is made, and again when the size changes.
function fit() {
  const h = root.clientHeight;
  if (!h) return;
  root.classList.toggle('low', h < 610);
  root.classList.toggle('lowest', h < 490);
}
new ResizeObserver(fit).observe(root);

function open(name) {
  if (name !== s.page && page()) { page().leave(); page().scene.pause(); }
  s.page = name;
  for (const k in box) box[k].hidden = k !== name;
  root.dataset.page = name;
  for (const b of $('tbSwitch').children) b.setAttribute('aria-pressed', String(b.dataset.page === name));
  fit();
  if (!pages[name]) pages[name] = make[name]();
  page().theme(look());
  page().show();
  page().scene.resume();
  page().scene.resize();
  refresh();
  askAiMoves();
}

/* ---------- clicks ---------- */
function count(touch) { unlock(); if (page()) page().count(touch); refresh(); }
function undo() { if (page()) page().undo(); refresh(); }
function openMenu(show) { menu.hidden = !show; $('tbMore').setAttribute('aria-expanded', String(show)); }

// It counts as the button goes down; the click that follows is only used when it came from
// the keyboard or a screen reader.
for (const stage of root.querySelectorAll('.tb-stage')) {
  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    if (!menu.hidden) return openMenu(false);
    count(e.pointerType === 'touch');
  });
  stage.addEventListener('click', (e) => { unlock(); if (e.detail === 0) count(); });
  stage.addEventListener('keydown', (e) => { if (e.repeat && (e.key === ' ' || e.key === 'Enter')) e.preventDefault(); });
}
document.addEventListener('keydown', (e) => {
  if (!on || recordOpen() || document.querySelector('.modal:not([hidden])')) return;
  if (e.key === 'Escape' && !menu.hidden) { openMenu(false); $('tbMore').focus(); }
  if (e.key === 'Backspace' && !e.repeat) undo();
});
root.addEventListener('pointermove', (e) => {
  if (!page() || e.pointerType === 'touch') return;
  const b = root.getBoundingClientRect();
  page().scene.look(((e.clientX - b.left) / b.width) * 2 - 1, ((e.clientY - b.top) / b.height) * 2 - 1);
});
root.addEventListener('pointerleave', () => { if (page()) page().scene.look(0, 0); });

$('tbSwitch').addEventListener('click', (e) => {
  const b = e.target.closest('[data-page]');
  if (b && b.dataset.page !== s.page) { openMenu(false); open(b.dataset.page); }
});
$('tbNext').addEventListener('click', () => { unlock(); if (pages.glass) pages.glass.next(); refresh(); $('tbGlassStage').focus({ preventScroll: true }); });
$('tbUndo').addEventListener('click', undo);

/* ---------- the menu ---------- */
function applyMenu() {
  for (const b of menu.querySelectorAll('[data-set]')) b.setAttribute('aria-pressed', String(s[b.dataset.set] === b.dataset.value));
  $('tbSound').setAttribute('aria-checked', String(s.sound));
}
$('tbMore').addEventListener('click', () => openMenu(menu.hidden));
$('tbRestart').addEventListener('click', () => { if (page()) page().restart(); refresh(); openMenu(false); });
$('tbSound').addEventListener('click', () => { s.sound = !s.sound; applyMenu(); save(); if (s.sound) tick(); });
menu.addEventListener('click', (e) => {
  const b = e.target.closest('[data-set]');
  if (!b) return;
  const { set, value } = b.dataset;
  if (s[set] === value) return;
  s[set] = value;
  if (set === 'beads' && pages.beads) pages.beads.scene.setBeads(value);
  if (set === 'mode' && pages.beads) pages.beads.restart();
  applyMenu();
  refresh();
  save();
});
applyMenu();

/* ---------- called by the app ---------- */
window.tasbihOnView = (name) => {
  const now = name === 'tasbih';
  if (now === on) return;
  on = now;
  if (on) { open(s.page); return; }
  openMenu(false);
  if (page()) { page().leave(); page().scene.pause(); }
};
window.tasbihOnState = () => { if (on) page().show(); drawRecord(); };
document.addEventListener('visibilitychange', () => { if (on) page().scene[document.hidden ? 'pause' : 'resume'](); });
window.tasbihOnView(currentView); // the tab is already open: that is why this was fetched
