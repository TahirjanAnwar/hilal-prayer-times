/* global api, WISDOM, HIJRI, WX */
// Desktop widget: the next prayer with a countdown, and below it a hadith and a short dua
// that change once a day (or as often as chosen in Settings).
const $ = (id) => document.getElementById(id);
const pad = (n) => String(n).padStart(2, '0');

let state = null;
let times = null;
let shownSlot = null;
let lastHeight = 0;

function renderPrayer() {
  const S = state.strings;
  $('label').textContent = S.nextPrayer;
  const now = Date.now();
  const next = times && [...times.today, ...times.tomorrow].find((e) => e.id !== 'sunrise' && e.time > now);
  if (!next) {
    $('name').textContent = '—';
    $('clock').textContent = '';
    $('count').textContent = '--:--:--';
    return;
  }
  const h12 = state.settings.hour12;
  $('name').textContent = S[next.id];
  $('clock').textContent = new Intl.DateTimeFormat(h12 ? 'en-US' : 'en-GB', {
    timeZone: times.tz, hour: h12 ? 'numeric' : '2-digit', minute: '2-digit', hour12: h12,
  }).format(new Date(next.time));
  const s = Math.max(0, Math.ceil((next.time - now) / 1000));
  $('count').textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
}

// One line with the days until Ramadan, or the day of Ramadan and the days left.
function renderRamadan() {
  if (!times) { $('ram').hidden = true; return; }
  const r = HIJRI.ramadan(times.tz, state.settings.hijriAdjust);
  const S = state.strings;
  $('ram').hidden = false;
  $('ram').textContent = r.inRamadan
    ? S.ramadanDay.replace('{d}', r.day).replace('{n}', r.left)
    : S.ramadanIn.replace('{n}', r.until);
}

// Which hadith and dua to show now. The slot number grows by one every refresh period,
// counted in local time, so "once a day" changes at midnight.
function renderWisdom() {
  const on = state.settings.widgetHadith;
  $('wisdom').hidden = !on;
  if (!on) { shownSlot = null; return; }
  const period = (state.settings.hadithMinutes || 1440) * 60000;
  const slot = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / period);
  const key = `${slot}|${state.settings.language}|${state.family.role}`;
  if (key === shownSlot) return;
  shownSlot = key;

  const L = WISDOM.lang[state.settings.language] || WISDOM.lang.en;
  // On a child's computer only the hadiths chosen for children are shown.
  let pool = WISDOM.hadiths.map((h, i) => ({ ...h, i }));
  if (state.family.role === 'child') pool = pool.filter((h) => h.kids);
  const h = pool[slot % pool.length];
  $('hadith').textContent = L.hadiths[h.i];
  $('hadithSrc').textContent = [h.src.includes('b') ? L.b : null, h.src.includes('m') ? L.m : null].filter(Boolean).join(' · ');

  const d = slot % WISDOM.duas.length;
  showDua(WISDOM.duas[d]);
  $('dua').textContent = L.duas[d];
  $('duaSrc').textContent = WISDOM.duas[d].ref ? `${L.quran} ${WISDOM.duas[d].ref}` : WISDOM.duas[d].src;
}

// ---------- the dua read aloud ----------
// The play button plays the verse from Quran.com (only the part that is the dua) and
// lights up each word, in Arabic and in English letters, while it is being recited.
// Where the dua stands in the recording, and when each word is recited, is Quran data provided
// by Quran Foundation. It is not kept in the app's files: the main program asks the Quran.com
// API for it when Play is pressed (and keeps the answer on this computer for under a week).
const audio = $('duaAudio');
let dua = null; // the dua on show
let parts = null; // its recitation while it plays or is paused: per part { url, from, to, words }
let asked = 0; // counts the requests for a recitation, so that an answer that comes too late is dropped
let waiting = false; // Play was pressed and the recitation has not come yet
let wordEls = []; // per word: [Arabic span, English-letter span]
let partIndex = -1; // which part is loaded, -1 when stopped
let frame = 0;
let noteTimer = null;

// The speed button: slower for reading along, a little faster for who knows the dua. The
// words stay in step because they follow the position in the recording. The choice is kept.
const SPEEDS = [0.5, 0.75, 1, 1.25];
let speed = 1;
try { const saved = Number(localStorage.getItem('duaSpeed')); if (SPEEDS.includes(saved)) speed = saved; } catch { /* no storage: normal speed */ }

function applySpeed() {
  audio.defaultPlaybackRate = speed; // load() goes back to the default rate
  audio.playbackRate = speed;
  $('duaSpeed').textContent = `${speed}×`;
  $('duaSpeed').classList.toggle('changed', speed !== 1);
}

function showDua(d) {
  stopDua();
  dua = d;
  const ar = d.ar.split(' ').map((text) => {
    const s = document.createElement('span');
    s.className = 'w-word';
    s.textContent = text;
    return s;
  });
  $('duaAr').replaceChildren(...ar.flatMap((s, i) => (i ? [' ', s] : [s])));
  const tr = [];
  const row = [];
  d.tr.forEach((piece) => {
    const joinHyphen = piece.endsWith('-');
    const joinPlain = piece.endsWith('+');
    const s = document.createElement('span');
    s.className = 'w-word';
    s.textContent = joinPlain ? piece.slice(0, -1) : piece;
    tr.push(s);
    row.push(s);
    if (!joinHyphen && !joinPlain) row.push(' ');
  });
  $('duaTr').replaceChildren(...row);
  wordEls = ar.map((s, i) => [s, tr[i]]);
  $('duaPlay').hidden = !d.parts;
  $('duaSpeed').hidden = !d.parts;
}

function mark(index) {
  wordEls.forEach((pair, i) => pair.forEach((el) => el && el.classList.toggle('on', i === index)));
}

function setPlaying(on) {
  $('duaPlay').classList.toggle('playing', on);
  $('duaPlay').setAttribute('aria-label', on ? 'Pause' : 'Play');
  cancelAnimationFrame(frame);
  if (on) frame = requestAnimationFrame(follow);
}

function stopDua() {
  asked++; // an answer that is still on its way is not wanted any more
  waiting = false;
  parts = null;
  partIndex = -1;
  audio.pause();
  audio.removeAttribute('src');
  setPlaying(false);
  mark(-1);
}

function startPart(i) {
  const part = parts[i];
  partIndex = i;
  audio.src = part.url;
  audio.volume = state.settings.volume;
  const begin = () => {
    if (partIndex !== i) return;
    audio.currentTime = part.from / 1000;
    audio.play().then(() => setPlaying(true)).catch(() => failDua());
  };
  if (audio.readyState >= 1) begin(); else audio.addEventListener('loadedmetadata', begin, { once: true });
  audio.load();
}

function nextPart() {
  if (partIndex < 0) return; // already stopped
  if (partIndex + 1 < parts.length) startPart(partIndex + 1); else stopDua();
}

// Runs while the recitation plays: finds the word being recited and stops at the end of the dua.
function follow() {
  if (partIndex < 0 || audio.paused) return;
  const part = parts[partIndex];
  const t = audio.currentTime * 1000;
  if (part.to !== null && t >= part.to + 120) { nextPart(); return; }
  // let the last word of a cut clip fade instead of stopping dead
  audio.volume = part.to !== null && t > part.to ? state.settings.volume * Math.max(0, 1 - (t - part.to) / 120) : state.settings.volume;
  const before = parts.slice(0, partIndex).reduce((n, p) => n + p.words.length, 0);
  let at = -1;
  part.words.forEach(([from], n) => { if (t >= from - 40) at = n; });
  mark(at < 0 ? -1 : before + at);
  frame = requestAnimationFrame(follow);
}

function failDua() {
  stopDua();
  $('duaNote').textContent = state.strings.duaOffline;
  $('duaNote').hidden = false;
  clearTimeout(noteTimer);
  noteTimer = setTimeout(() => { $('duaNote').hidden = true; }, 6000);
}

$('duaPlay').addEventListener('click', async () => {
  if (!dua || !dua.parts) return;
  $('duaNote').hidden = true;
  if (waiting) { stopDua(); return; } // pressed again before the recitation came: leave it
  if (partIndex >= 0 && !audio.paused) { audio.pause(); setPlaying(false); return; } // pause: the word stays lit
  if (partIndex >= 0) { audio.play().then(() => setPlaying(true)).catch(() => failDua()); return; } // go on
  const mine = ++asked;
  waiting = true;
  setPlaying(true); // the button shows at once that the press was taken
  let got = null;
  try { got = await api.quranDua(dua.parts); } catch { /* no internet, or the verse has no timings */ }
  if (mine !== asked) return; // stopped, or another dua came, while the answer was on its way
  waiting = false;
  if (!got) { failDua(); return; }
  parts = got;
  startPart(0);
});
$('duaSpeed').addEventListener('click', () => {
  speed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
  try { localStorage.setItem('duaSpeed', String(speed)); } catch { /* not kept */ }
  applySpeed();
});
applySpeed();
audio.addEventListener('ended', nextPart);
audio.addEventListener('error', () => { if (partIndex >= 0) failDua(); });
api.onPrayer(() => stopDua()); // the adhan comes first

function render() {
  if (!state) return;
  renderPrayer();
  WX.show($('wx'), state.weather, state.settings.tempUnit, state.settings.location && state.settings.location.countryCode);
  renderRamadan();
  renderWisdom();
  // The window follows the height of the card, so longer texts are never cut off.
  const h = Math.ceil($('card').getBoundingClientRect().height) + 12;
  if (h !== lastHeight) { lastHeight = h; api.widgetSize(h); }
}

async function load() {
  times = await api.getTimes();
  render();
}

function setState(next) {
  state = next;
  document.documentElement.lang = state.settings.language;
  document.documentElement.dir = state.strings.dir;
  load();
}

$('open').addEventListener('click', () => api.showMain());
api.onState(setState);
(async () => {
  setState(await api.getState());
  setInterval(render, 1000);
  setInterval(load, 60000); // new day, new times
  // Settings changes are pushed to the widget; asking again every few seconds makes sure the
  // language and the other settings can never stay out of step with the app.
  setInterval(async () => {
    const fresh = await api.getState();
    if (JSON.stringify(fresh.settings) !== JSON.stringify(state.settings) || fresh.family.role !== state.family.role || JSON.stringify(fresh.weather) !== JSON.stringify(state.weather)) setState(fresh);
  }, 5000);
})();
