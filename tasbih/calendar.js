// The record: a month with what was said on every day, and the medal of that day. It is a
// pop-up of the app (.modal) and looks like the app's calendar.
import { dates, dayText, number, word } from './app.js';
import { medalDot, medalPicture } from './medals.js';
import { $, dayKey, medalOf, MEDALS, saidOn, s } from './store.js';

const box = $('tbRecord'), grid = $('tbGrid');
let shown = null, picked = ''; // the first of the month on screen, and the chosen day

const month = (key) => key.slice(0, 7);
const firstMonth = () => month([dayKey(), ...Object.keys(s.days)].sort()[0]);

function draw() {
  const w = dates(), today = dayKey(), y = shown.getFullYear(), m = shown.getMonth(), here = month(dayKey(shown));
  $('tbMonth').textContent = w.month(y, m + 1);
  let sum = 0;
  for (const [key, n] of Object.entries(s.days)) if (month(key) === here) sum += n;
  $('tbMonthSum').textContent = word('tbMonth', { n: number(sum) });
  // The arrows are named after the month they go to.
  for (const [id, by, end] of [['tbPrev', -1, here <= firstMonth()], ['tbNextMonth', 1, here >= month(today)]]) {
    const to = new Date(y, m + by, 1, 12);
    $(id).title = w.month(to.getFullYear(), to.getMonth() + 1);
    $(id).setAttribute('aria-label', $(id).title);
    $(id).disabled = end;
  }

  grid.replaceChildren();
  for (let i = 0; i < 7; i++) {
    const wd = (w.weekStart + i) % 7, head = document.createElement('span');
    head.className = wd === 5 ? 'cal-wd fri' : 'cal-wd';
    head.textContent = w.weekday(wd);
    grid.append(head);
  }
  const lead = (new Date(y, m, 1).getDay() - w.weekStart + 7) % 7, days = new Date(y, m + 1, 0).getDate();
  for (let d = 1; d <= days; d++) {
    const key = dayKey(new Date(y, m, d, 12)), n = saidOn(key), medal = medalOf(n);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tb-cell';
    b.dataset.day = key;
    b.disabled = key > today;
    if (d === 1) b.style.gridColumnStart = lead + 1;
    b.classList.toggle('today', key === today);
    b.setAttribute('aria-pressed', String(key === picked));
    b.setAttribute('aria-label', [dayText(key), `${word('tbIstighfar')}: ${number(n)}`, medal && word(medal.name)].filter(Boolean).join(', '));
    b.innerHTML = `<b>${d}</b><small dir="ltr">${n ? number(n) : ''}</small>${medal ? medalDot(medal.id) : ''}`;
    grid.append(b);
  }
  day();
}

function day() {
  const n = saidOn(picked), today = picked === dayKey();
  $('tbDayName').textContent = dayText(picked);
  $('tbDaySaid').textContent = `${word('tbIstighfar')}: ${number(n)}`;
  $('tbMedals').innerHTML = MEDALS.map((m) => `<li class="${n >= m.at ? 'won' : ''}">${medalPicture(m.id)}<b></b><small dir="ltr">${number(m.at)}</small></li>`).join('');
  $('tbMedals').querySelectorAll('b').forEach((b, i) => { b.textContent = word(MEDALS[i].name); });
  const next = MEDALS.find((m) => n < m.at);
  $('tbGoal').textContent = today && next ? word('tbGoal', { m: word(next.name), n: number(next.at - n) }) : '';
}

function pick(key) {
  picked = key;
  for (const b of grid.querySelectorAll('.tb-cell')) b.setAttribute('aria-pressed', String(b.dataset.day === key));
  day();
}
function turn(by) {
  shown = new Date(shown.getFullYear(), shown.getMonth() + by, 1, 12);
  const here = month(dayKey(shown)), today = dayKey();
  // the best day of that month is the most interesting one to open with
  picked = month(today) === here ? today : Object.keys(s.days).filter((k) => month(k) === here).sort((a, b) => s.days[b] - s.days[a])[0] || dayKey(shown);
  draw();
}

export const recordOpen = () => !box.hidden;
export const drawRecord = () => { if (recordOpen()) draw(); }; // another language
export function openRecord() {
  picked = dayKey();
  shown = new Date(new Date().getFullYear(), new Date().getMonth(), 1, 12);
  box.hidden = false;
  draw();
  $('tbRecordClose').focus({ preventScroll: true });
}
function close() {
  if (box.hidden) return;
  box.hidden = true;
  $('tbToday').focus({ preventScroll: true });
}

$('tbPrev').addEventListener('click', () => turn(-1));
$('tbNextMonth').addEventListener('click', () => turn(1));
$('tbRecordClose').addEventListener('click', close);
box.addEventListener('click', (e) => { if (e.target === box) close(); }); // beside the card
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
grid.addEventListener('click', (e) => { const b = e.target.closest('.tb-cell'); if (b) pick(b.dataset.day); });
