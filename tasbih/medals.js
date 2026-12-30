// The four medals of a day: their pictures, and the moment one is earned.
import { dates, number, word } from './app.js';
import { cheer } from './sound.js';
import { $, medalOf, MEDALS, s } from './store.js';

const TONES = { // light, middle, dark, ribbon
  bronze: ['#f6cba4', '#bd7540', '#6b3714', '#8c4a2b'],
  silver: ['#ffffff', '#b3bfcb', '#5f6d7b', '#5d7389'],
  gold: ['#fff1b5', '#e2ac31', '#87580a', '#a8322f'],
  diamond: ['#ffffff', '#9adcf5', '#2b7ca6', '#2f5fa8'],
};

// The colours of the pictures, once for the whole page.
export function addTones() {
  const stops = (a, b, c) => `<stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>`;
  const box = document.createElement('div');
  box.className = 'tb-tones';
  box.innerHTML = `<svg width="0" height="0" aria-hidden="true"><defs>${MEDALS.map(({ id }) => {
    const [a, b, c] = TONES[id];
    return `<linearGradient id="tbRim-${id}" x1="0" y1="0" x2="1" y2="1">${stops(a, b, c)}</linearGradient>
      <linearGradient id="tbFace-${id}" x1="1" y1="1" x2="0" y2="0">${stops(a, b, c)}</linearGradient>
      <radialGradient id="tbGlow-${id}" cx=".35" cy=".28" r=".9"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
  }).join('')}</defs></svg>`;
  $('tasbih').append(box);
}

const star = (cx, cy, r) => Array.from({ length: 16 }, (_, i) => {
  const a = (Math.PI * i) / 8, k = i % 2 ? r * 0.765 : r; // two squares, one turned: an eight-pointed star
  return `${(cx + Math.sin(a) * k).toFixed(1)},${(cy - Math.cos(a) * k).toFixed(1)}`;
}).join(' ');

function middle(id) {
  const [a, b, c] = TONES[id];
  if (id !== 'diamond') return `<polygon points="${star(50, 74, 23)}" fill="url(#tbGlow-${id})" stroke="${c}" stroke-opacity=".55" stroke-width="1"/><circle cx="50" cy="74" r="9.500" fill="url(#tbFace-${id})"/>`;
  return `<g stroke="${c}" stroke-opacity=".5" stroke-width=".8" stroke-linejoin="round">
    <polygon points="37,60 63,60 73,71 50,96 27,71" fill="${b}"/>
    <polygon points="37,60 43,71 27,71" fill="#e8f8ff"/><polygon points="37,60 50,60 43,71" fill="#ffffff"/>
    <polygon points="50,60 57,71 43,71" fill="#c9eefc"/><polygon points="50,60 63,60 57,71" fill="#eefaff"/>
    <polygon points="63,60 73,71 57,71" fill="${b}"/><polygon points="27,71 43,71 50,96" fill="#bfeafb"/>
    <polygon points="43,71 57,71 50,96" fill="${a}"/><polygon points="57,71 73,71 50,96" fill="#5fb4d9"/></g>`;
}

export function medalPicture(id) {
  const [, , c, ribbon] = TONES[id];
  return `<svg class="tb-medal" viewBox="0 0 100 118" aria-hidden="true">
    <polygon points="22,0 43,0 60,40 41,48" fill="${ribbon}"/><polygon points="29,0 36,0 53,43 47,45" fill="#fff" fill-opacity=".5"/>
    <polygon points="78,0 57,0 40,40 59,48" fill="${ribbon}"/><polygon points="71,0 64,0 47,43 53,45" fill="#fff" fill-opacity=".5"/>
    <circle cx="50" cy="74" r="42" fill="url(#tbRim-${id})" stroke="${c}" stroke-opacity=".6"/>
    <circle cx="50" cy="74" r="35" fill="url(#tbFace-${id})"/>
    <circle cx="50" cy="74" r="32" fill="url(#tbGlow-${id})" stroke="${c}" stroke-opacity=".35"/>
    ${middle(id)}
    <path d="M18 62a34 34 0 0 1 40-21" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
}
// For the days of the calendar: only the disc.
export const medalDot = (id) => `<svg class="tb-dot" viewBox="7 31 86 86" aria-hidden="true"><circle cx="50" cy="74" r="42" fill="url(#tbRim-${id})" stroke="${TONES[id][2]}" stroke-width="3"/><circle cx="50" cy="74" r="28" fill="url(#tbGlow-${id})"/></svg>`;

/* ---------- a medal is earned ---------- */
let timer = 0;
export function award(today) {
  const medal = medalOf(today);
  if (!medal || medal.at !== today) return false;
  const box = $('tbAward');
  box.innerHTML = `<div class="tb-rays ${medal.id}"></div>${medalPicture(medal.id)}<span></span><strong></strong><small></small>`;
  box.querySelector('span').textContent = word('tbNew');
  box.querySelector('strong').textContent = word(medal.name);
  box.querySelector('small').textContent = `${dates().today}: ${number(medal.at)}`;
  box.hidden = false;
  box.classList.remove('gone');
  clearTimeout(timer);
  // It does not get in the way: clicks go on counting, and it leaves by itself.
  timer = setTimeout(() => { box.classList.add('gone'); timer = setTimeout(hideAward, 600); }, 6500);
  if (s.sound) cheer();
  return true;
}
export function hideAward() { clearTimeout(timer); $('tbAward').hidden = true; $('tbAward').innerHTML = ''; }
