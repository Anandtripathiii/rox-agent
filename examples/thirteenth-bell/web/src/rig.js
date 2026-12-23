// Characters built from rounded boxes. Units: studs. Faces +Z. The character's right arm is on -X.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const box = (w, h, d, mat, y) => { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 5, 0.12), mat); m.position.y = y; m.castShadow = m.receiveShadow = true; return m; };
const pivot = (parent, x, y) => { const g = new THREE.Group(); g.position.set(x, y, 0); parent.add(g); return g; };

export function makeChar(name, { skin = 0xe0a878, shirt = 0x3366cc, pants = 0x2a3550, hair = 0x3a2416, iris = '#4a2e18', faceScale = 1 } = {}) {
  const M = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.7, ...o }), S = M(skin, { clearcoat: 0.3 }), T = M(shirt, { sheen: 0.5 }), P = M(pants), R = M(hair);
  const obj = new THREE.Group(); obj.name = name; const J = {};
  J.Torso = pivot(obj, 0, 1.7); J.Torso.add(box(2, 1.8, 1, T, 0.9));
  J.Head = pivot(J.Torso, 0, 1.8);
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 1.25, 48), S); head.position.y = 0.65; head.castShadow = true; J.Head.add(head);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.71, 40, 24), R); cap.position.set(0, 1.13, -0.13); cap.scale.set(1, 0.72, 1); cap.castShadow = true; J.Head.add(cap);
  for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.21, 20, 14), R); f.position.set(-0.48 + i * 0.24, 1.24 + (i % 2) * 0.07, 0.5 - Math.abs(i - 2) * 0.11); f.scale.set(1, 0.8, 0.8); J.Head.add(f); }
  for (const [n, x] of [['LeftArm', 1.46], ['RightArm', -1.46]]) { J[n] = pivot(J.Torso, x, 1.6); J[n].add(box(0.9, 1.3, 0.95, T, -0.5), box(0.84, 0.5, 0.88, S, -1.35)); }
  for (const [n, x] of [['LeftLeg', 0.5], ['RightLeg', -0.5]]) { J[n] = pivot(obj, x, 1.7); J[n].add(box(0.94, 1.7, 0.95, P, -0.85)); }
  const face = drawFace(iris, faceScale), fm = new THREE.Mesh(new THREE.CylinderGeometry(0.672, 0.672, 0.9, 48, 1, true, -Math.PI / 3, Math.PI * 2 / 3), new THREE.MeshStandardMaterial({ map: face.tex, transparent: true, roughness: 0.6 }));
  fm.position.y = 0.6; J.Head.add(fm);
  const tip = new THREE.Object3D(); tip.position.set(0, -1.6, 0); J.RightArm.add(tip);
  return { name, obj, J, face: face.draw, tipPos: () => { obj.updateWorldMatrix(true, true); return tip.getWorldPosition(new THREE.Vector3()); } };
}

// faces are drawn on a canvas, so a new expression costs nothing
function drawFace(iris, scale) {
  const c = document.createElement('canvas'); c.width = 1024 * scale; c.height = 640 * scale; const g = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; const INK = '#1b1410';
  const line = (w, ...p) => { g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); p.length > 4 ? g.quadraticCurveTo(p[2], p[3], p[4], p[5]) : g.lineTo(p[2], p[3]); g.stroke(); };
  g.scale(scale, scale);
  const draw = ({ mood = 'calm', blink = 0, talk = 0, look = 0 } = {}) => {
    g.clearRect(0, 0, 1024, 640); g.lineCap = 'round'; g.strokeStyle = INK; const big = mood === 'shock' || mood === 'scared';
    for (const s of [-1, 1]) { const x = 512 + s * 135, y = 250;
      if (mood === 'happy' && blink < 0.5) line(18, x - 45, y + 15, x, y - 45, x + 45, y + 15);
      else { g.save(); g.translate(x, y); g.scale(1, Math.max(0.08, 1 - blink)); const el = (cx, cy, rx, ry, f) => { g.fillStyle = f; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.fill(); };
        el(0, 0, 62, big ? 98 : 84, INK); el(0, 0, 55, big ? 91 : 77, '#fff'); const k = big ? 0.55 : 1; el(look * 14, 8, 38 * k, 58 * k, iris); el(look * 14, 12, 23 * k, 38 * k, INK); el(look * 14 + 12, -14, 13, 13, '#fff'); g.restore(); }
      const b = { angry: 28, brave: 20, sad: -24, scared: -26, shock: -10 }[mood] || 2, by = y - 117 - (big ? 9 : 0); line(14, x - 52, by + s * b, x, by - 12, x + 52, by - s * b); }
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
