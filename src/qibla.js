// The Qibla finder of the phone design (the web version): the Qibla tab opens a compass
// page, and holding the tab down shows the direction in a small pop-up above it.
//
// How the direction is found. state.qibla is the Qibla direction at the user's place, in
// degrees clockwise from TRUE north. A phone's compass tells where its top edge points,
// counted from MAGNETIC north:
//   - iPhone: event.webkitCompassHeading, after the page has asked for it from a tap;
//   - Android: the angles of the "deviceorientationabsolute" event.
// state.declination (web/magnetic.js) is how far magnetic north lies from true north at
// that place, and is added to the reading. The dial is then turned against the phone, so
// that it stays still in the room like a real compass, with the Kaaba mark on its rim: the
// user turns until the mark is under the pointer at the top.
//
// A device without a compass (a computer) gets the same picture with north at the top.
//
// Loaded before renderer.js; its globals (state, t, showView) are used only when called.
(() => {
  const el = (id) => document.getElementById(id);
  const RAD = Math.PI / 180;
  const norm = (d) => ((d % 360) + 360) % 360; // into 0..360
  const turn = (d) => norm(d + 180) - 180;     // into -180..180: the short way round
  const FOUND_IN = 3;  // within this many degrees the Qibla counts as found ...
  const FOUND_OUT = 6; // ... and only beyond this as lost again, so that it does not flicker
  const HOLD_MS = 450; // how long the tab is held down for the pop-up

  const tab = document.querySelector('.tab[data-view="qibla"]');
  const view = el('view-qibla');
  const pop = el('qbPop');
  // An iPhone lets a page read the compass only after it has asked, and it may ask only
  // while a tap is being handled. Other browsers have nothing to ask, or (newer Chrome)
  // answer at once without a question; there the readings simply arrive.
  const mustAsk = typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function';

  let pageOpen = false;
  let popOpen = false;
  let perm = mustAsk ? 'ask' : 'ok'; // 'ask' (no answer yet), 'ok' or 'denied'
  let listening = false;
  let source = '';     // the kind of event that gives the heading: 'ios', 'abs' or 'rel'
  let magnetic = null; // the last reading: where the top of the screen points, from magnetic north
  let shown = null;    // the heading that is drawn; it follows the readings smoothly
  let dead = false;    // no compass answered
  let deadTimer = null;
  let raf = 0;
  let last = 0;
  let found = false;
  let buzzed = 0;
  let key = '';        // what is written on screen now, so that it is rewritten only when it changes
  let lock = null;

  const showing = () => pageOpen || popOpen;
  const live = () => listening && magnetic != null;

  // ---------- the compass ----------
  // The page may be turned on its side: the compass counts from the phone's own top edge.
  function screenAngle() {
    const o = window.screen && window.screen.orientation;
    if (o && typeof o.angle === 'number') return o.angle;
    return typeof window.orientation === 'number' ? window.orientation : 0;
  }

  function onTurn(e) {
    let h = null;
    if (typeof e.webkitCompassHeading === 'number' && !Number.isNaN(e.webkitCompassHeading)) {
      if (typeof e.webkitCompassAccuracy === 'number' && e.webkitCompassAccuracy < 0) return; // no fix yet
      source = 'ios';
      h = e.webkitCompassHeading;
    } else if (source !== 'ios' && typeof e.alpha === 'number' && (e.type === 'deviceorientationabsolute' || e.absolute === true)) {
      if (e.type === 'deviceorientation' && source === 'abs') return; // the absolute event already gives it
      // Where the top edge points on the ground. With the phone flat this is 360 - alpha;
      // the tilt (beta) is taken along so that it also holds when the phone is held at a slope.
      const a = e.alpha * RAD;
      const b = (typeof e.beta === 'number' ? e.beta : 0) * RAD;
      if (Math.abs(Math.cos(b)) < 0.12) return; // held upright: the top edge points at the sky
      source = e.type === 'deviceorientationabsolute' ? 'abs' : 'rel';
      h = Math.atan2(-Math.sin(a) * Math.cos(b), Math.cos(a) * Math.cos(b)) / RAD;
    }
    if (h == null) return;
    const first = magnetic == null;
    magnetic = norm(h + screenAngle());
    if (first) { perm = 'ok'; dead = false; key = ''; kick(); } // a reading is the best answer to "may I?"
  }

  function listen() {
    if (listening) return;
    listening = true;
    dead = false;
    window.addEventListener('deviceorientationabsolute', onTurn);
    window.addEventListener('deviceorientation', onTurn);
    clearTimeout(deadTimer);
    deadTimer = setTimeout(() => { if (magnetic == null) { dead = true; draw(); } }, 2500);
  }

  function unlisten() {
    if (!listening) return;
    listening = false;
    window.removeEventListener('deviceorientationabsolute', onTurn);
    window.removeEventListener('deviceorientation', onTurn);
    clearTimeout(deadTimer);
    cancelAnimationFrame(raf);
    raf = 0;
    magnetic = null;
    shown = null;
    source = '';
    found = false;
  }

  function ask() {
    if (!mustAsk || perm === 'ok') return;
    let p;
    try { p = DeviceOrientationEvent.requestPermission(); } catch (e) { p = Promise.reject(e); }
    Promise.resolve(p).then((answer) => {
      if (!live()) perm = answer === 'granted' ? 'ok' : 'denied';
      sync();
    }, () => sync()); // asked outside a tap (iPhone): the button on the page asks again
  }

  // The screen stays on while the compass page is open (where the browser allows it).
  async function wake(on) {
    try {
      if (on && !lock && navigator.wakeLock && document.visibilityState === 'visible') {
        const l = await navigator.wakeLock.request('screen');
        if (!pageOpen) { l.release(); return; }
        lock = l;
        l.addEventListener('release', () => { if (lock === l) lock = null; });
      } else if (!on && lock) {
        const l = lock;
        lock = null;
        await l.release();
      }
    } catch { /* not allowed here: the screen then follows the phone's own setting */ }
  }

  function buzz() {
    if (Date.now() - buzzed < 1500) return;
    buzzed = Date.now();
    try { if (navigator.vibrate) navigator.vibrate([70, 50, 140]); } catch { /* this device does not vibrate */ }
  }

  // ---------- drawing ----------
  function kick() { if (!raf && showing()) raf = requestAnimationFrame(frame); }

  function frame(now) {
    raf = 0;
    if (!showing() || !live()) { draw(); return; }
    const target = norm(magnetic + ((state && state.declination) || 0));
    if (shown == null) shown = target;
    else shown = norm(shown + turn(target - shown) * (1 - Math.exp(-Math.min(100, Math.max(0, now - last)) / 110)));
    last = now;
    draw();
    raf = requestAnimationFrame(frame);
  }

  function draw() {
    if (typeof state === 'undefined' || !state || !showing()) return;
    const q = state.qibla;               // null until a place is known
    const on = live() && shown != null;
    const head = on ? shown : 0;         // without a compass the picture has north at the top
    const diff = q == null ? 0 : turn(q - head);
    const was = found;
    found = on && q != null && Math.abs(diff) <= (found ? FOUND_OUT : FOUND_IN);
    if (found && !was) buzz();

    const mode = q == null ? 'none' : found ? 'found' : on ? (diff > 0 ? 'right' : 'left') : 'still';
    const deg = mode === 'left' || mode === 'right' ? `${Math.round(Math.abs(diff))}°` : '';
    const text = mode === 'none' ? t('noLocation') : mode === 'found' ? t('qiblaFound')
      : mode === 'still' ? t('qibla', { d: q }) : t(mode === 'right' ? 'qiblaTurnRight' : 'qiblaTurnLeft');
    const sub = on && q != null ? t('qibla', { d: q }) : '';
    const hint = q == null ? '' : on ? t('qiblaHint') : perm === 'denied' ? t('qiblaBlocked') : dead && perm === 'ok' ? t('qiblaNoCompass') : '';
    const needAsk = perm !== 'ok' && q != null;
    const k = [mode, deg, text, sub, hint, needAsk].join('|');
    if (k !== key) {
      key = k;
      for (const box of [view, pop]) for (const c of ['found', 'left', 'right']) box.classList.toggle(c, c === mode);
      el('qbText').textContent = text;
      el('qbDeg').textContent = deg;
      el('qbSub').textContent = sub;
      el('qbHint').textContent = hint;
      el('qbAllow').hidden = !needAsk;
      el('qbPopMain').textContent = deg ? `${text} ${deg}` : text;
      el('qbPopSub').textContent = sub;
      if (popOpen) placePop();
    }
    if (pageOpen) {
      el('qbRose').setAttribute('transform', `rotate(${(-head).toFixed(2)} 150 150)`);
      el('qbKaaba').toggleAttribute('hidden', q == null);
      if (q != null) {
        el('qbKaaba').setAttribute('transform', `rotate(${q} 150 150)`);
        el('qbCube').setAttribute('transform', `rotate(${(head - q).toFixed(2)} 150 32)`); // the Kaaba stays upright
      }
    }
    if (popOpen) {
      el('qbMini').toggleAttribute('hidden', q == null);
      if (q != null) el('qbMini').setAttribute('transform', `rotate(${diff.toFixed(2)} 32 32)`);
    }
  }

  function sync() {
    if (showing()) { listen(); if (live()) kick(); } else unlisten();
    key = '';
    draw();
  }

  // ---------- the pop-up of the tab ----------
  let holdTimer = null;
  let held = false; // the press that is going on has opened the pop-up: its click must not open the page
  let down = null;  // where the finger went down, while it is down

  // The pop-up sits above the tab with its tip on it, and leaves the tab bar free.
  function placePop() {
    const body = document.body.getBoundingClientRect();
    const bar = tab.parentElement.getBoundingClientRect();
    const at = tab.getBoundingClientRect();
    const card = el('qbPopCard');
    pop.style.bottom = `${Math.max(0, body.bottom - bar.top)}px`;
    const w = card.offsetWidth;
    const mid = at.left + at.width / 2 - body.left;
    const left = Math.max(10, Math.min(body.width - w - 10, mid - w / 2));
    card.style.left = `${left}px`;
    card.style.setProperty('--caret-x', `${Math.max(20, Math.min(w - 20, mid - left))}px`);
  }

  function openPop() {
    if (popOpen || pageOpen) return false; // on the compass page itself there is nothing more to show
    popOpen = true;
    pop.hidden = false;
    tab.classList.add('held');
    ask(); // answered at once where no question is needed; an iPhone waits for the finger to lift
    sync();
    placePop();
    return true;
  }

  function closePop() {
    if (!popOpen) return;
    popOpen = false;
    pop.hidden = true;
    tab.classList.remove('held');
    sync();
  }

  const dropHold = () => { clearTimeout(holdTimer); holdTimer = null; };
  // A long press, however the phone reports it: by this page's own timer or as a "contextmenu".
  function longPress() {
    dropHold();
    if (!openPop()) return;
    if (!down) return; // opened with the right mouse button: no click follows
    held = true;
    try { if (navigator.vibrate) navigator.vibrate(10); } catch { /* this device does not vibrate */ }
  }
  tab.addEventListener('pointerdown', (e) => {
    held = false;
    down = null;
    dropHold();
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    down = { x: e.clientX, y: e.clientY };
    holdTimer = setTimeout(longPress, HOLD_MS);
  });
  tab.addEventListener('pointermove', (e) => {
    if (holdTimer && down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 12) dropHold();
  });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) {
    tab.addEventListener(ev, () => {
      dropHold();
      down = null;
      if (!held) return;
      if (ev === 'pointerup') ask(); // lifting the finger is a tap for the iPhone: the pop-up can ask for the compass
      setTimeout(() => { held = false; }, 500);
    });
  }
  // The click that ends a long press belongs to the pop-up, not to the tab.
  tab.addEventListener('click', (e) => {
    if (!held) return;
    held = false;
    e.stopImmediatePropagation();
    e.preventDefault();
  }, true);
  tab.addEventListener('contextmenu', (e) => { e.preventDefault(); longPress(); });

  pop.addEventListener('pointerdown', (e) => { if (e.target === pop) closePop(); });
  el('qbPopCard').addEventListener('click', () => { closePop(); showView('qibla'); });
  el('qbAllow').addEventListener('click', ask);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePop(); });
  window.addEventListener('resize', () => { if (popOpen) placePop(); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') closePop();
    else if (pageOpen) wake(true);
  });

  // ---------- called by renderer.js ----------
  window.qiblaOnView = (name) => {
    closePop();
    const open = name === 'qibla';
    if (open !== pageOpen) {
      pageOpen = open;
      if (open) ask(); // the tap on the tab is the moment an iPhone lets the page ask
      wake(open);
    }
    sync();
  };
  window.qiblaOnState = () => { key = ''; draw(); };
})();
