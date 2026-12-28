// The Calendar: a month with the Gregorian and the Islamic date on every day, and the same
// month as a timetable of prayer times. It is opened from the Islamic days list.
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

  let open = false;
  let view = 'month';      // 'month' (the grid) or 'table' (the timetable)
  let shown = null;        // { y, m }: the month on screen
  let picked = null;       // { y, m, d }: the day whose times show under the grid
  let onScreen = [];       // the days of the month on screen
  let sig = '';            // everything the texts and the times depend on
  let asked = 0;           // only the answer to the latest request is drawn
  const cache = new Map(); // 'y-m' -> the days of that month, for the current sig

  const noon = (y, m, d) => Date.UTC(y, m - 1, d, 12);
  const same = (a, b) => !!a && !!b && a.y === b.y && a.m === b.m && a.d === b.d;
  const daysIn = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cap = (s, locale) => s.charAt(0).toLocaleUpperCase(locale) + s.slice(1);

  function today() {
    const [y, m, d] = times.dateKey.split('-').map(Number);
    return { y, m, d };
  }

  function signature() {
    const s = state.settings;
    const loc = s.location || {};
    return [times.dateKey, times.tz, s.language, s.hour12, s.method, s.madhab, s.jumaTime, s.hijriAdjust, loc.lat, loc.lon].join('|');
  }

  // The words for dates. The app's engine has no Uyghur and no Uzbek date names, so those
  // two are written out here and in renderer.js.
  //   weekday(0..6, Sunday first), month(y, m), today, and
  //   hijri(a, b, aMs, bMs): the Islamic month or months from date a to date b.
  function words() {
    const lang = state.settings.language;
    if (lang === 'ug') {
      const name = (h) => UG_HIJRI[h.month - 1];
      return {
        weekday: (i) => UG_DAYS_SHORT[i],
        month: (y, m) => `${y}-يىلى ${m}-ئاي`,
        hijri: (a, b) => (a.year !== b.year ? `ھىجرىيە ${a.year}-يىلى ${name(a)} – ${b.year}-يىلى ${name(b)}`
          : a.month !== b.month ? `ھىجرىيە ${a.year}-يىلى ${name(a)} – ${name(b)}` : `ھىجرىيە ${a.year}-يىلى ${name(a)}`),
        today: DAYS_OWN.ug.rel(0),
      };
    }
    if (lang === 'uz') {
      const name = (h) => UZ_HIJRI[h.month - 1];
      return {
        weekday: (i) => UZ_DAYS[i],
        month: (y, m) => `${cap(UZ_MONTHS[m - 1], 'uz')} ${y}`,
        hijri: (a, b) => (a.year !== b.year ? `${name(a)} ${a.year} – ${name(b)} ${b.year} (hijriy)`
          : a.month !== b.month ? `${name(a)} – ${name(b)}, hijriy ${a.year}-yil` : `${name(a)}, hijriy ${a.year}-yil`),
        today: cap(DAYS_OWN.uz.rel(0), 'uz'),
      };
    }
    const locale = LOCALES[lang] || 'en-GB';
    const base = { timeZone: 'UTC', numberingSystem: 'latn' };
    // Arabic has no short names for the days: one letter each, as on Arabic calendars.
    const wd = new Intl.DateTimeFormat(locale, { ...base, weekday: lang === 'ar' ? 'narrow' : 'short' });
    const my = new Intl.DateTimeFormat(locale, { ...base, month: 'long', year: 'numeric' });
    const hm = new Intl.DateTimeFormat(locale, { ...base, calendar: 'islamic-umalqura', month: 'long', year: 'numeric' });
    return {
      weekday: (i) => wd.format(new Date(Date.UTC(2023, 0, 1 + i, 12))), // 1 January 2023 was a Sunday
      month: (y, m) => cap(my.format(new Date(noon(y, m, 1))), locale),
      hijri: (a, b, aMs, bMs) => {
        try { return cap(hm.formatRange(new Date(aMs), new Date(bMs)), locale); } catch { /* an older browser */ }
        return cap(a.month === b.month ? hm.format(new Date(bMs)) : `${hm.format(new Date(aMs))} – ${hm.format(new Date(bMs))}`, locale);
      },
      today: cap(new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(0, 'day'), locale),
    };
  }

  // The days of a month: the date, the weekday, the Islamic date, the listed Islamic days
  // that fall on it, and the times (`at`, by name).
  async function load(y, m) {
    const key = `${y}-${m}`;
    if (cache.has(key)) return cache.get(key);
    const forSig = sig;
    const n = daysIn(y, m);
    let res = null;
    try { res = api.timesRange ? await api.timesRange(y, m, 1, n) : null; } catch { /* the dates still show, without times */ }
    const adjust = (state.settings.hijriAdjust || 0) * DAY;
    const days = [];
    for (let d = 1; d <= n; d++) {
      const ms = noon(y, m, d);
      const h = HIJRI.at(ms + adjust);
      const at = {};
      const got = res && res.days && res.days[d - 1];
      if (got) for (const e of got.events) at[e.id] = e.time;
      days.push({ y, m, d, ms, hms: ms + adjust, wd: new Date(ms).getUTCDay(), h, marks: HIJRI.eventsOn(h), at });
    }
    if (forSig === sig) cache.set(key, days);
    return days;
  }

  const label = (day) => [dateText(day.ms), hijriText(day.hms), ...day.marks.map((id) => t(id))].join(', ');

  function todayButton() {
    const now = today();
    const here = shown.y === now.y && shown.m === now.m;
    el('calToday').classList.toggle('off', here && (view === 'table' || same(picked, now)));
  }

  async function draw() {
    if (!open || !times) return;
    const mine = ++asked;
    const days = await load(shown.y, shown.m);
    if (mine !== asked || !open) return;
    onScreen = days;
    const w = words();
    const now = today();
    el('calTitle').textContent = w.month(shown.y, shown.m);
    const first = days[0];
    const last = days[days.length - 1];
    el('calSub').textContent = w.hijri(first.h, last.h, first.hms, last.hms);
    el('calToday').textContent = w.today;
    todayButton();
    // The arrows are named after the month they go to.
    for (const [id, n] of [['calPrev', -1], ['calNext', 1]]) {
      const to = new Date(Date.UTC(shown.y, shown.m - 1 + n, 1));
      const text = w.month(to.getUTCFullYear(), to.getUTCMonth() + 1);
      el(id).title = text;
      el(id).setAttribute('aria-label', text);
      el(id).disabled = to.getUTCFullYear() < FIRST_YEAR || to.getUTCFullYear() > LAST_YEAR;
    }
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
    for (const day of days) {
      const on = same(day, picked);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cal-cell';
      b.dataset.d = day.d;
      b.tabIndex = on ? 0 : -1; // the arrow keys move between the days
      if (same(day, now)) { b.classList.add('today'); b.setAttribute('aria-current', 'date'); }
      if (on) b.classList.add('on');
      b.setAttribute('aria-pressed', String(on));
      if (day.h.day === 1) b.classList.add('first'); // an Islamic month begins
      if (day.marks.length) b.classList.add(day.marks.some((id) => id !== 'dayWhite') ? 'mark' : 'soft');
      const greg = document.createElement('b');
      greg.textContent = day.d;
      const hij = document.createElement('small');
      hij.textContent = day.h.day;
      b.append(greg, hij);
      b.setAttribute('aria-label', label(day));
      if (day.marks.length) b.title = day.marks.map((id) => t(id)).join(' · ');
      cells.push(b);
    }
    el('calGrid').replaceChildren(...cells);
    drawDay();
    el('calBody').scrollTop = 0;
  }

  // Under the grid: the chosen day in full, with its prayer times in two columns.
  function drawDay() {
    const day = onScreen.find((d) => same(d, picked));
    el('calDay').hidden = !day;
    if (!day) return;
    el('calDayTitle').textContent = dateText(day.ms);
    const hij = el('calDayHijri');
    hij.textContent = hijriText(day.hms);
    for (const id of day.marks) {
      const name = document.createElement('em');
      name.textContent = t(id);
      hij.append(' · ', name);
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

  function pick(d, focus) {
    picked = { y: shown.y, m: shown.m, d };
    for (const c of el('calGrid').querySelectorAll('.cal-cell')) {
      const on = Number(c.dataset.d) === d;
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
    const head = [document.createElement('th'), icon(MOON, el('calSub').textContent)];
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
      const both = document.createElement('div'); // the day of the week at one side, the number at the other
      const wk = document.createElement('span');
      wk.textContent = w.weekday(day.wd);
      both.append(wk, String(day.d));
      date.append(both);
      const hij = document.createElement('td');
      hij.className = 'h';
      if (day.h.day === 1) hij.classList.add('first');
      if (day.marks.length) { hij.classList.add(day.marks.some((id) => id !== 'dayWhite') ? 'mark' : 'soft'); hij.title = day.marks.map((id) => t(id)).join(' · '); }
      hij.textContent = day.h.day;
      tr.append(date, hij);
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

  // Shows a month. The chosen day becomes `d`, or today in the current month, or else the
  // same day of the month as before.
  function show(y, m, d) {
    if (y < FIRST_YEAR || y > LAST_YEAR) return Promise.resolve();
    const now = today();
    const keep = Math.min(picked ? picked.d : 1, daysIn(y, m));
    shown = { y, m };
    picked = d ? { y, m, d } : now.y === y && now.m === m ? now : { y, m, d: keep };
    return draw();
  }
  function go(n) {
    const to = new Date(Date.UTC(shown.y, shown.m - 1 + n, 1));
    return show(to.getUTCFullYear(), to.getUTCMonth() + 1);
  }

  function close() {
    open = false;
    el('calModal').hidden = true;
  }
  function openCalendar() {
    if (!times) return;
    const s = signature();
    if (s !== sig) { sig = s; cache.clear(); }
    const now = today();
    shown = { y: now.y, m: now.m };
    picked = now;
    open = true;
    el('daysModal').hidden = true;
    el('calModal').hidden = false;
    el('calClose').focus();
    draw();
  }

  el('daysCal').addEventListener('click', openCalendar);
  el('calClose').addEventListener('click', close);
  el('calDays').addEventListener('click', () => { close(); el('ramadan').click(); });
  el('calModal').addEventListener('click', (e) => { if (e.target === el('calModal')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) close(); });
  el('calPrev').addEventListener('click', () => go(-1));
  el('calNext').addEventListener('click', () => go(1));
  el('calToday').addEventListener('click', () => { const now = today(); show(now.y, now.m, now.d); });
  el('calTabMonth').addEventListener('click', () => { view = 'month'; draw(); });
  el('calTabTable').addEventListener('click', () => { view = 'table'; draw(); });
  el('calGrid').addEventListener('click', (e) => {
    const cell = e.target.closest('.cal-cell');
    if (cell) pick(Number(cell.dataset.d));
  });
  // Arrow keys: a day or a week further, into the next month when the month ends.
  el('calGrid').addEventListener('keydown', (e) => {
    const cell = e.target.closest('.cal-cell');
    let step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!cell || !step) return;
    e.preventDefault();
    if (Math.abs(step) === 1 && document.documentElement.dir === 'rtl') step = -step;
    const to = new Date(noon(shown.y, shown.m, Number(cell.dataset.d)) + step * DAY);
    const y = to.getUTCFullYear();
    const m = to.getUTCMonth() + 1;
    const d = to.getUTCDate();
    if (y === shown.y && m === shown.m) { pick(d, true); return; }
    show(y, m, d).then(() => { const on = el('calGrid').querySelector('.cal-cell.on'); if (on) on.focus(); });
  });

  // Called by the page each time it has read the times again: after a change of settings,
  // language or place, and when the day changes.
  window.calendarOnTimes = () => {
    if (!times) { if (open) close(); return; }
    const s = signature();
    if (s === sig) return;
    sig = s;
    cache.clear();
    if (open) draw();
  };
})();
