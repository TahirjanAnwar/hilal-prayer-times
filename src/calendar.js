// The Calendar: a month with the Gregorian and the Islamic date on every day, and the same
// month as a timetable of prayer times. It is opened from the Islamic days list.
//
// It goes by the months of either calendar: the Gregorian ones (January, ...) with the
// Islamic day small on every day, or the Islamic ones (Muharram, ...) with the Gregorian
// day small.
//
// A day's Islamic date is the one of its noon, shifted by the correction from Settings, as
// everywhere in the app (see hijri.js). The prayer times come from the same calculation as
// the Prayer times page (api.timesRange).
//
// Loaded before renderer.js; its globals (state, times, t, api, LOCALES, fmtClock, dateText,
// hijriText and the lists of date names) are used only when called.
/* global state, times, t, api, HIJRI, LOCALES, fmtClock, dateText, hijriText, DAYS_OWN, UG_HIJRI, UZ_HIJRI, UZ_DAYS, UZ_MONTHS */
(() => {
  const el = (id) => document.getElementById(id);
  const DAY = 86400000;
  const TIMES = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const FIRST_YEAR = 1940;
  const LAST_YEAR = 2100;
  // The first day of the week (0 = Sunday), as is usual in each language's main country.
  const WEEK_START = { ar: 6, ja: 0, ko: 0, ur: 0, hi: 0, id: 0, pt: 0 };
  const UG_DAYS_SHORT = ['يە', 'دۈ', 'سە', 'چا', 'پە', 'جۈ', 'شە'];
  const SUNRISE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18.5h18M7 18.5a5 5 0 0 1 10 0M12 7v3.2M5.2 11.4l2.1 2.1M18.8 11.4l-2.1 2.1"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  const PAGE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/></svg>';
  const KEY = 'hilalCalendar'; // the calendar and the view chosen last time

  let open = false;
  let kind = 'greg';       // whose months: 'greg' (January, ...) or 'hijri' (Muharram, ...)
  let view = 'month';      // 'month' (the grid) or 'table' (the timetable)
  let shown = null;        // { y, m }: the month on screen, in the calendar of `kind`
  let picked = null;       // { y, m, d }: the chosen day, as a Gregorian date
  let onScreen = [];       // the days of the month on screen
  let sig = '';            // everything the texts and the times depend on
  let asked = 0;           // only the answer to the latest request is drawn
  const cache = new Map(); // 'kind:y-m' -> the days of that month, for the current sig
  const spans = new Map(); // 'y-m' -> where that Islamic month begins, for the current sig

  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && saved.kind === 'hijri') kind = 'hijri';
    if (saved && saved.view === 'table') view = 'table';
  } catch { /* first use, or storage is blocked */ }
  const remember = () => {
    try { localStorage.setItem(KEY, JSON.stringify({ kind, view })); } catch { /* kept for this visit only */ }
  };

  const noon = (y, m, d) => Date.UTC(y, m - 1, d, 12);
  const msOf = (g) => noon(g.y, g.m, g.d);
  const greg = (ms) => {
    const at = new Date(ms);
    return { y: at.getUTCFullYear(), m: at.getUTCMonth() + 1, d: at.getUTCDate() };
  };
  const same = (a, b) => !!a && !!b && a.y === b.y && a.m === b.m && a.d === b.d;
  const daysIn = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cap = (s, locale) => s.charAt(0).toLocaleUpperCase(locale) + s.slice(1);
  const shift = () => (state.settings.hijriAdjust || 0) * DAY;
  const hijriOf = (ms) => HIJRI.at(ms + shift()); // the Islamic date of the day whose noon is ms

  function today() {
    const [y, m, d] = times.dateKey.split('-').map(Number);
    return { y, m, d };
  }

  function signature() {
    const s = state.settings;
    const loc = s.location || {};
    return [times.dateKey, times.tz, s.language, s.hour12, s.method, s.madhab, s.jumaTime, s.hijriAdjust, loc.lat, loc.lon].join('|');
  }

  // Where an Islamic month begins (the noon of its first day) and how many days it has, as
  // the app counts it. A first guess from the average length of a month is walked to the 1st.
  function hijriSpan(y, m) {
    const key = `${y}-${m}`;
    if (spans.has(key)) return spans.get(key);
    let ms = Date.UTC(622, 6, 19, 12) + Math.round(((y - 1) * 12 + (m - 1)) * 29.530588853 + 14) * DAY;
    let found = null;
    for (let i = 0; i < 8 && !found; i++) {
      const h = hijriOf(ms);
      const off = (y - h.year) * 12 + (m - h.month);
      if (off) { ms += Math.round(off * 29.53) * DAY; continue; }
      ms -= (h.day - 1) * DAY;
      let n = 29;
      while (n < 31 && hijriOf(ms + n * DAY).month === m) n++;
      found = { ms, n };
    }
    spans.set(key, found);
    return found;
  }

  // A month of the calendar that is on: its first day and its length, the month a day
  // belongs to, and the month `n` months away from the one on screen.
  const span = (y, m) => (kind === 'hijri' ? hijriSpan(y, m) : { ms: noon(y, m, 1), n: daysIn(y, m) });
  const monthOf = (ms) => {
    if (kind === 'hijri') { const h = hijriOf(ms); return { y: h.year, m: h.month }; }
    const g = greg(ms);
    return { y: g.y, m: g.m };
  };
  const step = (n) => {
    const k = shown.y * 12 + shown.m - 1 + n;
    return { y: Math.floor(k / 12), m: (k % 12) + 1 };
  };
  // Only months that lie wholly in the years the calendar covers.
  const inYears = (s) => !!s && greg(s.ms).y >= FIRST_YEAR && greg(s.ms + (s.n - 1) * DAY).y <= LAST_YEAR;

  // The words for dates. The app's engine has no Uyghur and no Uzbek date names, so those
  // two are written out here and in renderer.js.
  //   weekday(0..6, Sunday first), month(y, m), today,
  //   hijriMonth(h, ms): an Islamic month, by an Islamic date in it and that day,
  //   hijri(a, b, aMs, bMs): the Islamic month or months from date a to date b, and
  //   gregs(a, b): the Gregorian month or months from day a to day b.
  function words() {
    const lang = state.settings.language;
    if (lang === 'ug') {
      const name = (h) => UG_HIJRI[h.month - 1];
      const month = (y, m) => `${y}-يىلى ${m}-ئاي`;
      return {
        weekday: (i) => UG_DAYS_SHORT[i],
        month,
        hijriMonth: (h) => `ھىجرىيە ${h.year}-يىلى ${name(h)}`,
        hijri: (a, b) => (a.year !== b.year ? `ھىجرىيە ${a.year}-يىلى ${name(a)} – ${b.year}-يىلى ${name(b)}`
          : a.month !== b.month ? `ھىجرىيە ${a.year}-يىلى ${name(a)} – ${name(b)}` : `ھىجرىيە ${a.year}-يىلى ${name(a)}`),
        gregs: (a, b) => (a.y !== b.y ? `${month(a.y, a.m)} – ${month(b.y, b.m)}`
          : a.m !== b.m ? `${month(a.y, a.m)} – ${b.m}-ئاي` : month(a.y, a.m)),
        today: DAYS_OWN.ug.rel(0),
      };
    }
    if (lang === 'uz') {
      const name = (h) => UZ_HIJRI[h.month - 1];
      const mon = (g) => cap(UZ_MONTHS[g.m - 1], 'uz');
      return {
        weekday: (i) => UZ_DAYS[i],
        month: (y, m) => `${mon({ m })} ${y}`,
        hijriMonth: (h) => `${name(h)}, hijriy ${h.year}-yil`,
        hijri: (a, b) => (a.year !== b.year ? `${name(a)} ${a.year} – ${name(b)} ${b.year} (hijriy)`
          : a.month !== b.month ? `${name(a)} – ${name(b)}, hijriy ${a.year}-yil` : `${name(a)}, hijriy ${a.year}-yil`),
        gregs: (a, b) => (a.y !== b.y ? `${mon(a)} ${a.y} – ${mon(b)} ${b.y}`
          : a.m !== b.m ? `${mon(a)} – ${mon(b)} ${b.y}` : `${mon(a)} ${a.y}`),
        today: cap(DAYS_OWN.uz.rel(0), 'uz'),
      };
    }
    const locale = LOCALES[lang] || 'en-GB';
    const base = { timeZone: 'UTC', numberingSystem: 'latn' };
    // Arabic has no short names for the days: one letter each, as on Arabic calendars.
    const wd = new Intl.DateTimeFormat(locale, { ...base, weekday: lang === 'ar' ? 'narrow' : 'short' });
    const my = new Intl.DateTimeFormat(locale, { ...base, month: 'long', year: 'numeric' });
    const hm = new Intl.DateTimeFormat(locale, { ...base, calendar: 'islamic-umalqura', month: 'long', year: 'numeric' });
    // One month, or "from – to" when the days run over two of them.
    const range = (f, aMs, bMs, one) => {
      try { return cap(f.formatRange(new Date(aMs), new Date(bMs)), locale); } catch { /* an older browser */ }
      return cap(one ? f.format(new Date(bMs)) : `${f.format(new Date(aMs))} – ${f.format(new Date(bMs))}`, locale);
    };
    return {
      weekday: (i) => wd.format(new Date(Date.UTC(2023, 0, 1 + i, 12))), // 1 January 2023 was a Sunday
      month: (y, m) => cap(my.format(new Date(noon(y, m, 1))), locale),
      hijriMonth: (h, ms) => cap(hm.format(new Date(ms)), locale),
      hijri: (a, b, aMs, bMs) => range(hm, aMs, bMs, a.month === b.month),
      gregs: (a, b) => range(my, a.ms, b.ms, a.m === b.m),
      today: cap(new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(0, 'day'), locale),
    };
  }

  // The days of a month: the Gregorian date, the weekday, the Islamic date, the listed
  // Islamic days that fall on it, and the times (`at`, by name).
  async function load(y, m) {
    const key = `${kind}:${y}-${m}`;
    if (cache.has(key)) return cache.get(key);
    const forSig = sig;
    const s = span(y, m);
    if (!s) return [];
    const from = greg(s.ms);
    const move = shift();
    let res = null;
    try { res = api.timesRange ? await api.timesRange(from.y, from.m, from.d, s.n) : null; } catch { /* the dates still show, without times */ }
    const days = [];
    for (let i = 0; i < s.n; i++) {
      const ms = s.ms + i * DAY;
      const h = HIJRI.at(ms + move);
      const at = {};
      const got = res && res.days && res.days[i];
      if (got) for (const e of got.events) at[e.id] = e.time;
      days.push({ ...greg(ms), ms, hms: ms + move, wd: new Date(ms).getUTCDay(), h, marks: HIJRI.eventsOn(h), at });
    }
    if (forSig === sig) cache.set(key, days);
    return days;
  }

  // Both dates of a day in words, the calendar that is on first.
  const both = (day) => (kind === 'hijri' ? [hijriText(day.hms), dateText(day.ms)] : [dateText(day.ms), hijriText(day.hms)]);
  const label = (day) => [...both(day), ...day.marks.map((id) => t(id))].join(', ');
  // The number of a day in the calendar that is on, and in the other one.
  const main = (day) => (kind === 'hijri' ? day.h.day : day.d);
  const other = (day) => (kind === 'hijri' ? day.d : day.h.day);

  function todayButton() {
    const now = today();
    const here = onScreen.some((day) => same(day, now));
    el('calToday').classList.toggle('off', here && (view === 'table' || same(picked, now)));
  }

  async function draw() {
    if (!open || !times) return;
    const mine = ++asked;
    const days = await load(shown.y, shown.m);
    if (mine !== asked || !open || !days.length) return;
    onScreen = days;
    const w = words();
    const now = today();
    const hij = kind === 'hijri';
    const first = days[0];
    const last = days[days.length - 1];
    el('calTitle').textContent = hij ? w.hijriMonth(first.h, first.hms) : w.month(first.y, first.m);
    el('calSub').textContent = hij ? w.gregs(first, last) : w.hijri(first.h, last.h, first.hms, last.hms);
    el('calToday').textContent = w.today;
    todayButton();
    // The arrows are named after the month they go to.
    for (const [id, n] of [['calPrev', -1], ['calNext', 1]]) {
      const to = step(n);
      const s = span(to.y, to.m);
      const text = !s ? '' : hij ? w.hijriMonth({ year: to.y, month: to.m }, s.ms + shift()) : w.month(to.y, to.m);
      el(id).title = text;
      el(id).setAttribute('aria-label', text);
      el(id).disabled = !inYears(s);
    }
    el('calKindGreg').setAttribute('aria-pressed', String(!hij));
    el('calKindHijri').setAttribute('aria-pressed', String(hij));
    el('calTabMonth').setAttribute('aria-pressed', String(view === 'month'));
    el('calTabTable').setAttribute('aria-pressed', String(view === 'table'));
    el('calMonth').hidden = view !== 'month';
    el('calTable').hidden = view !== 'table';
    if (view === 'month') drawGrid(days, w, now); else drawTable(days, w, now);
  }

  function drawGrid(days, w, now) {
    const start = WEEK_START[state.settings.language] ?? 1;
    const cells = [];
    for (let i = 0; i < 7; i++) {
      const wd = (start + i) % 7;
      const head = document.createElement('div');
      head.className = wd === 5 ? 'cal-wd fri' : 'cal-wd'; // Friday, the day of Juma
      head.textContent = w.weekday(wd);
      cells.push(head);
    }
    for (let i = (days[0].wd - start + 7) % 7; i > 0; i--) cells.push(document.createElement('span'));
    days.forEach((day, i) => {
      const on = same(day, picked);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cal-cell';
      b.dataset.i = i;
      b.tabIndex = on ? 0 : -1; // the arrow keys move between the days
      if (same(day, now)) { b.classList.add('today'); b.setAttribute('aria-current', 'date'); }
      if (on) b.classList.add('on');
      b.setAttribute('aria-pressed', String(on));
      if (other(day) === 1) b.classList.add('first'); // a month of the other calendar begins
      if (day.marks.length) b.classList.add(day.marks.some((id) => id !== 'dayWhite') ? 'mark' : 'soft');
      const big = document.createElement('b');
      big.textContent = main(day);
      const small = document.createElement('small');
      small.textContent = other(day);
      b.append(big, small);
      b.setAttribute('aria-label', label(day));
      if (day.marks.length) b.title = day.marks.map((id) => t(id)).join(' · ');
      cells.push(b);
    });
    el('calGrid').replaceChildren(...cells);
    drawDay();
    el('calBody').scrollTop = 0;
  }

  // Under the grid: the chosen day in full, with its prayer times in two columns.
  function drawDay() {
    const day = onScreen.find((d) => same(d, picked));
    el('calDay').hidden = !day;
    if (!day) return;
    const [first, second] = both(day);
    el('calDayTitle').textContent = first;
    const sub = el('calDayHijri');
    sub.textContent = second;
    for (const id of day.marks) {
      const name = document.createElement('em');
      name.textContent = t(id);
      sub.append(' · ', name);
    }
    const ids = Object.keys(day.at).sort((a, b) => day.at[a] - day.at[b]);
    const box = el('calDayTimes');
    box.style.setProperty('--rows', String(Math.max(1, Math.ceil(ids.length / 2))));
    box.replaceChildren(...ids.map((id) => {
      const row = document.createElement('div');
      if (id === 'sunrise') row.className = 'minor';
      const name = document.createElement('span');
      name.textContent = t(id);
      const time = document.createElement('span');
      time.dir = 'ltr';
      time.textContent = fmtClock(day.at[id]);
      row.append(name, time);
      return row;
    }));
  }

  // Chooses the day at place `i` of the month on screen.
  function pick(i, focus) {
    const day = onScreen[i];
    if (!day) return;
    picked = { y: day.y, m: day.m, d: day.d };
    for (const c of el('calGrid').querySelectorAll('.cal-cell')) {
      const on = Number(c.dataset.i) === i;
      c.classList.toggle('on', on);
      c.setAttribute('aria-pressed', String(on));
      c.tabIndex = on ? 0 : -1;
      if (on && focus) c.focus();
    }
    drawDay();
    todayButton();
  }

  // The timetable: one row for each day, like the month sheet of a mosque.
  function drawTable(days, w, now) {
    const h12 = !!state.settings.hour12;
    const clock = new Intl.DateTimeFormat(h12 ? 'en-US' : 'en-GB', { timeZone: times.tz, hour: h12 ? 'numeric' : '2-digit', minute: '2-digit', hour12: h12 });
    // With the 12-hour clock the table leaves out AM and PM: the column says which it is.
    const hm = (ms) => {
      const p = {};
      for (const part of clock.formatToParts(new Date(ms))) p[part.type] = part.value;
      return `${p.hour}:${p.minute}`;
    };
    const icon = (svg, text) => {
      const th = document.createElement('th');
      th.scope = 'col';
      th.className = 'ico';
      th.innerHTML = svg;
      th.title = text;
      th.setAttribute('aria-label', text);
      return th;
    };
    // The second column has the day in the other calendar: its sign, and its months as a hint.
    const head = [document.createElement('th'), icon(kind === 'hijri' ? PAGE : MOON, el('calSub').textContent)];
    for (const id of TIMES) {
      if (id === 'sunrise') { head.push(icon(SUNRISE, t(id))); continue; }
      const th = document.createElement('th');
      th.scope = 'col';
      th.textContent = t(id);
      head.push(th);
    }
    el('calHead').replaceChildren(...head);

    el('calRows').replaceChildren(...days.map((day) => {
      const tr = document.createElement('tr');
      if (same(day, now)) tr.classList.add('today');
      if (day.wd === 5) tr.classList.add('fri');
      const date = document.createElement('th');
      date.scope = 'row';
      date.className = 'd';
      date.title = label(day);
      const pair = document.createElement('div'); // the day of the week at one side, the number at the other
      const wk = document.createElement('span');
      wk.textContent = w.weekday(day.wd);
      const num = document.createElement('b');
      num.textContent = main(day);
      pair.append(wk, num);
      date.append(pair);
      const alt = document.createElement('td');
      alt.className = 'h';
      if (other(day) === 1) alt.classList.add('first');
      alt.textContent = other(day);
      // The sign of a listed Islamic day stands at the Islamic date, in whichever column that is.
      const islamic = kind === 'hijri' ? num : alt;
      if (day.marks.length) { islamic.classList.add(day.marks.some((id) => id !== 'dayWhite') ? 'mark' : 'soft'); islamic.title = day.marks.map((id) => t(id)).join(' · '); }
      tr.append(date, alt);
      for (const id of TIMES) {
        const td = document.createElement('td');
        if (id === 'sunrise') td.className = 'minor';
        td.textContent = day.at[id] ? hm(day.at[id]) : '–';
        tr.append(td);
      }
      return tr;
    }));
    // Today in the middle of the list, or the start of another month.
    const row = el('calRows').querySelector('.today');
    const body = el('calBody');
    body.scrollTop = row ? Math.max(0, row.offsetTop - (body.clientHeight - row.offsetHeight) / 2) : 0;
  }

  // Shows a month of the calendar that is on. The chosen day becomes `day` (a Gregorian
  // date in that month), or today in the current month, or else the same day of the month
  // as before.
  function show(y, m, day) {
    const s = span(y, m);
    if (!inYears(s)) return Promise.resolve();
    const place = (g) => Math.round((msOf(g) - s.ms) / DAY);
    const inside = (i) => i >= 0 && i < s.n;
    let i = place(day || today());
    if (!inside(i)) {
      const before = !picked ? 1 : kind === 'hijri' ? hijriOf(msOf(picked)).day : picked.d;
      i = Math.min(before, s.n) - 1;
    }
    shown = { y, m };
    picked = greg(s.ms + i * DAY);
    return draw();
  }
  function go(n) {
    const to = step(n);
    return show(to.y, to.m);
  }
  // The month a day is in, with that day chosen; today's month when that one is not covered.
  function showDay(g) {
    const mo = monthOf(msOf(g));
    if (inYears(span(mo.y, mo.m))) return show(mo.y, mo.m, g);
    const now = today();
    const cur = monthOf(msOf(now));
    return show(cur.y, cur.m, now);
  }

  function close() {
    open = false;
    el('calModal').hidden = true;
  }
  function openCalendar() {
    if (!times) return;
    const s = signature();
    if (s !== sig) { sig = s; cache.clear(); spans.clear(); }
    const now = today();
    shown = monthOf(msOf(now));
    picked = now;
    open = true;
    el('daysModal').hidden = true;
    el('calModal').hidden = false;
    el('calClose').focus();
    draw();
  }
  function setKind(to) {
    if (to === kind) return;
    kind = to;
    remember();
    showDay(picked || today()); // the same day, now in its month of the other calendar
  }
  function setView(to) {
    view = to;
    remember();
    draw();
  }

  el('daysCal').addEventListener('click', openCalendar);
  el('calClose').addEventListener('click', close);
  el('calDays').addEventListener('click', () => { close(); el('ramadan').click(); });
  el('calModal').addEventListener('click', (e) => { if (e.target === el('calModal')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) close(); });
  el('calPrev').addEventListener('click', () => go(-1));
  el('calNext').addEventListener('click', () => go(1));
  el('calToday').addEventListener('click', () => showDay(today()));
  el('calKindGreg').addEventListener('click', () => setKind('greg'));
  el('calKindHijri').addEventListener('click', () => setKind('hijri'));
  el('calTabMonth').addEventListener('click', () => setView('month'));
  el('calTabTable').addEventListener('click', () => setView('table'));
  el('calGrid').addEventListener('click', (e) => {
    const cell = e.target.closest('.cal-cell');
    if (cell) pick(Number(cell.dataset.i));
  });
  // Arrow keys: a day or a week further, into the next month when the month ends.
  el('calGrid').addEventListener('keydown', (e) => {
    const cell = e.target.closest('.cal-cell');
    let n = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!cell || !n) return;
    e.preventDefault();
    if (Math.abs(n) === 1 && document.documentElement.dir === 'rtl') n = -n;
    const from = Number(cell.dataset.i);
    if (onScreen[from + n]) { pick(from + n, true); return; }
    const mo = monthOf(onScreen[from].ms + n * DAY);
    show(mo.y, mo.m, greg(onScreen[from].ms + n * DAY)).then(() => { const on = el('calGrid').querySelector('.cal-cell.on'); if (on) on.focus(); });
  });

  // The words for dates and the first day of the week, for the record of the Tasbih tab.
  window.calendarWords = () => ({ ...words(), weekStart: WEEK_START[state.settings.language] ?? 1 });

  // Called by the page each time it has read the times again: after a change of settings,
  // language or place, and when the day changes.
  window.calendarOnTimes = () => {
    if (!times) { if (open) close(); return; }
    const s = signature();
    if (s === sig) return;
    sig = s;
    cache.clear();
    spans.clear();
    if (open) showDay(picked || today()); // the correction of the Islamic date can move a day to another month
  };
})();
