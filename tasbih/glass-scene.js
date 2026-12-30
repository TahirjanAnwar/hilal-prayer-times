// The istighfar glass: a glass of black water, and many more waiting behind it. Every drop
// of clear water makes it a little clearer. Clear glasses go to the shelf on the wall.
//
//   const s = createGlassScene(element, { onLand, onLayout });
//   s.set(0.25)        a quarter of the way, at once
//   s.drop(0.251)      a drop falls; when it lands the water is that clear
//   s.tooSoon()        clicked before the next drop was ready: it only trembles
//   s.finish()         the glass is clear: a moment of light
//   s.shelf(3)         three clear glasses on the shelf
//   s.next(4, done)    this glass goes to the shelf as number 4, a black one comes forward
import {
  Color, CustomBlending, DynamicDrawUsage, AddEquation, BackSide, FrontSide, HalfFloatType, InstancedBufferAttribute, InstancedMesh,
  LatheGeometry, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh, NoToneMapping, OneFactor, OneMinusSrcAlphaFactor,
  PerspectiveCamera, PlaneGeometry, Quaternion, Scene, ShaderMaterial, SphereGeometry, Vector2, Vector3, Vector4, WebGLRenderer,
  WebGLRenderTarget, BoxGeometry, Group,
} from 'three';
import { makeFluid } from './fluid.js';
import { PACE } from './pace.js';

/* sizes of the glass */
const TALL = 3.4, FLOOR = 0.34, LEVEL = 2.96; // the rim, the inside of the bottom, the water
const OUT0 = 0.93, OUT1 = 1.16; // outside radius below and above
const IN0 = 0.895, SLOPE = 0.0755; // inside radius at the bottom, and how much it widens
/* the glasses behind */
const ROWS = 6, COLS = 9, ROW0 = -4, ROW = -2.2, COL = 1.75, SMALL = 0.62;
/* the shelf */
const WALL = -17.6, SHELF_Z = -16.7, SHELF_Y = [4.12, 2.12], SLOTS = 7, SLOT = 1.32, TINY = 0.41;
/* the camera */
const DIST = 12.8, HIGH = 5.2, LOOK = 1.9;
const HITS = 8, AIR = 14, SPRAY = 36, DROP = 0.115; // DROP: the size of one drop

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

const n = (x) => x.toFixed(4);
const COMMON = `
  #define TALL ${n(TALL)}
  #define FLOOR ${n(FLOOR)}
  #define LEVEL ${n(LEVEL)}
  #define IN0 ${n(IN0)}
  #define SLOPE ${n(SLOPE)}
  uniform vec3 uWallA, uWallB, uFloor, uAccent, uShine;
  uniform float uLamp, uDark, uTime;
  // What the glass and the water mirror: the room, a tall window on the left, a narrow one
  // on the right, a lamp above and a soft light at the back.
  vec3 room(vec3 d) {
    vec3 c = mix(uFloor * .7, mix(uWallB, uWallA, clamp(d.y * 1.4, 0., 1.)), smoothstep(-.25, .15, d.y));
    float a = atan(d.x, d.z);
    float tall = smoothstep(-.4, -.27, d.y) * (1. - smoothstep(.5, .72, d.y));
    float w = smoothstep(.34, .25, abs(a + 1.08)) * tall;
    w += smoothstep(.1, .05, abs(a - 1.32)) * tall * .6;
    w += smoothstep(.75, .97, d.y) * .3;
    w += smoothstep(1.1, .4, abs(abs(a) - 3.14159)) * smoothstep(.3, .42, d.y) * (1. - smoothstep(.55, .72, d.y)) * .2;
    return c + vec3(1., .975, .94) * uLamp * w;
  }
  // The edge of a glass is light in a dark room and darker in a light one.
  vec3 edgeTone() { return mix(mix(uFloor * .5, uAccent, .25), mix(uWallA, vec3(1.), .58), uDark); }
  float fres(float c, float f0) { return f0 + (1. - f0) * pow(1. - clamp(c, 0., 1.), 5.); }
`;
const END = '\n#include <colorspace_fragment>\n';

const over = { transparent: true, premultipliedAlpha: true, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, toneMapped: false };

const outline = [[OUT0 - 0.02, 0], [OUT0 - 0.006, 0.03], [OUT0, 0.09], [mix(OUT0, OUT1, 0.25), TALL * 0.25], [mix(OUT0, OUT1, 0.5), TALL * 0.5], [mix(OUT0, OUT1, 0.75), TALL * 0.75], [OUT1 - 0.002, TALL - 0.05], [OUT1 - 0.012, TALL - 0.01], [OUT1 - 0.03, TALL], [OUT1 - 0.048, TALL - 0.01], [OUT1 - 0.058, TALL - 0.05], [OUT1 - 0.066, LEVEL]];
const lathe = (pts, seg) => new LatheGeometry(pts.map(([x, y]) => new Vector2(x, y)), seg);
const inside = (y) => IN0 + (y - FLOOR) * SLOPE;

export function createGlassScene(host, { onLand = () => {}, onLayout = () => {} } = {}) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const renderer = new WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
  renderer.toneMapping = NoToneMapping;
  renderer.autoClear = true;
  host.append(renderer.domElement);
  const camera = new PerspectiveCamera(40, 1, 0.5, 80);
  const fluid = makeFluid(renderer);
  const rnd = seeded(23);

  const far = new Scene(), near = new Scene(); // the room, slightly out of focus; the glass in front
  const room = new WebGLRenderTarget(8, 8, { type: HalfFloatType, samples: 4, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter });

  // Everything is put together in here with true light values and shown at the very end.
  const picture = new WebGLRenderTarget(8, 8, { type: HalfFloatType, samples: 4, minFilter: LinearFilter, magFilter: LinearFilter });

  const look = {
    uWallA: { value: new Color() }, uWallB: { value: new Color() }, uFloor: { value: new Color() }, uAccent: { value: new Color() }, uShine: { value: new Color() },
    uLamp: { value: 5 }, uDark: { value: 1 }, uTime: { value: 0 },
  };

  /* ---------- the room ---------- */
  const back = {
    ...look, uInv: { value: new Matrix4() }, uEye: { value: new Vector3() }, uGlow: { value: 0 },
  };
  const backdrop = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    uniforms: back, depthTest: false, depthWrite: false, toneMapped: false,
    vertexShader: 'varying vec3 vFar; uniform mat4 uInv; void main() { vec4 p = uInv * vec4(position.xy, 1., 1.); vFar = p.xyz / p.w; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: COMMON + `
      varying vec3 vFar; uniform vec3 uEye; uniform float uGlow;
      void main() {
        vec3 d = normalize(vFar - uEye);
        float tw = (${n(WALL)} - uEye.z) / min(d.z, -.001);
        vec3 w = uEye + d * tw;
        vec3 wall = mix(uWallB, uWallA, smoothstep(0., 9., w.y));
        float lit = exp(-(w.x * w.x * .8 + (w.y - 2.6) * (w.y - 2.6)) / 26.);
        wall += (uAccent * .17 * uDark + vec3(.05) * (1. - uDark)) * lit * (1. + uGlow * .9);
        vec3 c = wall;
        if (d.y < 0.) {
          vec3 f = uEye - d * (uEye.y / d.y);
          float pool = exp(-(f.x * f.x + (f.z + 1.) * (f.z + 1.)) / 34.);
          vec3 table = uFloor * (1. + pool * mix(.05, .55, uDark)) + uAccent * uDark * pool * .035 * (1. + uGlow * 2.);
          c = mix(table, wall, smoothstep(-5., ${n(WALL)}, f.z));
        }
        gl_FragColor = vec4(c, 1.);${END}
      }`,
  }));
  backdrop.frustumCulled = false;
  backdrop.renderOrder = -10;
  far.add(backdrop);

  /* many glasses: aSort = how black, how visible, how much haze */
  const waiting = [];
  for (let r = ROWS; r >= 0; r--) {
    for (let c = -COLS; c <= COLS; c++) {
      if (r === ROWS && c) continue;
      waiting.push({ r, c, dx: c ? (rnd() - 0.5) * 0.5 : 0, dz: c ? (rnd() - 0.5) * 0.5 : 0 });
    }
  }
  const total = waiting.length + SLOTS * 2;
  const sort = new InstancedBufferAttribute(new Float32Array(total * 3), 3).setUsage(DynamicDrawUsage);
  const manyVert = `
    attribute vec3 aSort; varying vec3 vSort, vP, vN, vW;
    void main() {
      vSort = aSort; vP = position;
      vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.);
      vW = w.xyz; vN = normalize(mat3(instanceMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * w;
    }`;
  const manyHead = COMMON + `
    varying vec3 vSort, vP, vN, vW;
    void haze(inout vec4 o) { o.rgb = mix(o.rgb, uWallB * o.a, vSort.z); o *= vSort.y; }`;
  const wallFrag = manyHead + `
    void main() {
      vec3 V = normalize(cameraPosition - vW), N = normalize(vN);
      if (!gl_FrontFacing) N = -N;
      float c = dot(N, V), F = fres(c, .04), side = 1. - clamp(c, 0., 1.);
      vec3 mirror = room(reflect(-V, N)) * F;
      float wet = step(FLOOR - .02, vP.y) * step(vP.y, LEVEL) * (gl_FrontFacing ? 1. : 0.);
      float foot = 1. - step(FLOOR - .02, vP.y);
      vec3 pale = edgeTone();
      vec4 ink = vec4(vec3(.003, .004, .007) + uAccent * .035 * side * side, 1.);
      float up = smoothstep(FLOOR, LEVEL, vP.y);
      float a = mix(.3, .62, side * side);
      vec3 tint = mix(mix(uWallA, uAccent, .2 + .3 * side * side) * (.8 + .14 * up), (uShine * 1.5 + pale * .3) * (.675 + .6 * up + 1.2 * side * side), uDark);
      vec4 clear = vec4(tint * a, a);
      vec4 glass = vec4(pale * side * side * .4, .05 + .4 * side * side);
      vec4 base = vec4(mix(uFloor, pale, .22 + .4 * smoothstep(.1, .0, abs(vP.y - .1))) * mix(1., .55, vSort.x), 1.) * .8;
      vec4 o = mix(glass, mix(clear, ink, vSort.x), wet);
      o = mix(o, base, foot * (gl_FrontFacing ? 1. : 0.));
      o.rgb += mirror;
      o.a = min(1., o.a + F * .5);
      haze(o);
      gl_FragColor = o;${END}
    }`;
  const topFrag = manyHead + `
    void main() {
      vec3 V = normalize(cameraPosition - vW);
      float F = fres(V.y, .02);
      vec3 mirror = room(reflect(-V, vec3(0., 1., 0.))) * F;
      vec4 o = mix(vec4(uShine * .9, .3), vec4(.012, .016, .024, 1.), vSort.x);
      o.rgb += mirror; o.a = min(1., o.a + F);
      haze(o);
      gl_FragColor = o;${END}
    }`;
  const coarse = lathe(outline, 28);
  coarse.setAttribute('aSort', sort);
  const topShape = lathe([[inside(LEVEL), LEVEL], [0.001, LEVEL]], 28);
  topShape.setAttribute('aSort', sort);
  const many = (g, frag, side, order) => {
    const m = new InstancedMesh(g, new ShaderMaterial({ ...over, uniforms: look, vertexShader: manyVert, fragmentShader: frag, side }), total);
    m.frustumCulled = false;
    m.renderOrder = order;
    far.add(m);
    return m;
  };

  /* soft shadows under the glasses, a glow behind the clear ones */
  const flat = new PlaneGeometry(1, 1);
  flat.setAttribute('aSort', sort);
  const shade = new InstancedMesh(flat, new ShaderMaterial({
    ...over, uniforms: look, depthWrite: false,
    vertexShader: 'attribute vec3 aSort; varying vec3 vSort; varying vec2 vUv; void main() { vSort = aSort; vUv = uv * 2. - 1.; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.); }',
    fragmentShader: COMMON + `
      varying vec3 vSort; varying vec2 vUv;
      void main() {
        float r = length(vUv), s = smoothstep(1., .25, r);
        vec4 dark = vec4(vec3(0.), s * s * mix(.3, .55, uDark) * (1. - vSort.z * .8));
        vec4 lit = vec4(uShine * 1.1 + uAccent * .12, 0.) * exp(-r * r * 3.2) * smoothstep(1., .6, r) * mix(.12, .62, uDark);
        gl_FragColor = mix(lit, dark, vSort.x) * vSort.y;${END}
      }`,
  }), total);
  shade.frustumCulled = false;
  shade.renderOrder = -5;
  far.add(shade);
  const farBack = many(coarse, wallFrag, BackSide, 1), farTop = many(topShape, topFrag, FrontSide, 2), farFront = many(coarse, wallFrag, FrontSide, 3);
  farBack.material.depthWrite = false;

  /* the shelves */
  const boards = SHELF_Y.map((y) => {
    const g = new Group();
    const w = SLOTS * SLOT + 0.5;
    const board = new Mesh(new BoxGeometry(w, 0.13, 1.25), new ShaderMaterial({
      uniforms: look, toneMapped: false,
      vertexShader: 'varying vec3 vN, vP; void main() { vN = normal; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: COMMON + `varying vec3 vN, vP; void main() {
        vec3 c = mix(mix(uWallA, uFloor, .35), vec3(1.), mix(.62, .13, uDark));
        gl_FragColor = vec4(c * (vN.y > .5 ? 1.25 : .86 + .5 * smoothstep(-.02, .065, vP.y) * step(.5, vN.z)), 1.);${END} }`,
    }));
    const under = new Mesh(new PlaneGeometry(w + 0.8, 1.5), new ShaderMaterial({
      ...over, uniforms: look, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: COMMON + `varying vec2 vUv; void main() {
        float s = smoothstep(0., 1., vUv.y) * smoothstep(0., .08, vUv.x) * smoothstep(1., .92, vUv.x);
        gl_FragColor = vec4(vec3(0.), s * s * mix(.16, .34, uDark));${END} }`,
    }));
    under.position.set(0.1, -0.8, -0.6);
    under.renderOrder = -4;
    g.add(under, board);
    g.position.set(0, y - 0.065, SHELF_Z);
    far.add(g);
    return g;
  });

  /* ---------- in front ---------- */
  const view = { uRoom: { value: room.texture }, uSize: { value: new Vector2(1, 1) }, uBlur: { value: 1 } };
  const screen = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    uniforms: { ...look, ...view }, depthTest: false, depthWrite: false, toneMapped: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: COMMON + `
      varying vec2 vUv; uniform sampler2D uRoom; uniform vec2 uSize; uniform float uBlur;
      void main() {
        vec3 c = texture2D(uRoom, vUv).rgb * 2.; float s = 2.;
        for (int i = 0; i < 14; i++) {
          float a = float(i) * 2.39996, r = sqrt((float(i) + .5) / 14.) * uBlur;
          c += texture2D(uRoom, vUv + vec2(cos(a), sin(a)) * r / uSize).rgb; s += 1.;
        }
        gl_FragColor = vec4(c / s, 1.);${END}
      }`,
  }));
  screen.frustumCulled = false;
  screen.renderOrder = -20;
  near.add(screen);
  const show = new Scene();
  const shown = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    uniforms: { uPicture: { value: picture.texture } }, depthTest: false, depthWrite: false, toneMapped: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `varying vec2 vUv; uniform sampler2D uPicture;
      void main() {
        gl_FragColor = vec4(texture2D(uPicture, vUv).rgb, 1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 200.; // no stripes in soft shades
      }`,
  }));
  shown.frustumCulled = false;
  show.add(shown);

  const LOCAL = `
    varying vec3 vP, vN, vCam; uniform mat4 uAll;
    void main() { vP = position; vN = normal; vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
  const LENS = COMMON + `
    varying vec3 vP, vN, vCam;
    uniform mat4 uAll; uniform sampler2D uRoom; uniform float uClear, uLit, uShow;
    vec3 behind(vec3 p, float lod) {
      vec4 q = uAll * vec4(p, 1.);
      return textureLod(uRoom, clamp(q.xy / q.w * .5 + .5, .003, .997), lod).rgb;
    }`;

  const hits = Array.from({ length: HITS }, () => new Vector4(0, 0, 99, 0));
  const waterFrag = LENS + `
    uniform sampler2D uInk; uniform float uMean, uFlat; uniform vec4 uHit[${HITS}];
    float inkAt(vec3 p) {
      float r = IN0 + (p.y - FLOOR) * SLOPE;
      vec2 uv = vec2(p.x / r * .5 + .5, (p.y - FLOOR) / (LEVEL - FLOOR));
      float k = texture2D(uInk, clamp(uv, .01, .99)).x;
      k = mix(k, uMean, .14 * smoothstep(.3, .95, abs(p.z) / r));
      return max(0., mix(k, uMean, uFlat));
    }
    vec3 ripple(vec2 p) {
      vec2 g = vec2(0.);
      float rim = IN0 + (LEVEL - FLOOR) * SLOPE;
      for (int i = 0; i < ${HITS}; i++) {
        float t = uHit[i].z;
        if (t > 3.) continue;
        vec2 q = p - uHit[i].xy;
        float r = length(q) + 1e-4, a = uHit[i].w * exp(-t * 2.1) * smoothstep(0., .05, t);
        float w = r - 1.35 * t, b = 2. * rim - r - 1.35 * t;
        g += q / r * a * (cos(w * 23.) * exp(-w * w * 22.) - .7 * cos(b * 23.) * exp(-b * b * 22.));
      }
      return normalize(vec3(-g.x, 1., -g.y));
    }
    void main() {
      vec3 rd = normalize(vP - vCam);
      bool top = vP.y > LEVEL - .004;
      vec3 N = top ? ripple(vP.xz) : normalize(vec3(vP.x, -SLOPE * length(vP.xz), vP.z));
      vec3 d = refract(rd, N, 1. / 1.33);
      // how far the light goes through the water, and where it comes out
      float r0 = IN0 + (vP.y - FLOOR) * SLOPE;
      float a = dot(d.xz, d.xz) - SLOPE * SLOPE * d.y * d.y, b = dot(vP.xz, d.xz) - SLOPE * r0 * d.y, c = dot(vP.xz, vP.xz) - r0 * r0;
      float t = (-b + sqrt(max(b * b - a * c, 0.))) / a;
      bool low = false;
      if (d.y < 0.) { float tb = (FLOOR - vP.y) / d.y; if (tb < t) { t = tb; low = true; } }
      vec3 e = vP + d * t;
      float k = 0.;
      for (int i = 0; i < 10; i++) k += inkAt(vP + d * t * (float(i) + .5) / 10.);
      k = k / 10. * mix(.55, 1., clamp(t / (2. * r0), 0., 1.));
      vec3 T = exp(-6.2 * k * vec3(1.14, 1., .84));
      vec3 M = low ? vec3(0., -1., 0.) : normalize(vec3(e.x, 0., e.z));
      vec3 out2 = refract(d, -M, 1.33);
      if (dot(out2, out2) < .1) out2 = reflect(d, -M);
      vec3 seen = behind(e + out2 * (low ? 1.2 : 6.), 1.5);
      float h = clamp((vP.y - FLOOR) / (LEVEL - FLOOR), 0., 1.);
      float side = 1. - clamp(-dot(rd, N), 0., 1.);
      // Light from the back fills clear water; ink swallows it.
      float beam = exp(-vP.x * vP.x * 1.5);
      vec3 light = uShine * (.3 + .5 * beam * (.35 + .65 * h) + .5 * smoothstep(.16, .0, h) + 1.1 * pow(side, 3.)) * (1. + 1.8 * uLit);
      light *= 1. + 1.3 * clamp(uMean - k, 0., 1.) * uMean;
      vec3 col = (seen * 1.12 + light) * T;
      col += (vec3(.0022, .003, .0055) + uAccent * .03 * pow(side, 3.)) * (1. - T);
      float F = fres(-dot(rd, N), top ? .02 : .03);
      col = mix(col, room(reflect(rd, N)), top ? F : F * .2);
      if (top) { // the thin bright edge where the water touches the glass
        float edge = smoothstep(r0 - .07, r0 - .005, length(vP.xz));
        col += mix(uWallA, vec3(1.), .5) * edge * .22;
      }
      gl_FragColor = vec4(col, 1.) * uShow;${END}
    }`;
  const shellFrag = LENS + `
    void main() {
      vec3 V = normalize(vCam - vP), N = normalize(vN);
      if (!gl_FrontFacing) N = -N;
      float c = dot(N, V), F = fres(c, .045), side = 1. - clamp(c, 0., 1.);
      vec3 pale = edgeTone();
      vec4 o = vec4(pale * (.003 + .42 * pow(side, 5.)), .5 * pow(side, 3.5));
      if (vP.y < FLOOR && gl_FrontFacing) { // the thick bottom works like a lens
        vec3 seen = behind(vec3(-vP.x * .9, vP.y * .3 + .05, -1.6), 1.);
        seen = seen * mix(.42, 1., uClear) + uShine * uClear * .55;
        float line = smoothstep(.035, .0, abs(vP.y - .285)) * .55 + smoothstep(.04, .0, abs(vP.y - .06)) * .4;
        seen += pale * line * mix(.35, .8, uClear);
        o = vec4(seen, 1.);
      }
      if (vP.y > TALL - .05) o += vec4(pale * .16, .12);
      o.rgb += room(reflect(-V, N)) * F * (gl_FrontFacing ? .8 : .6);
      o.a = min(1., o.a + F * .35);
      gl_FragColor = o * uShow;${END}
    }`;
  const fine = lathe(outline, 96);
  const water = lathe([[inside(FLOOR), FLOOR], [inside(1.2), 1.2], [inside(2.1), 2.1], [inside(LEVEL), LEVEL], [inside(LEVEL) * 0.66, LEVEL], [inside(LEVEL) * 0.33, LEVEL], [0.0005, LEVEL]], 96);

  function makeGlass(order) {
    const u = {
      ...look, uRoom: view.uRoom, uInk: { value: null }, uHit: { value: hits }, uAll: { value: new Matrix4() },
      uMean: { value: 1 }, uFlat: { value: 1 }, uClear: { value: 0 }, uLit: { value: 0 }, uShow: { value: 1 }, uGround: { value: 1 },
    };
    const g = new Group();
    const part = (shape, frag, side, at) => {
      const m = new Mesh(shape, new ShaderMaterial({ ...over, uniforms: u, vertexShader: LOCAL, fragmentShader: frag, side, depthTest: false, depthWrite: false }));
      m.frustumCulled = false;
      m.renderOrder = order + at;
      g.add(m);
    };
    // Shadow to the right; once the water is clear the light gathers in the middle of it.
    const ground = new Mesh(new PlaneGeometry(8, 5), new ShaderMaterial({
      ...over, uniforms: u, depthTest: false, depthWrite: false,
      vertexShader: 'varying vec2 vG; void main() { vG = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: COMMON + `
        varying vec2 vG; uniform float uClear, uGround, uLit, uShow;
        void main() {
          vec2 p = vG;
          float near = smoothstep(1.55, .72, length(p * vec2(1., 1.12)));
          vec2 q = vec2(dot(p, normalize(vec2(1., -.42))), dot(p, normalize(vec2(.42, 1.))));
          float fall = smoothstep(1.15 + q.x * .1, .25, abs(q.y)) * smoothstep(-.4, .5, q.x) * smoothstep(3.7, .4, q.x);
          float dark = max(near * .8, fall * .62) * mix(.55, .85, uDark) * mix(1., .42, uClear);
          float spot = exp(-q.y * q.y * 5.5) * smoothstep(.7, 1.3, q.x) * smoothstep(3.1, 1.3, q.x);
          spot += .8 * exp(-pow(abs(abs(q.y) - .62 + q.x * .13), 2.) * 90.) * smoothstep(.8, 1.2, q.x) * smoothstep(3., 1.4, q.x);
          vec3 light = (uShine * 1.7 + vec3(.05)) * spot * uClear * uClear * (1. + 1.5 * uLit);
          gl_FragColor = vec4(light, dark) * uGround * uShow;${END}
        }`,
    }));
    ground.rotation.x = -Math.PI / 2;
    ground.frustumCulled = false;
    ground.renderOrder = order;
    g.add(ground);
    part(fine, shellFrag, BackSide, 1);
    part(water, waterFrag, FrontSide, 2);
    part(fine, shellFrag, FrontSide, 4);
    near.add(g);
    return { g, u };
  }
  let front = makeGlass(20), other = makeGlass(10);
  other.g.visible = false;

  /* falling drops and the little splash */
  const wetShape = new SphereGeometry(1, 20, 14);
  const wet = new InstancedMesh(wetShape, new ShaderMaterial({
    ...over, uniforms: { ...look, ...view }, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec3 vN, vW; varying vec4 vC; void main() { vec4 w = instanceMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(instanceMatrix) * normal); vC = projectionMatrix * viewMatrix * w; gl_Position = vC; }',
    fragmentShader: COMMON + `
      varying vec3 vN, vW; varying vec4 vC; uniform sampler2D uRoom;
      void main() {
        vec3 V = normalize(cameraPosition - vW), N = normalize(vN);
        float c = clamp(dot(N, V), 0., 1.);
        vec2 uv = vC.xy / vC.w * .5 + .5 - N.xy * vec2(.05, .07);
        vec3 col = textureLod(uRoom, clamp(uv, 0., 1.), 1.).rgb * mix(1., 1.25, uDark) + uShine * (.9 + 1.2 * smoothstep(.2, -.9, N.y));
        col = mix(col, uAccent, .5 * (1. - uDark));
        col = mix(col, mix(uAccent * .5, vec3(.95), uDark), pow(1. - c, mix(1.3, 2.2, uDark)) * mix(.9, .7, uDark));
        col += room(reflect(-V, N)) * fres(c, .06);
        col += vec3(1.) * smoothstep(.9, .97, dot(N, normalize(vec3(-.45, .62, .64))));
        gl_FragColor = vec4(col, 1.);${END}
      }`,
  }), AIR + SPRAY + 1);
  wet.instanceMatrix.setUsage(DynamicDrawUsage);
  wet.frustumCulled = false;
  wet.renderOrder = 23;
  near.add(wet);

  /* ---------- what is going on ---------- */
  let now = 0, active = 0, idle = 1, progress = 0, mean = 1, clear = 0, lit = 0, litGoal = 0, shelved = 0, shift = 0, trip = null, tapBeat = 0;
  const air = [], spray = [], queue = [];
  // The next drop hangs above the glass. It grows while the counter waits and is whole at the
  // moment the next click is taken.
  const HANG = LEVEL + 1.45;
  const bead = { x: 0, z: 0, from: -Infinity, shake: 0 };
  let wanted = 0, clicked = -Infinity;
  const eye = { x: 0, y: 0, tx: 0, ty: 0 };

  // How black the water must be so that it gets lighter evenly to the eye, from the first
  // hundred drops to the last.
  const blackness = (p) => (p >= 1 ? 0 : -Math.log(0.002 + 0.998 * Math.pow(clamp(p, 0, 1), 1.9)) / 6.2146);

  function set(p, { instant = false } = {}) {
    progress = wanted = p;
    for (const a of air) a.p = Math.min(a.p, p);
    for (let i = 0; i < queue.length; i++) queue[i] = Math.min(queue[i], p);
    if (instant) { mean = blackness(p); clear = 1 - Math.min(1, mean * 2.4); fluid.reset(mean); }
    wake();
  }
  function drop(p) {
    wake();
    clicked = performance.now();
    if (trip) queue.push(p); else fall(p);
  }
  function fall(p) {
    if (air.length === AIR) land(air.shift());
    air.push({ x: bead.x, z: bead.z, y: HANG, v: 0.6, p, r: DROP });
    wanted = p;
    bead.x = (Math.random() - 0.5) * 0.3; bead.z = (Math.random() - 0.5) * 0.26; bead.from = clicked;
  }
  function land(a) {
    progress = Math.max(progress, a.p);
    fluid.jet(0.5 + a.x * 0.42);
    let old = hits[0];
    for (const h of hits) if (h.z > old.z) old = h;
    old.set(a.x, a.z, 0, 0.62);
    tapBeat = 1;
    if (!calm.matches) {
      for (let i = 0; i < 5; i++) {
        const b = Math.random() * 6.28, s = 0.35 + Math.random() * 0.5;
        if (spray.length === SPRAY) spray.shift();
        spray.push({ x: a.x + Math.cos(b) * 0.09, z: a.z + Math.sin(b) * 0.09, y: LEVEL, vx: Math.cos(b) * s, vz: Math.sin(b) * s, vy: 1.5 + Math.random() * 1.3, r: 0.018 + Math.random() * 0.022 });
      }
      spray.push({ x: a.x, z: a.z, y: LEVEL - 0.05, vx: 0, vz: 0, vy: 2.5, r: 0.045, wait: 0.09 });
      if (spray.length > SPRAY) spray.splice(0, spray.length - SPRAY);
    }
    onLand();
  }

  const slot = (i) => {
    const k = Math.min(i, SLOTS * 2 - 1), row = k < SLOTS ? 0 : 1;
    return new Vector3(((k % SLOTS) - (SLOTS - 1) / 2) * SLOT, SHELF_Y[row], SHELF_Z);
  };
  function next(cleared, done = () => {}) {
    if (trip) return;
    wake();
    litGoal = 0;
    [front, other] = [other, front];
    front.u.uMean.value = 1; front.u.uFlat.value = 1; front.u.uClear.value = 0; front.u.uLit.value = 0;
    other.u.uMean.value = 0; other.u.uFlat.value = 1; other.u.uClear.value = 1;
    front.g.children.forEach((m) => { m.renderOrder = (m.renderOrder % 10) + 20; });
    other.g.children.forEach((m) => { m.renderOrder = (m.renderOrder % 10) + 10; });
    front.g.visible = other.g.visible = true;
    trip = { t: 0, to: slot(cleared - 1), cleared, done, quick: calm.matches };
    boards[1].visible = cleared > SLOTS;
    progress = wanted = 0;
    bead.from = -Infinity;
    place();
  }

  /* ---------- every frame ---------- */
  const m4 = new Matrix4(), q0 = new Quaternion(), flatQ = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -Math.PI / 2), pos = new Vector3(), size = new Vector3();

  function place() { // the glasses behind and on the shelf
    waiting.forEach((g, i) => {
      const r = g.c === 0 ? g.r - shift : g.r;
      const show = g.c === 0 ? (g.r === ROWS ? shift : g.r === 0 && trip ? 0 : 1) : 1;
      const z = ROW0 + ROW * r + g.dz, x = g.c * COL + g.dx;
      size.setScalar(SMALL);
      m4.compose(pos.set(x, 0, z), q0, size);
      for (const m of [farBack, farTop, farFront]) m.setMatrixAt(i, m4);
      m4.compose(pos.set(x + 0.18, 0.004, z + 0.1), flatQ, size.set(2.5, 2.1, 1));
      shade.setMatrixAt(i, m4);
      sort.setXYZ(i, 1, show, clamp((-z - 4) / 15, 0, 1) * 0.5);
    });
    for (let k = 0; k < SLOTS * 2; k++) {
      const i = waiting.length + k, p = slot(k);
      m4.compose(p, q0, size.setScalar(TINY));
      for (const m of [farBack, farTop, farFront]) m.setMatrixAt(i, m4);
      m4.compose(pos.set(p.x, p.y + 0.72, WALL + 0.05), q0, size.set(3.1, 3.4, 1));
      shade.setMatrixAt(i, m4);
      sort.setXYZ(i, 0, k < shelved ? 1 : 0, 0);
    }
    for (const m of [farBack, farTop, farFront, shade]) m.instanceMatrix.needsUpdate = true;
    sort.needsUpdate = true;
  }

  function travel(dt) {
    const T = trip, len = T.quick ? 0.35 : 1.35, wait = T.quick ? 0 : 0.55, come = T.quick ? 0.35 : 1.05;
    T.t += dt;
    const a = ease(clamp(T.t / len, 0, 1)), b = ease(clamp((T.t - wait) / come, 0, 1));
    // up, over the others, and onto the shelf
    const k = 1 - a, mx = T.to.x * 0.35, my = 5.4, mz = -4;
    other.g.position.set(2 * k * a * mx + a * a * T.to.x, 2 * k * a * my + a * a * T.to.y, 2 * k * a * mz + a * a * T.to.z);
    other.g.scale.setScalar(mix(1, TINY, a));
    other.u.uGround.value = clamp(1 - a * 7, 0, 1);
    other.u.uLit.value = 0.5 * (1 - a);
    front.g.position.set(0, 0, ROW0 * (1 - b));
    front.g.scale.setScalar(mix(SMALL, 1, b));
    front.u.uGround.value = mix(0.35, 1, b);
    shift = b;
    if (a >= 1 && shelved < T.cleared) { shelved = T.cleared; other.g.visible = false; }
    if (a >= 1 && b >= 1) {
      trip = null; shift = 0;
      mean = 1; clear = 0;
      fluid.reset(1);
      T.done();
      queue.splice(0).forEach((p, i) => later.push({ t: now + i * 0.07, p }));
    }
    place();
  }
  const later = [];

  function step(dt) {
    now += dt;
    look.uTime.value = now;
    for (let i = later.length - 1; i >= 0; i--) if (later[i].t <= now) fall(later.splice(i, 1)[0].p);
    if (trip) travel(dt);

    for (let i = air.length - 1; i >= 0; i--) {
      const a = air[i];
      a.v += 34 * dt; a.y -= a.v * dt;
      if (a.y <= LEVEL) { air.splice(i, 1); land(a); }
    }
    for (let i = spray.length - 1; i >= 0; i--) {
      const s = spray[i];
      if (s.wait > 0) { s.wait -= dt; continue; }
      s.vy -= 13 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
      if (s.y < LEVEL - 0.02 && s.vy < 0) spray.splice(i, 1);
    }
    for (const h of hits) h.z += dt;

    const goal = blackness(progress);
    mean += (goal - mean) * (1 - Math.exp(-dt * 2.2));
    if (progress >= 1 && mean < 0.004) mean = 0;
    clear += (Math.exp(-mean * 5) - clear) * (1 - Math.exp(-dt * 5));
    lit += (litGoal - lit) * (1 - Math.exp(-dt * 2.4));
    litGoal *= Math.exp(-dt * 0.5);
    tapBeat *= Math.exp(-dt * 5);
    bead.shake *= Math.exp(-dt * 7);
    fluid.step(Math.min(dt, 1 / 50), now, mean, 0.95 * clamp(1.25 - mean * 1.25, 0, 1));

    eye.x += (eye.tx - eye.x) * (1 - Math.exp(-dt * 4));
    eye.y += (eye.ty - eye.y) * (1 - Math.exp(-dt * 4));
  }

  const all = new Matrix4();
  function aim(x, y) {
    camera.position.set(x, HIGH + y, DIST);
    camera.lookAt(0, LOOK, 0);
    camera.updateMatrixWorld(true);
  }
  function draw() {
    const drift = calm.matches ? 0 : Math.sin(now * 0.35) * 0.12 * idle;
    aim(eye.x + drift, eye.y);
    back.uEye.value.copy(camera.position);
    all.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    back.uInv.value.copy(all).invert();
    back.uGlow.value = lit + clear * 0.35;

    const f = front.u;
    if (!trip) {
      f.uFlat.value = 0; f.uMean.value = mean; f.uClear.value = clear;
      f.uLit.value = lit + tapBeat * 0.1; f.uGround.value = 1;
      front.g.position.set(0, 0, 0); front.g.scale.setScalar(1);
    }
    f.uInk.value = other.u.uInk.value = fluid.texture;
    for (const o of [front, other]) { o.g.updateMatrixWorld(true); o.u.uAll.value.multiplyMatrices(all, o.g.matrixWorld); }

    let i = 0;
    for (const a of air) {
      const s = a.r, long = 1 + Math.min(0.5, a.v * 0.03);
      m4.compose(pos.set(a.x, a.y, a.z), q0, size.set(s / Math.sqrt(long), s * long, s / Math.sqrt(long)));
      wet.setMatrixAt(i++, m4);
    }
    for (const s of spray) { if (s.wait > 0) continue; m4.compose(pos.set(s.x, s.y, s.z), q0, size.setScalar(s.r)); wet.setMatrixAt(i++, m4); }
    if (!trip && wanted < 1) {
      const k = clamp((performance.now() - bead.from) / PACE, 0, 1), s = DROP * Math.cbrt(k) * (1 + 0.18 * Math.sin(Math.PI * clamp((k - 0.93) / 0.07, 0, 1)));
      const sway = calm.matches ? 0 : 1;
      if (k > 0) {
        m4.compose(pos.set(bead.x + sway * Math.sin(now * 42) * 0.07 * bead.shake, HANG + sway * Math.sin(now * 1.9) * 0.025 * idle, bead.z), q0, size.set(s * 0.94, s * 1.08, s * 0.94));
        wet.setMatrixAt(i++, m4);
      }
    }
    wet.count = i;
    wet.instanceMatrix.needsUpdate = true;

    renderer.setRenderTarget(room);
    renderer.render(far, camera);
    renderer.setRenderTarget(picture);
    renderer.render(near, camera);
    renderer.setRenderTarget(null);
    renderer.render(show, camera);
  }

  let raf = 0, last = 0, paused = false;
  const SLEEP = 25; // seconds without a click or a mouse move before the picture rests
  function frame(t) {
    raf = 0;
    if (paused) return;
    const dt = Math.min(0.05, last ? (t - last) / 1000 : 1 / 60);
    last = t;
    const parts = Math.max(1, Math.round(dt * 60));
    for (let i = 0; i < parts; i++) step(dt / parts);
    const rest = (t - active) / 1000;
    idle = clamp((SLEEP - rest) / 5, 0, 1);
    draw();
    if (rest < SLEEP + 3 || trip) raf = requestAnimationFrame(frame);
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
    const top = parseFloat(style.getPropertyValue('--pad-top')) || 0, low = parseFloat(style.getPropertyValue('--pad-bottom')) || 0;
    // The size of the glass on the screen decides everything else.
    const unit = Math.min((h - top - low) / 5.72, (w * 0.98) / 4.9, 125);
    const away = Math.hypot(DIST, HIGH - LOOK);
    camera.aspect = w / h;
    camera.fov = (2 * Math.atan(h / (2 * unit * away)) * 180) / Math.PI;
    camera.clearViewOffset();
    camera.updateProjectionMatrix();
    aim(0, 0);
    const at = (v) => ((1 - v.project(camera).y) * h) / 2;
    const down = h - low - at(new Vector3(0, 0, OUT0));
    camera.setViewOffset(w, h, 0, -down, w, h);
    camera.updateProjectionMatrix();
    const ratio = Math.min(2, Math.max(1, Math.sqrt(3e6 / (w * h))));
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h);
    room.setSize(w, h);
    picture.setSize(Math.round(w * ratio), Math.round(h * ratio));
    view.uSize.value.set(w, h);
    view.uBlur.value = clamp(unit * 0.021, 1, 2.6);
    onLayout({ shelf: at(slot(0).add(new Vector3(0, TALL * TINY, 0))) });
    wake();
  }
  const watch = new ResizeObserver(resize);
  watch.observe(host);

  function setTheme({ bg1, bg2, accent, dark }) {
    look.uWallA.value.set(bg1); look.uWallB.value.set(bg2); look.uAccent.value.set(accent);
    look.uDark.value = dark ? 1 : 0;
    look.uFloor.value.set(dark ? bg1 : bg2).multiplyScalar(dark ? 0.8 : 0.86);
    look.uLamp.value = dark ? 4.6 : 3.4;
    look.uShine.value.set(accent).lerp(new Color(1, 1, 1), dark ? 0.3 : 0.8).multiplyScalar(dark ? 0.42 : 0.12);
    wake();
  }
  function shelf(count) { shelved = count; boards[1].visible = count > SLOTS; place(); wake(); }

  setTheme({ bg1: '#0f2238', bg2: '#173655', accent: '#7cc0f5', dark: true });
  shelf(0);
  set(0, { instant: true });
  resize();

  return {
    set, drop, next, shelf, setTheme, resize, wake,
    tooSoon() { bead.shake = 1; wake(); },
    finish() { litGoal = 1.6; wake(); },
    get moving() { return !!trip; },
    look(x, y) { if (!calm.matches) { eye.tx = x * 0.75; eye.ty = -y * 0.35; } wake(); },
    pause() { paused = true; cancelAnimationFrame(raf); raf = 0; },
    resume() { paused = false; wake(); },
    destroy() { paused = true; cancelAnimationFrame(raf); watch.disconnect(); fluid.dispose(); room.dispose(); picture.dispose(); renderer.dispose(); renderer.domElement.remove(); },
  };
}
