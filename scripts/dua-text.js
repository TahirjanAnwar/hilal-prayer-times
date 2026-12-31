// The Arabic text of the widget's Quran duas (src/wisdom.js) is the Tanzil Project's Quran
// text, word for word. This script checks the file against a copy of that text, and can write
// the words into it.
//
//   node scripts/dua-text.js <quran-simple.txt>            checks; changes nothing
//   node scripts/dua-text.js <quran-simple.txt> --write    puts Tanzil's words into src/wisdom.js
//
// The text file is not kept in this repository. It comes from https://tanzil.net/download/ :
// text type "Simple", every "Include ..." box unticked, file format "Text (with aya numbers)".
// Its lines look like "20|114|" followed by the verse.
//
// A dua's `parts` number the words of a verse the way the recitation does, which is how the
// Uthmani script writes them. In the verses used so far Tanzil's simple text differs from that
// in one way only: it writes the calling word "ya" apart from the word it calls, where the
// Uthmani script writes the two as one word. So "ya" is counted together with the word after
// it. When a new dua comes out one word off, look at its verse for another such pair.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const [, , tanzilPath, flag] = process.argv;
if (!tanzilPath || (flag && flag !== '--write')) {
  console.error('usage: node scripts/dua-text.js <quran-simple.txt> [--write]');
  process.exit(2);
}
const file = path.join(__dirname, '..', 'src', 'wisdom.js');
const CALLING = ['\u064A\u064E\u0627', '\u0648\u064E\u064A\u064E\u0627']; // "ya" and "wa ya"

// Tanzil's verses, as lists of words.
const lines = new Map();
for (const line of fs.readFileSync(tanzilPath, 'utf8').split(/\r?\n/)) {
  const m = /^(\d+)\|(\d+)\|(.+)$/.exec(line);
  if (m) lines.set(`${m[1]}:${m[2]}`, m[3].trim().split(/ +/));
}
if (lines.size !== 6236) {
  console.error(`${tanzilPath}: ${lines.size} verses found, 6236 expected. Is this Tanzil's text with aya numbers?`);
  process.exit(2);
}
const basmala = lines.get('1:1').join(' ');
function verseWords(key) {
  let words = lines.get(key);
  if (!words) throw new Error(`no verse ${key} in the Tanzil text`);
  const [surah, verse] = key.split(':');
  // Tanzil writes the basmala in front of the first verse of a surah. It is not part of that
  // verse, except in surah 1, where it is verse 1 itself. Surah 9 has none.
  if (verse === '1' && surah !== '1' && surah !== '9') {
    if (words.slice(0, 4).join(' ') !== basmala) throw new Error(`${key}: the basmala was expected in front of this verse`);
    words = words.slice(4);
  }
  const counted = [];
  for (let i = 0; i < words.length; i++) {
    if (CALLING.includes(words[i]) && i + 1 < words.length) { counted.push(`${words[i]} ${words[i + 1]}`); i++; } else counted.push(words[i]);
  }
  return counted;
}

const source = fs.readFileSync(file, 'utf8');
const box = { window: {} };
vm.runInNewContext(source, box);
const duas = box.window.WISDOM.duas;

const problems = [];
const wanted = duas.map((d, i) => {
  if (!d.parts) return null; // not from the Quran: no verse to take the words from
  const words = [];
  for (const [key, first, last] of d.parts) {
    const verse = verseWords(key);
    if (last > verse.length) { problems.push(`dua ${i + 1}: verse ${key} has ${verse.length} words, the dua asks for word ${last}`); return null; }
    words.push(...verse.slice(first - 1, last));
  }
  // The widget tells words apart by the spaces between them.
  if (words.some((w) => w.includes(' '))) { problems.push(`dua ${i + 1} (${d.ref}): it has "ya" and the word it calls, which count as one word; the widget cannot show that yet`); return null; }
  return words.join(' ');
});

const changed = wanted.map((text, i) => (text !== null && text !== duas[i].ar ? i : -1)).filter((i) => i >= 0);
const recited = wanted.filter((t) => t !== null).length;

if (flag === '--write' && !problems.length) {
  // The duas stand in the file in order, each with one  ar: '...'  entry.
  let n = -1;
  const out = source.replace(/\bar: '([^']*)'/g, (all, old) => {
    n++;
    if (old !== duas[n].ar) throw new Error(`dua ${n + 1}: the file does not read as expected`);
    return wanted[n] === null ? all : `ar: '${wanted[n]}'`;
  });
  if (n + 1 !== duas.length) throw new Error(`${n + 1} "ar" entries found for ${duas.length} duas`);
  if (out !== source) fs.writeFileSync(file, out);
  console.log(`${recited} Quran duas: ${changed.length} written from the Tanzil text, ${recited - changed.length} were the same already.`);
  for (const i of changed) console.log(`  dua ${i + 1} (${duas[i].ref})`);
  process.exit(0);
}

for (const i of changed) {
  problems.push(`dua ${i + 1} (${duas[i].ref}) differs from the Tanzil text:\n    file:   ${duas[i].ar}\n    Tanzil: ${wanted[i]}`);
}
if (problems.length) {
  console.log(problems.join('\n'));
  console.log(`\n${problems.length} problem(s) in ${recited} Quran duas.`);
  process.exit(1);
}
console.log(`All ${recited} Quran duas are word for word the Tanzil text.`);
