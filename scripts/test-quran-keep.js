// Checks that a surah which was read is kept for less than a week and then removed, in the
// desktop app (main.js) and in the web version (web/api.js). Quran Foundation's developer
// terms let an app keep a copy "no longer than 1 week". Also checks the recitation of the
// widget's duas: its timings are asked from the API when a dua is played, kept under a week
// too, and are not in the app's own files (src/wisdom.js).
// And the Quran data that is in the app's own files: the surah list, and the Arabic text of
// the duas, which is the Tanzil Project's and has to keep its notice, its credit and its link.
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
// One verse as recited, as the API gives it: the file and [word - 1, word, from, to] per word.
const RECITED = {
  '20:114': { url: 'Alafasy/mp3/020114.mp3', segments: [[0, 1, 30, 1000], [1, 2, 1010, 2000], [2, 3, 2010, 3000], [3, 4, 3010, 4000]] },
  '20:25': { url: 'Alafasy/mp3/020025.mp3', segments: [[0, 1, 50, 700], [1, 2, 740, 1340], [2, 3, 1350, 2030]] },
  '20:26': { url: 'Alafasy/mp3/020026.mp3', segments: [[0, 1, 100, 940], [1, 2, 950, 3030]] },
  '1:1': { url: 'https://example.org/001001.mp3', segments: [[0, 1, 0, 500]] }, // a file on another host
  '1:2': { url: 'Alafasy/mp3/001002.mp3', segments: [] }, // a verse without timings
};
const net = { asked: 0, online: true };
const answer = (url) => {
  net.asked++;
  if (!net.online) throw new Error('offline');
  const verse = /\/by_ayah\/(\d+:\d+)\?fields=segments$/.exec(url);
  if (verse) return { audio_files: RECITED[verse[1]] ? [{ verse_key: verse[1], ...RECITED[verse[1]] }] : [] };
  return url.includes('/chapter_recitations/') ? AUDIO : VERSES;
};
const rejects = async (promise) => { try { await promise; return false; } catch { return true; } };

async function desktop() {
  console.log('desktop app (main.js)');
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'hilal-quran-test-'));
  const ctx = vm.createContext({
    path, fs, AbortSignal, URL,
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

// The recitation of a dua on the widget.
async function duas() {
  console.log('the widget\'s duas (main.js, src/wisdom.js)');
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'hilal-quran-test-'));
  const ctx = vm.createContext({
    path, fs, AbortSignal, URL,
    app: { getPath: () => userData },
    fetch: async (url) => ({ ok: true, json: async () => answer(String(url)) }),
  });
  vm.runInContext(part('main.js', '// ---------- Quran ----------', '// ---------- IPC ----------'), ctx);
  const q = vm.runInContext('({ quranDua, quranSweep, quranDir, QURAN_KEEP_MS })', ctx);
  const file = (name) => path.join(q.quranDir(), name);
  const age = (name, ms) => { const at = new Date(Date.now() - ms); fs.utimesSync(file(name), at, at); };
  const asks = async (fn) => { const before = net.asked; await fn(); return net.asked - before; };
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const saved = 'v20-114-r7.json';
  try {
    let got;
    check('playing a dua asks the API for its verse', await asks(async () => { got = await q.quranDua([['20:114', 3, 4]]); }) === 1);
    check('the answer has the file, where the dua begins, and the time of each word', same(got, [{ url: 'https://verses.quran.com/Alafasy/mp3/020114.mp3', from: 2010, to: null, words: [[2010, 3000], [3010, 4000]] }]));
    check('the verse\'s recitation is saved on the computer', fs.existsSync(file(saved)));
    check('a dua that ends before its verse does stops after its last word, from the saved copy', await asks(async () => { got = await q.quranDua([['20:114', 1, 2]]); }) === 0 && same(got, [{ url: 'https://verses.quran.com/Alafasy/mp3/020114.mp3', from: 30, to: 2000, words: [[30, 1000], [1010, 2000]] }]));
    check('a dua of two verses has two parts', await asks(async () => { got = await q.quranDua([['20:25', 2, 3], ['20:26', 1, 2]]); }) === 2 && same(got, [{ url: 'https://verses.quran.com/Alafasy/mp3/020025.mp3', from: 740, to: null, words: [[740, 1340], [1350, 2030]] }, { url: 'https://verses.quran.com/Alafasy/mp3/020026.mp3', from: 100, to: null, words: [[100, 940], [950, 3030]] }]));

    age(saved, q.QURAN_KEEP_MS - MINUTE);
    check('a copy just under the limit is still used', await asks(() => q.quranDua([['20:114', 3, 4]])) === 0);
    age(saved, q.QURAN_KEEP_MS + MINUTE);
    check('a copy over the limit is fetched again', await asks(() => q.quranDua([['20:114', 3, 4]])) === 1 && Date.now() - fs.statSync(file(saved)).mtimeMs < MINUTE);

    net.online = false;
    check('a copy that is still in time works without internet', await asks(() => q.quranDua([['20:114', 3, 4]])) === 0);
    age(saved, 8 * 24 * 3600000);
    check('without internet an old copy is not used', await rejects(q.quranDua([['20:114', 3, 4]])));
    check('and it is removed', !fs.existsSync(file(saved)));
    net.online = true;

    check('a word the API gives no time for is an error, not a guess', await rejects(q.quranDua([['20:114', 3, 5]])) && await rejects(q.quranDua([['1:2', 1, 1]])) && await rejects(q.quranDua([['9:9', 1, 2]])));
    check('a recording on another host is refused', await rejects(q.quranDua([['1:1', 1, 1]])) && !fs.existsSync(file('v1-1-r7.json')));
    const wrong = [null, 'x', [], [['../x', 1, 2]], [['20:114', 0, 2]], [['20:114', 3, 2]], [['20:114', 1.5, 2]], [['20:114']], [[20, 1, 2]], new Array(7).fill(['20:114', 1, 2])];
    let refused = 0;
    const asked = await asks(async () => { for (const w of wrong) if (await rejects(q.quranDua(w))) refused++; });
    check('a wrong request is refused without asking the API', refused === wrong.length && asked === 0);

    await q.quranDua([['20:25', 2, 3], ['20:26', 1, 2]]);
    age('v20-25-r7.json', 8 * 24 * 3600000);
    q.quranSweep();
    const left = fs.readdirSync(q.quranDir()).sort().join(' ');
    check(`the sweep removes an old verse recitation and keeps the others (left: ${left})`, left === 'v20-114-r7.json v20-26-r7.json');
  } finally {
    fs.rmSync(userData, { recursive: true, force: true });
  }

  // The app's own file says only which words of which verse a dua is.
  const text = fs.readFileSync(path.join(root, 'src', 'wisdom.js'), 'utf8');
  const box = { window: {} };
  vm.runInNewContext(text, box);
  const list = box.window.WISDOM.duas;
  const recited = list.filter((d) => d.parts);
  const plain = recited.every((d) => /^\[\["\d{1,3}:\d{1,3}",\d+,\d+\](,\["\d{1,3}:\d{1,3}",\d+,\d+\])*\]$/.test(JSON.stringify(d.parts)));
  check(`src/wisdom.js holds no timings: each of the ${recited.length} recited duas names only its verse and word numbers`, recited.length > 0 && plain && !/\.mp3|"words"|"url"|"from"/.test(text));
  const counts = list.filter((d) => {
    const words = d.ar.split(' ').length;
    const covered = d.parts ? d.parts.reduce((n, p) => n + p[2] - p[1] + 1, 0) : words;
    return words !== d.tr.length || words !== covered;
  });
  check(`every dua has as many Arabic words as pieces in English letters and as words in its parts (${list.length} duas)`, counts.length === 0);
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

// The Quran data in the app's own files.
function own() {
  console.log('the app\'s own Quran files (src/quran-list.js, src/wisdom.js, src/index.html)');
  const read = (f) => fs.readFileSync(path.join(root, 'src', f), 'utf8');

  const list = vm.runInNewContext(`${read('quran-list.js')}\n;QURAN_LIST`);
  const shaped = list.every((s) => s.length === 4 && typeof s[0] === 'string' && /\S/.test(s[0]) && /^[\u0621-\u064A ]+$/.test(s[1]) && Number.isInteger(s[2]) && s[2] > 0 && (s[3] === 0 || s[3] === 1));
  const verses = list.reduce((n, s) => n + s[2], 0);
  check(`the surah list has 114 surahs and 6236 verses (found ${list.length} and ${verses})`, shaped && list.length === 114 && verses === 6236);
  check('only surah 1 and surah 9 have no basmala written before them', list.map((s, i) => (s[3] ? 0 : i + 1)).filter(Boolean).join(' ') === '1 9');

  const wisdom = read('wisdom.js');
  const box = { window: {} };
  vm.runInNewContext(wisdom, box);
  // The letters and marks of Tanzil's simple text, single spaces between the words, nothing else.
  const clean = box.window.WISDOM.duas.every((d) => /^[\u0621-\u063A\u0641-\u0652\u0670]+( [\u0621-\u063A\u0641-\u0652\u0670]+)*$/.test(d.ar));
  check('the Arabic text of every dua is Arabic letters and marks with single spaces', clean);
  check('src/wisdom.js keeps the Tanzil Project\'s notice', ['PLEASE DO NOT REMOVE OR CHANGE THIS COPYRIGHT BLOCK', 'Tanzil Quran Text (Simple, Version 1.1)', 'Copyright (C) 2007-', 'License: Creative Commons Attribution 3.0', 'TERMS OF USE:', 'http://tanzil.net/updates/'].every((line) => wisdom.includes(line)));
  const page = read('index.html');
  check('the app names the Tanzil Project as the source, with a link to tanzil.net', /<a href="https:\/\/tanzil\.net\/" target="_blank"[^>]*>Tanzil Project \(tanzil\.net\)<\/a>/.test(page) && page.includes('data-i18n="duaSource"'));
  const langs = [read('i18n.js'), ...fs.readdirSync(path.join(root, 'src', 'lang')).map((f) => read(`lang/${f}`))].join('\n');
  check('the line in front of that link is there in all 20 languages', (langs.match(/^ *duaSource: ".+",$/gm) || []).length === 20);
}

(async () => {
  await desktop();
  await duas();
  await web();
  own();
  if (failed) { console.error(`${failed} check(s) failed`); process.exit(1); }
  console.log('all checks passed');
})().catch((e) => { console.error(e); process.exit(1); });
