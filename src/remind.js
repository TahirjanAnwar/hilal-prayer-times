/* global api */
// The full-screen reminder shown some minutes before a prayer. It only reminds: the button
// (or Esc) closes it, and the app closes it by itself when the prayer time comes.
const $ = (id) => document.getElementById(id);
const pad2 = (n) => String(n).padStart(2, '0');

(async () => {
  const info = await api.remindInfo();
  if (!info) { api.remindClose(); return; }
  const S = info.strings;
  document.documentElement.lang = info.language;
  document.documentElement.dir = S.dir;
  $('head').textContent = S.remindHead;
  $('name').textContent = S[info.id];
  $('body1').textContent = S.remindBody1;
  $('body2').textContent = S.remindBody2;
  $('ok').textContent = S.remindOk;
  $('time').textContent = new Intl.DateTimeFormat('en-GB', { timeZone: info.tz, hour: '2-digit', minute: '2-digit', hour12: !!info.hour12 }).format(new Date(info.time));
  const tick = () => {
    const s = Math.max(0, Math.ceil((info.time - Date.now()) / 1000));
    const h = Math.floor(s / 3600);
    $('count').textContent = `${h ? `${h}:` : ''}${pad2(Math.floor((s % 3600) / 60))}:${pad2(s % 60)}`;
  };
  tick();
  setInterval(tick, 500);
  $('ok').addEventListener('click', () => api.remindClose());
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' || e.key === 'Enter') api.remindClose(); });
  $('ok').focus();
})();
