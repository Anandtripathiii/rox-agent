// main.js - plays a resolved plan. window.renderAt(t) draws the exact frame for time t; window.grab() returns it as a JPEG.
import { THREE, W, H, D, TAU, clamp, easeOut, hash, lerp, makeStage, noise1, smooth, wobble } from './core.js';
import { ACTION_NAMES, FACE_NAMES, ITEM_NAMES, ROLES, makePerson, posePerson } from './people.js';
import { CREATURES, makeCreature, poseCreature } from './creatures.js';
import { MOODS, MOOD_NAMES, PLACE_NAMES, allBuilt, getPlace } from './places.js';
import { FX, FX_NAMES, makeAir, makeFx } from './fx.js';
import { drawCaption, drawEnd, drawSticker } from './overlay.js';
window.CATALOG = { roles: Object.keys(ROLES), creatures: Object.keys(CREATURES), places: PLACE_NAMES, moods: MOOD_NAMES, actions: ACTION_NAMES, faces: FACE_NAMES, items: ITEM_NAMES, fx: FX_NAMES };
const out = document.getElementById('out'), g2 = out.getContext('2d', { alpha: false }), gl = document.createElement('canvas'); let S, P, air, actors, shots; const ray = new THREE.Raycaster();
const SLOT = { center: [0, 0], left: [-3.2, 0], right: [3.2, 0], farleft: [-6.5, -1], farright: [6.5, -1], front: [0, 4.5], back: [0, -7], backleft: [-5, -6], backright: [5, -6], far: [0, -14], sky: [0, -22] };
const xz = (v) => (Array.isArray(v) ? (v.length > 2 ? [v[0], v[2]] : v) : SLOT[v] || SLOT.center);
const SHOT = {   // distance, camera height, look height (all x subject height / 5.4), field of view, subject height on screen
  wide: [20, 6.2, 5.3, 60], player: [12, 5.6, 4.5, 60], full: [11.5, 3.6, 3.2, 52], medium: [8.2, 4.6, 3.75, 48], close: [6.5, 4.7, 4.0, 42], low: [9, 1.1, 5.0, 60], top: [14, 17, 1, 54], drone: [44, 22, 8, 60], insert: [6.4, 3.6, 1.9, 42], hero: [9.5, 1.9, 4.4, 60],
};
const ROOM = { hall: { r: 27, h: 24 }, crypt: { r: 26.5, h: 22 }, prison: { r: 17, h: 20 }, throne: { x: 11, z: 34, h: 20 }, school: { x: 14.5, z: 28, h: 13.5 }, bedroom: { x: 11.5, z: 19, h: 11.5 }, shop: { x: 14, z: 22, h: 12.5 }, arena: { r: 23, h: 60 } };
window.load = async (plan) => {
  await Promise.all(['800 80px TownCaption', '700 80px Fredoka', '600 80px Fredoka', '700 60px Rajdhani', '600 40px Rajdhani'].map((f) => document.fonts.load(f)));
  P = plan; S = makeStage(gl, plan.look); air = makeAir(S.scene); actors = {}; const wn = [];
  for (const [id, l] of Object.entries(P.cast)) { const K = CREATURES[l.role] ? makeCreature(l) : makePerson(l); K.id = id; K.root.visible = false; S.scene.add(K.root); actors[id] = K; }
  shots = P.shots.map((s, i) => { const Q = { ...s, i, fxo: [], screen: [] }; getPlace(s.place, S.scene); for (const f of s.fx || []) { if (FX[f.type]) { const o = makeFx(S.scene, f); Q.fxo.push(o); } else Q.screen.push(f); } return Q; });
  for (const Q of shots) if (!Q.black) settle(Q); return { warnings: wn, catalog: window.CATALOG };
};
const placeOf = (A, k) => { const p = xz(A.at), q = A.to ? xz(A.to) : p; return [lerp(p[0], q[0], k), lerp(p[1], q[1], k)]; };
function actorState(Q, A, t) { const d = Q.end - Q.start, a = t - Q.start, m = clamp((a - (A.move_from || 0)) / Math.max(.1, (A.move_to || d) - (A.move_from || 0))), k = A.to ? (A.ease === false ? m : smooth(0, 1, m)) : 0, [x, z] = placeOf(A, k); let act = A.action || 'idle', a0 = a; if (A.then && a + 1e-7 >= (A.then_at ?? d * .5)) { act = A.then; a0 = a - (A.then_at ?? d * .5); } if (A.to && a < (A.move_from || 0) && ['walk','run'].includes(act)) act = 'idle'; if (A.to && m >= 1 && ['walk', 'run'].includes(act)) act = 'idle'; return { x, z, y: A.y || 0, act, a: a0, k }; }
function yawOf(Q, A, st, t) {
  const f = A.face_to ?? 'camera'; if (A.to && ['walk', 'run'].includes(A.action) && A.face_to === undefined) { const p = xz(A.at), q = xz(A.to); return Math.atan2(q[0] - p[0], q[1] - p[1]) / D; } if (typeof f === 'number') return f; if (f === 'camera') return Q.az ?? (Q.camera?.angle || 0) * .8; if (f === 'away') return 180 + (Q.camera?.angle || 0) * .5;
  const o = (Q.actors || []).find((b) => b.id === f); if (o) { const s = actorState(Q, o, t); const y = Math.atan2(s.x - st.x, s.z - st.z) / D; if (Math.abs(s.z - st.z) < 3.6 && !A.profile && !Q.camera?.over) { const az = Q.az || 0, r = ((y - az + 540) % 360) - 180; return az + clamp(r, -50, 50); } return y; } if (SLOT[f] || Array.isArray(f)) { const p = xz(f); return Math.atan2(p[0] - st.x, p[1] - st.z) / D; } return 0;
}
const tall = (id, A) => (actors[id]?.h || 5.4) * (A?.scale || 1);
function subject(Q, t) { const c = Q.camera || {}, L = c.on === undefined ? (Q.actors || []).slice(0, 1).map((a) => a.id) : [].concat(c.on); const pts = []; for (const o of L) { const A = (Q.actors || []).find((a) => a.id === o); if (A) { const s = actorState(Q, A, t); pts.push([s.x, s.y + (s.act === 'fly' ? 5 * (actors[o].base || 1) : 0), s.z, tall(o, A)]); } else if (Array.isArray(o) || SLOT[o]) { const p = Array.isArray(o) && o.length === 3 ? o : [xz(o)[0], 0, xz(o)[1]]; pts.push([...p, 5.4]); } } if (!pts.length) pts.push([0, 0, 0, 5.4]); const n = pts.length, sp = Math.max(...pts.map((p) => p[0])) - Math.min(...pts.map((p) => p[0])); return { x: pts.reduce((a, p) => a + p[0], 0) / n, y: pts.reduce((a, p) => a + p[1], 0) / n, z: pts.reduce((a, p) => a + p[2], 0) / n, h: Math.max(...pts.map((p) => p[3])), sp }; }
function cam(Q, t, az) {
  if (Q.camera?.pos) { const c = Q.camera, k = smooth(-.1, 1.1, (t - Q.start) / (Q.end - Q.start)), m = (a, b) => a.map((v, i) => lerp(v, (b || a)[i], k)); return { p: m(c.pos, c.pos_to), l: m(c.look || [0, 4, 0], c.look_to), fov: c.fov || 58 }; }
  const c = Q.camera || {}, d = Q.end - Q.start, k = clamp((t - Q.start) / d), e = smooth(-.12, 1.12, k), sh = SHOT[c.shot] || SHOT.player; let [dist, ch, lh, fov] = sh, s = subject(Q, Q.track || c.follow ? t : (Q.start + Q.end) / 2); if (c.follow === false) s = subject(Q, Q.start);
  if (c.over) { const A = Q.actors.find((a) => a.id === c.over), B = Q.actors.find((a) => a.id === [].concat(c.on)[0]); if (A && B) { const a = actorState(Q, A, t), b = actorState(Q, B, t), dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1, ux = dx / l, uz = dz / l, side = c.side === 'left' ? -1 : 1, ha = tall(c.over, A), hb = tall(B.id, B), bk = ha * (1.2 - .14 * e); return { p: [a.x - ux * bk - uz * side * ha * .6, a.y + ha * 1.02, a.z - uz * bk + ux * side * ha * .6], l: [b.x, b.y + hb * .56, b.z], fov: 50 }; } }
  let u = s.h / 5.4, ly; if (u > 1.3) { u = ['close', 'medium'].includes(c.shot) ? u * (c.shot === 'close' ? 1.62 : 1.26) : c.shot === 'low' || c.shot === 'hero' ? u * 1.02 : u ** .86; if (['wide', 'player'].includes(c.shot || 'player')) ly = s.h * .62 + 1; } else u = Math.max(u, .6); const zoom = (c.zoom || 1), wd = s.sp > 1 ? Math.max(0, (s.sp + 2.6) / .5625 / (2 * Math.tan(fov * D / 2)) - dist * u) : 0; let R = dist * u / zoom + wd, hy = ch * u, ang = az, lx = 0; ly ??= lh * u; if (wd > 0) { hy += wd * .1; }
  const m = c.move || 'push'; if (m === 'push') R *= lerp(1.1, .86, e); if (m === 'pull') R *= lerp(.8, 1.28, e); if (m === 'orbit') ang += lerp(-17, 17, e) * (c.side === 'left' ? -1 : 1); if (m === 'glide') lx = lerp(-1.7, 1.7, e) * u * (c.side === 'left' ? -1 : 1); if (m === 'crane') { hy += lerp(5, -.6, e) * u; } if (m === 'rise') { hy += lerp(-.4, 5, e) * u; R *= lerp(.92, 1.16, e); } if (m === 'crash') R *= lerp(1.5, .82, easeOut(k * d / .3)); if (m === 'dive') { R *= lerp(1.6, .84, easeOut(k * 1.2)); hy += lerp(6, 0, easeOut(k * 1.2)); }
  const a = ang * D, X = s.x + Math.sin(a) * R + Math.cos(a) * lx, Z = s.z + Math.cos(a) * R - Math.sin(a) * lx; const lk = [s.x + Math.cos(a) * lx * .5, s.y + ly, s.z - Math.sin(a) * lx * .5]; let x1 = X, y1 = Math.max(.7, s.y + hy), z1 = Z; const rm = ROOM[Q.place];
  if (rm) { let q = 1; const ex = X - lk[0], ey = y1 - lk[1], ez = Z - lk[2]; for (; q > .2; q -= .02) { const nx = lk[0] + ex * q, ny = lk[1] + ey * q, nz = lk[2] + ez * q; if (rm.r ? Math.hypot(nx, nz) < rm.r && ny < rm.h : Math.abs(nx) < rm.x && nz < rm.z && ny < rm.h) break; } if (q < 1) { x1 = lk[0] + ex * q; y1 = Math.max(.7, lk[1] + ey * q); z1 = lk[2] + ez * q; fov = Math.min(84, 2 * Math.atan(Math.tan(fov * D / 2) / q) / D); } }
  return { p: [x1, y1, z1], l: lk, fov };
}
function settle(Q) {   // choose the camera side: if a wall or tower blocks the view, try the neighbouring angles
  const want = Q.camera?.angle ?? 0, PL = getPlace(Q.place, S.scene); PL.root.updateMatrixWorld(true); const solids = PL.root.children.filter((o) => o.isMesh && !o.isInstancedMesh); if (Q.camera?.over || Q.camera?.pos) { Q.az = want; return; }
  for (const off of [0, 18, -18, 36, -36, 55, -55, 80, -80]) { let ok = true; for (const k of [.05, .5, .95]) { const t = lerp(Q.start, Q.end, k), c = cam(Q, t, want + off), a = new THREE.Vector3(...c.p), b = new THREE.Vector3(...c.l), L = a.distanceTo(b); ray.set(b, a.clone().sub(b).normalize()); ray.far = L + .8; if (ray.intersectObjects(solids, false).length) { ok = false; break; } } if (ok) { Q.az = want + off; Q.free = true; return; } } Q.az = want; Q.free = false;
}
function mood(name, PL, t, Q) {
  const m = MOODS[name] || MOODS[PL.P.mood], u = S.sky.material.uniforms; u.top.value.set(m.top); u.bot.value.set(m.bot); u.cloud.value.set(m.cloud); u.amt.value = m.amt; u.stars.value = m.stars || 0; u.swirl.value = m.swirl || 0; u.t.value = t; const s = subject(Q, t);
  S.sun.color.set(m.sun[0]); S.sun.intensity = m.sun[1]; const sp = Math.max(24, s.h * 2.4); S.sun.position.set(m.sun[2][0] + s.x * .5, m.sun[2][1] + 20, m.sun[2][2]).multiplyScalar(1.25); S.sun.target.position.set(s.x * .5, 0, -4); Object.assign(S.sun.shadow.camera, { left: -sp, right: sp, top: sp, bottom: -sp }); S.sun.shadow.camera.updateProjectionMatrix();
  S.hemi.color.set(m.hemi[0]); S.hemi.groundColor.set(m.hemi[1]); S.hemi.intensity = m.hemi[2]; S.rim.color.set(m.rim[0]); S.rim.intensity = m.rim[1] * 1.6; S.rim.position.set(18, 16, -26); S.rim.target.position.set(0, 2, 0); S.scene.fog.color.set(m.fog[0]); S.scene.fog.near = m.fog[1]; S.scene.fog.far = m.fog[2]; S.post.tint.value.set(m.tint); S.post.sat.value = m.sat;
  S.spots.forEach((p, i) => { const l = PL.P.lights?.[i]; p.intensity = l ? l[4] * (1 + .06 * Math.sin(t * 9 + i * 2)) : 0; if (l) { p.color.set(['red', 'purple', 'green'].includes(name) && name !== PL.P.mood ? m.rim[0] : l[0]); p.position.set(l[1], l[2], l[3]); } }); air(Q.air || m.amb, t);
  if (P.look === 'town_cinematic') {
    S.post.bloom.value = .3;
    S.post.con.value = 1.08;
    S.post.sat.value = Math.min(m.sat, 1.09);
    S.post.vig.value = .43;
    if (!['day','gold','snowday'].includes(name || PL.P.mood)) {
      S.hemi.color.set('#91b9e1');
      S.rim.color.set('#73c9de');
      S.sun.color.set('#ffdbc0');
      S.post.tint.value.set('#fff5ed');
    }
  }
}
function pose(t) {
  const Q = shots.find((s) => t >= s.start && t < s.end) || shots[shots.length - 1]; if (Q.black) return Q; const PL = getPlace(Q.place, S.scene), a = t - Q.start, d = Q.end - Q.start; for (const b of allBuilt()) b.root.visible = b === PL; if (PL.root.userData.spin) PL.root.userData.spin.rotation.set(.25, t * .3, 0);
  for (const s of shots) for (const f of s.fxo) f.g.visible = false; for (const k in actors) actors[k].root.visible = false; mood(Q.mood, PL, t, Q);
  const st = {}; for (const A of Q.actors || []) { const K = actors[A.id]; if (!K) continue; const s = actorState(Q, A, t), yaw = yawOf(Q, A, s, t); st[A.id] = s; if (a < (A.from || 0) || (A.until && a > A.until)) continue; K.root.visible = true; const o = { t, a: s.a, x: s.x, y: s.y, z: s.z, yaw, face: A.then && a + 1e-7 >= (A.then_at ?? d * .5) ? A.then_expression || null : A.expression, scale: A.scale || 1, item: A.item === null ? null : A.item ? [].concat(A.item) : undefined }; (K.kind === 'person' ? posePerson : poseCreature)(K, s.act, o); }
  if (PL.crowd) { const c = Q.crowd ?? 'idle'; PL.crowd.root.visible = c !== 'off'; if (c !== 'off') PL.crowd.pose(c, t, Q.crowd_look === undefined ? null : xz(Q.crowd_look)); }
  for (const f of Q.fxo) { const fa = a - (f.spec.t || 0), fd = f.spec.dur || d; f.g.visible = fa >= 0 && fa <= fd; if (!f.g.visible) continue; const on = st[f.spec.at], p = on ? [on.x, on.y, on.z] : [xz(f.spec.at)[0], 0, xz(f.spec.at)[1]]; f.g.position.set(...p); f.u(fa, fd, actors[f.spec.held_by]); }
  return Q;
}
function shoot(Q, t) {
  const a = t - Q.start, d = Q.end - Q.start, c = cam(Q, t, Q.az || 0), C = S.camera; let sh = .02, roll = 0; const U = S.post; U.flash.value = U.zoom.value = U.glitch.value = U.alert.value = U.whip.value = U.fade.value = 0; U.fcol.value.set('#ffffff');
  for (const f of Q.screen) { const q = a - (f.t || 0), k = f.power || 1; if (q < 0) continue; if (f.type === 'shake') sh += k * .55 * Math.exp(-q * (f.hold ? 0 : 4.2)); if (f.type === 'flash') { U.flash.value = Math.max(U.flash.value, .9 * k * (1 - clamp(q / .28))); U.fcol.value.set(f.color || '#fff'); } if (f.type === 'alert') U.alert.value = (.45 + .3 * Math.sin(q * 9)) * k; if (f.type === 'glitch') U.glitch.value = Math.max(0, k * (1 - q / .4)); if (f.type === 'slowzoom') U.zoom.value = .1 * k * Math.exp(-q * 5); }
  for (const f of Q.fxo) { const q = a - (f.spec.t || 0); if (q < 0) continue; if (f.spec.type === 'explosion') { sh += .7 * Math.exp(-q * 3.6); U.flash.value = Math.max(U.flash.value, .55 * (1 - clamp(q / .16))); } if (['cracks', 'shockwave', 'lightning'].includes(f.spec.type)) sh += .32 * Math.exp(-q * 3); }
  const T = Q.transition || 'cut', N = shots[Q.i + 1], TN = N && N.transition, r = d - a, ai = clamp(a / .15), ao = clamp(r / .13); if (Q.i && T === 'whip') { U.whip.value = -.5 * (1 - ai) ** 2; } if (TN === 'whip') U.whip.value = .5 * (1 - ao) ** 2; if (Q.i && T === 'zoom') U.zoom.value = .55 * (1 - ai) ** 2; if (TN === 'zoom') U.zoom.value = Math.max(U.zoom.value, .6 * (1 - ao) ** 2); if (Q.i && T === 'flash') U.flash.value = Math.max(U.flash.value, .95 * (1 - clamp(a / .24))); if (Q.i && T === 'glitch') U.glitch.value = Math.max(U.glitch.value, 1 - clamp(a / .22)); if (Q.i && T === 'black') U.fade.value = 1 - clamp(a / .3);
  if (Q.i && T === 'cut') { c.fov *= 1 + .035 * (1 - easeOut(a / .22)); } const w = sh * (Math.hypot(c.p[0] - c.l[0], c.p[1] - c.l[1], c.p[2] - c.l[2]) / 10) ** .7, f = sh > .1 ? 13 : 1.1; C.fov = c.fov; C.position.set(c.p[0] + w * noise1(t * f, 1), c.p[1] + w * noise1(t * f, 4), c.p[2] + w * .4 * noise1(t * f, 7)); C.up.set(0, 1, 0); C.lookAt(c.l[0] + w * .5 * noise1(t * f, 9), c.l[1] + w * .5 * noise1(t * f, 12), c.l[2]); C.rotateZ((sh * 2.4 * noise1(t * f, 15) + (Q.camera?.tilt || 0)) * D); C.updateProjectionMatrix(); C.updateMatrixWorld();
}
window.renderAt = (t) => {
  const Q = pose(t); if (Q.black) { g2.fillStyle = '#000'; g2.fillRect(0, 0, W, H); drawEnd(g2, Q.end_card || {}, t - Q.start); return; }
  shoot(Q, t); S.render(); g2.drawImage(gl, 0, 0); const a = t - Q.start, d = Q.end - Q.start; for (const s of [].concat(Q.sticker || [])) drawSticker(g2, s, a - (s.t || 0), s.dur || Math.min(1.4, d - (s.t || 0))); drawCaption(g2, P.words, t, P.caption, Q.i);
};
window.grab = (q = .95) => out.toDataURL('image/jpeg', q).slice(23);
// audit: where is each shot's subject on screen, and is anything in front of it?
window.audit = (positions = [.6]) => shots.filter(q => !q.black).flatMap(Q => positions.map(position => { const t = lerp(Q.start, Q.end, position); pose(t); shoot(Q, t); const o = { shot: Q.i, place: Q.place, free: Q.free !== false, people: 0, heads: [] }; for (const A of Q.actors || []) { const K = actors[A.id]; if (!K || !K.root.visible) continue; K.root.updateMatrixWorld(true); const h = K.head ? K.head.getWorldPosition(new THREE.Vector3()) : K.root.position.clone().setY(K.h * .8), s = h.clone().project(S.camera), inn = Math.abs(s.x) < .92 && Math.abs(s.y) < .95 && s.z < 1; if (inn) o.people++; o.heads.push({ id: A.id, x: +(s.x * .5 + .5).toFixed(2), y: +(.5 - s.y * .5).toFixed(2), in: inn, size: +((1.5 * (A.scale || 1)) / (h.distanceTo(S.camera.position) * 2 * Math.tan(S.camera.fov * D / 2))).toFixed(3) }); } return {...o,time:+t.toFixed(3)}; }));
window.ready = true;
