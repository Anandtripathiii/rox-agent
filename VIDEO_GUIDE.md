# Blocky 3D story Shorts, made in code

Instructions for a coding agent such as Codex. **Read this whole file, in parts if needed, all the way to section 14, before you write anything.** Section 12 (the glitch check) is required for every video.

First step: create a short `AGENTS.md` in the project root with this text, so later sessions find the guide:

> Before any video work, read all of `VIDEO_GUIDE.md`, including sections 12 to 14. Never do a full render before the section 12 check is done and the user has approved the frame sheet.

(Do not rename this guide to `AGENTS.md`. It is longer than the default size Codex loads automatically, so the end would be cut off.)

Goal: vertical 1080x1920, 30 fps story videos of 45-77 s, with blocky 3D characters, fire effects, cinematic light, a narrator and word-by-word captions. Everything is rendered from code; no AI video generator.

**Pipeline:** script -> voice -> word timings -> 3D scene in three.js -> automatic check -> frame sheet -> full render -> sound -> MP4.

Make original stories, characters and worlds. Do not copy another creator's characters, plot, music or logos.

---

## 1. How to work with the user

1. Write the script first and wait for approval.
2. Make the voice. The voice is the clock: every cut lands on a spoken word.
3. Build the set, characters and shots.
4. Do the full glitch and clipping check in **section 12**. It is required for every video.
5. Render a **frame sheet** (one labelled frame per shot). Look at every frame yourself, fix what is wrong, then show it to the user and wait for approval.
6. Only then render the full video, mix the sound, and look at frames of the finished file before delivering it.

The automatic check finding 0 issues does not mean the shots are good. It cannot see an empty shot, an upside-down prop or a dull opening. Look at the frames.

---

## 2. Setup

Needs Node 20+, Python 3.10+, ffmpeg on PATH, and Chrome. A GPU helps a lot. Blender is optional (section 9).

```
npm init -y
npm pkg set type=module
npm install three@0.188 playwright @fontsource/montserrat
npx playwright install chromium
python -m venv .venv
```

Install the voice tools into the venv: `pip install kokoro-onnx soundfile numpy faster-whisper`.
Download `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the releases page of the `kokoro-onnx` GitHub project into `models/`.

```
web/index.html        page: canvas + caption
web/render.mjs        check | qa | sheet | video
web/src/engine.js     renderer, post effects, camera, captions, checker
web/src/rig.js        characters, faces, poses
web/src/fx.js         flames and particles
web/src/shots.js      THIS video: set, cast, shots
web/src/main.js       starts everything
tools/voice.py        script.txt -> voice
tools/words.py        voice -> word timings
```

The files below are a small working starter. Create them exactly, run it, then grow it.

---

## 3. Script rules

- Line 1 is the most dramatic moment, and it is shown on the first frame. Never open by explaining the world.
- Every line answers the last question and opens a new one. One big question stays open until the end.
- Shape: hook, the rule of the world in one line, 2-3 quick examples, the underdog, "until one day", escalation, a twist that was planted earlier, a last line that calls back to line 1.
- 20-35 short sentences, one picture per sentence, a new shot every 1-3 s.
- The video must make sense to someone who has never seen the channel.
- Tag each line with a mood. The mood drives the face, the body and the pause:

```
[shock] Every candle in the house went out when I was born.
[calm] In my family, that means something.
```

Moods: calm, happy, proud, smirk, sad, scared, shock, brave, angry.

---

## 4. The one rule that makes rendering work

**Every frame must be a pure function of time `t`.** `renderAt(t)` must give the same picture no matter which frame was drawn before it.

- No `Date.now()`, no clock deltas, no physics that accumulates, no `Math.random()` in update code. Use a seeded random when building, and sine/noise of `t` when animating.
- Particles: compute each particle's position from `t` and its index.
- At the start of every shot update, reset everything a previous shot may have changed.

This gives stills at any time, re-rendering of single shots, and several render jobs side by side.

---

## 5. Starter code

`web/index.html`
```html
<!doctype html>
<html><head><meta charset="utf-8">
<style>
  @font-face { font-family: Cap; src: url('../node_modules/@fontsource/montserrat/files/montserrat-latin-800-normal.woff2') format('woff2'); font-weight: 800; }
  html, body { margin: 0; background: #000; overflow: hidden; }
  #stage { position: relative; width: 720px; height: 1280px; }
  canvas { display: block; }
  #cap { position: absolute; left: 30px; right: 30px; top: 868px; text-align: center; font: 800 58px/1.1 Cap, sans-serif; color: #fff;
         -webkit-text-stroke: 9px #111; paint-order: stroke fill; text-shadow: 0 6px 14px rgba(0,0,0,.55); }
  #cap b { color: #ffd23a; }
</style>
<script type="importmap">
{ "imports": { "three": "../node_modules/three/build/three.module.js", "three/addons/": "../node_modules/three/examples/jsm/" } }
</script></head>
<body><div id="stage"><div id="cap"></div></div><script type="module" src="./src/main.js"></script></body></html>
```

`web/src/engine.js`
```js
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';

export const W = 720, H = 1280, PR = 1.5;                 // 720x1280 page x 1.5 = native 1080x1920
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
export const seg = (t, a, b) => { const k = clamp((t - a) / (b - a)); return k * k * (3 - 2 * k); };   // smooth 0..1 between a and b
export const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(PR);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
document.getElementById('stage').prepend(renderer.domElement);
export const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 1000);

// ---------- post effects. Order matters: scene > AO > DOF > shafts > bloom > tone mapping > grade ----------
const comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W * PR, H * PR, { samples: 4, type: THREE.HalfFloatType }));   // 4x MSAA
comp.setPixelRatio(PR);
comp.addPass(new RenderPass(scene, camera));
// ---- ambient occlusion: depth prepass (opaque only) + crease detection on 1/z (exact on flat planes, so no false grey floors)
const aoRT = new THREE.WebGLRenderTarget(W * PR / 2, H * PR / 2); aoRT.depthTexture = new THREE.DepthTexture(W * PR / 2, H * PR / 2); aoRT.depthTexture.type = THREE.UnsignedIntType;
const aoDepthMat = new THREE.MeshBasicMaterial({ colorWrite: false });
const aoPass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, tDepth: { value: aoRT.depthTexture }, near: { value: 0.1 }, far: { value: 1000 }, proj: { value: 1 }, k: { value: 0.55 }, res: { value: new THREE.Vector2(W * PR / 2, H * PR / 2) } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse, tDepth; uniform float near, far, proj, k; uniform vec2 res; varying vec2 vUv;
    float lz(vec2 uv){ float d = texture2D(tDepth, uv).x; return near * far / (far - d * (far - near)); }
    void main(){ vec4 c = texture2D(tDiffuse, vUv); float z = lz(vUv);
      if (z > far * 0.5) { gl_FragColor = c; return; }
      float occ = 0.; const int N = 10;
      for (int i = 0; i < N; i++) {
        float a = float(i) * 2.39996 + fract(sin(dot(vUv, vec2(12.9898, 78.233))) * 43758.5) * 6.28;
        float R = 0.55 * (0.35 + 0.65 * float(i + 1) / float(N));
        vec2 o = vec2(cos(a), sin(a)) * R * proj / z; o.x *= res.y / res.x;
        float zA = lz(vUv + o), zB = lz(vUv - o);
        float dz = z - 2. / (1. / zA + 1. / zB);
        occ += smoothstep(0.02, 0.22, dz) * (1. - smoothstep(R * 2., R * 4., dz));
      }
      float ao = 1. - k * occ / float(N);
      gl_FragColor = vec4(c.rgb * ao, c.a); }` });
const hideForAO = [];
aoPass.render = function (renderer, writeBuffer, readBuffer) {
  hideForAO.length = 0;
  scene.traverseVisible(o => { const m = o.material; if (o.isPoints || o.isSprite || o.isLine || (m && (m.transparent || m.blending === THREE.AdditiveBlending || m.isShaderMaterial && !m.lights))) hideForAO.push(o); });
  hideForAO.forEach(o => o.visible = false);
  const bg = scene.background, au = renderer.shadowMap.autoUpdate; scene.background = null; scene.overrideMaterial = aoDepthMat; renderer.shadowMap.autoUpdate = false;
  renderer.setRenderTarget(aoRT); renderer.clear(); renderer.render(scene, camera);
  scene.overrideMaterial = null; scene.background = bg; renderer.shadowMap.autoUpdate = au; hideForAO.forEach(o => o.visible = true);
  const u = this.uniforms; u.near.value = camera.near; u.far.value = camera.far; u.proj.value = 0.5 / Math.tan(camera.fov * Math.PI / 360);
  ShaderPass.prototype.render.call(this, renderer, writeBuffer, readBuffer);
};
comp.addPass(aoPass);
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: 0.002, maxblur: 0.01 }); bokeh.enabled = false; comp.addPass(bokeh);
// ---- volumetric light shafts: bright parts of the frame streaked toward the light (E.shaft = { pos: Vector3, k, col })
const shaftPass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, src: { value: new THREE.Vector2(0.5, 0.5) }, k: { value: 0 }, col: { value: new THREE.Color(1, 0.85, 0.6) } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 src; uniform float k; uniform vec3 col; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); if (k <= 0.) { gl_FragColor = c; return; }
      vec2 d = (vUv - src) / 40. * 0.85; vec2 uv = vUv; float w = 1.; vec3 acc = vec3(0.);
      float j = fract(sin(dot(vUv, vec2(41.3, 289.1))) * 9631.7); uv -= d * j;
      for (int i = 0; i < 40; i++) { uv -= d; vec3 s = texture2D(tDiffuse, clamp(uv, 0., 1.)).rgb; float l = dot(s, vec3(.3, .59, .11));
        acc += s * smoothstep(0.9, 2.2, l) * w; w *= 0.955; }
      gl_FragColor = vec4(c.rgb + acc / 40. * k * col * 2.0, c.a); }` });
comp.addPass(shaftPass);
comp.addPass(new UnrealBloomPass(new THREE.Vector2(W * PR, H * PR), 0.3, 0.45, 0.98));    // high threshold: only lights and fire glow
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, sat: { value: 1.1 }, vig: { value: 0.34 }, tint: { value: new THREE.Vector3(1.03, 1.0, 0.96) }, t: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float sat, vig, t; uniform vec3 tint; varying vec2 vUv;
    void main(){ vec2 d = vUv - .5;
      vec2 ca = d * 0.0022 * smoothstep(.15, .7, length(d));                     // faint lens fringing at the edges only
      vec4 c = texture2D(tDiffuse, vUv); c.r = texture2D(tDiffuse, vUv + ca).r; c.b = texture2D(tDiffuse, vUv - ca).b;
      float l = dot(c.rgb, vec3(.299,.587,.114));
      c.rgb = clamp(mix(vec3(l), c.rgb, sat) * tint, 0., 1.);
      // split tone: teal-blue shadows, warm amber highlights
      vec3 sh = vec3(.86, .97, 1.1), hi = vec3(1.07, 1.0, .88); float m = smoothstep(.05, .75, l);
      c.rgb = clamp(c.rgb * mix(sh, hi, m), 0., 1.);
      c.rgb = mix(c.rgb, c.rgb*c.rgb*(3.-2.*c.rgb), .3);                         // filmic S-curve
      c.rgb = c.rgb * .97 + .018;                                                // lifted blacks
      vec2 v = d; v.x *= .56; c.rgb *= 1. - vig * smoothstep(.25, .75, length(v));
      float g = fract(sin(dot(vUv * 1000. + t, vec2(12.9898, 78.233))) * 43758.5453) - .5;
      c.rgb += g * .022 * (1. - l * .6);                                         // fine film grain
      gl_FragColor = vec4(clamp(c.rgb, 0., 1.), 1.); }` });
comp.addPass(new OutputPass()); comp.addPass(grade);      // grade AFTER tone mapping, or bright edges turn into rainbow halos

// ---------- camera, captions, shots ----------
export const E = { shots: [], actors: {}, words: [], DURATION: 6, shake: 0, shaft: null, t: 0 };
E.actor = ch => { E.actors[ch.name] = ch; scene.add(ch.obj); return ch; };
E.place = (pos, look, fov = 45) => { const s = E.shake, n = [Math.sin(E.t * 37) * s, Math.sin(E.t * 41 + 1) * s, 0];
  camera.position.set(pos[0] + n[0], pos[1] + n[1], pos[2]); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(look[0] + n[0] / 2, look[1] + n[1] / 2, look[2]); camera.updateMatrixWorld(); };
E.dof = (focus, aperture = 0.002, maxblur = 0.008) => { bokeh.enabled = true; const u = bokeh.uniforms; u.focus.value = focus; u.aperture.value = aperture; u.maxblur.value = maxblur; };
E.setWords = words => {                                    // [{ w, s, e }] -> captions of 1-3 words, cut at punctuation
  E.words = words; E.caps = []; let cur = [];
  words.forEach((w, i) => { cur.push(w); if (/[.,!?;:]$/.test(w.w) || cur.length === 3 || i === words.length - 1) { E.caps.push({ s: cur[0].s, w: cur.map(x => x.w.replace(/[".,!?;:]/g, '')) }); cur = []; } });
  E.caps.forEach((c, i) => c.e = Math.min(E.caps[i + 1]?.s ?? 1e9, c.s + 2)); };
const cap = document.getElementById('cap');
E.frame = t => {
  E.t = t; E.shake = 0; E.shaft = null; bokeh.enabled = false;
  const s = E.shots.find(s => t >= s.start && t < s.end) || E.shots.at(-1);
  for (const n in E.actors) E.actors[n].obj.visible = s.cast.includes(n);
  s.update(t - s.start, t);
  const c = E.caps?.find(c => t >= c.s && t < c.e);
  if (!c) cap.textContent = ''; else { const hi = c.w.reduce((b, w, i) => w.length > c.w[b].length ? i : b, 0); cap.innerHTML = c.w.map((w, i) => i === hi && c.w.length > 1 ? `<b>${w}</b>` : w).join(' '); }
  return s; };
const sp = new THREE.Vector3();
E.render = t => {
  E.frame(t); grade.uniforms.t.value = Math.floor(t * 30) % 97; const u = shaftPass.uniforms; u.k.value = 0;
  if (E.shaft) { sp.copy(E.shaft.pos).project(camera); if (sp.z < 1) { u.src.value.set(sp.x / 2 + 0.5, sp.y / 2 + 0.5); const off = Math.max(0, Math.max(Math.abs(sp.x), Math.abs(sp.y)) - 1); u.k.value = (E.shaft.k ?? 0.6) * Math.max(0, 1 - off * 0.8); u.col.value.set(E.shaft.col ?? 0xffd9a0); } }
  comp.render(); };

// ---------- checker: finds staging mistakes without rendering ----------
// E.solid(name, mesh): walls, tables, pillars. Nobody, and not the camera, may enter them.
// shot options: allow: ['a|b'] pairs that may touch, air: ['name'] characters that may leave the ground, jump: true for a deliberate teleport
E.solids = []; E.solid = (name, mesh) => { mesh.updateWorldMatrix(true, true); E.solids.push({ name, box: new THREE.Box3().setFromObject(mesh) }); return mesh; };
E.check = () => {
  const out = [], seen = new Set(), p = new THREE.Vector3(), q = new THREE.Vector3(), dir = new THREE.Vector3(), core = new THREE.Box3(), last = {}; let prev = null;
  const say = (s, t, m) => { const k = s.start + m; if (!seen.has(k)) { seen.add(k); out.push(`${t.toFixed(2)}s  ${m}`); } };          // once per shot
  for (let i = 0; i < E.DURATION * 10; i++) { const t = i / 10, s = E.frame(t), A = s.cast.map(n => E.actors[n]); scene.updateMatrixWorld(true);
    A.forEach((a, k) => { const P = a.obj.position;
      A.slice(k + 1).forEach(b => { if (!s.allow?.includes(`${a.name}|${b.name}`) && Math.hypot(P.x - b.obj.position.x, P.z - b.obj.position.z) < 1.9 && Math.abs(P.y - b.obj.position.y) < 4) say(s, t, `CLIP     ${a.name} is inside ${b.name}`); });
      core.min.set(P.x - 0.8, P.y + 0.3, P.z - 0.45); core.max.set(P.x + 0.8, P.y + 4.5, P.z + 0.45);
      for (const o of E.solids) if (o.box.intersectsBox(core)) say(s, t, `CLIP     ${a.name} is inside ${o.name}`);
      if (P.y < -0.05) say(s, t, `GROUND   ${a.name} sinks into the floor`); else if (P.y > 0.2 && !s.air?.includes(a.name)) say(s, t, `FLOAT    ${a.name} hangs above the floor`);
      if (prev === s && !s.jump && last[a.name]?.distanceTo(P) > 1.5) say(s, t, `JUMP     ${a.name} teleports`); last[a.name] = P.clone(); });
    prev = s;
    for (const o of E.solids) if (o.box.containsPoint(camera.position)) say(s, t, `CAMERA   is inside ${o.name}`);
    for (const a of A) { a.J.Head.getWorldPosition(p); if (p.distanceTo(camera.position) < 1.4) say(s, t, `CAMERA   is inside ${a.name}'s head`); }
    if (!s.cast.length && !s.empty) say(s, t, 'EMPTY    shot has no characters (set empty: true if that is on purpose)');
    for (const n of s.focus) { const a = E.actors[n]; a.J.Head.getWorldPosition(p); p.y += 0.6; q.copy(p).project(camera);
      if (Math.abs(q.x) > 0.9 || Math.abs(q.y) > 0.95 || q.z > 1) say(s, t, `FRAMING  ${n}'s head is off screen`); else if (q.y < -0.3) say(s, t, `FRAMING  ${n}'s head is behind the caption`);
      a.J.Head.getWorldDirection(dir); if (dir.dot(q.copy(camera.position).sub(p).normalize()) < 0.1) say(s, t, `FACE     ${n} is turned away from the camera`); } }
  return out; };
```

`web/src/rig.js`
```js
// Characters built from rounded boxes. Units: studs. Faces +Z. The character's right arm is on -X.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const box = (w, h, d, mat, y) => { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 5, 0.12), mat); m.position.y = y; m.castShadow = m.receiveShadow = true; return m; };
const pivot = (parent, x, y) => { const g = new THREE.Group(); g.position.set(x, y, 0); parent.add(g); return g; };

export function makeChar(name, { skin = 0xe0a878, shirt = 0x3366cc, pants = 0x2a3550, hair = 0x3a2416, iris = '#4a2e18' } = {}) {
  const M = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.7, ...o }), S = M(skin, { clearcoat: 0.3 }), T = M(shirt, { sheen: 0.5 }), P = M(pants), R = M(hair);
  const obj = new THREE.Group(); obj.name = name; const J = {};
  J.Torso = pivot(obj, 0, 1.7); J.Torso.add(box(2, 1.8, 1, T, 0.9));
  J.Head = pivot(J.Torso, 0, 1.8);
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 1.25, 48), S); head.position.y = 0.65; head.castShadow = true; J.Head.add(head);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.76, 40, 24), R); cap.position.set(0, 0.98, -0.12); cap.scale.set(1, 0.72, 1); cap.castShadow = true; J.Head.add(cap);
  for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.27, 20, 14), R); f.position.set(-0.48 + i * 0.24, 1.2 + (i % 2) * 0.05, 0.5 - Math.abs(i - 2) * 0.11); f.scale.set(1, 0.8, 0.8); J.Head.add(f); }
  for (const [n, x] of [['LeftArm', 1.46], ['RightArm', -1.46]]) { J[n] = pivot(J.Torso, x, 1.6); J[n].add(box(0.9, 1.3, 0.95, T, -0.5), box(0.84, 0.5, 0.88, S, -1.35)); }
  for (const [n, x] of [['LeftLeg', 0.5], ['RightLeg', -0.5]]) { J[n] = pivot(obj, x, 1.7); J[n].add(box(0.94, 1.7, 0.95, P, -0.85)); }
  const face = drawFace(iris), fm = new THREE.Mesh(new THREE.CylinderGeometry(0.672, 0.672, 0.9, 48, 1, true, -Math.PI / 3, Math.PI * 2 / 3), new THREE.MeshStandardMaterial({ map: face.tex, transparent: true, roughness: 0.6 }));
  fm.position.y = 0.6; J.Head.add(fm);
  const tip = new THREE.Object3D(); tip.position.set(0, -1.6, 0); J.RightArm.add(tip);
  return { name, obj, J, face: face.draw, tipPos: () => { obj.updateWorldMatrix(true, true); return tip.getWorldPosition(new THREE.Vector3()); } };
}

// faces are drawn on a canvas, so a new expression costs nothing
function drawFace(iris) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 640; const g = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; const INK = '#1b1410';
  const line = (w, ...p) => { g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); p.length > 4 ? g.quadraticCurveTo(p[2], p[3], p[4], p[5]) : g.lineTo(p[2], p[3]); g.stroke(); };
  const draw = ({ mood = 'calm', blink = 0, talk = 0, look = 0 } = {}) => {
    g.clearRect(0, 0, 1024, 640); g.lineCap = 'round'; g.strokeStyle = INK; const big = mood === 'shock' || mood === 'scared';
    for (const s of [-1, 1]) { const x = 512 + s * 135, y = 250;
      if (mood === 'happy' && blink < 0.5) line(18, x - 45, y + 15, x, y - 45, x + 45, y + 15);
      else { g.save(); g.translate(x, y); g.scale(1, Math.max(0.08, 1 - blink)); const el = (cx, cy, rx, ry, f) => { g.fillStyle = f; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.fill(); };
        el(0, 0, 62, big ? 98 : 84, INK); el(0, 0, 55, big ? 91 : 77, '#fff'); const k = big ? 0.55 : 1; el(look * 14, 8, 38 * k, 58 * k, iris); el(look * 14, 12, 23 * k, 38 * k, INK); el(look * 14 + 12, -14, 13, 13, '#fff'); g.restore(); }
      const b = { angry: 28, brave: 20, sad: -24, scared: -26, shock: -10 }[mood] || 2, by = y - 125 - (big ? 25 : 0); line(20, x - 52, by + s * b, x, by - 12, x + 52, by - s * b); }
    const m = 440, o = talk * 30; g.fillStyle = '#5a1f1f';
    if (mood === 'shock') { g.beginPath(); g.ellipse(512, m + 5, 32, 42 + o, 0, 0, 7); g.fill(); } else if (mood === 'happy') { g.beginPath(); g.moveTo(440, m - 15); g.quadraticCurveTo(512, m + 80 + o, 584, m - 15); g.closePath(); g.fill(); }
    else if (o > 6) { g.beginPath(); g.ellipse(512, m + 5, 40, 8 + o, 0, 0, 7); g.fill(); } else if (mood === 'smirk') line(18, 445, m + 8, 525, m + 36, 588, m - 22); else if (mood === 'sad' || mood === 'angry' || mood === 'scared') line(18, 455, m + 28, 512, m - 18, 569, m + 28); else line(18, 455, m, 512, m + (mood === 'brave' ? 2 : 34), 569, m);
    tex.needsUpdate = true; };
  draw(); return { tex, draw };
}

// ---------- poses: { Joint: [x, y, z] } in radians. Forward swing is NEGATIVE x; arm straight ahead -1.57, straight up -2.9 ----------
export const setPose = (ch, p = {}) => { for (const k in ch.J) ch.J[k].rotation.set(...(p[k] || [0, 0, 0])); };
export const add = (...ps) => { const o = {}; for (const p of ps) for (const j in p) o[j] = (o[j] || [0, 0, 0]).map((v, i) => v + p[j][i]); return o; };   // SUMS angles
export const walk = (p, k = 1) => { const s = Math.sin(p) * 0.75 * k; return { LeftLeg: [-s, 0, 0], RightLeg: [s, 0, 0], LeftArm: [s, 0, 0.05], RightArm: [-s, 0, -0.05] }; };
export const act = (mood, t) => ({
  calm: { Torso: [Math.sin(t * 2.2) * 0.03, 0, 0], LeftArm: [0, 0, 0.06], RightArm: [0, 0, -0.06] }, happy: { Head: [-0.12, 0, 0.06], LeftArm: [0, 0, 0.35], RightArm: [0, 0, -0.35] },
  proud: { Torso: [-0.12, 0, 0], Head: [-0.15, 0, 0], LeftArm: [0.1, 0, 0.5], RightArm: [0.1, 0, -0.5] }, smirk: { Head: [0, 0.12, 0.12], LeftArm: [0, 0, 0.1], RightArm: [-0.3, 0, -0.25] },
  sad: { Torso: [0.18, 0, 0], Head: [0.3, 0, 0] }, scared: { Torso: [0.12 + Math.sin(t * 40) * 0.025, 0, 0], LeftArm: [-1.3, 0, 0.35], RightArm: [-1.3, 0, -0.35] },
  shock: { Torso: [-0.18, 0, 0], Head: [-0.2, 0, 0], LeftArm: [-0.4, 0, 1], RightArm: [-0.4, 0, -1] }, brave: { Torso: [0.12, 0, 0], LeftArm: [-0.2, 0, 0.25], RightArm: [-0.2, 0, -0.25] }, angry: { Torso: [0.1, 0, 0], LeftArm: [0, 0, 0.3], RightArm: [0, 0, -0.3] },
}[mood] || {});
export const blinkAt = (t, seed = 0) => { const p = (t + seed * 1.37) % 3.1; return p < 0.12 ? Math.sin(p / 0.12 * Math.PI) : 0; };
```

`web/src/fx.js`
```js
// flames: 'fire' (orange), 'black' (dark body, gold edge), 'blue'
import * as THREE from 'three';
const NOISE = `
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.03 + 1.7; a *= .5; } return s; }`;

// ---------- flame: a camera-facing plane with a noisy teardrop shader ----------
// kind 'fire' (additive orange) | 'black' (dark core, burning gold rim) | 'blue' (cool)
const flameVS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
const flameFS = `${NOISE}
uniform float time, seed, inten, black; uniform vec3 cA, cB, cC; varying vec2 vUv;
void main(){
  float y = vUv.y, x = (vUv.x - .5) * 2.;
  float n = fbm(vec2(x * 2.2 + seed, y * 3.2 - time * 3.4 + seed));
  float n2 = fbm(vec2(x * 5. - seed, y * 6. - time * 5.));
  float w = .78 * pow(max(1. - y, 0.), .75) * (.55 + .8 * n) + .02;
  float shape = 1. - smoothstep(0., 1., abs(x + (n2 - .5) * .35 * y) / w);
  shape *= smoothstep(0., .1, y) * (1. - smoothstep(.85, 1., y));
  float heat = shape * (1.1 - y * .8) * (.75 + .5 * n2);
  if (black < .5) {
    float a = smoothstep(.04, .3, heat) * inten;
    vec3 c = mix(cC, cB, smoothstep(.15, .45, heat)); c = mix(c, cA, smoothstep(.5, .85, heat));
    gl_FragColor = vec4(c * a * 1.1, a);
  } else {
    float a = smoothstep(.02, .1, heat) * inten;
    float core = smoothstep(.07, .2, heat);
    vec3 rim = cA * (1.7 + 1.1 * n2);
    vec3 c = mix(rim, cB, core);                                   // thin burning gold edge, black body
    c = mix(c, cC * 1.4, smoothstep(.55, .85, n2) * core * .55);   // slow purple swirls inside
    gl_FragColor = vec4(c, a);
  }
}`;
const PAL = {
  fire: [0xfff2b0, 0xff8a1e, 0xc4200c],
  black: [0xffc23a, 0x07020c, 0x1c0a2e],
  blue: [0xe8f6ff, 0x4aa8ff, 0x1a3cc4],
};
export function makeFlame(kind = 'fire', w = 1, h = 1.6, seed = 1) {
  const [a, b, c] = PAL[kind];
  const mat = new THREE.ShaderMaterial({ vertexShader: flameVS, fragmentShader: flameFS, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    blending: kind === 'black' ? THREE.NormalBlending : THREE.AdditiveBlending,
    uniforms: { time: { value: 0 }, seed: { value: seed }, inten: { value: 1 }, black: { value: kind === 'black' ? 1 : 0 },
      cA: { value: new THREE.Color(a) }, cB: { value: new THREE.Color(b) }, cC: { value: new THREE.Color(c) } } });
  const g = new THREE.PlaneGeometry(w, h); g.translate(0, h / 2, 0);
  const plane = new THREE.Mesh(g, mat); plane.renderOrder = kind === 'black' ? 5 : 6;
  const lean = new THREE.Group(); lean.add(plane);   // lean group tilts the flame; the plane turns to the camera around its own Y
  const root = new THREE.Group(); root.add(lean);
  const F = { obj: root, lean, plane, mat, size: 1,
    // t: time, size: scale, leanTo: world point it bends toward (or null), leanK 0..1
    update(t, size = 1, leanTo = null, leanK = 0, inten = 1) {
      mat.uniforms.time.value = t; mat.uniforms.inten.value = inten;
      root.scale.setScalar(Math.max(size, 0.0001)); root.visible = size > 0.01 && inten > 0.01;
      lean.quaternion.identity();
      if (leanTo && leanK > 0) {
        const p = root.getWorldPosition(new THREE.Vector3()), d = leanTo.clone().sub(p).setY(0);
        if (d.lengthSq() > 1e-4) { d.normalize(); const axis = new THREE.Vector3(d.z, 0, -d.x); lean.quaternion.setFromAxisAngle(axis, leanK * 0.8); }
      }
    } };
  // billboard around the local Y axis, at draw time (uses the camera of this frame)
  const _c = new THREE.Vector3(), _m = new THREE.Matrix4();
  plane.onBeforeRender = (r, sc, cam) => { lean.updateMatrixWorld(true); _c.copy(cam.position).applyMatrix4(_m.copy(lean.matrixWorld).invert());
    plane.rotation.set(0, Math.atan2(_c.x, _c.z), 0); plane.updateMatrixWorld(true); plane.modelViewMatrix.multiplyMatrices(cam.matrixWorldInverse, plane.matrixWorld); plane.normalMatrix.getNormalMatrix(plane.modelViewMatrix); };
  return F;
}
// ---------- particles: every position is computed from t and the particle's index ----------
export function makeParticles(n, { rise = 2, spread = 0.6, life = 1.4, size = 0.14, col = 0xffb040 } = {}) {
  const pos = new Float32Array(n * 3), k = new Float32Array(n), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('k', new THREE.BufferAttribute(k, 1));
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { px: { value: 1000 }, size: { value: size }, col: { value: new THREE.Color(col) } },
    vertexShader: 'attribute float k; varying float vK; uniform float px, size; void main(){ vK = k; vec4 p = modelViewMatrix * vec4(position, 1.); gl_PointSize = px * size * (.4 + .6 * k) / -p.z; gl_Position = projectionMatrix * p; }',
    fragmentShader: 'varying float vK; uniform vec3 col; void main(){ float a = smoothstep(.5, 0., length(gl_PointCoord - .5)); gl_FragColor = vec4(col * 2. * a * vK, a * vK); }' });
  const obj = new THREE.Points(g, mat); obj.frustumCulled = false; obj.renderOrder = 7; obj.onBeforeRender = (r, s, cam) => { mat.uniforms.px.value = 1920 / (2 * Math.tan(cam.fov * Math.PI / 360)); };
  const h = i => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
  return { obj, update(t, from) { for (let i = 0; i < n; i++) { const L = life * (0.6 + 0.8 * h(i)), a = ((t + h(i + 9) * L) % L) / L, w = h(i + 3) * 6.28 + a * 2;
    pos[i * 3] = from.x + Math.cos(w) * spread * (0.3 + a); pos[i * 3 + 1] = from.y + a * rise * (0.6 + 0.8 * h(i + 5)); pos[i * 3 + 2] = from.z + Math.sin(w) * spread * (0.3 + a); k[i] = Math.sin(a * Math.PI); }
    g.attributes.position.needsUpdate = g.attributes.k.needsUpdate = true; } };
}
export const flick = (t, s = 0) => 0.86 + 0.09 * Math.sin(t * 11 + s) + 0.05 * Math.sin(t * 23 + s * 2);   // fire light, no hard pulsing
```

`web/src/shots.js`
```js
import * as THREE from 'three';
import { E, scene, renderer } from './engine.js';
import { makeChar, setPose, act, add, walk, blinkAt } from './rig.js';
import { makeFlame, makeParticles, flick } from './fx.js';

let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;           // seeded, never Math.random()
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function build() {
  // ---------- light ----------
  renderer.toneMappingExposure = 1.05; scene.background = new THREE.Color(0x141a3c); scene.fog = new THREE.Fog(0x1c1f3e, 25, 120);
  scene.add(new THREE.HemisphereLight(0x6a7ac0, 0x2a1c14, 0.8));
  const moon = new THREE.DirectionalLight(0x9fb4ff, 1.4); moon.position.set(-20, 35, 15); moon.castShadow = true; moon.shadow.mapSize.set(4096, 4096); moon.shadow.bias = -0.0004; moon.shadow.normalBias = 0.05;
  Object.assign(moon.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 120 }); scene.add(moon);
  const fill = new THREE.DirectionalLight(0xffd9b8, 0.9); fill.position.set(4, 8, 20); scene.add(fill);      // soft front light so faces never go dark
  // ---------- set: brick wall, floor, instanced rubble ----------
  const brick = (base, rx, ry) => { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#2c211a'; g.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { g.fillStyle = `hsl(${base},28%,${36 + rnd() * 12}%)`; g.fillRect(x * 128 + (y % 2) * 64 + 3, y * 64 + 3, 122, 58); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const b = t.clone(); b.colorSpace = THREE.NoColorSpace; return new THREE.MeshStandardMaterial({ map: t, bumpMap: b, bumpScale: 2, roughness: 0.9 }); };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), brick(28, 20, 20)); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(60, 9, 2), brick(24, 10, 1.6)); wall.position.set(0, 4.5, -12); wall.receiveShadow = true; scene.add(wall); E.solid('the wall', wall);
  const N = 200, rub = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.3), new THREE.MeshStandardMaterial({ color: 0x8a7a66, roughness: 0.95 }), N), m = new THREE.Matrix4();
  for (let i = 0; i < N; i++) { const s = 0.3 + rnd(); m.makeScale(s, s * 0.6, s).setPosition(-25 + rnd() * 50, 0.08, -10.5 + rnd() * 4); rub.setMatrixAt(i, m); } rub.receiveShadow = true; scene.add(rub);
  const torches = [-7, 0, 7].map((x, i) => { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.2, 0.6, 16), new THREE.MeshStandardMaterial({ color: 0x2a2420 })); post.position.set(x, 5, -10.6); scene.add(post);
    const f = makeFlame('fire', 1.3, 2.2, i * 3.1); f.obj.position.set(x, 5.2, -10.5); scene.add(f.obj); const L = new THREE.PointLight(0xff9440, 0, 25, 1.6); L.position.set(x, 6, -9); scene.add(L); return { f, L, i }; });
  // ---------- cast ----------
  const hero = E.actor(makeChar('hero', { shirt: 0x2f8f6a, hair: 0x7a3b1c })), rival = E.actor(makeChar('rival', { shirt: 0xb3282d, hair: 0xe8dcc0, iris: '#7a1f1f' }));
  const flame = makeFlame('black', 2, 4, 2), sparks = makeParticles(140, { spread: 1.3, rise: 3.5, size: 0.2 }), glow = new THREE.PointLight(0xffc050, 0, 18, 1.6); scene.add(flame.obj, sparks.obj, glow);

  const at = (ch, x, z, ry = 0) => { ch.obj.position.set(x, 0, z); ch.obj.rotation.y = ry; };
  const mood = (ch, name, t, extra = {}, talk = 0) => { setPose(ch, add(act(name, t), extra)); ch.face({ mood: name, blink: blinkAt(t, ch.name.length), talk }); };
  const burn = (t, k) => { const p = hero.tipPos(); flame.obj.position.copy(p); flame.update(t, k); sparks.obj.visible = k > 0.05; sparks.update(t, p); glow.position.copy(p).add(V(0, 1.5, 0.5)); glow.intensity = 40 * k * flick(t); E.shaft = k > 0.05 ? { pos: p.clone().add(V(0, 1, 0)), k: 0.5 * k, col: 0xffd070 } : null; };
  // every shot starts from the same clean state
  const shot = (start, end, cast, focus, update, o = {}) => E.shots.push({ ...o, start, end, cast, focus, update: (lt, t) => { flame.obj.visible = sparks.obj.visible = false; glow.intensity = 0; torches.forEach(o => { o.f.update(t, 1); o.L.intensity = 40 * flick(t, o.i * 2); }); update(lt, t); } });

  // ---------- shots: start and end are the times of spoken words ----------
  shot(0, 2, ['hero', 'rival'], ['hero'], (lt, t) => { at(hero, -1.5, 0); at(rival, 4, -3, -0.7); mood(rival, 'shock', t); mood(hero, 'brave', t, { RightArm: [-2.5, 0, 0] }); burn(t, 1); E.place([1.5, 2.6, 11 - lt * 0.5], [-1.2, 4.9, 0], 52); });
  shot(2, 4, ['rival'], ['rival'], (lt, t) => { at(rival, 4, -3, 0); mood(rival, 'scared', t); E.place([4.8, 4.4, 4.2 - lt * 0.3], [4, 3.9, -3], 40); E.dof(7, 0.0015); });
  shot(4, 6, ['hero'], ['hero'], (lt, t) => { at(hero, -4 + lt * 1.6, 0, Math.PI / 4); mood(hero, 'smirk', t, walk(t * 7, 0.7)); E.place([1 + lt, 4.4, 9], [-3 + lt * 1.4, 3.7, 0], 42); });
  E.DURATION = 6;
}
```

`web/src/main.js`
```js
import { E } from './engine.js';
import { build } from './shots.js';
window.ready = (async () => {
  await document.fonts.load('800 58px Cap'); build();
  const r = await fetch('../audio/vo.words.json').catch(() => null);
  E.setWords(r?.ok ? await r.json() : 'Every flame bowed to mine. Even his. So I walked away.'.split(' ').map((w, i) => ({ w, s: i * 0.5, e: i * 0.5 + 0.45 })));
})();
window.renderAt = t => E.render(t); window.checkAll = () => E.check(); window.duration = () => E.DURATION; window.shotTimes = () => E.shots.map(s => [s.start, s.end]);
```

`web/render.mjs`
```js
// node web/render.mjs check
// node web/render.mjs sheet 0.5,2.5,4.5 out/sheet
// node web/render.mjs qa out/qa                              5 frames of every shot + a flicker map
// node web/render.mjs video out/silent.mp4 [from] [to]      (seconds)
import { chromium } from 'playwright';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), T = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const p = path.resolve(ROOT, '.' + decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(ROOT + path.sep)) { r.writeHead(403); return r.end(); }
  fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(p)] || 'application/octet-stream' }); r.end(e ? '' : d); }); });
await new Promise(ok => srv.listen(0, '127.0.0.1', ok));
const opt = { args: ['--enable-gpu', '--ignore-gpu-blocklist'] }, browser = await chromium.launch({ channel: 'chrome', ...opt }).catch(() => chromium.launch(opt));
const page = await browser.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1.5 });      // screenshots are 1080x1920
page.on('pageerror', e => console.log('[pageerror]', e.message)); page.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) console.log('[page]', m.text()); });
await page.goto(`http://127.0.0.1:${srv.address().port}/web/index.html`); await page.waitForFunction(() => window.ready); await page.evaluate(() => window.ready);
const grab = async t => { await page.evaluate(t => window.renderAt(t), t); return page.screenshot({ type: 'png' }); };
const [mode, a, b, c] = process.argv.slice(2);
if (mode === 'check') { const r = await page.evaluate(() => window.checkAll()); console.log(r.join('\n') || 'no problems found'); console.log(r.length, 'issue(s)'); }
else if (mode === 'sheet') { fs.mkdirSync(b, { recursive: true }); for (const t of a.split(',').map(Number)) fs.writeFileSync(path.join(b, `t_${t.toFixed(2).padStart(6, '0')}.png`), await grab(t)); }
else if (mode === 'qa') {      // per shot: first, 25%, middle, 75%, last frame, then the flicker map (difference between two neighbouring middle frames, x6)
  fs.mkdirSync(a, { recursive: true }); const S = await page.evaluate(() => window.shotTimes()), run = args => new Promise(r => spawn('ffmpeg', ['-y', '-v', 'error', ...args], { stdio: 'inherit' }).on('close', r));
  for (const [i, [s, e]] of S.entries()) { const L = e - s - 0.034, f = n => path.join(a, `tmp_${n}.png`); let k = 0;
    for (const t of [s + 0.001, s + L * 0.25, s + L * 0.5, s + L * 0.75, s + L, s + L * 0.5 + 1 / 30]) fs.writeFileSync(f(k++), await grab(t));
    await run([...[0, 1, 2, 3, 4, 5].flatMap(n => ['-i', f(n)]), '-filter_complex', '[2]split[m][m2];[m2]format=gbrp[x];[5]format=gbrp[y];[x][y]blend=all_mode=difference,lutrgb=r=val*6:g=val*6:b=val*6[d];' + ['0', '1', 'm', '3', '4', 'd'].map((n, j) => `[${n}]scale=360:-1,format=rgb24[o${j}]`).join(';') + ';[o0][o1][o2][o3][o4][o5]hstack=6', '-frames:v', '1', path.join(a, `shot_${String(i + 1).padStart(2, '0')}_${s.toFixed(2)}s.png`)]);
    for (let n = 0; n < 6; n++) fs.unlinkSync(f(n)); } console.log(S.length, 'strips in', a); }
else if (mode === 'video') { fs.mkdirSync(path.dirname(a), { recursive: true }); const n0 = Math.round((b || 0) * 30), n1 = Math.round((c || await page.evaluate(() => window.duration())) * 30);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'png', '-i', '-', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', a], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let n = n0; n < n1; n++) { if (!ff.stdin.write(await grab(n / 30))) await new Promise(r => ff.stdin.once('drain', r)); if (n % 30 === 0) console.log(`frame ${n}/${n1}`); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); }
await browser.close(); srv.close();
```

---

## 6. Voice and word timings

### Voice recipe

| Setting | Value |
|---|---|
| Engine | Kokoro (`kokoro-onnx`), runs offline |
| Voice | **`am_adam`** |
| Speed-up | **1.2x with the pitch rising**: resample, do not use a tempo filter |
| Pause after a line | 0.6 s; 0.75 s after shock and sad; 0.7 s after proud (before the speed-up) |
| Pace by mood | scared 1.08, brave 1.04, happy 1.02, shock 1.0, smirk 0.98, calm 0.97, proud 0.96, sad 0.92 |
| Alternative | `en-US-AndrewNeural` from `edge-tts` (needs internet) |

The rising pitch is what gives the young, fast "story narrator" sound. `asetrate` does that. `atempo` keeps the pitch and sounds different.
Each line is generated on its own, silence is trimmed, then the pause is added. All later times come from the sped-up `vo.wav`.
Do not speed up more to save time. Viewers need time to look at each picture.

`tools/voice.py`
```python
"""script.txt ('[mood] text' lines) -> audio/vo.wav and lines.json (times are in the final, sped-up audio)."""
import json, os, re, subprocess, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
VOICE, SPEED = 'am_adam', 1.2
PACE = {'scared': 1.08, 'brave': 1.04, 'happy': 1.02, 'shock': 1.0, 'smirk': 0.98, 'calm': 0.97, 'proud': 0.96, 'sad': 0.92}
GAP = {'shock': 0.75, 'sad': 0.75, 'proud': 0.7}                                          # everything else 0.6
k = Kokoro('models/kokoro-v1.0.onnx', 'models/voices-v1.0.bin'); os.makedirs('audio', exist_ok=True)
lines, out, t, sr = [], [], 0.0, 24000
for raw in open('script.txt', encoding='utf-8'):
    m = re.match(r'\s*\[(\w+)\]\s*(.+)', raw)
    if not m: continue
    mood, text = m[1], m[2].strip(); a, sr = k.create(text, voice=VOICE, speed=PACE.get(mood, 1.0))
    nz = np.where(np.abs(a) > .01)[0]; a = a[max(0, nz[0] - 600): nz[-1] + 1200]          # trim silence
    lines.append({'mood': mood, 'text': text, 'start': round(t / SPEED, 3), 'end': round((t + len(a) / sr) / SPEED, 3)})
    gap = GAP.get(mood, 0.6); out += [a, np.zeros(int(sr * gap))]; t += len(a) / sr + gap
sf.write('audio/vo_slow.wav', np.concatenate(out), sr)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'audio/vo_slow.wav', '-af', f'asetrate={sr}*{SPEED},aresample=44100', 'audio/vo.wav'], check=True)
json.dump(lines, open('lines.json', 'w', encoding='utf-8'), indent=1); print(len(lines), 'lines', round(t / SPEED, 2), 's')
```

`tools/words.py`
```python
"""audio/vo.wav -> audio/vo.words.json [{w, s, e}], spelled as in the script (timings from the audio)."""
import difflib, json, re
from faster_whisper import WhisperModel
segs, _ = WhisperModel('small.en', device='cpu', compute_type='int8').transcribe('audio/vo.wav', word_timestamps=True)
heard = [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]
lines = json.load(open('lines.json', encoding='utf-8')); script = [w for l in lines for w in l['text'].split()]
n = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
time = [None] * len(script)
for tag, a0, a1, b0, b1 in difflib.SequenceMatcher(None, [n(w) for w in script], [n(h[0]) for h in heard], autojunk=False).get_opcodes():
    if tag == 'delete' or a1 == a0: continue
    s, e = heard[b0][1], heard[b1 - 1][2]
    for i in range(a0, a1): time[i] = heard[b0 + i - a0][1:] if a1 - a0 == b1 - b0 else (s + (e - s) * (i - a0) / (a1 - a0), s + (e - s) * (i - a0 + 1) / (a1 - a0))
for i, x in enumerate(time):
    if x is None: p = time[i - 1][1] if i else 0.0; time[i] = (p, p + 0.2)
json.dump([{'w': w, 's': round(float(s), 3), 'e': round(float(e), 3)} for w, (s, e) in zip(script, time)], open('audio/vo.words.json', 'w', encoding='utf-8')); print(len(script), 'words')
```

### Captions

Montserrat 800, 58 px on a 720 px wide page, white with a 9 px dark outline. 1-3 words at a time, broken at punctuation, longest word yellow (`#ffd23a`), at about 70% of the height.

Cut shots on the start times in `vo.words.json`. Read the captions once against the script: they must have no spelling errors.

---

## 7. What gives it the look

| Technique | How | Watch out for |
|---|---|---|
| Soft shadows | one directional light, 4096 map, PCF soft | tune `bias` / `normalBias`, or surfaces get stripes |
| Ambient occlusion | depth pre-pass, darkens creases and contact points | hide transparent things in the depth pass |
| Bloom | strength 0.3, threshold 0.98 | low threshold makes faces glow |
| Light shafts | bright pixels smeared toward a light on screen | keep `k` at 0.5 or lower in close-ups |
| Depth of field | on for close-ups only | focus distance = camera to face |
| Colour grade | teal shadows, warm highlights, S-curve, vignette, fine grain | after tone mapping |
| Flames | noise shader on a plane that turns to the camera | black flames need normal blending, not additive |
| Particles | 100-160 sparks, plus dust, smoke or ash | from `t` only |
| PBR textures | brick/stone drawn on a canvas; normal and roughness maps made from its brightness | mark data textures `NoColorSpace` |
| Instancing | `InstancedMesh` for rubble, pillars, stones | one draw call per kind |
| Shape grammar buildings | rules: facade = base + floors + cornice; floor = bays; bay = pillar or framed window | place trim in front of the wall, never flush |
| Clearcoat and sheen | clearcoat on skin and hair, sheen on clothes | keep eyes matte |

**Light recipe:** cool ambient and moon or dusk sky, warm fire as the main light, one bright story object. Contrast between cool and warm does most of the work.

---

## 8. Staging and camera

- Each shot shows one clear idea. Key actions happen on screen, not between shots.
- Faces toward the camera. A raised right arm hides the face from the -X side: film from the other side.
- Captions sit at about 70% of the height. Keep faces above them.
- Slow push-in on almost every shot. Shake only on impacts.
- Mix sizes: wide to show where we are, medium for action, close-up for feelings.
- Give characters a reaction shot after every big moment.
- Same outfit and props for a character through the whole story.

---

## 9. Better characters with Blender (optional)

The starter builds characters in code. For nicer ones, write a Blender Python script and export a GLB:

- `blender -b -P make_character.py -- --out assets/hero.glb`
- One object per body part, parented to empties at the joints: `Root > Torso > Head, LeftArm, RightArm` and `Root > LeftLeg, RightLeg`.
- Bevel (0.12-0.14) plus subdivision 2 for soft plastic edges. Sculpt hair from overlapping spheres and cones.
- Name materials `Skin`, `Shirt`, `Pants`, `Hair`, so one model can be recoloured for the whole cast.
- In Blender the character faces -Y; after GLB export it faces +Z in three.js.
- Load with `GLTFLoader`, find the joints by name, and keep the same `setPose` format.

Design one recurring hero (fixed body, hair and face) and change the outfit for each story.

---

## 10. Sound

- Synthesize effects in Python with numpy (whoosh, boom, crackle, chime), or use sounds you have the right to use.
- Put an effect on each big action and a quiet whoosh on cuts. Lower effects while the voice speaks.
- Music about 21 dB under the voice. Only use music you have the rights to.
- **No constant looping noise bed.** Fire noise that swells at a steady rate sounds like a steam train. Use sparse random crackles.
- The agent cannot hear. Measure levels, and ask the user to listen once.

```
ffmpeg -y -i voice_and_sfx.wav -stream_loop -1 -i music.wav -filter_complex "[1]volume=-21dB[m];[0][m]amix=inputs=2:normalize=0:duration=first[a]" -map "[a]" mix.wav
ffmpeg -y -i out/silent.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest out/final.mp4
```

---

## 11. Rendering

```
node web/render.mjs check
node web/render.mjs qa out/qa
node web/render.mjs sheet 0.5,2.5,4.5 out/sheet
node web/render.mjs video out/silent.mp4
```

- A big scene takes roughly 0.75 s per frame on a laptop RTX 4060, so 77 s of video is about half an hour in one job.
- Split long renders into 2-3 time ranges, run them side by side, and join them with ffmpeg.
- After a fix, re-render only the changed shots.

---

## 12. REQUIRED before every full render: glitch, clipping and stray-block check

Do all four passes, in order. If you change anything, start again from pass 1. Never skip this because the check printed 0 issues.

### Pass 1: automatic

`node web/render.mjs check` must print `0 issue(s)`. Register every wall, table and pillar with `E.solid(name, mesh)`, or the check cannot see it.

| Message | Meaning | Fix |
|---|---|---|
| `CLIP` | two characters overlap, or one stands in a wall or table | keep bodies 2+ studs apart (3+ with arms out); move them, not the camera |
| `GROUND` / `FLOAT` | feet below or above the floor | set `y` to 0; if they really jump, list them in the shot's `air` |
| `JUMP` | a character teleports inside a shot | fix the path, or cut to a new shot |
| `CAMERA` | the camera is inside something | pull it back or go around |
| `FRAMING` / `FACE` | head cut off, under the caption, or turned away | move the camera to the face side, aim at the head |
| `EMPTY` | nobody in the shot | aim at someone, or mark it `empty: true` if planned |

It only tests body boxes and positions. It does **not** see hands, hair, props, flames, flicker or bad pictures. Passes 2-4 are for those.

### Pass 2: look at every shot

`node web/render.mjs qa out/qa` writes one strip per shot: first frame, 25%, middle, 75%, last frame, flicker map.
Open **every** strip at full size and answer these for each one:

1. **Clipping:** does a hand, arm, hair or prop go through a body, table, wall or another person? Look at seated and raised-arm poses, and at the 25% and 75% frames, because moving limbs clip in the middle of a move.
2. **Broken body:** is every head on its neck, every arm on its shoulder, face on the front, hair on the head? Are clothes in one piece?
3. **Stray blocks:** is any block, stone, sign or prop floating, half in the ground, in front of the lens, or belonging to another scene? Can you name what each object is and why it is there?
4. **Buildings:** are roofs, windows and trim attached? Any gaps, or pieces sticking out?
5. **Flames and particles:** does the flame sit on the hand or torch? Is any edge cut in a straight line, or can you see a square around it?
6. **Orientation:** is every symbol, sign and picture the right way up and not mirrored?
7. **Picture:** can you tell in one second what is happening? Is the key action visible, not white, not black, not behind the caption?
8. **Continuity:** same clothes and props as in the shot before?

### Pass 3: flicker

The last picture in each strip is the difference between two neighbouring frames, made 6 times brighter.

- **Normal:** thin outlines, flames, sparks, fine grain, and captions that change at that moment.
- **Glitch:** solid patches, stripes or blotches on something that should be still, such as a wall, floor or roof. That is two surfaces fighting for the same place (z-fighting).

Fixes for z-fighting: move one surface at least 0.3 away; delete a hidden duplicate; for decals such as faces and symbols use `polygonOffset` and a small offset. Do not hide it with blur.
Stripes that follow the light are shadow errors: raise `normalBias` a little.
If a shot's camera is moving fast, everything shows in the map. Compare two frames by eye instead.

### Pass 4: a small moving test

Render 2-3 s of the busiest shots, and every shot with a fast move: `node web/render.mjs video out/test.mp4 12 15`.
Pull 10 frames per second from it and step through them. Look for popping, jumps at the cut, and limbs passing through things.

### Then report

List each problem you found, its time, and what you changed. Render those shots again and look at the new picture before calling it fixed. If something is still wrong, say so.
Send the user the frame sheet and wait for their OK. **After** the full render, check frames from the finished MP4 too.

---

## 13. Mistakes already made, so you don't have to

- **Flickering walls:** two surfaces in the same place. Keep them at least 0.3 apart. Compare two neighbouring frames to spot it.
- **Arms pointing the wrong way:** `add()` sums angles. A seated arm at -1.45 plus an extra -1.57 points behind the character.
- **White-out close-ups:** glowing object + bloom + shafts. Lower the emissive value, not the exposure.
- **Weak opening:** the first frame cut off the hero. The whole hook must fit in frame 1.
- **Empty shot:** the camera pointed between two torches. Aim at an object, not at a guessed angle.
- **Camera blocked** by a bystander or a prop. Move the bystander.
- **Soft image:** rendering small and scaling up. Render at 1080x1920.

## 14. Before delivering

- [ ] All four passes in section 12 are done, and `check` reports 0 issues
- [ ] Every frame on the sheet was looked at, and the user approved it
- [ ] The first frame shows the most dramatic moment, fully in frame
- [ ] No clipping, flicker, cut-off heads or empty shots
- [ ] Captions match the script and the voice
- [ ] 1080x1920, 30 fps, video and audio the same length
- [ ] Frames of the finished file were checked, and the user listened once
