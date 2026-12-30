// Checks that a surah which was read is kept for less than a week and then removed, in the
// desktop app (main.js) and in the web version (web/api.js). Quran Foundation's developer
// terms let an app keep a copy "no longer than 1 week".
// Nothing is asked from the internet: the answers of the API are made up here.
// Run: node scripts/test-quran-keep.js
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const WEEK = 7 * 24 * 3600000;
const MINUTE = 60000;
let failed = 0;
const check = (what, ok) => { if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); };
const part = (file, from, to) => {
  const text = fs.readFileSync(path.join(root, file), 'utf8');
  const a = text.indexOf(from);
  const b = text.indexOf(to, a);
  if (a < 0 || b < 0) throw new Error(`${file}: the Quran part was not found`);
  return text.slice(a, b);
};

// What the API answers: one verse of two words, and the recording with its word timings.
const VERSES = { verses: [{ verse_number: 1, words: [{ char_type_name: 'word', text_uthmani: 'a' }, { char_type_name: 'word', text_uthmani: 'b' }, { char_type_name: 'end', text_uthmani: '1' }], translations: [{ text: 'In the name<sup foot_note="1">1</sup> of God' }] }], pagination: { next_page: null } };
const AUDIO = { audio_file: { audio_url: 'https://download.quranicaudio.com/test.mp3', timestamps: [{ verse_key: '1:1', timestamp_from: 0, timestamp_to: 900, segments: [[1, 0, 400], [2, 400, 900]] }] } };
const net = { asked: 0, online: true };
const answer = (url) => {
  net.asked++;
  if (!net.online) throw new Error('offline');
  return url.includes('/chapter_recitations/') ? AUDIO : VERSES;
};
const rejects = async (promise) => { try { await promise; return false; } catch { return true; } };

async function desktop() {
  console.log('desktop app (main.js)');
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'hilal-quran-test-'));
  const ctx = vm.createContext({
    path, fs, AbortSignal,
    app: { getPath: () => userData },
    fetch: async (url) => ({ ok: true, json: async () => answer(String(url)) }),
  });
  vm.runInContext(part('main.js', '// ---------- Quran ----------', '// ---------- IPC ----------'), ctx);
  const q = vm.runInContext('({ quranChapter, quranSweep, quranDir, QURAN_KEEP_MS, QURAN_SWEEP_MS, QURAN_CLOCK_SLACK_MS })', ctx);
  const file = (name) => path.join(q.quranDir(), name);
  const age = (name, ms) => { const at = new Date(Date.now() - ms); fs.utimesSync(file(name), at, at); };
  const asks = async (fn) => { const before = net.asked; await fn(); return net.asked - before; };
  const saved = 's1-t20-r7.json';
  try {
    check('a copy is removed before a week is over, also at the latest sweep', q.QURAN_KEEP_MS + q.QURAN_SWEEP_MS + q.QURAN_CLOCK_SLACK_MS <= WEEK && q.QURAN_KEEP_MS > 6 * 24 * 3600000);

    let data;
    check('the first read asks the API', await asks(async () => { data = await q.quranChapter(1, 'en'); }) === 2);
    check('the surah has its words, its translation without footnote marks, and its timings', data.verses.length === 1 && data.verses[0].w.join(' ') === 'a b' && data.verses[0].t === 'In the name of God' && data.times[1].seg.length === 2 && data.audio === AUDIO.audio_file.audio_url);
    check('it is saved on the computer', fs.existsSync(file(saved)));
    check('a second read uses the saved copy', await asks(() => q.quranChapter(1, 'en')) === 0);

    age(saved, q.QURAN_KEEP_MS - MINUTE);
    check('a copy just under the limit is still used', await asks(() => q.quranChapter(1, 'en')) === 0);

    age(saved, q.QURAN_KEEP_MS + MINUTE);
    check('a copy over the limit is fetched again', await asks(() => q.quranChapter(1, 'en')) === 2);
    check('and the new copy counts from now', Date.now() - fs.statSync(file(saved)).mtimeMs < MINUTE);

    age(saved, -10000);
    check('a copy a few seconds ahead of the clock is still used', await asks(() => q.quranChapter(1, 'en')) === 0);

    age(saved, -24 * 3600000);
    check('a copy with a time a day in the future is fetched again', await asks(() => q.quranChapter(1, 'en')) === 2);

    fs.writeFileSync(file(saved), '{ not json');
    check('a copy that cannot be read is fetched again', await asks(() => q.quranChapter(1, 'en')) === 2 && JSON.parse(fs.readFileSync(file(saved), 'utf8')).verses.length === 1);

    age(saved, 8 * 24 * 3600000);
    net.online = false;
    check('without internet an old copy is not shown', await rejects(q.quranChapter(1, 'en')));
    check('and it is removed', !fs.existsSync(file(saved)));
    net.online = true;

    // The sweep: only this app's own old files go.
    for (const name of ['s2-t20-r7.json', 's3-t20-r7.json', 's4-t0-r7.json', 's5-t20-r7.json', 'notes.txt', 'other.json']) fs.writeFileSync(file(name), '{}');
    age('s2-t20-r7.json', 24 * 3600000);
    age('s3-t20-r7.json', 8 * 24 * 3600000);
    age('s4-t0-r7.json', q.QURAN_KEEP_MS + MINUTE);
    age('s5-t20-r7.json', -24 * 3600000);
    age('notes.txt', 30 * 24 * 3600000);
    age('other.json', 30 * 24 * 3600000);
    q.quranSweep();
    const left = fs.readdirSync(q.quranDir()).sort().join(' ');
    check(`the sweep removes old copies and nothing else (left: ${left})`, left === 'notes.txt other.json s2-t20-r7.json');

    fs.rmSync(q.quranDir(), { recursive: true, force: true });
    let threw = false;
    try { q.quranSweep(); } catch { threw = true; }
    check('the sweep does nothing when no surah was saved yet', !threw);
  } finally {
    fs.rmSync(userData, { recursive: true, force: true });
  }
}

async function web() {
  console.log('web version (web/api.js)');
  let now = 1800000000000;
  let sweep = null;
  let every = 0;
  const ctx = vm.createContext({
    Date: { now: () => now },
    getJson: async (url) => answer(String(url)),
    setInterval: (fn, ms) => { sweep = fn; every = ms; },
  });
  vm.runInContext(part('web/api.js', '// ---------- Quran ----------', '// ---------- AI assistant ----------'), ctx);
  const q = vm.runInContext('({ quranChapter, quranRead, QURAN_KEEP_MS, QURAN_SWEEP_MS, QURAN_CLOCK_SLACK_MS })', ctx);
  const asks = async (fn) => { const before = net.asked; await fn(); return net.asked - before; };

  check('a copy is dropped before a week is over, also at the latest sweep', q.QURAN_KEEP_MS + q.QURAN_SWEEP_MS + q.QURAN_CLOCK_SLACK_MS <= WEEK && every === q.QURAN_SWEEP_MS && typeof sweep === 'function');
  check('the first read asks the API', await asks(() => q.quranChapter(1, 'en')) === 2);
  check('a second read uses the copy of this visit', await asks(() => q.quranChapter(1, 'en')) === 0);
  now += q.QURAN_KEEP_MS - MINUTE;
  check('a copy just under the limit is still used', await asks(() => q.quranChapter(1, 'en')) === 0);
  now += 2 * MINUTE;
  check('a copy over the limit is fetched again', await asks(() => q.quranChapter(1, 'en')) === 2);
  now -= 10000;
  check('a copy a few seconds ahead of the clock is still used', await asks(() => q.quranChapter(1, 'en')) === 0);
  now -= 24 * 3600000;
  check('a copy with a time a day in the future is fetched again', await asks(() => q.quranChapter(1, 'en')) === 2);

  await q.quranChapter(2, 'en');
  now += 3 * 24 * 3600000;
  await q.quranChapter(3, 'en');
  now += 5 * 24 * 3600000; // surahs 1 and 2 are 8 days old, surah 3 is 5 days old
  sweep();
  check(`the sweep drops old copies and keeps the others (left: ${[...q.quranRead.keys()].join(' ')})`, [...q.quranRead.keys()].join(' ') === '3-20');

  net.online = false;
  check('without internet an old copy is not shown', await rejects(q.quranChapter(1, 'en')));
  check('a copy that is still in time is shown without internet', await asks(() => q.quranChapter(3, 'en')) === 0);
  net.online = true;
}

(async () => {
  await desktop();
  await web();
  if (failed) { console.error(`${failed} check(s) failed`); process.exit(1); }
  console.log('all checks passed');
})().catch((e) => { console.error(e); process.exit(1); });
