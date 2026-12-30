// The web version (GitHub Pages) of the app's pages. In the desktop app the pages talk to
// the main process through `window.api` (see preload.js). A browser has no main process,
// so this file gives the pages the same `api`, built from what a web page can do: settings
// in localStorage, the same prayer calculation and texts, and requests straight to the
// same public services. What needs a computer program (the widget, starting with Windows,
// family mode, the updater, an own adhan file) is left out; web.css hides its controls.
// scripts/build-web.js bundles this file into web-api.js.
const Anthropic = require('@anthropic-ai/sdk');
const prayer = require('../src/prayer');
const magnetic = require('./magnetic');
const i18n = require('../src/i18n');
const pkg = require('../package.json');

const ADHAN_IDS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'juma'];
const TEMP_UNITS = ['auto', 'c', 'f', 'off'];
const THEMES = ['auto', 'system', 'day', 'night', 'relaxed', 'emerald']; // the glass looks need a see-through window
const ADHAN_COUNT = 7;
const KEY = 'hilalSettings';

const DEFAULTS = {
  language: null,
  locationMode: 'auto',
  location: null,
  method: 'auto',
  madhab: 'standard',
  jumaTime: '13:30',
  hour12: false,
  adhanEnabled: true,
  adhanFor: { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true, juma: true },
  volume: 0.8,
  adhanChoice: 1,
  startup: false,
  widget: false,
  widgetTop: false,
  widgetHadith: false,
  hadithMinutes: 1440,
  tempUnit: 'auto',
  theme: 'auto',
  glass: 60,
  hijriAdjust: 0,
  updateCheck: false,
  apiKey: null, // the visitor's own key; it stays in this browser
};

let settings = { ...DEFAULTS };
function load() {
  let raw = {};
  try { raw = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* first visit, or storage is blocked */ }
  settings = { ...DEFAULTS, ...raw, adhanFor: { ...DEFAULTS.adhanFor, ...(raw.adhanFor || {}) } };
  if (!THEMES.includes(settings.theme)) settings.theme = 'auto';
  if (!i18n.LANG_CODES.includes(settings.language)) {
    const code = String(navigator.language || 'en').toLowerCase().split('-')[0];
    settings.language = code === 'nb' || code === 'nn' ? 'no' : i18n.LANG_CODES.includes(code) ? code : 'en';
  }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch { /* kept for this visit only */ }
}

// ---------- weather ----------
let weather = null;
const placeKey = () => (settings.location ? `${settings.location.lat.toFixed(2)},${settings.location.lon.toFixed(2)}` : '');

const FAMILY = { role: 'none', isWin: false, adminOk: true, name: '', cfg: {}, children: [], alerts: [], pending: [], board: null, myId: '', locked: false, parentSeen: false, taskMgrOff: false, linkError: '' };

function publicState() {
  const { apiKey, ...rest } = settings;
  return {
    settings: {
      ...rest,
      hasApiKey: !!apiKey,
      adhanUrl: `assets/adhan-${settings.adhanChoice}.mp3`,
      fajrAdhanUrl: 'assets/fajr.mp3',
      adhanCount: ADHAN_COUNT,
      adhanFileName: null,
    },
    strings: webStrings(),
    methods: prayer.METHODS,
    resolvedMethod: settings.location ? prayer.resolveMethod(settings.method, settings.location.countryCode) : null,
    qibla: settings.location ? prayer.qibla(settings.location) : null,
    // A phone's compass points to magnetic north, the Qibla is counted from true north:
    // the Qibla finder adds the difference between the two at this place.
    declination: settings.location ? magnetic.declination(settings.location.lat, settings.location.lon) : 0,
    version: pkg.version,
    seeThrough: false,
    weather: settings.tempUnit !== 'off' && weather && weather.place === placeKey() ? { c: weather.c, code: weather.code, day: weather.day } : null,
    family: { ...FAMILY },
  };
}

// The key is kept differently here than in the desktop app, so the help text says so.
function webStrings() {
  const s = i18n.strings(settings.language);
  return { ...s, apiKeyHelp: s.apiKeyHelpWeb };
}

const listeners = { state: [], prayer: [], chunk: [] };
const emit = (name, data) => listeners[name].forEach((cb) => { try { cb(data); } catch (e) { console.error(e); } });
const broadcast = () => emit('state', publicState());

async function getJson(url, ms = 8000) {
  const res = await fetch(url, { signal: AbortSignal.timeout(ms) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function refreshWeather() {
  const place = placeKey();
  if (!place || settings.tempUnit === 'off') return;
  try {
    const [lat, lon] = place.split(',');
    const j = await getJson(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day`);
    const c = j && j.current;
    if (!c || !Number.isFinite(c.temperature_2m)) throw new Error('no data');
    weather = { c: c.temperature_2m, code: Number(c.weather_code) || 0, day: c.is_day !== 0, at: Date.now(), place };
  } catch {
    if (weather && Date.now() - weather.at > 60 * 60000) weather = null;
  }
  broadcast();
}

// ---------- location ----------
// City-level location from the internet connection, as in the desktop app (no GPS question).
async function detectLocation() {
  const sources = [
    async () => {
      const j = await getJson('https://ipwho.is/');
      if (!j.success) throw new Error('lookup failed');
      return { city: j.city, country: j.country, countryCode: j.country_code, lat: j.latitude, lon: j.longitude, tz: j.timezone && j.timezone.id };
    },
    async () => {
      const j = await getJson('https://ipapi.co/json/');
      if (j.error) throw new Error('lookup failed');
      return { city: j.city, country: j.country_name, countryCode: j.country_code, lat: j.latitude, lon: j.longitude, tz: j.timezone };
    },
  ];
  for (const source of sources) {
    try {
      const loc = await source();
      if (Number.isFinite(loc.lat) && Number.isFinite(loc.lon)) {
        loc.tz = loc.tz || Intl.DateTimeFormat().resolvedOptions().timeZone;
        return loc;
      }
    } catch { /* try the next source */ }
  }
  return null;
}

async function refreshAutoLocation() {
  const loc = await detectLocation();
  if (loc && settings.locationMode === 'auto') {
    settings.location = loc;
    save();
    broadcast();
    refreshWeather();
  }
  return !!loc;
}

// ---------- prayer times ----------
function dayPlan(now = Date.now()) {
  const loc = settings.location;
  if (!loc) return null;
  const tz = prayer.safeTz(loc.tz);
  const today = prayer.cityDate(tz, new Date(now));
  return {
    tz,
    dateKey: `${today.y}-${today.m}-${today.d}`,
    yesterday: prayer.computeDay(loc, settings, prayer.addDays(today, -1)),
    today: prayer.computeDay(loc, settings, today),
    tomorrow: prayer.computeDay(loc, settings, prayer.addDays(today, 1)),
  };
}

// The adhan can only sound while this page is open.
const fired = new Set();
function tick() {
  const now = Date.now();
  const plan = dayPlan(now);
  if (!plan) return;
  for (const e of [...plan.yesterday, ...plan.today]) {
    if (!ADHAN_IDS.includes(e.id)) continue;
    const key = `${e.id}:${e.time}`;
    if (now >= e.time && now - e.time < 60000 && !fired.has(key)) {
      fired.add(key);
      if (fired.size > 50) fired.delete(fired.values().next().value);
      emit('prayer', { id: e.id, play: settings.adhanEnabled && settings.adhanFor[e.id] !== false });
    }
  }
}

// ---------- Quran ----------
const QURAN_API = 'https://api.quran.com/api/v4';
const QURAN_AUDIO_HOST = 'https://download.quranicaudio.com/';
const QURAN_RECITER = 7; // Mishari Rashid al-Afasy
// Whoever changes a translation here also changes its translator's name in that language's
// quranSource text (src/i18n.js, src/lang).
const QURAN_TR = { en: 20, nl: 144, ug: 76, tr: 77, de: 27, no: 41, fr: 31, ja: 35, ur: 234, hi: 122, id: 33, ru: 45, uz: 55, es: 83, it: 153, pt: 43, ko: 36, fi: 30, sv: 48 };
const quranPlain = (html) => String(html || '')
  .replace(/<sup[^>]*>.*?<\/sup>/g, '').replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim();
// Quran data provided by Quran Foundation. Its developer terms let an app keep a copy for no
// longer than a week. This page keeps a surah only while it is open, and a page that stays
// open drops a copy that is nearly a week old, as the desktop app does.
const QURAN_SWEEP_MS = 30 * 60000;
const QURAN_KEEP_MS = 7 * 24 * 3600000 - 2 * QURAN_SWEEP_MS;
const QURAN_CLOCK_SLACK_MS = 5 * 60000; // the device puts its clock right by a few seconds now and then
const quranRead = new Map(); // surahs read in this visit: id -> { at, data }
const quranFresh = (copy) => { const age = Date.now() - copy.at; return age > -QURAN_CLOCK_SLACK_MS && age < QURAN_KEEP_MS; };
setInterval(() => { for (const [id, copy] of quranRead) if (!quranFresh(copy)) quranRead.delete(id); }, QURAN_SWEEP_MS);

async function quranChapter(n, lang) {
  n = Math.round(Number(n));
  if (!(n >= 1 && n <= 114)) throw new Error('surah');
  const tr = QURAN_TR[lang] || 0; // Arabic: the text alone
  const id = `${n}-${tr}`;
  const had = quranRead.get(id);
  if (had && quranFresh(had)) return had.data;
  quranRead.delete(id);
  const verses = [];
  for (let page = 1; page;) {
    const j = await getJson(`${QURAN_API}/verses/by_chapter/${n}?words=true&word_fields=text_uthmani&per_page=50&page=${page}${tr ? `&translations=${tr}` : ''}`, 20000);
    for (const v of j.verses) {
      verses.push({
        n: v.verse_number,
        w: v.words.filter((w) => w.char_type_name === 'word').map((w) => w.text_uthmani),
        t: tr ? quranPlain(v.translations && v.translations[0] && v.translations[0].text) : '',
      });
    }
    page = j.pagination && j.pagination.next_page;
  }
  const a = (await getJson(`${QURAN_API}/chapter_recitations/${QURAN_RECITER}/${n}?segments=true`, 20000)).audio_file;
  if (!a || !String(a.audio_url).startsWith(QURAN_AUDIO_HOST)) throw new Error('audio');
  const times = {};
  for (const ts of a.timestamps || []) {
    const verse = Number(String(ts.verse_key).split(':')[1]);
    const seg = (ts.segments || []).filter((s) => s.length === 3 && s.every(Number.isFinite)).sort((x, y) => x[1] - y[1]);
    times[verse] = { from: ts.timestamp_from, to: ts.timestamp_to, seg };
  }
  const data = { verses, times, audio: a.audio_url };
  if (verses.length) quranRead.set(id, { at: Date.now(), data });
  return data;
}

// ---------- AI assistant ----------
// The same assistant as in the desktop app, with the visitor's own key. The request goes
// from this browser straight to Anthropic; the key is kept in this browser only.
const AI_SYSTEM = `You are a knowledgeable, gentle assistant inside a Muslim prayer-times app. People ask you about Islam: beliefs, worship, the Quran, hadith, the lives of the prophets and companions, history, and everyday practice.

Accuracy matters more than anything else here, because people may act on what you say. Quote the Quran only when you are confident of the wording, and give the surah and ayah number. For hadith, name the collection (for example Sahih al-Bukhari or Sahih Muslim) and mention the grading when you know it; if you are not sure a narration is authentic or cannot recall its source, say so plainly instead of presenting it as established. Never invent a reference.

Where the schools of law differ, say that they differ and summarise the main positions fairly instead of presenting one as the only view. For personal rulings that depend on someone's circumstances (divorce, inheritance, medical matters, finance), explain the general principles and recommend asking a qualified local scholar.

Answer in the language the person writes in. The app is used in many languages, among them English, Uyghur (Arabic script), Arabic, Urdu, Hindi, Indonesian, Turkish, Uzbek, Russian, Dutch, German, French, Spanish, Italian, Portuguese, Norwegian, Swedish, Finnish, Japanese and Korean. Write in plain text without Markdown symbols such as asterisks or pound signs, because the chat window shows text exactly as written. Keep answers focused; tell stories warmly and at a comfortable length. If asked about something unrelated to Islam, answer briefly and kindly.`;

const aiStreams = new Map();
async function aiSend({ id, messages } = {}) {
  const s = i18n.strings(settings.language);
  if (!settings.apiKey) return { ok: false, error: s.aiNeedKey };
  const history = (Array.isArray(messages) ? messages : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-40)
    .map((m) => ({ role: m.role, content: m.content }));
  if (!history.length) return { ok: false, error: '' };
  const client = new Anthropic({ apiKey: settings.apiKey, dangerouslyAllowBrowser: true });
  try {
    const stream = client.beta.messages.stream({
      model: 'claude-opus-5-5',
      max_tokens: 32000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: AI_SYSTEM,
      messages: history,
    });
    aiStreams.set(id, stream);
    stream.on('text', (delta) => emit('chunk', { id, text: delta }));
    const final = await stream.finalMessage();
    if (final.stop_reason === 'refusal') return { ok: false, error: s.aiDeclined };
    return { ok: true };
  } catch (err) {
    if (err instanceof Anthropic.APIUserAbortError) return { ok: true, aborted: true };
    if (err instanceof Anthropic.AuthenticationError || err instanceof Anthropic.PermissionDeniedError) return { ok: false, error: s.aiBadKey };
    if (err instanceof Anthropic.RateLimitError) return { ok: false, error: s.aiBusy };
    if (err instanceof Anthropic.APIError && err.status >= 500) return { ok: false, error: s.aiBusy };
    return { ok: false, error: s.aiError.replace('{e}', err && err.message ? err.message : String(err)) };
  } finally {
    aiStreams.delete(id);
  }
}

// ---------- the api the pages use ----------
const nothing = () => {};
const no = async () => ({ ok: false, error: '' });

function setSettings(patch) {
  const p = patch || {};
  if (i18n.LANG_CODES.includes(p.language)) settings.language = p.language;
  if (p.method === 'auto' || prayer.METHODS.includes(p.method)) settings.method = p.method;
  if (p.madhab === 'standard' || p.madhab === 'hanafi') settings.madhab = p.madhab;
  if (typeof p.jumaTime === 'string' && /^\d{1,2}:\d{2}$/.test(p.jumaTime)) settings.jumaTime = p.jumaTime;
  if (typeof p.hour12 === 'boolean') settings.hour12 = p.hour12;
  if (typeof p.adhanEnabled === 'boolean') settings.adhanEnabled = p.adhanEnabled;
  if (Number.isInteger(p.adhanChoice) && p.adhanChoice >= 1 && p.adhanChoice <= ADHAN_COUNT) settings.adhanChoice = p.adhanChoice;
  if (typeof p.volume === 'number') settings.volume = Math.min(1, Math.max(0, p.volume));
  if (p.adhanFor && typeof p.adhanFor === 'object') {
    for (const id of ADHAN_IDS) if (typeof p.adhanFor[id] === 'boolean') settings.adhanFor[id] = p.adhanFor[id];
  }
  if (TEMP_UNITS.includes(p.tempUnit)) { const was = settings.tempUnit; settings.tempUnit = p.tempUnit; if (was === 'off' && p.tempUnit !== 'off') refreshWeather(); }
  if (typeof p.theme === 'string') settings.theme = THEMES.includes(p.theme) ? p.theme : 'auto'; // the header button would step to a glass look next
  if (Number.isInteger(p.hijriAdjust) && Math.abs(p.hijriAdjust) <= 2) settings.hijriAdjust = p.hijriAdjust;
  save();
  broadcast();
  return publicState();
}

load();
document.documentElement.classList.add('web');

window.api = {
  getState: async () => publicState(),
  getTimes: async () => {
    const plan = dayPlan();
    return plan ? { tz: plan.tz, dateKey: plan.dateKey, today: plan.today, tomorrow: plan.tomorrow } : null;
  },
  timesRange: async (y, m, d, n) => {
    const loc = settings.location;
    const days = loc ? prayer.computeRange(loc, settings, { y, m, d }, n) : null;
    return days ? { tz: prayer.safeTz(loc.tz), days } : null;
  },
  setSettings: async (patch) => setSettings(patch),
  locateAuto: async () => {
    settings.locationMode = 'auto';
    save();
    const ok = await refreshAutoLocation();
    broadcast();
    return ok;
  },
  searchCities: async (query) => {
    const q = String(query || '').trim().slice(0, 80);
    if (q.length < 2) return [];
    const lang = ['nl', 'tr', 'de', 'fr', 'ja', 'es', 'it', 'pt', 'ru'].includes(settings.language) ? settings.language : 'en';
    try {
      const j = await getJson(`https://geocoding-api.open-meteo.com/v1/search?count=8&format=json&language=${lang}&name=${encodeURIComponent(q)}`);
      return (j.results || []).map((r) => ({
        city: r.name, region: r.admin1 || '', country: r.country || '', countryCode: r.country_code || '',
        lat: r.latitude, lon: r.longitude, tz: r.timezone || 'UTC',
      }));
    } catch {
      return [];
    }
  },
  setLocation: async (loc) => {
    if (!loc || !Number.isFinite(loc.lat) || !Number.isFinite(loc.lon)) return false;
    settings.locationMode = 'manual';
    settings.location = {
      city: String(loc.city || ''), country: String(loc.country || ''), countryCode: String(loc.countryCode || ''),
      lat: loc.lat, lon: loc.lon, tz: prayer.safeTz(String(loc.tz || 'UTC')),
    };
    save();
    broadcast();
    refreshWeather();
    return true;
  },
  pickAdhan: async () => publicState(),
  adhanState: nothing,
  setApiKey: async (key) => { settings.apiKey = String(key || '').trim() || null; save(); broadcast(); return publicState(); },
  aiSend: (payload) => aiSend(payload),
  aiCancel: (id) => { const st = aiStreams.get(id); if (st) st.abort(); },
  quranChapter: (n, lang) => quranChapter(n, lang),
  familySetup: no, familyAuth: no, familyLeave: no,
  familyTaskMgr: async () => ({ ...FAMILY }),
  familyName: nothing, familyCfg: nothing, familyUnlock: nothing, familyForget: nothing, familyConfirmPrayer: nothing,
  familyAddPrayer: nothing, familyClearAlerts: nothing, familyTestLock: nothing, familyQuit: nothing,
  lockInfo: async () => null, lockPin: no,
  updateRun: async () => ({ status: 'error', error: '' }),
  updatePage: nothing, onUpdateProgress: nothing, onUpdateAvailable: nothing,
  showMain: nothing, winMin: nothing, winClose: nothing, widgetSize: nothing,
  remindInfo: async () => null, remindClose: nothing, remindTest: nothing,
  onFamily: nothing,
  onState: (cb) => listeners.state.push(cb),
  onPrayer: (cb) => listeners.prayer.push(cb),
  onAdhanStop: nothing,
  onAiChunk: (cb) => listeners.chunk.push(cb),
};

// As the desktop app does on start: find the place, fetch the weather, watch the clock.
if (settings.locationMode === 'auto') refreshAutoLocation(); else refreshWeather();
setInterval(tick, 1000);
setInterval(refreshWeather, 30 * 60000);
setInterval(() => { if (settings.locationMode === 'auto' && !settings.location) refreshAutoLocation(); }, 60000);
