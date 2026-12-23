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
