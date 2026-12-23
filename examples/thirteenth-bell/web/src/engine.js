import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';

export const W = 720, H = 1280, PR = Number(new URLSearchParams(location.search).get("pr") || 1.5);                 // 720x1280 page x 1.5 = native 1080x1920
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
E.solids = []; E.solid = (name, mesh) => { mesh.updateWorldMatrix(true, true); E.solids.push({ name, mesh, box: new THREE.Box3().setFromObject(mesh) }); return mesh; };
const visibleInScene = mesh => { for (let node=mesh; node; node=node.parent) if (!node.visible) return false; return true; };
E.check = () => {
  const out = [], seen = new Set(), p = new THREE.Vector3(), q = new THREE.Vector3(), dir = new THREE.Vector3(), core = new THREE.Box3(), last = {}; let prev = null;
  const say = (s, t, m) => { const k = s.start + m; if (!seen.has(k)) { seen.add(k); out.push(`${t.toFixed(2)}s  ${m}`); } };          // once per shot
  for (let i = 0; i < E.DURATION * 10; i++) { const t = i / 10, s = E.frame(t), A = s.cast.map(n => E.actors[n]); scene.updateMatrixWorld(true);
    A.forEach((a, k) => { const P = a.obj.position;
      A.slice(k + 1).forEach(b => { if (!s.allow?.includes(`${a.name}|${b.name}`) && Math.hypot(P.x - b.obj.position.x, P.z - b.obj.position.z) < 1.9 && Math.abs(P.y - b.obj.position.y) < 4) say(s, t, `CLIP     ${a.name} is inside ${b.name}`); });
      core.min.set(P.x - 0.8, P.y + 0.3, P.z - 0.45); core.max.set(P.x + 0.8, P.y + 4.5, P.z + 0.45);
      for (const o of E.solids) if (visibleInScene(o.mesh) && o.box.intersectsBox(core)) say(s, t, `CLIP     ${a.name} is inside ${o.name}`);
      if (P.y < -0.05 && !s.pit?.includes(a.name)) say(s, t, `GROUND   ${a.name} sinks into the floor`); else if (P.y > 0.2 && !s.air?.includes(a.name)) say(s, t, `FLOAT    ${a.name} hangs above the floor`);
      if (prev === s && !s.jump && last[a.name]?.distanceTo(P) > 1.5) say(s, t, `JUMP     ${a.name} teleports`); last[a.name] = P.clone(); });
    prev = s;
    for (const o of E.solids) if (visibleInScene(o.mesh) && o.box.containsPoint(camera.position)) say(s, t, `CAMERA   is inside ${o.name}`);
    for (const a of A) { a.J.Head.getWorldPosition(p); if (p.distanceTo(camera.position) < 1.4) say(s, t, `CAMERA   is inside ${a.name}'s head`); }
    if (!s.cast.length && !s.empty) say(s, t, 'EMPTY    shot has no characters (set empty: true if that is on purpose)');
    for (const n of s.focus) { const a = E.actors[n]; a.J.Head.getWorldPosition(p); p.y += 0.6; q.copy(p).project(camera);
      if (Math.abs(q.x) > 0.9 || Math.abs(q.y) > 0.95 || q.z > 1) say(s, t, `FRAMING  ${n}'s head is off screen`); else if (q.y < -0.3) say(s, t, `FRAMING  ${n}'s head is behind the caption`);
      a.J.Head.getWorldDirection(dir); if (dir.dot(q.copy(camera.position).sub(p).normalize()) < 0.1) say(s, t, `FACE     ${n} is turned away from the camera`); } }
  return out; };
