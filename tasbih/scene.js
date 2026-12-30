// The 3D tasbih: 33 beads on a string with some slack in it. Counted beads are packed at
// the start of the string, the others at its end, and the open piece of string between
// them moves on by one bead with every count.
//
//   const s = createScene(element, { onLand });
//   s.setCount(7)      beads 1-7 are counted (one bead of difference is a flick)
//   s.celebrate()      a wave of light along the string
//   s.setBeads('jade') s.setDark(true) s.pause() s.resume()
import {
  AmbientLight, BackSide, BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, DirectionalLight,
  DynamicDrawUsage, Group, InstancedBufferAttribute, InstancedMesh, LatheGeometry, Matrix4, Mesh,
  MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, NeutralToneMapping, PCFShadowMap,
  PerspectiveCamera, PlaneGeometry, PMREMGenerator, Quaternion, Scene, ShadowMaterial, SphereGeometry,
  TorusGeometry, TubeGeometry, Vector2, Vector3, WebGLRenderer,
} from 'three';

export const BEADS = 33;

// a, b: a waiting bead (two tones of the stone). la, lb: the same bead once counted.
export const STYLES = {
  jade: { a: '#64927f', b: '#3b6558', la: '#d0e6d6', lb: '#98c2ab', metal: '#d8c092', tassel: '#6c9c8a', rough: 0.24, coat: 0.9, soft: 0.55, grain: 0 },
  moon: { a: '#5f8db6', b: '#365f88', la: '#d8ebfb', lb: '#98c6ea', metal: '#cdd7e2', tassel: '#6fa3cf', rough: 0.2, coat: 1, soft: 0.6, grain: 0 },
  amber: { a: '#a96a35', b: '#74401b', la: '#fbd596', lb: '#eaa955', metal: '#d8b36f', tassel: '#c98a4b', rough: 0.18, coat: 1, soft: 0.8, grain: 0 },
  olive: { a: '#8a6246', b: '#5a3a26', la: '#ecd2ad', lb: '#cfa379', metal: '#cdb083', tassel: '#a98363', rough: 0.5, coat: 0.3, soft: 0.12, grain: 1 },
};

const R = 0.5; // bead radius; every other size follows from it
const GAP = 2.7; // the slack in the string
const SPACER = 0.34; // the discs after bead 11 and bead 22
const PENDANT = 3.1; // length of the long bead at the bottom
const TASSEL = 3.0;
const FOV = 24;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
// The same "random" numbers on every start, so the tasbih always looks the same.
const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

/* ---------- the path of the string: a drop, from the bottom point up the left side,
   over the top and down the right side back to the point ---------- */
function makePath(beadsLength) {
  const M = 1600;
  const px = new Float64Array(M + 1), py = new Float64Array(M + 1), at = new Float64Array(M + 1);
  for (let i = 0; i <= M; i++) {
    const a = -Math.PI + (2 * Math.PI * i) / M;
    px[i] = Math.sin(a) * Math.pow(Math.max(0, Math.cos(a / 2)), 0.7);
    py[i] = 1.02 * Math.cos(a);
    at[i] = i ? at[i - 1] + Math.hypot(px[i] - px[i - 1], py[i] - py[i - 1]) : 0;
  }
  // Size the drop so that the beads and the slack fill it, leaving room at the point
  // where the two sides come together.
  let scale = beadsLength / at[M], end = 0;
  for (let k = 0; k < 12; k++) {
    let i = 1;
    while (Math.abs(px[i]) * scale < R * 1.12) i++;
    end = at[i] * scale;
    scale = (beadsLength + 2 * end) / at[M];
  }
  for (let i = 0; i <= M; i++) { px[i] *= scale; py[i] *= scale; at[i] *= scale; }
  const total = at[M];
  let maxX = 0;
  for (const x of px) maxX = Math.max(maxX, x);
  return {
    total, end, halfWidth: maxX, top: py[M / 2], bottom: py[0],
    // out: x, y and the direction of the string there
    sample(s, out) {
      s = clamp(s, 0, total);
      let lo = 0, hi = M;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (at[m] <= s) lo = m; else hi = m; }
      const f = (s - at[lo]) / (at[hi] - at[lo] || 1);
      out.x = mix(px[lo], px[hi], f);
      out.y = mix(py[lo], py[hi], f);
      const a = Math.max(0, lo - 1), b = Math.min(M, hi + 1);
      const dx = px[b] - px[a], dy = py[b] - py[a], d = Math.hypot(dx, dy) || 1;
      out.tx = dx / d; out.ty = dy / d;
      return out;
    },
  };
}

/* ---------- materials ---------- */
// Polished stone or wood: a drawn grain, light that seems to go into the bead and come
// out on the far side, and a second tone for counted beads.
const NOISE = `
  uniform vec3 uA, uB, uLA, uLB, uLight;
  uniform float uSoft, uGrain;
  varying float vLit, vFlash, vSeed;
  varying vec3 vObj;
  float th(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  float tn(vec3 p) {
    vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(th(i), th(i + vec3(1,0,0)), f.x), mix(th(i + vec3(0,1,0)), th(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(th(i + vec3(0,0,1)), th(i + vec3(1,0,1)), f.x), mix(th(i + vec3(0,1,1)), th(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float tf(vec3 p) { return tn(p) * .55 + tn(p * 2.1 + 7.) * .3 + tn(p * 4.3 + 19.) * .15; }
`;

function stoneMaterial(u) {
  const m = new MeshPhysicalMaterial({ color: 0xffffff, clearcoatRoughness: 0.12 });
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 aState;\nvarying float vLit, vFlash, vSeed;\nvarying vec3 vObj;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position; vLit = aState.x; vFlash = aState.y; vSeed = aState.z;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\n' + NOISE)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 q = vObj + vSeed * 31.;
        float cloud = smoothstep(.3, .7, tf(q * 2.3));
        float vein = smoothstep(.05, .0, abs(tf(q * 1.7 + 50.) - .5)) * .35;
        float rings = .5 + .5 * sin((length(q.xz * vec2(1., .55)) + tf(q * vec3(1.6, .5, 1.6)) * .5) * 26.);
        float tone = mix(clamp(cloud + vein, 0., 1.), rings * .7 + cloud * .3, uGrain);
        diffuseColor.rgb = mix(mix(uB, uA, tone), mix(uLB, uLA, tone * .85), vLit);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        vec3 toEye = normalize(vViewPosition);
        float through = pow(clamp(dot(normal, -uLight) * .5 + .5, 0., 1.), 2.2);
        float edge = pow(1. - clamp(dot(normal, toEye), 0., 1.), 2.4);
        totalEmissiveRadiance += diffuseColor.rgb * (through * .75 + edge * .35) * uSoft * (1. - .62 * vLit);
        totalEmissiveRadiance += uLA * vLit * .02 + uLA * vFlash * (.22 + .5 * edge);`);
  };
  return m;
}

// Reflections: a dark room with three soft lamps, drawn once. No picture files needed.
function makeRoom(renderer) {
  const room = new Scene();
  room.add(new Mesh(new SphereGeometry(20, 24, 16), new MeshBasicMaterial({ color: new Color(0.2, 0.23, 0.27), side: BackSide })));
  const lamp = (x, y, z, w, h, r, g, b) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(r, g, b) }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m);
  };
  lamp(-7, 9, 8, 7, 5, 9, 8.8, 8.4);
  lamp(11, 2, 5, 2, 9, 3, 3.3, 3.8);
  lamp(0, -11, 6, 12, 4, 1.1, 0.95, 0.8);
  lamp(-10, -2, -3, 3, 8, 1.6, 1.9, 2.2);
  const pm = new PMREMGenerator(renderer);
  const tex = pm.fromScene(room, 0.03).texture;
  pm.dispose();
  room.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
  return tex;
}

/* ---------- the tassel: a small chain that swings, with silk threads around it ---------- */
function makeTassel(material) {
  const K = 8, STRANDS = 130, RINGS = 11, SIDES = 3, seg = TASSEL / (K - 1);
  const rnd = seeded(77);
  const nodes = [], old = [];
  for (let i = 0; i < K; i++) { nodes.push(new Vector3(0, -i * seg, 0)); old.push(new Vector3(0, -i * seg, 0)); }
  const count = STRANDS * RINGS * SIDES;
  const pos = new Float32Array(count * 3), nor = new Float32Array(count * 3), col = new Float32Array(count * 3);
  const strands = [], index = [];
  let v = 0;
  for (let s = 0; s < STRANDS; s++) {
    const a = rnd() * Math.PI * 2, rho = Math.sqrt(rnd());
    strands.push({ x: Math.cos(a) * rho, z: Math.sin(a) * rho, len: 0.93 + rnd() * 0.07, wave: rnd() * 6.3 });
    const shade = (0.72 + 0.28 * rho) * (0.9 + rnd() * 0.2);
    for (let r = 0; r < RINGS; r++) {
      for (let k = 0; k < SIDES; k++, v++) {
        const b = a + (k / SIDES) * Math.PI * 2;
        const n = new Vector3(Math.cos(a) * rho * 1.3 + Math.cos(b) * 0.7, 0.12, Math.sin(a) * rho * 1.3 + Math.sin(b) * 0.7).normalize();
        nor.set([n.x, n.y, n.z], v * 3);
        col.set([shade, shade, shade], v * 3);
        if (r < RINGS - 1) {
          const p = v, q = v - k + ((k + 1) % SIDES);
          index.push(p, q, p + SIDES, q, q + SIDES, p + SIDES);
        }
      }
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3).setUsage(DynamicDrawUsage));
  g.setAttribute('normal', new BufferAttribute(nor, 3));
  g.setAttribute('color', new BufferAttribute(col, 3));
  g.setIndex(index);
  const mesh = new Mesh(g, material);
  mesh.frustumCulled = false;
  mesh.castShadow = true;

  const d = new Vector3(), c = new Vector3();
  const centre = (t) => {
    const f = t * (K - 1), i = Math.min(K - 2, Math.floor(f)), u = f - i;
    const p0 = nodes[Math.max(0, i - 1)], p1 = nodes[i], p2 = nodes[i + 1], p3 = nodes[Math.min(K - 1, i + 2)];
    for (const k of ['x', 'y', 'z']) {
      c[k] = 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u * u + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * u * u * u);
    }
    return c;
  };
  return {
    mesh,
    // anchor: where the threads start; dir: the way the long bead points
    step(dt, anchor, dir) {
      for (let i = 1; i < K; i++) {
        const p = nodes[i], o = old[i];
        d.subVectors(p, o).multiplyScalar(0.982);
        o.copy(p);
        p.add(d); p.y -= 34 * dt * dt;
      }
      for (let it = 0; it < 8; it++) {
        nodes[0].copy(anchor);
        nodes[1].lerp(d.copy(anchor).addScaledVector(dir, seg), 0.35);
        for (let i = 1; i < K; i++) {
          const a = nodes[i - 1], b = nodes[i];
          d.subVectors(b, a);
          const l = d.length() || 1, off = (l - seg) / l;
          if (i === 1) b.addScaledVector(d, -off); else { a.addScaledVector(d, off / 2); b.addScaledVector(d, -off / 2); }
        }
      }
      nodes[0].copy(anchor);
    },
    rest(anchor) { for (let i = 0; i < K; i++) { nodes[i].set(anchor.x, anchor.y - i * seg, anchor.z); old[i].copy(nodes[i]); } },
    draw() {
      const cx = [], cy = [], cz = [];
      for (let r = 0; r < RINGS; r++) { const p = centre(r / (RINGS - 1)); cx.push(p.x); cy.push(p.y); cz.push(p.z); }
      let n = 0;
      for (const s of strands) {
        for (let r = 0; r < RINGS; r++) {
          const t = r / (RINGS - 1);
          const wide = 0.13 + 0.25 * (1 - Math.pow(1 - Math.min(1, t * 1.9), 2)) + 0.07 * t;
          const w = Math.sin(t * 7 + s.wave) * 0.02 * t, thick = 0.034 * (1 - 0.45 * t);
          const x = cx[r] + s.x * wide + w, z = cz[r] + s.z * wide - w;
          const y = mix(cy[0], cy[r], s.len);
          for (let k = 0; k < SIDES; k++, n += 3) {
            const b = (k / SIDES) * Math.PI * 2;
            pos[n] = x + Math.cos(b) * thick; pos[n + 1] = y; pos[n + 2] = z + Math.sin(b) * thick;
          }
        }
      }
      g.attributes.position.needsUpdate = true;
    },
  };
}

/* ---------- the scene ---------- */
export function createScene(host, { onLand = () => {}, onLayout = () => {} } = {}) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.setClearColor(0x000000, 0);
  host.append(renderer.domElement);

  const scene = new Scene();
  scene.environment = makeRoom(renderer);
  const camera = new PerspectiveCamera(FOV, 1, 1, 200);

  /* what is on the string, from its start to its end */
  const items = [];
  let along = 0;
  for (let i = 0; i < BEADS; i++) {
    items.push({ bead: i, need: i + 1, base: along + R }); along += 2 * R + 0.012;
    if (i === 10 || i === 21) { items.push({ bead: -1, need: i + 1, base: along + SPACER / 2 }); along += SPACER; }
  }
  const path = makePath(along + GAP);
  const rnd = seeded(41);
  for (const it of items) Object.assign(it, { base: it.base + path.end, p: 0, queue: [], lit: 0, flash: 0, u: 0, v: 0, bounce: 9, seed: rnd(), spin: rnd() * 6.3 });

  /* light */
  const sky = new AmbientLight(0xffffff, 0.5);
  const key = new DirectionalLight(0xfff4e6, 2.3);
  key.position.set(-7, 10, 15);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 7;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.03;
  Object.assign(key.shadow.camera, { left: -11, right: 11, top: 11, bottom: -14, near: 2, far: 46 });
  const back = new DirectionalLight(0xbfdcff, 1.1);
  back.position.set(8, 4, -7);
  scene.add(sky, key, back);

  const wallShade = new ShadowMaterial({ opacity: 0.3 });
  const wall = new Mesh(new PlaneGeometry(120, 120), wallShade);
  wall.position.z = -1.7;
  wall.receiveShadow = true;
  scene.add(wall);

  /* materials */
  const u = {
    uA: { value: new Color() }, uB: { value: new Color() }, uLA: { value: new Color() }, uLB: { value: new Color() },
    uLight: { value: new Vector3() }, uSoft: { value: 0.5 }, uGrain: { value: 0 },
  };
  const stone = stoneMaterial(u), stoneLong = stoneMaterial(u);
  const metal = new MeshStandardMaterial({ metalness: 1, roughness: 0.3 });
  const cord = new MeshStandardMaterial({ roughness: 0.75 });
  const silk = new MeshStandardMaterial({ roughness: 0.5, vertexColors: true, side: 2 });

  /* the string hangs from its top point, so everything swings around that point */
  const swing = new Group();
  swing.position.y = path.top;
  const body = new Group();
  body.position.y = -path.top;
  swing.add(body);
  scene.add(swing);

  const beadShape = new SphereGeometry(R, 44, 30);
  beadShape.scale(1, 0.985, 1);
  const beadState = new InstancedBufferAttribute(new Float32Array(BEADS * 3), 3).setUsage(DynamicDrawUsage);
  beadShape.setAttribute('aState', beadState);
  const beads = new InstancedMesh(beadShape, stone, BEADS);
  beads.castShadow = beads.receiveShadow = true;
  beads.frustumCulled = false;

  // Drawn from the bottom up, whichever way the outline was written, so the outside faces out.
  const lathe = (pts, n = 40) => new LatheGeometry((pts[0][1] > pts[pts.length - 1][1] ? [...pts].reverse() : pts).map(([x, y]) => new Vector2(x, y)), n);
  const discShape = lathe([[0.06, -0.17], [0.3, -0.16], [0.44, -0.09], [0.5, -0.03], [0.5, 0.03], [0.44, 0.09], [0.3, 0.16], [0.06, 0.17]]);
  const discs = new InstancedMesh(discShape, metal, items.length - BEADS);
  discs.castShadow = discs.receiveShadow = true;
  discs.frustumCulled = false;
  body.add(beads, discs);

  const o = {};
  const ropePts = [];
  for (let i = 0; i <= 200; i++) { path.sample((path.total * i) / 200, o); ropePts.push(new Vector3(o.x, o.y, 0)); }
  const rope = new Mesh(new TubeGeometry(new CatmullRomCurve3(ropePts), 400, 0.055, 8), cord);
  rope.castShadow = true;
  body.add(rope);

  /* the long bead at the point of the drop */
  const pendant = new Group();
  pendant.position.y = path.bottom + 0.12;
  const smooth = (pts, n) => new CatmullRomCurve3(pts.map(([x, y]) => new Vector3(x, y, 0))).getPoints(n).map((p) => [Math.max(0.001, p.x), p.y]);
  const cap = new Mesh(lathe([[0.001, 0.02], [0.14, 0.02], [0.2, -0.04], [0.2, -0.1], [0.27, -0.16], [0.34, -0.27], [0.36, -0.36], [0.31, -0.42], [0.001, -0.42]]), metal);
  const longShape = lathe(smooth([[0.27, -0.4], [0.4, -0.62], [0.455, -0.95], [0.42, -1.35], [0.32, -1.75], [0.235, -2.05], [0.21, -2.2]], 40), 48);
  const longState = new BufferAttribute(new Float32Array(longShape.attributes.position.count * 3), 3).setUsage(DynamicDrawUsage);
  longShape.setAttribute('aState', longState);
  const long = new Mesh(longShape, stoneLong);
  const foot = new Mesh(lathe([[0.001, -2.16], [0.24, -2.16], [0.31, -2.23], [0.31, -2.29], [0.2, -2.36], [0.13, -2.42], [0.13, -2.46], ...smooth([[0.13, -2.46], [0.23, -2.55], [0.26, -2.66], [0.22, -2.78], [0.13, -2.86]], 14), [0.17, -2.9], [0.24, -2.98], [0.27, -3.12], [0.27, -3.3], [0.24, -3.34], [0.001, -3.3]]), metal);
  const ring = new Mesh(new TorusGeometry(0.27, 0.035, 10, 40), metal);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = -3.2;
  for (const m of [cap, long, foot, ring]) { m.castShadow = m.receiveShadow = true; pendant.add(m); }
  body.add(pendant);

  const tassel = makeTassel(silk);
  scene.add(tassel.mesh);

  /* ---------- counting ---------- */
  let count = 0, now = 0, active = 0, longLit = 0, longFlash = 0;
  const later = [];
  const after = (t, fn) => later.push({ t: now + t, fn });
  const spin = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, tx: 0, ty: 0 };
  let idle = 1;

  function setCount(n, { instant = false } = {}) {
    n = clamp(n, 0, BEADS);
    const up = n > count;
    const moving = items.filter((it) => (it.need <= n) !== (it.need <= count));
    const flick = Math.abs(n - count) === 1;
    count = n;
    wake();
    if (instant) {
      for (const it of items) { it.queue.length = 0; it.p = it.lit = it.need <= n ? 1 : 0; it.flash = 0; it.bounce = 9; }
      return;
    }
    // Beads still on their way back are hurried along when a new count comes in.
    for (const it of items) if (it.need > n && it.queue.length && it.queue[0].to === 0 && up) it.queue = [{ to: 0, wait: 0, dur: 0.09, t: 0, quiet: true }];
    if (!up) moving.reverse();
    moving.forEach((it, i) => {
      const wait = flick ? 0 : i * 0.013; // a disc goes along with the bead before it
      if (up) {
        const behind = it.queue.length > 0 || it.p > 0.02;
        it.queue = behind ? [{ to: 0, wait: 0, dur: 0.09, t: 0, quiet: true }] : [];
        it.queue.push({ to: 1, wait, dur: calm.matches ? 0.1 : flick ? 0.17 : 0.24, t: 0, flick });
      } else {
        it.queue = [{ to: 0, wait, dur: calm.matches ? 0.12 : flick ? 0.2 : 0.34, t: 0, flick, quiet: !flick && i % 3 > 0 }];
      }
    });
  }

  // A click gives the tasbih a small push. The further it already swings, the less a push
  // adds, so very fast clicking cannot throw it around.
  function push(k, force, most) {
    const v = 'v' + k, reach = Math.hypot(spin[k] - (spin['t' + k] || 0), spin[v] / 5.3);
    spin[v] += force * Math.max(0, 1 - reach / most);
  }

  function land(it, step) {
    if (!step.quiet && it.bead >= 0) onLand({ soft: !step.flick, back: step.to === 0 });
    if (step.to === 1) { it.flash = step.flick ? 1 : 0.4; it.bounce = 0; }
    if (!step.flick || calm.matches) return;
    path.sample(it.base, o);
    it.v = clamp(it.v + (step.to === 1 ? 2.6 : 1.2), -3, 3);
    push('z', (step.to === 1 ? 0.16 : -0.1) * (o.y > 0 ? 1 : 0.7), 0.07);
    push('y', (o.x > 0 ? 0.3 : -0.3) * (step.to === 1 ? 1 : 0.5), 0.16);
    push('x', 0.12, 0.05);
  }

  function celebrate() {
    wake();
    items.forEach((it, i) => after(0.16 + i * 0.017, () => { it.flash = 1.15; if (!calm.matches) it.v += 0.9; }));
    after(0.16 + items.length * 0.017, () => { longFlash = 1.3; });
  }

  /* ---------- every frame ---------- */
  const m4 = new Matrix4(), q = new Quaternion(), q2 = new Quaternion(), pos = new Vector3(), one = new Vector3(1, 1, 1);
  const zAxis = new Vector3(0, 0, 1), yAxis = new Vector3(0, 1, 0), anchor = new Vector3(), dir = new Vector3();

  function step(dt) {
    now += dt;
    for (let i = later.length - 1; i >= 0; i--) if (later[i].t <= now) later.splice(i, 1)[0].fn();

    for (const it of items) {
      const s = it.queue[0];
      if (s) {
        if (s.wait > 0) s.wait -= dt;
        else {
          if (s.from === undefined) s.from = it.p;
          s.t = Math.min(1, s.t + dt / s.dur);
          const e = s.to === 1 && s.flick ? Math.pow(s.t, 1.55) : s.t * s.t * (3 - 2 * s.t);
          it.p = mix(s.from, s.to, e);
          if (s.t >= 1) { it.queue.shift(); land(it, s); }
        }
      }
      it.bounce += dt;
      const goal = it.p > 0.9 ? 1 : it.p * 0.35;
      it.lit += (goal - it.lit) * (1 - Math.exp(-dt * (goal > it.lit ? 16 : 7)));
      it.flash *= Math.exp(-dt * 3.4);
    }
    longFlash *= Math.exp(-dt * 1.7);
    longLit = 0.25 + 0.5 * (count / BEADS);

    // A knock travels from bead to bead along the string.
    const h = dt / 3;
    for (let k = 0; k < 3; k++) {
      for (let i = 0; i < items.length; i++) {
        const it = items[i], l = i ? items[i - 1].u : 0, r = i < items.length - 1 ? items[i + 1].u : 0;
        it.v += (820 * (l + r - 2 * it.u) - 150 * it.u - 5.5 * it.v) * h;
      }
      for (const it of items) it.u += it.v * h;
    }

    const quiet = calm.matches ? 0 : idle;
    const swayZ = Math.sin(now * 0.8) * 0.011 * quiet, swayY = Math.sin(now * 0.53 + 1) * 0.055 * quiet;
    spin.vx += (-46 * (spin.x - spin.tx) - 5.5 * spin.vx) * dt; spin.x += spin.vx * dt;
    spin.vy += (-30 * (spin.y - spin.ty - swayY) - 4.2 * spin.vy) * dt; spin.y += spin.vy * dt;
    spin.vz += (-26 * (spin.z - swayZ) - 2.4 * spin.vz) * dt; spin.z += spin.vz * dt;
    swing.rotation.set(spin.x, spin.y, spin.z);
    swing.updateMatrixWorld(true);
    anchor.set(0, -3.28, 0); pendant.localToWorld(anchor);
    dir.set(0, -1, 0).transformDirection(pendant.matrixWorld);
    tassel.step(dt, anchor, dir);
  }

  function draw() {
    let d = 0;
    const breath = 0.5 + 0.5 * Math.sin(now * 2.1);
    for (const it of items) {
      const hop = it.bounce < 0.2 ? Math.abs(Math.sin(it.bounce * 31)) * 0.05 * (1 - it.bounce / 0.2) : 0;
      path.sample(it.base + GAP * (1 - it.p + hop * it.p), o);
      pos.set(o.x - o.ty * it.u, o.y + o.tx * it.u, it.u * 0.6);
      q.setFromAxisAngle(zAxis, Math.atan2(o.ty, o.tx) - Math.PI / 2);
      q.multiply(q2.setFromAxisAngle(yAxis, it.spin + it.p * 1.7));
      m4.compose(pos, q, one);
      if (it.bead >= 0) {
        beads.setMatrixAt(it.bead, m4);
        const next = it.need === count + 1 && !it.queue.length ? 0.1 + 0.12 * breath : 0; // the next bead breathes softly
        beadState.setXYZ(it.bead, Math.max(it.lit, next), it.flash, it.seed);
      } else discs.setMatrixAt(d++, m4);
    }
    beads.instanceMatrix.needsUpdate = discs.instanceMatrix.needsUpdate = beadState.needsUpdate = true;
    for (let i = 0; i < longState.count; i++) longState.setXYZ(i, longLit, longFlash, 0.37);
    longState.needsUpdate = true;
    tassel.draw();
    renderer.render(scene, camera);
  }

  let raf = 0, last = 0, paused = false;
  const SLEEP = 40; // seconds without a click or a mouse move before the picture rests
  function frame(t) {
    raf = 0;
    if (paused) return;
    const dt = Math.min(0.05, last ? (t - last) / 1000 : 1 / 60);
    last = t;
    // Small fixed steps, so the swing feels the same on a 60 Hz and a 144 Hz screen.
    const n = Math.max(1, Math.round(dt * 120));
    for (let i = 0; i < n; i++) step(dt / n);
    const rest = (t - active) / 1000;
    idle = clamp((SLEEP - rest) / 5, 0, 1);
    draw();
    if (rest < SLEEP + 3) raf = requestAnimationFrame(frame);
  }
  function wake() {
    active = performance.now();
    if (!raf && !paused) { last = 0; raf = requestAnimationFrame(frame); }
  }

  /* ---------- size, looks ---------- */
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    const style = getComputedStyle(host);
    const padTop = parseFloat(style.getPropertyValue('--pad-top')) || 0, padBottom = parseFloat(style.getPropertyValue('--pad-bottom')) || 0;
    const wide = 2 * (path.halfWidth + R) + 0.9;
    const top = path.top + R + 0.2, low = path.bottom - PENDANT - TASSEL - 0.35, tall = top - low;
    const unit = Math.min((w - 24) / wide, (h - padTop - padBottom) / tall, 46);
    const mid = (top + low) / 2 + (padTop + (h - padTop - padBottom) / 2 - h / 2) / unit;
    camera.aspect = w / h;
    camera.position.set(0, mid, h / unit / (2 * Math.tan((FOV * Math.PI) / 360)));
    camera.far = camera.position.z + 40;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);
    u.uLight.value.copy(key.position).normalize().transformDirection(camera.matrixWorldInverse);
    // Drawn at twice the size for clean edges, but never more than about 5 million dots.
    renderer.setPixelRatio(Math.min(2, Math.max(1, Math.sqrt(5e6 / (w * h)))));
    renderer.setSize(w, h);
    onLayout({ unit, y: h / 2 - (path.top * 0.13 - mid) * unit });
    wake();
  }
  const watch = new ResizeObserver(resize);
  watch.observe(host);

  function setBeads(name) {
    const s = STYLES[name] || STYLES.jade;
    u.uA.value.set(s.a); u.uB.value.set(s.b); u.uLA.value.set(s.la); u.uLB.value.set(s.lb);
    u.uSoft.value = s.soft; u.uGrain.value = s.grain;
    for (const m of [stone, stoneLong]) { m.roughness = s.rough; m.clearcoat = s.coat; }
    metal.color.set(s.metal); silk.color.set(s.tassel); cord.color.set(s.metal);
    wake();
  }
  function setDark(dark) {
    wallShade.opacity = dark ? 0.26 : 0.13;
    sky.intensity = dark ? 0.35 : 0.9;
    back.intensity = dark ? 1.1 : 0.3;
    scene.environmentIntensity = dark ? 0.75 : 1;
    wake();
  }

  swing.updateMatrixWorld(true);
  anchor.set(0, -3.28, 0); pendant.localToWorld(anchor); tassel.rest(anchor);
  setBeads('jade');
  setDark(true);
  resize();

  return {
    setCount, celebrate, setBeads, setDark, resize, wake,
    // x and y from -1 to 1: where the mouse is
    look(x, y) { if (!calm.matches) { spin.ty = x * 0.3; spin.tx = y * 0.13; } wake(); },
    pause() { paused = true; cancelAnimationFrame(raf); raf = 0; },
    resume() { paused = false; wake(); },
    destroy() { paused = true; cancelAnimationFrame(raf); watch.disconnect(); renderer.dispose(); renderer.domElement.remove(); },
  };
}
