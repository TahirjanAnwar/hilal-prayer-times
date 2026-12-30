/* global api, HIJRI, WX, calendarOnTimes, tasbihOnView, tasbihOnState */
const $ = (id) => document.getElementById(id);

const METHOD_NAMES = {
  MuslimWorldLeague: 'Muslim World League',
  Turkey: 'Diyanet (Türkiye)',
  Egyptian: 'Egyptian General Authority',
  Karachi: 'University of Karachi',
  UmmAlQura: 'Umm al-Qura (Makkah)',
  Dubai: 'Dubai',
  MoonsightingCommittee: 'Moonsighting Committee',
  NorthAmerica: 'ISNA (North America)',
  Kuwait: 'Kuwait',
  Qatar: 'Qatar',
  Singapore: 'Singapore / Malaysia / Indonesia',
  Tehran: 'Tehran',
};
const LOCALES = { en: 'en-GB', nl: 'nl-NL', ug: 'ug', tr: 'tr-TR', de: 'de-DE', no: 'nb-NO', fr: 'fr-FR', ja: 'ja-JP',
  ar: 'ar', ur: 'ur-PK', hi: 'hi-IN', id: 'id-ID', ru: 'ru-RU', uz: 'uz-UZ', es: 'es-ES', it: 'it-IT', pt: 'pt-BR', ko: 'ko-KR', fi: 'fi-FI', sv: 'sv-SE' };
const BELL_SVG = '<svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/><path class="slash" d="M4 4l16 16"/></svg>';

// Where the sun is at each prayer: a small sky with the sun on its way from sunrise (right)
// over noon to sunset (left), and the moon under the horizon for Isha.
const SKY = '<path class="sky" d="M10 24A22 15 0 0 1 54 24"/><path class="sky" d="M5 24H59"/>';
function sunIcon(cx, cy, half) {
  let rays = '';
  for (let a = 0; a < 360; a += 45) {
    if (half && (a === 0 || a === 180 || a < 180)) continue; // only the rays above the horizon
    const rad = (a * Math.PI) / 180;
    const p = (d) => `${(cx + Math.cos(rad) * d).toFixed(1)} ${(cy + Math.sin(rad) * d).toFixed(1)}`;
    rays += `M${p(6.2)}L${p(8.6)}`;
  }
  const disc = half ? `<path class="sun" d="M${cx - 4} ${cy}A4 4 0 0 1 ${cx + 4} ${cy}z"/>` : `<circle class="sun" cx="${cx}" cy="${cy}" r="4"/>`;
  return `${disc}<path class="ray" d="${rays}"/>`;
}
const PRAYER_ICONS = {
  fajr: SKY + sunIcon(54, 24, true),
  dhuhr: SKY + sunIcon(32, 9, false),
  juma: SKY + sunIcon(32, 9, false),
  asr: SKY + sunIcon(16.5, 13.5, false),
  maghrib: SKY + sunIcon(10, 24, true),
  isha: SKY + '<path class="moon" d="M15 27.5A5 5 0 1 0 19.6 34.3 4.3 4.3 0 0 1 15 27.5z"/>',
};
const THEME_ICONS = {
  auto: '<circle cx="12" cy="12" r="8"/><path class="fill" d="M12 4a8 8 0 0 1 0 16z"/>',
  system: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
  day: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  night: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  relaxed: '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-14 14zM5 19l8-8"/>',
  emerald: '<path d="M6.5 4h11L21.5 9 12 20 2.5 9zM2.5 9h19"/>',
  glassDark: '<rect class="dim" x="4" y="4" width="16" height="16" rx="4"/><path d="M8 13l5-5M11 16l5-5"/>',
  glassLight: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 13l5-5M11 16l5-5"/>',
};
const THEME_KEYS = { auto: 'themeAuto', system: 'themeSystem', day: 'themeDay', night: 'themeNight', relaxed: 'themeRelaxed', emerald: 'themeEmerald', glassDark: 'themeGlassDark', glassLight: 'themeGlassLight' };
const THEME_CYCLE = ['auto', 'day', 'night', 'relaxed', 'emerald', 'glassDark', 'glassLight'];

let state = null;
let S = {};
let times = null;
let locating = false;

// ---------- helpers ----------
const t = (key, vars) => {
  let s = S[key] ?? key;
  if (vars) for (const k in vars) s = s.replace(`{${k}}`, vars[k]);
  return s;
};
const pad = (n) => String(n).padStart(2, '0');

function fmtClock(ms) {
  const h12 = state.settings.hour12;
  return new Intl.DateTimeFormat(h12 ? 'en-US' : 'en-GB', {
    timeZone: times.tz, hour: h12 ? 'numeric' : '2-digit', minute: '2-digit', hour12: h12,
  }).format(new Date(ms));
}
function fmtHM(ms) {
  const m = Math.floor(Math.abs(ms) / 60000);
  return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
}
function fmtHMS(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
}
const UG_DAYS = ['يەكشەنبە', 'دۈشەنبە', 'سەيشەنبە', 'چارشەنبە', 'پەيشەنبە', 'جۈمە', 'شەنبە'];
const UG_HIJRI = ['مۇھەررەم', 'سەپەر', 'رەبىئۇلئەۋۋەل', 'رەبىئۇلئاخىر', 'جۇمادىيەلئەۋۋەل', 'جۇمادىيەلئاخىر',
  'رەجەب', 'شەئبان', 'رامىزان', 'شەۋۋال', 'زۇلقەئدە', 'زۇلھەججە'];
const UZ_MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
const UZ_DAYS = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'];
const UZ_DAYS_LONG = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
const UZ_HIJRI = ['Muharram', 'Safar', 'Robiʼ ul-avval', 'Robiʼ ul-oxir', 'Jumad ul-avval', 'Jumad ul-oxir',
  'Rajab', 'Shaʼbon', 'Ramazon', 'Shavvol', 'Zul-qaʼda', 'Zul-hijja'];

// A day's date in full, and its Islamic date. `ms` is the noon (UTC) of that calendar day;
// for the Islamic date the correction from Settings has already been added to it.
// The browser engine has no Uyghur and no Uzbek date names, so those are built here.
const dateFmts = {};
function dateFmt(lang, hijri) {
  const key = lang + (hijri ? '-h' : '-g');
  if (!dateFmts[key]) {
    const opts = { timeZone: 'UTC', numberingSystem: 'latn', day: 'numeric', month: 'long', year: 'numeric' };
    if (hijri) opts.calendar = 'islamic-umalqura'; else opts.weekday = 'long';
    dateFmts[key] = new Intl.DateTimeFormat(LOCALES[lang] || 'en-GB', opts);
  }
  return dateFmts[key];
}
function dateText(ms) {
  const lang = state.settings.language;
  const d = new Date(ms);
  try {
    if (lang === 'ug') return `${d.getUTCFullYear()}-يىلى ${d.getUTCMonth() + 1}-ئاينىڭ ${d.getUTCDate()}-كۈنى، ${UG_DAYS[d.getUTCDay()]}`;
    if (lang === 'uz') return `${UZ_DAYS_LONG[d.getUTCDay()]}, ${d.getUTCDate()}-${UZ_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
    return dateFmt(lang, false).format(d);
  } catch { return ''; }
}
function hijriText(ms) {
  const lang = state.settings.language;
  try {
    if (lang === 'ug' || lang === 'uz') {
      const h = HIJRI.at(ms);
      if (lang === 'ug') return `ھىجرىيە ${h.year}-يىلى ${UG_HIJRI[h.month - 1]} ${h.day}`;
      return `Hijriy ${h.year}-yil, ${h.day}-${UZ_HIJRI[h.month - 1].toLowerCase()}`;
    }
    return dateFmt(lang, true).format(new Date(ms));
  } catch { return ''; }
}
// Today's date at the place the times are for; the Islamic date with the correction from Settings.
function fmtDate(hijri) {
  return hijri ? hijriText(HIJRI.noon(times.tz, state.settings.hijriAdjust)) : dateText(HIJRI.noon(times.tz));
}

// ---------- language ----------
function applyStrings() {
  S = state.strings;
  document.documentElement.lang = state.settings.language;
  document.documentElement.dir = S.dir;
  document.title = S.appName;
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  // Buttons without a word on them: their name for a screen reader, and as a hint where the page asks for one.
  document.querySelectorAll('[data-i18n-label]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nLabel));
    if (el.hasAttribute('title')) el.title = t(el.dataset.i18nLabel);
  });
}

// ---------- colours ----------
// Day, Night or Relaxed. "Automatic" is Day from sunrise until Maghrib and Night after it;
// "Same as the computer" follows the light/dark setting of Windows or macOS.
function applyTheme() {
  const mode = state.settings.theme;
  let theme = mode;
  if (mode === 'auto' || mode === 'system') {
    const now = Date.now();
    const at = (id) => { const e = times && times.today.find((x) => x.id === id); return e ? e.time : null; };
    if (mode === 'auto' && at('sunrise') && at('maghrib')) theme = now >= at('sunrise') && now < at('maghrib') ? 'day' : 'night';
    else theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'day' : 'night';
  }
  if (document.documentElement.dataset.theme !== theme) document.documentElement.dataset.theme = theme;
  // In a see-through window the desktop is the backdrop, and the page shows its own window buttons.
  // The window never has a title bar (rounded corners): the page shows its own window buttons.
  const frameless = !!state.seeThrough;
  const seeThrough = frameless && theme.startsWith('glass');
  document.documentElement.classList.toggle('frameless', frameless);
  document.documentElement.classList.toggle('see-through', seeThrough);
  $('winBtns').hidden = !frameless;
  if (!glassDragging) setGlass(state.settings.glass);
  const btn = $('themeBtn');
  if (btn.dataset.mode !== mode + S.dir + state.settings.language) {
    btn.dataset.mode = mode + S.dir + state.settings.language;
    btn.innerHTML = `<svg viewBox="0 0 24 24">${THEME_ICONS[mode] || THEME_ICONS.auto}</svg>`;
    btn.title = `${t('theme')}: ${t(THEME_KEYS[mode] || 'themeAuto')}`;
  }
}
// How see-through the glass panes are: 0 is solid, 100 is clear.
let glassDragging = false;
function setGlass(pct) {
  document.documentElement.style.setProperty('--glass-t', String(pct / 100));
  $('glassPct').textContent = `${pct}%`;
}
$('glass').addEventListener('input', (e) => { glassDragging = true; setGlass(Number(e.target.value)); });
$('glass').addEventListener('change', async (e) => { await save({ glass: Number(e.target.value) }); glassDragging = false; });

$('winMin').addEventListener('click', () => api.winMin());
$('winClose').addEventListener('click', () => api.winClose());

$('themeBtn').addEventListener('click', () => {
  const next = THEME_CYCLE[(THEME_CYCLE.indexOf(state.settings.theme) + 1) % THEME_CYCLE.length];
  save({ theme: next });
});
window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => { if (state) applyTheme(); });

function renderRamadan() {
  if (!times) { $('ramadan').hidden = true; return; }
  const r = HIJRI.ramadan(times.tz, state.settings.hijriAdjust);
  $('ramadan').hidden = false;
  $('ramadan').classList.toggle('on', r.inRamadan);
  $('ramadanText').textContent = r.inRamadan ? t('ramadanDay', { d: r.day, n: r.left }) : t('ramadanIn', { n: r.until });
  $('ramadan').title = t('islamicDays');
  if (!$('daysModal').hidden) renderDays();
}

// The Islamic days list: opened from the Ramadan line. Dates and "in 82 days" are written
// by the computer's own language data, so they follow the chosen language.
const DAYS_OWN = {
  ug: {
    rel: (n) => (n === 0 ? 'بۈگۈن' : n === 1 ? 'ئەتە' : `${n} كۈندىن كېيىن`),
    date: (d) => `${d.getUTCFullYear()}-يىلى ${d.getUTCMonth() + 1}-ئاينىڭ ${d.getUTCDate()}-كۈنى، ${UG_DAYS[d.getUTCDay()]}`,
  },
  uz: {
    rel: (n) => (n === 0 ? 'bugun' : n === 1 ? 'ertaga' : `${n} kundan keyin`),
    date: (d) => `${UZ_DAYS[d.getUTCDay()]}, ${d.getUTCDate()}-${UZ_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`,
  },
};
function renderDays() {
  if (!times) return;
  const locale = LOCALES[state.settings.language] || 'en-GB';
  const date = new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const rel = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  const own = DAYS_OWN[state.settings.language]; // languages the app has no date data for
  $('daysList').replaceChildren(...HIJRI.upcoming(times.tz, state.settings.hijriAdjust).map((ev) => {
    const row = document.createElement('div');
    row.className = ev.days === 0 ? 'day-row today' : 'day-row';
    const name = document.createElement('div');
    name.className = 'day-name';
    name.textContent = t(ev.id);
    const when = document.createElement('div');
    when.className = 'day-when';
    const inDays = document.createElement('span');
    inDays.textContent = own ? own.rel(ev.days) : rel.format(ev.days, 'day');
    const on = document.createElement('small');
    const d = new Date(ev.ms);
    on.textContent = own ? own.date(d) : date.format(d);
    when.append(inDays, on);
    row.append(name, when);
    return row;
  }));
}
$('ramadan').addEventListener('click', () => { renderDays(); $('daysModal').hidden = false; $('daysClose').focus(); });
$('daysClose').addEventListener('click', () => { $('daysModal').hidden = true; });
$('daysModal').addEventListener('click', (e) => { if (e.target === $('daysModal')) $('daysModal').hidden = true; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('daysModal').hidden = true; });

// ---------- prayer times view ----------
function locationText() {
  const loc = state.settings.location;
  if (!loc) return locating ? t('locating') : t('noLocation');
  return [loc.city, loc.country].filter(Boolean).join(', ');
}

async function loadTimes() {
  times = await api.getTimes();
  renderTimes();
  calendarOnTimes();
  fabPlace();
}

function renderTimes() {
  $('locLabel').textContent = locationText();
  WX.show($('wx'), state.weather, state.settings.tempUnit, state.settings.location && state.settings.location.countryCode);
  applyTheme();
  renderRamadan();
  if (!times) {
    $('heroName').textContent = '—';
    $('heroCount').textContent = '--:--:--';
    $('heroTime').textContent = '';
    $('rows').replaceChildren();
    $('dateGreg').textContent = locating ? t('locating') : t('locationFailed');
    $('dateHijri').textContent = '';
    $('qibla').textContent = '';
    return;
  }
  const now = Date.now();
  const upcoming = [...times.today, ...times.tomorrow].filter((e) => e.id !== 'sunrise' && e.time > now);
  const next = upcoming[0];
  if (next) {
    $('heroName').textContent = t(next.id);
    $('heroCount').textContent = fmtHMS(next.time - now);
    $('heroTime').textContent = fmtClock(next.time);
  }

  const rows = $('rows');
  if (rows.dataset.key !== rowsKey()) buildRows();
  for (const el of rows.children) {
    const time = Number(el.dataset.time);
    const diff = time - now;
    const isNext = next && next.time === time && next.id === el.dataset.id;
    el.classList.toggle('next', !!isNext);
    el.classList.toggle('past', diff <= 0);
    const rel = el.querySelector('.row-rel');
    rel.textContent = Math.abs(diff) < 60000 && diff <= 0 ? t('now')
      : diff > 0 ? t('inTime', { t: fmtHM(diff) }) : t('agoTime', { t: fmtHM(diff) });
  }

  $('dateGreg').textContent = fmtDate();
  $('dateHijri').textContent = fmtDate('islamic-umalqura');
  $('qibla').textContent = state.qibla == null ? '' : t('qibla', { d: state.qibla });
}

function rowsKey() {
  const s = state.settings;
  return [times.dateKey, times.tz, s.language, s.hour12, JSON.stringify(s.adhanFor), times.today.map((e) => e.time).join()].join('|');
}

function buildRows() {
  const rows = $('rows');
  rows.dataset.key = rowsKey();
  rows.replaceChildren(...times.today.map((e) => {
    const el = document.createElement('div');
    el.className = 'row' + (e.id === 'sunrise' ? ' minor' : '');
    el.dataset.time = e.time;
    el.dataset.id = e.id;

    const name = document.createElement('div');
    name.className = 'row-name';
    name.textContent = t(e.id);
    const rel = document.createElement('span');
    rel.className = 'row-rel';
    rel.dir = S.dir;
    name.append(rel);

    const icon = document.createElement('div');
    icon.className = 'row-icon';
    if (PRAYER_ICONS[e.id]) icon.innerHTML = `<svg viewBox="0 0 64 40" aria-hidden="true">${PRAYER_ICONS[e.id]}</svg>`;

    const clock = document.createElement('div');
    clock.className = 'row-time';
    clock.dir = 'ltr';
    clock.textContent = fmtClock(e.time);

    let last;
    if (e.id === 'sunrise') {
      last = document.createElement('span');
      last.className = 'bell-space';
    } else {
      const on = state.settings.adhanFor[e.id] !== false;
      last = document.createElement('button');
      last.type = 'button';
      last.className = 'bell' + (on ? '' : ' off');
      last.title = on ? t('adhanOn') : t('adhanOff');
      last.innerHTML = BELL_SVG;
      last.addEventListener('click', async () => {
        setState(await api.setSettings({ adhanFor: { [e.id]: !on } }));
      });
    }
    el.append(name, icon, clock, last);
    return el;
  }));
}

// ---------- adhan ----------
const audio = $('adhan');
let bannerTimer = null;

function playAdhan(id) {
  audio.src = id === 'fajr' ? state.settings.fajrAdhanUrl : state.settings.adhanUrl;
  audio.volume = state.settings.volume;
  audio.currentTime = 0;
  audio.play().catch(() => stopAdhan());
}
function stopAdhan() {
  audio.pause();
  audio.removeAttribute('src');
  syncAdhanUi();
}
function syncAdhanUi() {
  const playing = !audio.paused && !audio.ended;
  api.adhanState(playing);
  $('testAdhan').textContent = playing ? t('stop') : t('test');
  $('testFajr').textContent = playing ? t('stop') : t('test');
  $('bannerStop').hidden = !playing;
}
audio.addEventListener('playing', syncAdhanUi);
audio.addEventListener('pause', syncAdhanUi);
audio.addEventListener('ended', syncAdhanUi);
audio.addEventListener('error', syncAdhanUi);

function showBanner(id) {
  $('bannerText').textContent = t('timeFor', { p: t(id) });
  $('banner').hidden = false;
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => { $('banner').hidden = true; fabPlace(); }, 15 * 60000);
  fabPlace(); // the floating Ask AI button keeps clear of the banner
}

api.onPrayer(({ id, play }) => {
  showBanner(id);
  if (play) playAdhan(id);
  syncAdhanUi();
});
api.onAdhanStop(stopAdhan);
$('bannerStop').addEventListener('click', () => { stopAdhan(); $('banner').hidden = true; fabPlace(); });
$('testAdhan').addEventListener('click', () => (audio.paused ? playAdhan() : stopAdhan()));
$('testFajr').addEventListener('click', () => (audio.paused ? playAdhan('fajr') : stopAdhan()));

// ---------- settings view ----------
function fillSettings() {
  const s = state.settings;
  $('setLoc').textContent = locationText() + (s.locationMode === 'auto' ? ` · ${t('auto')}` : '');
  $('language').value = s.language;
  $('adhanEnabled').checked = s.adhanEnabled;
  $('remind').checked = !!s.remind;
  const rm = $('remindMinutes');
  if (!rm.options.length) for (const n of s.remindChoices || []) rm.add(new Option(String(n), String(n)));
  rm.value = String(s.remindMinutes);
  rm.disabled = !s.remind;
  $('volume').value = s.volume;
  const choice = $('adhanChoice');
  choice.replaceChildren(...Array.from({ length: s.adhanCount }, (_, i) => new Option(t('adhanN', { n: i + 1 }), String(i + 1))));
  if (s.adhanFileName) choice.add(new Option(s.adhanFileName, 'file'));
  choice.value = s.adhanFileName ? 'file' : String(s.adhanChoice);

  const method = $('method');
  const autoName = state.resolvedMethod && s.method === 'auto' ? ` – ${METHOD_NAMES[state.resolvedMethod]}` : '';
  method.replaceChildren(new Option(t('methodAuto') + autoName, 'auto'),
    ...state.methods.map((m) => new Option(METHOD_NAMES[m] || m, m)));
  method.value = s.method;
  $('madhab').value = s.madhab;
  $('jumaTime').value = s.jumaTime.padStart(5, '0');
  $('hour12').value = s.hour12 ? '12' : '24';
  $('hijriAdjust').value = String(s.hijriAdjust);
  $('theme').value = s.theme;
  $('glassLine').hidden = !s.theme.startsWith('glass');
  if (!glassDragging) $('glass').value = String(s.glass);
  $('updateCheck').checked = s.updateCheck;
  $('startup').checked = s.startup;
  $('widget').checked = s.widget;
  $('widgetTop').checked = s.widgetTop;
  $('widgetTop').disabled = !s.widget;
  $('widgetHadith').checked = s.widgetHadith;
  $('widgetHadith').disabled = !s.widget;
  $('hadithHours').replaceChildren(...[10, 30, 60, 180, 360, 720, 1440].map((n) => new Option(
    n < 60 ? t('everyNMinutes', { n }) : n === 60 ? t('everyHour') : n === 1440 ? t('everyDay') : t('everyNHours', { n: n / 60 }), String(n))));
  $('hadithHours').value = String(s.hadithMinutes);
  $('tempUnit').value = s.tempUnit;
  $('hadithHours').disabled = !s.widget || !s.widgetHadith;
  $('keyStatus').textContent = s.hasApiKey ? t('apiKeySaved') : t('apiKeyMissing');
  $('keyRemove').hidden = !s.hasApiKey;
  $('version').textContent = `v${state.version}`;
  $('updVersion').textContent = t('updVersion', { v: state.version });
  audio.volume = s.volume;
}

const save = async (patch) => setState(await api.setSettings(patch));
$('language').addEventListener('change', (e) => save({ language: e.target.value }));
$('adhanEnabled').addEventListener('change', (e) => save({ adhanEnabled: e.target.checked }));
$('remind').addEventListener('change', (e) => save({ remind: e.target.checked }));
$('remindMinutes').addEventListener('change', (e) => save({ remindMinutes: Number(e.target.value) }));
$('remindTest').addEventListener('click', () => api.remindTest());
$('volume').addEventListener('change', (e) => save({ volume: Number(e.target.value) }));
$('volume').addEventListener('input', (e) => { audio.volume = Number(e.target.value); });
$('method').addEventListener('change', (e) => save({ method: e.target.value }));
$('madhab').addEventListener('change', (e) => save({ madhab: e.target.value }));
$('jumaTime').addEventListener('change', (e) => e.target.value && save({ jumaTime: e.target.value }));
$('hour12').addEventListener('change', (e) => save({ hour12: e.target.value === '12' }));
$('hijriAdjust').addEventListener('change', (e) => save({ hijriAdjust: Number(e.target.value) }));
$('theme').addEventListener('change', (e) => save({ theme: e.target.value }));
$('updateCheck').addEventListener('change', (e) => save({ updateCheck: e.target.checked }));
$('startup').addEventListener('change', (e) => save({ startup: e.target.checked }));
$('widget').addEventListener('change', (e) => save({ widget: e.target.checked }));
$('widgetTop').addEventListener('change', (e) => save({ widgetTop: e.target.checked }));
$('widgetHadith').addEventListener('change', (e) => save({ widgetHadith: e.target.checked }));
$('hadithHours').addEventListener('change', (e) => save({ hadithMinutes: Number(e.target.value) }));
$('tempUnit').addEventListener('change', (e) => save({ tempUnit: e.target.value }));
$('pickAdhan').addEventListener('click', async () => { stopAdhan(); setState(await api.pickAdhan()); });
$('adhanChoice').addEventListener('change', (e) => {
  stopAdhan();
  if (e.target.value !== 'file') save({ adhanChoice: Number(e.target.value) });
});

$('autoLoc').addEventListener('click', async () => {
  locating = true;
  $('autoLoc').disabled = true;
  renderTimes();
  const ok = await api.locateAuto();
  locating = false;
  $('autoLoc').disabled = false;
  setState(await api.getState());
  if (!ok) $('cityResults').textContent = t('locationFailed');
});

$('citySearch').addEventListener('submit', async (e) => {
  e.preventDefault();
  const box = $('cityResults');
  box.textContent = '…';
  const list = await api.searchCities($('cityInput').value);
  if (!list.length) { box.textContent = t('noResults'); return; }
  box.replaceChildren(...list.map((c) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = c.city;
    const sub = document.createElement('small');
    sub.textContent = [c.region, c.country].filter(Boolean).join(', ');
    b.append(sub);
    b.addEventListener('click', async () => {
      await api.setLocation(c);
      box.replaceChildren();
      $('cityInput').value = '';
      setState(await api.getState());
      showView('times');
    });
    return b;
  }));
});

$('keyForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const v = $('keyInput').value.trim();
  if (!v) return;
  $('keyInput').value = '';
  setState(await api.setApiKey(v));
});
$('keyRemove').addEventListener('click', async () => setState(await api.setApiKey('')));

// ---------- updates ----------
$('updBtn').addEventListener('click', async () => {
  const say = (text) => { $('updMsg').textContent = text; };
  $('updBtn').disabled = true;
  $('updPage').hidden = true;
  say(t('updChecking'));
  const res = await api.updateRun();
  if (res.status === 'ready') { say(t('updRestart')); return; } // the app restarts by itself
  $('updBtn').disabled = false;
  if (res.status === 'latest') say(t('updLatest'));
  else if (res.status === 'dev') say(t('updDev'));
  else if (res.status === 'installer') { say(t('updInstaller')); $('updPage').hidden = false; }
  else say(t('updFailed', { e: res.error || '' }));
});
$('updPage').addEventListener('click', () => api.updatePage());
api.onUpdateProgress(({ done, total }) => {
  const text = t('updDownloading', { n: done, m: total });
  $('updMsg').textContent = text;
  if (!$('updModal').hidden) $('updNewMsg').textContent = text;
});

// The app found a new version by itself: a message with a short sound.
let updInfo = null;
function chime() {
  try {
    const ctx = new AudioContext();
    const loud = Math.max(0.15, state.settings.volume) * 0.35;
    [[659.25, 0], [880, 0.17], [1318.5, 0.34]].forEach(([freq, at]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + at;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(loud, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.9);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 1);
    });
    setTimeout(() => ctx.close(), 2500);
  } catch { /* no sound device */ }
}
function renderUpdModal() {
  if (!updInfo) return;
  const installer = updInfo.status === 'installer';
  $('updNewText').textContent = installer ? t('updInstaller') : updInfo.version ? t('updNewBody', { v: updInfo.version }) : t('updNewBodyNoV');
  $('updNow').textContent = installer ? t('updOpenPage') : t('updNow');
}
api.onUpdateAvailable((info) => {
  if (!state) return;
  updInfo = info;
  $('updNewMsg').textContent = '';
  $('updNow').disabled = false;
  $('updLater').disabled = false;
  renderUpdModal();
  $('updModal').hidden = false;
  chime();
});
$('updLater').addEventListener('click', () => { $('updModal').hidden = true; updInfo = null; });
$('updNow').addEventListener('click', async () => {
  if (updInfo.status === 'installer') { api.updatePage(); $('updModal').hidden = true; updInfo = null; return; }
  // On a child's computer an update needs the parent PIN, like the rest of Settings.
  if (state.family.role === 'child' && !state.family.adminOk) {
    $('updModal').hidden = true;
    const ok = await askPin(t('gateChild'));
    $('updModal').hidden = false;
    if (!ok) return;
  }
  $('updNow').disabled = true;
  $('updLater').disabled = true;
  $('updNewMsg').textContent = t('updChecking');
  const res = await api.updateRun();
  if (res.status === 'ready') { $('updNewMsg').textContent = t('updRestart'); return; } // the app restarts by itself
  if (res.status === 'latest') { $('updModal').hidden = true; updInfo = null; return; }
  $('updNow').disabled = false;
  $('updLater').disabled = false;
  $('updNewMsg').textContent = res.status === 'installer' ? t('updInstaller') : res.status === 'dev' ? t('updDev') : t('updFailed', { e: res.error || '' });
});

// ---------- AI chat ----------
let chat = []; // { role, content, error? }
let streaming = null; // { id, index }
let chatSeq = 0;

function renderChat() {
  const box = $('chat');
  if (!chat.length) {
    const w = document.createElement('div');
    w.className = 'welcome';
    const p = document.createElement('div');
    p.textContent = state.settings.hasApiKey ? t('aiWelcome') : t('aiNeedKey');
    w.append(p);
    if (state.settings.hasApiKey) {
      const chips = document.createElement('div');
      chips.className = 'chips';
      for (const k of ['sug1', 'sug2', 'sug3']) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = t(k);
        b.addEventListener('click', () => sendChat(t(k)));
        chips.append(b);
      }
      w.append(chips);
    }
    box.replaceChildren(w);
  } else {
    box.replaceChildren(...chat.map((m, i) => {
      const el = document.createElement('div');
      el.className = `msg ${m.role}` + (m.error ? ' error' : '') + (streaming && streaming.index === i ? ' pending' : '');
      el.textContent = m.content;
      return el;
    }));
    box.scrollTop = box.scrollHeight;
  }
  $('chatSend').textContent = streaming ? t('stop') : t('send');
  $('chatSend').disabled = !streaming && !state.settings.hasApiKey;
}

async function sendChat(text) {
  if (streaming || !text.trim() || !state.settings.hasApiKey) return;
  chat.push({ role: 'user', content: text.trim() });
  const history = chat.filter((m) => !m.error).map(({ role, content }) => ({ role, content }));
  chat.push({ role: 'assistant', content: '' });
  const mine = { id: ++chatSeq, index: chat.length - 1 };
  streaming = mine;
  renderChat();
  const res = await api.aiSend({ id: mine.id, messages: history });
  const msg = chat[mine.index];
  if (streaming === mine) streaming = null;
  if (msg) {
    if (!res.ok) { msg.error = true; msg.content = res.error || t('aiError', { e: '' }); }
    else if (!msg.content) chat.splice(mine.index, 1);
  }
  renderChat();
}

api.onAiChunk(({ id, text }) => {
  if (!streaming || streaming.id !== id) return;
  chat[streaming.index].content += text;
  const box = $('chat');
  const el = box.children[streaming.index];
  const atBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 60;
  if (el) el.textContent = chat[streaming.index].content;
  if (atBottom) box.scrollTop = box.scrollHeight;
});

const input = $('chatInput');
$('chatForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if (streaming) { api.aiCancel(streaming.id); return; }
  const v = input.value;
  input.value = '';
  input.style.height = '';
  sendChat(v);
});
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('chatForm').requestSubmit(); }
});
input.addEventListener('input', () => {
  input.style.height = 'auto';
  input.style.height = `${Math.min(input.scrollHeight + 2, 120)}px`;
});
$('newChat').addEventListener('click', () => {
  if (streaming) api.aiCancel(streaming.id);
  streaming = null;
  chat = [];
  renderChat();
});

// ---------- family mode ----------
const LOCK_IDS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'juma'];
const ALERT_KEYS = { killed: 'alKilled', taskmgr: 'alTaskmgr', pinfail: 'alPinfail', pinunlock: 'alPinunlock' };
let currentView = 'times';
let pinDone = null;

// Shows the PIN box; the promise gives true once the right PIN was entered.
function askPin(why) {
  if (state.family.adminOk) return Promise.resolve(true);
  $('pinWhy').textContent = why;
  $('pinMsg').textContent = '';
  $('pinInput').value = '';
  $('pinModal').hidden = false;
  $('pinInput').focus();
  return new Promise((resolve) => { pinDone = resolve; });
}
function closePin(ok) {
  $('pinModal').hidden = true;
  if (pinDone) pinDone(ok);
  pinDone = null;
}
$('pinCancel').addEventListener('click', () => closePin(false));
$('pinForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const r = await api.familyAuth($('pinInput').value);
  $('pinInput').value = '';
  if (r.ok) { state.family.adminOk = true; closePin(true); return; }
  $('pinMsg').textContent = r.wait ? t('pinWait', { s: r.wait }) : t('pinWrong');
});

function fmtLeft(ms) {
  const s = Math.ceil(ms / 1000);
  return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
}
function fmtWhen(ts) {
  const h12 = state.settings.hour12;
  return new Intl.DateTimeFormat(h12 ? 'en-US' : 'en-GB', {
    day: '2-digit', month: '2-digit', hour: h12 ? 'numeric' : '2-digit', minute: '2-digit', hour12: h12,
  }).format(new Date(ts));
}
function note(text) {
  const p = document.createElement('p');
  p.className = 'muted small';
  p.textContent = text;
  return p;
}

function renderFamily() {
  const f = state.family;
  document.querySelector('.tab[data-view="family"]').hidden = f.role === 'none';
  document.querySelectorAll('.parent-only').forEach((el) => { el.hidden = f.role !== 'parent'; });
  // The PIN is asked again after the window was closed, so leave protected screens.
  const needsPin = (currentView === 'family' && (f.role === 'none' || (f.role === 'parent' && !f.adminOk)))
    || (currentView === 'settings' && f.role === 'child' && !f.adminOk);
  if (needsPin && $('pinModal').hidden) showView('times', true);

  // Card in Settings
  $('famNone').hidden = f.role !== 'none';
  $('famParentBox').hidden = f.role !== 'parent';
  $('famChildBox').hidden = f.role !== 'child';
  $('famChild').hidden = !f.isWin;
  $('famWinOnly').hidden = f.isWin;
  $('famLinkErr').textContent = f.linkError ? t('linkProblem', { e: f.linkError }) : '';
  $('famChildIs').textContent = t('roleIsChild', { n: f.name });
  if (document.activeElement !== $('famNameEdit')) $('famNameEdit').value = f.name;
  $('famParentSeen').textContent = t(f.parentSeen ? 'parentSeen' : 'parentNotSeen');
  $('famTm').textContent = t(f.taskMgrOff ? 'tmUnblock' : 'tmBlock');
  $('famTmHelp').textContent = t('tmHelp', { s: t(f.taskMgrOff ? 'tmOff' : 'tmOn') });
  renderScores(f);
  if (f.role !== 'parent') return;

  // Prayers waiting for the parent's answer
  $('pendingList').replaceChildren(...(!f.pending.length ? [note(t('noPending'))] : f.pending.map((p) => {
    const row = document.createElement('div');
    row.className = 'kid';
    const text = document.createElement('div');
    text.className = 'kid-text';
    const name = document.createElement('strong');
    name.textContent = `${p.name} · ${t(p.prayer)}`;
    const when = document.createElement('small');
    when.textContent = fmtWhen(p.ts);
    text.append(name, when);
    const yes = document.createElement('button');
    yes.type = 'button';
    yes.className = 'primary';
    yes.textContent = t('prayedYes');
    yes.addEventListener('click', () => api.familyConfirmPrayer(p.id, true));
    const no = document.createElement('button');
    no.type = 'button';
    no.className = 'ghost';
    no.textContent = t('prayedNo');
    no.addEventListener('click', () => api.familyConfirmPrayer(p.id, false));
    const btns = document.createElement('div');
    btns.className = 'kid-btns';
    btns.append(no, yes);
    row.append(text, btns);
    return row;
  })));

  // Family panel: children's computers
  $('kidList').replaceChildren(...(!f.children.length ? [note(t('noChildren'))] : f.children.map((c) => {
    const row = document.createElement('div');
    row.className = 'kid' + (c.locked ? ' locked' : '');
    const text = document.createElement('div');
    text.className = 'kid-text';
    const name = document.createElement('strong');
    name.textContent = c.name;
    const st = document.createElement('small');
    st.textContent = c.locked ? `${t('stLocked', { t: fmtLeft(c.left) })}${c.prayer ? ` · ${t(c.prayer)}` : ''}`
      : c.online ? t('stOnline') : `${t('stOffline')} · ${fmtWhen(c.lastSeen)}`;
    text.append(name, st);
    row.append(text);
    if (c.locked || !c.online) {
      const btn = document.createElement('button');
      btn.type = 'button';
      if (c.locked) {
        btn.className = 'primary';
        btn.textContent = c.unlocking ? t('unlocking') : t('unlock');
        btn.disabled = c.unlocking;
        btn.addEventListener('click', () => api.familyUnlock(c.id));
      } else {
        btn.className = 'ghost';
        btn.textContent = t('remove');
        btn.addEventListener('click', () => api.familyForget(c.id));
      }
      row.append(btn);
    }
    return row;
  })));

  // Lock settings
  if (document.activeElement !== $('lockMinutes')) $('lockMinutes').value = f.cfg.lockMinutes;
  const box = $('lockFor');
  if (box.dataset.lang !== state.settings.language) {
    box.dataset.lang = state.settings.language;
    box.replaceChildren(...LOCK_IDS.map((id) => {
      const label = document.createElement('label');
      label.className = 'line';
      const span = document.createElement('span');
      span.textContent = t(id);
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.dataset.id = id;
      cb.addEventListener('change', () => api.familyCfg({ lockFor: { [id]: cb.checked } }));
      label.append(span, cb);
      return label;
    }));
  }
  for (const cb of box.querySelectorAll('input')) cb.checked = f.cfg.lockFor[cb.dataset.id] !== false;

  // Alerts
  $('alertsClear').hidden = !f.alerts.length;
  $('alertList').replaceChildren(...(!f.alerts.length ? [note(t('noAlerts'))] : f.alerts.map((a) => {
    const row = document.createElement('div');
    row.className = 'alert';
    const head = document.createElement('small');
    head.textContent = `${fmtWhen(a.ts)} · ${a.name}`;
    const body = document.createElement('div');
    body.textContent = t(ALERT_KEYS[a.type] || a.type);
    row.append(head, body);
    return row;
  })));
}

// The hasanat scoreboard, shown on the parent's and on every child's computer.
function renderScores(f) {
  const b = f.board;
  const rows = b ? b.rows : [];
  const top = rows.length && rows[0].week > 0 ? rows[0].week : -1;
  const head = document.createElement('div');
  head.className = 'score head';
  for (const text of ['', t('scoreWeek'), t('scoreTotal')]) {
    const c = document.createElement('span');
    c.textContent = text;
    head.append(c);
  }
  $('scoreList').replaceChildren(...(!rows.length ? [note(t('noScores'))] : [head, ...rows.map((r) => {
    const row = document.createElement('div');
    row.className = 'score' + (r.week === top ? ' lead' : '') + (r.id === f.myId ? ' me' : '');
    const name = document.createElement('strong');
    name.textContent = (r.week === top ? '★ ' : '') + r.name;
    const week = document.createElement('span');
    week.textContent = r.week;
    const total = document.createElement('span');
    total.textContent = r.total;
    row.append(name, week, total);
    if (f.role === 'parent') {
      const add = document.createElement('button');
      add.type = 'button';
      add.className = 'ghost';
      add.textContent = t('addPrayer');
      add.title = t('addPrayerHelp');
      add.addEventListener('click', () => api.familyAddPrayer(r.id));
      row.append(add);
    }
    return row;
  })]));
  $('scoreWinner').textContent = b && b.lastWinner ? t('lastWinner', { n: b.lastWinner.names.join(', '), p: b.lastWinner.points }) : '';
}

let setupRole = null;
function openSetup(role) {
  setupRole = role;
  $('famSetup').hidden = !role;
  $('famSetupRole').textContent = role ? t(role === 'parent' ? 'roleParentBtn' : 'roleChildBtn') : '';
  $('famSetupMsg').textContent = '';
  $('famName').hidden = role !== 'child';
  $('famName').value = '';
  $('famPin1').value = '';
  $('famPin2').value = '';
  if (role) $(role === 'child' ? 'famName' : 'famPin1').focus();
}
$('famParent').addEventListener('click', () => openSetup('parent'));
$('famChild').addEventListener('click', () => openSetup('child'));
$('famSetupCancel').addEventListener('click', () => openSetup(null));
$('famSetup').addEventListener('submit', async (e) => {
  e.preventDefault();
  const a = $('famPin1').value;
  if (!/^\d{4,12}$/.test(a)) { $('famSetupMsg').textContent = t('pinBad'); return; }
  if (a !== $('famPin2').value) { $('famSetupMsg').textContent = t('pinMismatch'); return; }
  const r = await api.familySetup(setupRole, a, $('famName').value);
  if (!r.ok) { $('famSetupMsg').textContent = t(r.error); return; }
  openSetup(null);
});
document.querySelectorAll('.fam-off').forEach((b) => b.addEventListener('click', async () => {
  if (await askPin(t('pinEnter'))) await api.familyLeave();
}));
$('famRename').addEventListener('submit', (e) => { e.preventDefault(); api.familyName($('famNameEdit').value); $('famNameEdit').blur(); });
$('famTest').addEventListener('click', () => api.familyTestLock());
$('famTm').addEventListener('click', async () => {
  $('famTm').disabled = true;
  state.family = await api.familyTaskMgr(!state.family.taskMgrOff);
  $('famTm').disabled = false;
  renderFamily();
});
$('famQuit').addEventListener('click', () => api.familyQuit());
$('lockMinutes').addEventListener('change', (e) => {
  const n = Math.round(Number(e.target.value));
  if (n >= 1 && n <= 120) api.familyCfg({ lockMinutes: n });
});
$('alertsClear').addEventListener('click', () => api.familyClearAlerts());
api.onFamily((f) => { if (state) { state.family = f; renderFamily(); } });

// ---------- settings: sections that open and close ----------
// One section is open at a time, and all are closed when the page starts. Opening one
// usually closes another above it, which would pull the tapped heading away from under the
// finger: while the animation runs, the list is scrolled along so that the heading stays
// where it was, and moves up only as far as is needed to show the section that opens.
const ACC_MS = 300; // the length of the animation in styles.css
let accRun = 0;
function accSet(card, open) {
  card.classList.toggle('open', open);
  card.querySelector('.acc-btn').setAttribute('aria-expanded', String(open));
}
function accToggle(card) {
  const view = $('view-settings');
  const btn = card.querySelector('.acc-btn');
  const open = !card.classList.contains('open');
  const top0 = btn.getBoundingClientRect().top;
  for (const c of view.querySelectorAll('.acc.open')) if (c !== card) accSet(c, false);
  accSet(card, open);
  let lift = 0; // how far the heading has to move up for the open section to fit in the view
  if (open) {
    const box = view.getBoundingClientRect();
    const full = btn.offsetHeight + card.querySelector('.acc-in').scrollHeight;
    lift = Math.max(0, Math.min(top0 + full + 12 - box.bottom, top0 - box.top - 6));
  }
  const run = ++accRun;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = performance.now();
  const step = (now) => {
    if (run !== accRun) return;
    const p = still ? 1 : Math.min(1, Math.max(0, now - start) / ACC_MS);
    view.scrollTop += btn.getBoundingClientRect().top - (top0 - lift * (1 - (1 - p) ** 3));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
document.querySelectorAll('#view-settings .acc-btn').forEach((b) => b.addEventListener('click', () => accToggle(b.closest('.acc'))));
// Scrolling by hand takes over from the scrolling described above.
for (const ev of ['wheel', 'touchmove']) $('view-settings').addEventListener(ev, () => { accRun++; }, { passive: true });

// ---------- Ask AI as a floating button ----------
// Ask AI is also a round button with a robot face that floats over the page. It can be
// dragged to any place above the tab bar; a tap opens Ask AI. (In the web version it stands
// in for the Ask AI tab, which makes room there for the Qibla finder.)
//
// The button only rests where the page is empty. Its place is the free spot nearest to
// "home": the place where the user let go of it, kept as parts (0 to 1) of the room it can
// move in, so that it stays in the same corner when the window changes size. Until it has
// been moved, home is the top corner under the header, at the end of the line.
//   - Let go over something (the logo, a prayer time, the clock, a button), it waits two
//     seconds and then slides to the nearest free spot.
//   - When the page under it changes (another tab, another window size, the banner), it
//     slides out of the way at once, and back home when that is free again.
// The page scrolling under it does not move it. That is why, in the Quran reader, where the
// text moves on with the recitation, it first looks for a place outside the text (in the
// line with the surah's name).
const fab = $('aiFab');
const FAB_KEY = 'hilalAiFab';
const FAB_WAIT = 2000; // how long it lies where the user let go of it
const FAB_GAP = 8;     // the air it keeps around itself
const FAB_STEP = 4;    // how finely the page is searched for a free spot
const FAB_AIR = 6;     // on a full page it only moves to a place with this much more air
// What a place must be clear of, from the best kind of place to the least good. The numbers
// are the air around the button: to the parts where the text moves on by itself (0: its rim
// may touch them), to things that count as a whole, and to text and pictures. Where the
// usual air is not to be had, half of it will do.
const NONE = -Infinity;
const FAB_GRADES = [
  [0, FAB_GAP, FAB_GAP], [0, FAB_GAP / 2, FAB_GAP / 2], // on nothing, and no text will move under it
  [NONE, FAB_GAP, FAB_GAP], [NONE, FAB_GAP / 2, FAB_GAP / 2], // on nothing
  [NONE, NONE, FAB_GAP], [NONE, NONE, FAB_GAP / 2], // on the empty part of a row or a card: no text or picture under it
];
// What counts as a whole, with its empty parts: a prayer time's row, a button, a card.
const FAB_BOX = 'button, a[href], select, .row, .card, .banner, table';
// What is something to look at wherever it stands.
const FAB_INK = 'img, svg, canvas, video, input, textarea, .tb-scene';
// A button as large as the page is the page (the tasbih, that counts wherever it is clicked).
// The part of it that shows the picture is marked with .tb-scene.
const FAB_PAGE = '.tb-stage';
// Text that moves on by itself: the surah in the Quran reader, which follows the recitation.
const FAB_MOVING = '.q-body';
let fabHome = null;
let fabDrag = null;
let fabMoved = false;
let fabShown = false; // it has a place on screen: from then on it slides instead of jumping
let fabWait = 0;
let fabGlide = 0;
try {
  const p = JSON.parse(localStorage.getItem(FAB_KEY));
  if (p && [p.x, p.y].every((n) => typeof n === 'number' && n >= 0 && n <= 1)) fabHome = { x: p.x, y: p.y };
} catch { /* first visit, or storage is blocked */ }

// Where the button may be: left and top of its box, in the page's own measure.
function fabRoom() {
  const body = document.body.getBoundingClientRect();
  const head = document.querySelector('.top');
  const pad = parseFloat(getComputedStyle(head).paddingTop) || 0; // more than 12px only for a notch
  // While the adhan banner shows, the button keeps below it: its Stop button must stay free.
  const banner = $('banner').hidden ? 0 : $('banner').getBoundingClientRect().bottom - body.top;
  const m = 8;
  const x1 = body.width - fab.offsetWidth - m;
  const y0 = Math.max(pad > 12 ? pad : 0, banner) + m;
  const y1 = document.querySelector('.tabs').getBoundingClientRect().top - body.top - fab.offsetHeight - m;
  const under = Math.max(head.getBoundingClientRect().bottom - body.top, banner) + 6;
  return { x0: m, x1: Math.max(m, x1), y0, y1: Math.max(y0, y1), under };
}

// What is on the page now, as boxes in the page's own measure. `ink` is all that can be
// read or looked at: every line of text, every picture, icon and field. `boxes` are the
// things that count as a whole, `moving` the parts where the text moves on by itself. Only
// what can be seen counts, not what is scrolled away; but a thing that is only invisible for
// now (an arrow of the Qibla finder) keeps its place.
function fabBlocks() {
  const ink = [];
  const boxes = [];
  const moving = [];
  const page = document.body.getBoundingClientRect();
  const range = document.createRange();
  const put = (list, r, clip) => {
    const left = Math.max(r.left, clip.left);
    const top = Math.max(r.top, clip.top);
    const right = Math.min(r.right, clip.right);
    const bottom = Math.min(r.bottom, clip.bottom);
    if (right - left > 0.5 && bottom - top > 0.5) list.push({ left: left - page.left, top: top - page.top, right: right - page.left, bottom: bottom - page.top });
  };
  const walk = (node, clip) => {
    if (node.nodeType === 3) {
      if (!node.nodeValue.trim()) return;
      range.selectNodeContents(node);
      for (const r of range.getClientRects()) put(ink, r, clip);
      return;
    }
    if (node.nodeType !== 1 || node === fab || node.matches(FAB_PAGE)) return;
    const r = node.getBoundingClientRect();
    const seen = r.right > clip.left && r.left < clip.right && r.bottom > clip.top && r.top < clip.bottom;
    if (!seen && r.width > 0 && r.height > 0) return; // scrolled away, with all that is in it
    const cs = getComputedStyle(node);
    if (cs.display === 'none') return;
    if (node.matches(FAB_INK)) { put(ink, r, clip); return; }
    if (node.matches(FAB_BOX)) put(boxes, r, clip);
    if (node.matches(FAB_MOVING)) put(moving, r, clip);
    // What scrolls or is cut off inside a box is not seen outside it.
    if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') {
      clip = { left: Math.max(clip.left, r.left), top: Math.max(clip.top, r.top), right: Math.min(clip.right, r.right), bottom: Math.min(clip.bottom, r.bottom) };
      if (clip.right <= clip.left || clip.bottom <= clip.top) return;
    }
    for (const c of node.childNodes) walk(c, clip);
  };
  for (const root of [document.querySelector('.top'), $('banner'), $(`view-${currentView}`)]) {
    if (root) walk(root, { left: page.left, top: page.top, right: page.right, bottom: page.bottom });
  }
  return { ink, boxes, moving };
}

// How far a point is from the nearest of the boxes in `list` (0: on one of them).
function fabClear(list, cx, cy) {
  let min = Infinity;
  for (const b of list) {
    const dx = cx < b.left ? b.left - cx : cx > b.right ? cx - b.right : 0;
    const dy = cy < b.top ? b.top - cy : cy > b.bottom ? cy - b.bottom : 0;
    const d = dx && dy ? Math.hypot(dx, dy) : dx + dy;
    if (d < min) { min = d; if (!min) break; }
  }
  return min;
}

// How good a place is, from 0 (the best): the first line of FAB_GRADES it meets, or their
// number where the button would cover a text or a picture. `air`: how far its rim is there
// from the nearest text or picture (below zero: on it).
function fabJudge(x, y, blocks) {
  const r = fab.offsetWidth / 2;
  const ink = fabClear(blocks.ink, x + r, y + r) - r;
  const solid = Math.min(ink, fabClear(blocks.boxes, x + r, y + r) - r);
  const moving = fabClear(blocks.moving, x + r, y + r) - r;
  const grade = FAB_GRADES.findIndex(([m, s, i]) => moving >= m && solid >= s && ink >= i);
  return { grade: grade < 0 ? FAB_GRADES.length : grade, air: ink };
}

// The best place for the button near (x, y): of the places with the best grade the page
// has, the nearest; and on a page where it must cover something, the place where it covers
// least (it leaves (x, y) only for a clearly emptier one).
function fabFree(x, y, room, blocks) {
  x = Math.min(room.x1, Math.max(room.x0, x));
  y = Math.min(room.y1, Math.max(room.y0, y));
  let best = { x, y, far: 0, ...fabJudge(x, y, blocks) };
  if (!best.grade) return best;
  const worst = FAB_GRADES.length;
  for (let py = room.y0; py <= room.y1; py += FAB_STEP) {
    for (let px = room.x0; px <= room.x1; px += FAB_STEP) {
      const far = (px - x) * (px - x) + (py - y) * (py - y);
      if (!best.grade && far >= best.far) continue; // a best place is known, and this one is farther
      const here = fabJudge(px, py, blocks);
      const better = here.grade !== best.grade ? here.grade < best.grade
        : here.grade < worst ? far < best.far
          : here.air > best.air + (best.far ? 0 : FAB_AIR);
      if (better) best = { x: px, y: py, far, ...here };
    }
  }
  return best;
}

// Where the button is, and putting it somewhere, in the page's own measure: from the outer
// corner of the page, while `left` and `top` count from inside the page's border (the web
// version on a wide screen has one). In the middle of a slide: where it is at that moment.
function fabAt() {
  const cs = getComputedStyle(fab);
  return { x: (parseFloat(cs.left) || 0) + document.body.clientLeft, y: (parseFloat(cs.top) || 0) + document.body.clientTop };
}
function fabPut(x, y) {
  fab.style.left = `${x - document.body.clientLeft}px`;
  fab.style.top = `${y - document.body.clientTop}px`;
}
function fabMove(x, y, slide) {
  clearTimeout(fabGlide);
  fab.classList.toggle('glide', !!slide);
  fabPut(Math.round(x), Math.round(y));
  if (slide) fabGlide = setTimeout(() => fab.classList.remove('glide'), 700);
}

// Home, in the page's own measure.
function fabWant(room) {
  if (fabHome) return { x: room.x0 + fabHome.x * (room.x1 - room.x0), y: room.y0 + fabHome.y * (room.y1 - room.y0) };
  return { x: document.documentElement.dir === 'rtl' ? room.x0 : room.x1, y: Math.min(room.y1, room.under) };
}

// Puts the button where it belongs on the page as it is now. `slide`: it glides there.
function fabPlace(slide = true) {
  if (!state) return;
  const show = currentView !== 'ai' && currentView !== 'settings'; // in Settings it would sit on the switches
  if (!show) { fab.hidden = true; fabShown = false; return; }
  fab.hidden = false;
  if (fabDrag || fabWait) return; // held, or still lying where the user let go of it
  const room = fabRoom();
  const want = fabWant(room);
  const blocks = fabBlocks();
  const to = fabFree(want.x, want.y, room, blocks);
  if (fabShown) {
    // It stays where it is when that place is as good and about as near to home: a line of
    // text that became a little longer must not make it wander.
    const at = fabAt();
    const inRoom = at.x >= room.x0 - 1 && at.x <= room.x1 + 1 && at.y >= room.y0 - 1 && at.y <= room.y1 + 1;
    const off = (p) => Math.hypot(p.x - want.x, p.y - want.y);
    const now = inRoom ? fabJudge(at.x, at.y, blocks) : { grade: 99 };
    if (now.grade < to.grade) return;
    if (now.grade === to.grade && (now.grade === FAB_GRADES.length ? now.air + FAB_AIR >= to.air : off(at) <= off(to) + 12)) return;
  }
  fabMove(to.x, to.y, slide && fabShown);
  fabShown = true;
}

// After the user let go of it: where it lies on something, it waits and then slides away.
function fabRest() {
  clearTimeout(fabWait);
  fabWait = 0;
  if (fab.hidden) return;
  const room = fabRoom();
  const at = fabAt();
  const to = fabFree(at.x, at.y, room, fabBlocks());
  if (Math.abs(to.x - at.x) < 1 && Math.abs(to.y - at.y) < 1) return;
  fab.classList.add('wait');
  fabWait = setTimeout(() => { fabWait = 0; fab.classList.remove('wait'); fabPlace(); }, FAB_WAIT);
}

fab.addEventListener('pointerdown', (e) => {
  fabMoved = false;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  clearTimeout(fabWait);
  fabWait = 0;
  clearTimeout(fabGlide);
  const at = fabAt(); // read before the slide is cut off: caught in the middle of one, it stops there
  fab.classList.remove('wait', 'glide');
  fabDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, left: Math.round(at.x), top: Math.round(at.y), moved: false };
  fabMove(fabDrag.left, fabDrag.top, false);
  try { fab.setPointerCapture(e.pointerId); } catch { /* the pointer is already gone */ }
});
fab.addEventListener('pointermove', (e) => {
  const d = fabDrag;
  if (!d || e.pointerId !== d.id) return;
  const dx = e.clientX - d.x;
  const dy = e.clientY - d.y;
  if (!d.moved && Math.hypot(dx, dy) < 6) return; // a tap may wobble a little
  d.moved = true;
  fab.classList.add('drag');
  const r = fabRoom();
  const x = Math.min(r.x1, Math.max(r.x0, d.left + dx));
  const y = Math.min(r.y1, Math.max(r.y0, d.top + dy));
  fabPut(x, y);
  fabHome = { x: (x - r.x0) / Math.max(1, r.x1 - r.x0), y: (y - r.y0) / Math.max(1, r.y1 - r.y0) };
});
for (const ev of ['pointerup', 'pointercancel']) {
  fab.addEventListener(ev, (e) => {
    const d = fabDrag;
    if (!d || e.pointerId !== d.id) return;
    fabDrag = null;
    fab.classList.remove('drag');
    fabRest();
    if (!d.moved) return;
    fabMoved = true; // the click that may follow a drag must not open Ask AI
    setTimeout(() => { fabMoved = false; }, 400);
    try { localStorage.setItem(FAB_KEY, JSON.stringify(fabHome)); } catch { /* kept for this visit only */ }
  });
}
fab.addEventListener('click', () => { if (fabMoved) fabMoved = false; else showView('ai'); });
window.addEventListener('resize', () => fabPlace(false));
// The page changes under the button without a change of tab: the banner comes or goes, the
// prayer times arrive, a surah opens.
if (window.ResizeObserver) {
  const watch = new ResizeObserver(() => fabPlace());
  for (const part of document.querySelectorAll('.top, .top-text > *, main, main > .view > *')) watch.observe(part);
}

// ---------- tasbih ----------
// The Tasbih tab draws in 3D, which takes a large script: it is fetched when the tab is
// first opened, and looks then by itself which tab is open.
let tasbihAsked = false;
function tasbihView(name) {
  if (window.tasbihOnView) { tasbihOnView(name); return; }
  if (name !== 'tasbih' || tasbihAsked) return;
  tasbihAsked = true;
  const script = document.createElement('script');
  script.src = 'tasbih.js';
  script.onerror = () => { script.remove(); tasbihAsked = false; }; // no connection (web version): the next visit to the tab tries again
  document.body.append(script);
}

// ---------- navigation & state ----------
async function showView(name, force) {
  const f = state.family;
  if (!force && name === 'settings' && f.role === 'child' && !(await askPin(t('gateChild')))) return;
  if (!force && name === 'family' && f.role === 'parent' && !(await askPin(t('gateParent')))) return;
  currentView = name;
  for (const v of ['times', 'quran', 'qibla', 'tasbih', 'ai', 'family', 'settings']) $(`view-${v}`).hidden = v !== name;
  quranOnView(name);
  qiblaOnView(name);
  tasbihView(name);
  fabPlace();
  document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b.dataset.view === name));
  if (name === 'ai') input.focus();
}
document.querySelectorAll('.tab').forEach((b) => b.addEventListener('click', () => showView(b.dataset.view)));
// The place name in the header goes to Settings with the Location section open.
$('locBtn').addEventListener('click', async () => {
  await showView('settings');
  if (currentView !== 'settings') return;
  const view = $('view-settings');
  accRun++;
  for (const c of view.querySelectorAll('.acc')) accSet(c, c.contains($('cityInput')));
  view.scrollTop = 0;
  $('cityInput').focus({ preventScroll: true });
});

function setState(next) {
  state = next;
  applyStrings();
  fillSettings();
  renderChat();
  renderFamily();
  renderUpdModal();
  syncAdhanUi();
  applyTheme();
  loadTimes();
  quranOnState();
  qiblaOnState();
  if (window.tasbihOnState) tasbihOnState();
  fab.title = t('tabAi');
  fab.setAttribute('aria-label', t('tabAi'));
  fabPlace();
}
api.onState(setState);

(async () => {
  const first = await api.getState();
  locating = !first.settings.location && first.settings.locationMode === 'auto';
  setState(first);
  if (location.hash === '#settings') showView('settings'); // the window was replaced while Settings was open
  setTimeout(() => { locating = false; if (!times) renderTimes(); }, 15000);
  setInterval(() => { if (times) renderTimes(); }, 1000);
  setInterval(loadTimes, 60000); // picks up the new day after midnight
})();
