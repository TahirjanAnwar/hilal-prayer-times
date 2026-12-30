// The water inside the glass: a small, real flow calculation on the graphics card. It
// carries the ink along, so every clear drop sinks, curls and mixes in by itself.
// The result is a picture of how much ink is where (1 = black, 0 = clear).
import {
  HalfFloatType, LinearFilter, Mesh, OrthographicCamera, PlaneGeometry, RGBAFormat, Scene, ShaderMaterial,
  Vector2, Vector4, WebGLRenderTarget,
} from 'three';

const W = 112, H = 148, JETS = 4;

const VERT = 'varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const HEAD = `
  varying vec2 v;
  uniform sampler2D uVel, uInk, uPrs, uAux;
  uniform vec2 uPx;
  uniform float uDt, uTime, uMean, uWisp;
  uniform vec4 uJet[${JETS}];
  float bell(vec2 c, float r) { vec2 d = (v - c) / uPx; return exp(-dot(d, d) / (r * r)); }
`;

export function makeFluid(renderer) {
  const opt = { type: HalfFloatType, format: RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false, stencilBuffer: false };
  const pair = () => {
    const p = { a: new WebGLRenderTarget(W, H, opt), b: new WebGLRenderTarget(W, H, opt) };
    p.swap = () => { [p.a, p.b] = [p.b, p.a]; };
    return p;
  };
  const vel = pair(), ink = pair(), prs = pair(), aux = new WebGLRenderTarget(W, H, opt);
  const u = {
    uVel: { value: null }, uInk: { value: null }, uPrs: { value: null }, uAux: { value: null },
    uPx: { value: new Vector2(1 / W, 1 / H) }, uDt: { value: 0 }, uTime: { value: 0 }, uMean: { value: 1 }, uWisp: { value: 0 },
    uJet: { value: Array.from({ length: JETS }, () => new Vector4()) }, uFill: { value: 1 },
  };
  const pass = (body) => new ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: HEAD + body, depthTest: false, depthWrite: false, toneMapped: false });

  const curl = pass(`void main() {
    float l = texture2D(uVel, v - vec2(uPx.x, 0.)).y, r = texture2D(uVel, v + vec2(uPx.x, 0.)).y;
    float b = texture2D(uVel, v - vec2(0., uPx.y)).x, t = texture2D(uVel, v + vec2(0., uPx.y)).x;
    gl_FragColor = vec4(.5 * (r - l - t + b), 0., 0., 1.);
  }`);
  const move = pass(`void main() {
    vec2 a = texture2D(uVel, v - uDt * uPx * texture2D(uVel, v).xy).xy;
    a *= exp(-uDt * 1.1);
    float l = abs(texture2D(uAux, v - vec2(uPx.x, 0.)).x), r = abs(texture2D(uAux, v + vec2(uPx.x, 0.)).x);
    float b = abs(texture2D(uAux, v - vec2(0., uPx.y)).x), t = abs(texture2D(uAux, v + vec2(0., uPx.y)).x);
    float c = texture2D(uAux, v).x;
    vec2 g = vec2(t - b, l - r);
    a += uDt * 9. * c * g / (length(g) + .02);                      // keeps the small curls alive
    a.y += uDt * 24. * clamp(uMean - texture2D(uInk, v).x, -1., 1.); // clear water is lighter than ink
    a += uDt * 5. * vec2(sin(v.y * 9. + uTime * .7) * cos(v.x * 5. - uTime * .4), sin(v.x * 8. - uTime * .5) * cos(v.y * 6. + uTime * .3));
    for (int i = 0; i < ${JETS}; i++) a.y = mix(a.y, -uJet[i].z, min(1., uDt * 34.) * uJet[i].w * bell(uJet[i].xy, 5.5));
    vec2 e = min(v, 1. - v) / uPx;
    gl_FragColor = vec4(a * smoothstep(0., 3., min(e.x, e.y)), 0., 1.);
  }`);
  const spread = pass(`void main() {
    float l = texture2D(uVel, v - vec2(uPx.x, 0.)).x, r = texture2D(uVel, v + vec2(uPx.x, 0.)).x;
    float b = texture2D(uVel, v - vec2(0., uPx.y)).y, t = texture2D(uVel, v + vec2(0., uPx.y)).y;
    gl_FragColor = vec4(.5 * (r - l + t - b), 0., 0., 1.);
  }`);
  const press = pass(`void main() {
    float l = texture2D(uPrs, v - vec2(uPx.x, 0.)).x, r = texture2D(uPrs, v + vec2(uPx.x, 0.)).x;
    float b = texture2D(uPrs, v - vec2(0., uPx.y)).x, t = texture2D(uPrs, v + vec2(0., uPx.y)).x;
    gl_FragColor = vec4((l + r + b + t - texture2D(uAux, v).x) * .25, 0., 0., 1.);
  }`);
  const settle = pass(`void main() {
    float l = texture2D(uPrs, v - vec2(uPx.x, 0.)).x, r = texture2D(uPrs, v + vec2(uPx.x, 0.)).x;
    float b = texture2D(uPrs, v - vec2(0., uPx.y)).x, t = texture2D(uPrs, v + vec2(0., uPx.y)).x;
    gl_FragColor = vec4(texture2D(uVel, v).xy - .5 * vec2(r - l, t - b), 0., 1.);
  }`);
  // The ink moves with the water and slowly evens out. Half-way, it does not even out to
  // one flat grey but to drifting veils.
  const mixInk = pass(`
    float veil(vec2 p) {
      float a = sin(p.x * 3.1 + sin(p.y * 2.3 + uTime * .13) * 1.7) + sin(p.y * 4.2 - uTime * .11 + sin(p.x * 3.7 + uTime * .09) * 1.4);
      a += .5 * sin(p.x * 7.3 - p.y * 5.1 + uTime * .17 + 2. * sin(p.y * 6.1));
      return a * .4;
    }
    void main() {
      float k = texture2D(uInk, v - uDt * uPx * texture2D(uVel, v).xy).x;
      float goal = uMean * clamp(1. + uWisp * veil(v * vec2(1.5, 2.)), 0., 2.);
      k += (goal - k) * (1. - exp(-uDt * .42));
      for (int i = 0; i < ${JETS}; i++) k *= 1. - min(1., uDt * 30.) * uJet[i].w * bell(uJet[i].xy, 5.6);
      gl_FragColor = vec4(k, 0., 0., 1.);
    }`);
  const fill = pass('uniform float uFill; void main() { gl_FragColor = vec4(uFill, 0., 0., 1.); }');

  const scene = new Scene(), camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new Mesh(new PlaneGeometry(2, 2), move);
  quad.frustumCulled = false;
  scene.add(quad);
  const draw = (material, target) => { quad.material = material; renderer.setRenderTarget(target); renderer.render(scene, camera); };

  const jets = [];
  return {
    get texture() { return ink.a.texture; },
    // x: 0 to 1 across the glass
    jet(x) { if (jets.length === JETS) jets.shift(); jets.push({ x, t: 0 }); },
    reset(k) {
      jets.length = 0;
      u.uFill.value = 0; for (const p of [vel, prs]) { draw(fill, p.a); draw(fill, p.b); }
      u.uFill.value = k; draw(fill, ink.a); draw(fill, ink.b);
      renderer.setRenderTarget(null);
    },
    step(dt, time, mean, wisp) {
      u.uDt.value = dt; u.uTime.value = time; u.uMean.value = mean; u.uWisp.value = wisp;
      for (let i = jets.length - 1; i >= 0; i--) { jets[i].t += dt; if (jets[i].t > 0.17) jets.splice(i, 1); }
      for (let i = 0; i < JETS; i++) {
        const j = jets[i];
        // It enters at the surface and pushes a little way down.
        if (j) u.uJet.value[i].set(j.x, 0.965 - j.t * 1.3, 185, 1); else u.uJet.value[i].set(0, 0, 0, 0);
      }
      u.uVel.value = vel.a.texture; draw(curl, aux);
      u.uAux.value = aux.texture; u.uInk.value = ink.a.texture; draw(move, vel.b); vel.swap();
      u.uVel.value = vel.a.texture; u.uAux.value = null; draw(spread, aux); u.uAux.value = aux.texture;
      for (let i = 0; i < 16; i++) { u.uPrs.value = prs.a.texture; draw(press, prs.b); prs.swap(); }
      u.uPrs.value = prs.a.texture; draw(settle, vel.b); vel.swap();
      u.uVel.value = vel.a.texture; draw(mixInk, ink.b); ink.swap();
      renderer.setRenderTarget(null);
    },
    dispose() { for (const p of [vel, ink, prs]) { p.a.dispose(); p.b.dispose(); } aux.dispose(); },
  };
}
