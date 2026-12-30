// The sounds are made on the spot. Only the spoken istighfar is a recording (voice/CREDITS.txt);
// it is packed into the script, so there is nothing to load.
import recording from './voice/astaghfirullah.mp3';

let ctx = null, out = null;

function start() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    out = ctx.createGain();
    out.gain.value = 0.5;
    out.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return true;
}

// Browsers only allow sound after a click: call this from the click itself.
export const unlock = () => { try { start(); } catch { /* no sound on this device */ } };

function ping(freq, gain, decay, when = 0, type = 'sine') {
  const t = ctx.currentTime + when, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.0015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + decay + 0.02);
}

// Two beads touching: a few short, high tones and a tiny puff of noise.
export function tick({ soft = false, wood = false } = {}) {
  try {
    if (!start()) return;
    const v = (soft ? 0.09 : 0.3) * (0.9 + Math.random() * 0.2);
    const f = (wood ? 980 : 1750) * (0.97 + Math.random() * 0.06);
    ping(f, v, 0.055);
    ping(f * 2.32, v * 0.55, 0.032);
    ping(f * 3.87, v * 0.28, 0.018);
    const n = ctx.createBufferSource(), b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.012), ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    const g = ctx.createGain();
    g.gain.value = v * 0.5;
    n.buffer = b;
    n.connect(g).connect(out);
    n.start();
  } catch { /* no sound on this device */ }
}

// A drop falling into water: a short tone that slides up, and a smaller one after it.
export function plip(soft = false) {
  try {
    if (!start()) return;
    const loud = soft ? 0.3 : 1, r = 0.88 + Math.random() * 0.26;
    for (const [when, from, to, v] of [[0, 520, 1180, 0.24], [0.055, 860, 1720, 0.07]]) {
      const t = ctx.currentTime + when, o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.setValueAtTime(from * r, t);
      o.frequency.exponentialRampToValueAtTime(to * r, t + 0.075);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(v * loud, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
      o.connect(g).connect(out);
      o.start(t);
      o.stop(t + 0.17);
    }
  } catch { /* no sound on this device */ }
}

// Every hundredth drop: one quiet note.
export function note() {
  try { if (start()) { ping(523.25, 0.1, 1.2, 0.3); ping(1046.5, 0.02, 0.7, 0.3); } } catch { /* no sound on this device */ }
}

// 33 reached: two quiet, warm notes.
export function done(last = false) {
  try {
    if (!start()) return;
    const notes = last ? [392, 523.25, 659.25] : [392, 523.25];
    notes.forEach((f, i) => { ping(f, 0.13, 1.7, 0.22 + i * 0.17); ping(f * 2, 0.03, 0.9, 0.22 + i * 0.17); });
  } catch { /* no sound on this device */ }
}

// A medal: notes that climb, and stay a little.
export function cheer() {
  try {
    if (!start()) return;
    [392, 493.88, 587.33, 783.99, 987.77].forEach((f, i) => { ping(f, 0.13, 2.2, 0.15 + i * 0.13); ping(f * 2, 0.035, 1.2, 0.15 + i * 0.13); });
  } catch { /* no sound on this device */ }
}

/* ---------- the spoken istighfar ---------- */
let spoken = null, now = null, turn = 0;
export function hush() {
  turn++;
  if (!now) return;
  const { source, gain } = now, t = ctx.currentTime;
  now = null;
  gain.gain.setValueAtTime(1.7, t);
  gain.gain.linearRampToValueAtTime(0, t + 0.04);
  source.stop(t + 0.05);
}
// Says it once. A new call replaces the one before it. `ended` is told when it is over.
export async function say(ended = () => {}) {
  try {
    if (!start()) return ended();
    hush();
    const mine = turn;
    spoken ||= ctx.decodeAudioData(recording.slice().buffer);
    const sound = await spoken;
    if (mine !== turn) return;
    const source = ctx.createBufferSource(), gain = ctx.createGain();
    gain.gain.value = 1.7; // `out` is at half volume
    source.buffer = sound;
    source.connect(gain).connect(out);
    source.onended = () => { if (now && now.source === source) now = null; ended(); };
    source.start();
    now = { source, gain };
  } catch { spoken = null; ended(); }
}
