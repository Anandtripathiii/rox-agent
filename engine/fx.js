// fx.js - effects in the world. make(scene, spec) -> { group, update(a, dur, ctx) }. a = seconds since the effect began. All deterministic.
import { THREE, D, TAU, add, back, bake, box, clamp, cone, cyl, easeOut, gem, ghost, group, hash, lerp, mat, neon, noise1, paint, rng, smooth, sph, tor } from './core.js';
const runeTex = (seed) => paint(1024, 1024, (g, n) => { const r = rng(seed), c = n / 2; g.strokeStyle = g.fillStyle = '#fff'; const ring = (q, w) => { g.lineWidth = w; g.beginPath(); g.arc(c, c, q * c, 0, TAU); g.stroke(); }; ring(.97, 10); ring(.79, 7); ring(.52, 6); ring(.36, 5); const glyph = (q, m, s) => { for (let i = 0; i < m; i++) { g.save(); g.translate(c, c); g.rotate(i / m * TAU); g.translate(0, -q * c); g.lineWidth = s * .17; g.lineCap = 'square'; g.beginPath(); const k = Math.floor(r() * 5), h = s / 2; if (k === 0) { g.moveTo(-h, -h); g.lineTo(h, -h); g.moveTo(0, -h); g.lineTo(0, h); } if (k === 1) { g.rect(-h * .8, -h * .6, h * 1.6, h * 1.2); } if (k === 2) { g.moveTo(-h, -h); g.lineTo(-h, h); g.moveTo(h, -h); g.lineTo(h, h); g.moveTo(-h, 0); g.lineTo(h, 0); } if (k === 3) { g.moveTo(-h, h); g.lineTo(0, -h); g.lineTo(h, h); g.moveTo(0, 0); g.lineTo(0, h); } if (k === 4) { g.moveTo(-h, -h * .5); g.lineTo(h, -h * .5); g.moveTo(-h, h * .6); g.lineTo(h, h * .6); g.moveTo(-h * .2, -h); g.lineTo(-h * .2, h); } g.stroke(); g.restore(); } }; glyph(.88, 22, 62); glyph(.655, 14, 72); g.lineWidth = 6; for (const o of [0, Math.PI]) { g.beginPath(); for (let i = 0; i <= 3; i++) { const a = o + i / 3 * TAU; g[i ? 'lineTo' : 'moveTo'](c + Math.sin(a) * .5 * c, c + Math.cos(a) * .5 * c); } g.stroke(); } });
const softTex = () => paint(128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, '#fff'); q.addColorStop(.35, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
let SOFT; const spr = (c, k = 1, op = 1, addB = true) => { SOFT = SOFT || softTex(); return new THREE.SpriteMaterial({ map: SOFT, color: new THREE.Color(c).multiplyScalar(k), transparent: true, opacity: op, depthWrite: false, blending: addB ? THREE.AdditiveBlending : THREE.NormalBlending }); };
// swarm: n cubes moved by a function
function swarm(g, n, m, size, fn, geo) { const o = new THREE.InstancedMesh(geo || box(1, 1, 1, .08), m, n); o.frustumCulled = false; o.castShadow = !m.isMeshBasicMaterial; g.add(o); const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3(); return (a, x) => { for (let i = 0; i < n; i++) { const [px, py, pz, s, rx = 0, ry = 0, sy = 1] = fn(i, a, x); M.compose(V.set(px, py, pz), Q.setFromEuler(E.set(rx, ry, 0)), S.set(Math.max(s, 1e-4) * size, Math.max(s, 1e-4) * size * sy, Math.max(s, 1e-4) * size)); o.setMatrixAt(i, M); } o.instanceMatrix.needsUpdate = true; }; }
const jag = (pts, w, m, g) => { for (let i = 1; i < pts.length; i++) { const a = new THREE.Vector3(...pts[i - 1]), b = new THREE.Vector3(...pts[i]), o = add(g, box(1, 1, 1, 0), m); o.position.copy(a).lerp(b, .5); o.scale.set(w * (1 - i / pts.length * .6), w * (1 - i / pts.length * .6), a.distanceTo(b) * 1.04); o.lookAt(b); } };
export const FX = {
  rewind_stones: (g) => {
    const rocks = Array.from({length:12}, (_,i) =>
      add(g, new THREE.DodecahedronGeometry(.17+i%4*.075),mat('#7b6e7b')));
    return t => rocks.forEach((rock,i) => {
      const k = clamp((t-i*.022)/.82);
      rock.position.set(Math.sin(i*2.4)*(4-2*k),.22+k*k*(8+i%3),Math.cos(i*2.4)*1.7);
      rock.rotation.set(t*(-2+i%3), t*2.2+i, -t*3);
      rock.visible = k < 1;
    });
  },
  old_well: (g) => {
    const stone = mat('#546278', {rough: .9});
    add(g,cyl(1.53,1.62,1.32,14),stone,0,.66,0);
    add(g,tor(1.42,.2,48),mat('#9aaebf'),0,1.32,0,90);
    add(g,cyl(1.23,1.23,.04,24),'#101528',0,1.33,0);
    add(g,cyl(.1,.12,3,8),mat('#593b2c'),-1.5,1.5,0);
    add(g,cyl(.1,.12,3,8),mat('#593b2c'),1.5,1.5,0);
    add(g,box(3.3,.22,.22),mat('#593b2c'),0,2.98,0);
    return () => {};
  },
  midnight_clock: (g, color, spec) => {
    const mount = group(g, 0, spec.y ?? 5.38, 0);
    const oak = mat('#402838'), brass = mat('#b78749',{metal:.62,rough:.36});
    add(mount,box(2.7,3.05,.44,.13),oak);
    add(mount,box(2.92,.19,.55,.03),brass,0,1.43,.02);
    add(mount,box(2.92,.19,.55,.03),brass,0,-1.43,.02);
    const dial = paint(512,512,ctx => {
      ctx.fillStyle='#decba2';
      ctx.beginPath(); ctx.arc(256,256,240,0,TAU); ctx.fill();
      ctx.fillStyle='#35252c'; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.font='bold 45px Georgia';
      const numerals=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
      numerals.forEach((text,i) => {
        const angle=i*TAU/12;
        ctx.fillText(text,256+181*Math.sin(angle),256-181*Math.cos(angle));
      });
    });
    add(mount,cyl(1.22,1.22,.14,48),brass,0,0,.27,90);
    add(mount,new THREE.PlaneGeometry(2.24,2.24),new THREE.MeshBasicMaterial({map:dial,transparent:true}),0,0,.35);
    const hour = group(mount,0,0,.39), minute = group(mount,0,0,.45);
    add(hour,box(.094,.53,.045,.018),oak,0,.23,0);
    add(minute,box(.063,.78,.035,.014),oak,0,.34,0);
    add(mount,sph(.102,12,8),brass,0,0,.49);
    for (const x of [-1,1]) add(mount,box(.19,.6,.6,.02),brass,x*1.14,-1.04,0);
    return t => {
      const advance = spec.passes_midnight ? smooth(0,.27,t) : 0;
      minute.rotation.z = lerp(.065,-.105,advance);
      hour.rotation.z = minute.rotation.z / 12;
    };
  },
  bell_stone: (g, color, spec) => {
    const y = spec.y ?? 4.8;
    const rim = mat('#ac7845',{metal:.62,rough:.4});
    add(g,box(.82,.68,.27,.05),rim,0,y,-.14);
    add(g,box(.62,.45,.12,.025),mat('#2d2940'),0,y,.02);
    const crystal = add(g,gem(.43),neon('#62c7ff',1.65),0,y,.2);
    crystal.scale.set(.78,1.03,.48);
    const shards = Array.from({length:15},(_,i)=>{
      const chip = add(g,gem(.08+(i%4)*.038),neon(i%3?'#69dfff':'#c0f1ff',1.6));
      chip.scale.set(.64,1.2,.62);
      return chip;
    });
    return t => {
      const age=t-(spec.break_at ?? Infinity);
      crystal.visible=age<0;
      shards.forEach((chip,i)=>{
        chip.visible=age>=0 && age<.9;
        if(!chip.visible) return;
        const angle=i*2.39996, speed=1.2+(i%5)*.67;
        chip.position.set(Math.cos(angle)*speed*age,y+Math.sin(angle)*speed*age-2.7*age*age,.24+age*(.7+i%3*.32));
        chip.rotation.set(age*(4+i%4),age*8+i,angle-age*6);
      });
    };
  },
  clapper_brace: (g, color, spec) => {
    const shaft = add(g,cyl(.079,.079,1,10),mat('#956542',{metal:.55,rough:.36}));
    const ball = add(g,sph(.17,16,12),mat('#ad8247',{metal:.58,rough:.34}));
    const socket = new THREE.Vector3(0,spec.y ?? 5.78,0);
    const hand = new THREE.Vector3(), axis = new THREE.Vector3(), up = new THREE.Vector3(0,1,0);
    return (t,d,actor) => {
      if (!actor?.hand) { shaft.visible = ball.visible = false; return; }
      actor.hand.getWorldPosition(hand);
      g.worldToLocal(hand);
      axis.subVectors(socket,hand);
      shaft.visible=ball.visible=true;
      shaft.scale.y=axis.length();
      shaft.position.copy(socket).lerp(hand,.5);
      shaft.quaternion.setFromUnitVectors(up,axis.normalize());
      ball.position.copy(hand).addScaledVector(axis,-.13);
    };
  },
  bell: (g, color, spec) => {
    const y = spec.y ?? 6.5;
    const b = group(g, 0, y, 0);
    const bronze = mat('#bd6623', {rough: .32, metal: .48});
    const profile = [[0,0],[1.7,0],[1.72,.22],[1.25,.5],[.88,1.3],[.85,1.7],[.5,1.92],[0,1.92]];
    add(b,new THREE.LatheGeometry(profile.map(([r,h])=>new THREE.Vector2(r,h-2)),48),bronze);
    add(b,sph(.22),mat('#60452d'),0,-2.16,0);
    const plaque = paint(256,112,c => {
      c.fillStyle='#101a2b'; c.fillRect(0,0,256,112);
      c.fillStyle='#ffcf79'; c.font='bold 70px sans-serif'; c.textAlign='center'; c.fillText('XIII',128,80);
    });
    add(b,new THREE.PlaneGeometry(1.08,.47),new THREE.MeshBasicMaterial({map:plaque}),0,-1.25,1.34);
    const pulse = add(g,tor(1.78,.038,48),neon(color,2.0),0,y-1.16,.22);
    return t => {
      const time = t - (spec.strike ?? 0), ringing = spec.ring !== false && time >= 0;
      b.rotation.z = ringing ? .23*Math.cos(time*10)*Math.exp(-time*1.35) : 0;
      pulse.visible = ringing && time < .85;
      pulse.scale.setScalar(1+Math.max(0,time)*.92);
    };
  },
  runes: (g, c, o) => { const s = (o.size || 9), m = new THREE.MeshBasicMaterial({ map: runeTex(hash(o.seed || 1)), color: new THREE.Color(c).multiplyScalar(1.9), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }); const q = add(g, new THREE.PlaneGeometry(s * 2, s * 2), m, 0, .12, 0, -90); return (a) => { q.rotation.z = a * .22; q.scale.setScalar(back(a / .5) + .001); m.opacity = clamp(a / .3) * (.85 + .15 * Math.sin(a * 5)); }; },
  pillar: (g, c, o) => { const r = o.size || 2.4, L = [1, .72, .4].map((k, i) => { const m = ghost(c, .5 + i * .2, .14); add(g, cyl(r * k, r * k * 1.08, 60, 24, true), m, 0, 30, 0); return m; }), up = swarm(g, 60, neon(c, 1.8), .2, (i, a) => { const q = rng(i * 7 + 1), an = q() * TAU, rr = q() * r, k = (q() + a * (.4 + q() * .5)) % 1; return [Math.sin(an) * rr, k * 18, Math.cos(an) * rr, (1 - k) * 1.2, a * 3, a * 2]; }); return (a, d) => { const k = back(a / .25) * smooth(d, d - .3, a); g.scale.set(k + .001, 1, k + .001); L.forEach((m, i) => { m.opacity = .15 + .05 * Math.sin(a * 13 + i * 2); }); up(a); }; },
  aura: (g, c, o) => { const s = o.size || 1, u = swarm(g, 46, neon(c, 1.7), .19, (i, a) => { const q = rng(i * 11 + 3), an = q() * TAU + a * .8, k = (q() + a * (.7 + q() * .7)) % 1, r = (1.2 + q() * .7 - k * .5) * s; return [Math.sin(an) * r, k * 6.2 * s, Math.cos(an) * r, (1 - k) * (.6 + q()) * s, a * 4, i, 1.9]; }), h = new THREE.Sprite(spr(c, .5, .4)); h.position.y = 2.8 * s; h.scale.set(7 * s, 9 * s, 1); g.add(h); return (a) => { u(a); h.material.opacity = .28 * clamp(a / .3) + .06 * Math.sin(a * 17); }; },
  explosion: (g, c, o) => { const s = o.size || 1, chunk = (col, n, sd, z) => swarm(g, n, col, z, (i, a) => { const q = rng(i * 13 + sd), an = q() * TAU, v = (6 + q() * 15) * s, vy = (7 + q() * 15) * s, x = v * a * Math.exp(-a * .5), y = Math.max(.15, 1 * s + vy * a - 15 * a * a); const zz = Math.cos(an) * x; return [Math.sin(an) * x, y, zz > 0 ? zz * .3 : zz, (.5 + q()) * s * (1 - smooth(1.4, 2.4, a)), a * 6 * q(), a * 7 * q()]; }); const A = chunk(neon(c, 2.2), 50, 1, .5), B = chunk(mat('#4a4450'), 46, 5, .8), f = new THREE.Sprite(spr(c, 2.6)), w = new THREE.Sprite(spr('#ffffff', 3)); f.position.y = w.position.y = 2 * s; g.add(f, w); const sm = swarm(g, 26, mat('#6a6470', { rough: 1 }), 2, (i, a) => { const q = rng(i * 5 + 9), an = q() * TAU, k = easeOut(a / 1.2); const zz = Math.cos(an) * k * 5 * s * (.4 + q()); return [Math.sin(an) * k * 5 * s * (.4 + q()), 1 + k * 4 * s * q(), zz > 0 ? zz * .25 : zz, s * (.25 + q() * .5) * Math.sin(Math.PI * clamp(a / 1.6)), q() * 3, q() * 3 + a]; }); const ring = add(g, new THREE.RingGeometry(.86, 1, 60), ghost(c, 2, .9), 0, .3, 0, -90); return (a) => { A(a); B(a); sm(a); const k = easeOut(a / .5); f.scale.setScalar(20 * s * k + .01); f.material.opacity = 1 - smooth(.1, .7, a); w.scale.setScalar(9 * s * k + .01); w.material.opacity = 1 - smooth(.02, .24, a); ring.scale.setScalar(18 * s * easeOut(a / .7) + .01); ring.material.opacity = .9 * (1 - clamp(a / .7)); }; },
  shockwave: (g, c, o) => { const R = [0, .14, .28].map((d) => { const m = ghost(c, 1.8, .8), r = add(g, new THREE.RingGeometry(.9, 1, 64), m, 0, .25, 0, -90); return { m, r, d }; }); return (a) => R.forEach(({ m, r, d }) => { const k = clamp((a - d) / .8); r.scale.setScalar((o.size || 16) * easeOut(k) + .01); m.opacity = .85 * (1 - k); r.visible = k > 0; }); },
  fire: (g, c, o) => { const w = o.size || 4, mk = (col, n, sd, z, h) => swarm(g, n, neon(col, 1.9), z, (i, a) => { const q = rng(i * 17 + sd), x = (q() - .5) * w * 2, k = (q() + a * (.9 + q() * .8)) % 1; return [x + Math.sin(a * 5 + i) * .2, k * h * (.6 + q() * .7), (q() - .5) * w * .5, Math.sin(Math.PI * Math.min(1, k * 1.15 + .12)) * (1.2 - k * .6), a * 2 + i, i, 1.7]; }, cone(.6, 1.5, 4)); const A = mk('#ff3a10', 50, 1, 1.5, 5), B = mk('#ff8a1a', 46, 2, 1.1, 4), C = mk('#ffe06a', 26, 3, .8, 2.6); return (a) => { A(a); B(a); C(a); g.scale.y = back(a / .3) + .001; }; },
  portal: (g, c, o) => { const s = o.size || 7; const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { t: { value: 0 }, c: { value: new THREE.Color(c) } }, vertexShader: 'varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 u; uniform float t; uniform vec3 c; void main(){ float r=length(u), a=atan(u.y,u.x); if(r>1.) discard; float s=sin(a*3.+log(r+.05)*7.-t*5.)*.5+.5; float b=sin(a*5.-log(r+.05)*9.+t*3.)*.5+.5; vec3 x=mix(c*.12,c*1.7,smoothstep(.25,.85,s*.7+b*.3)); x+=vec3(1.3)*smoothstep(.24,.0,r)+c*2.*smoothstep(.86,1.,r); gl_FragColor=vec4(x,smoothstep(1.,.97,r)); }' }); add(g, new THREE.CircleGeometry(s, 64), m, 0, 0, 0); const R = add(g, tor(s * 1.02, s * .05, 64), neon(c, 1.6)), T = group(g); for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; add(T, box(s * .13, s * .1, .3, .02), i % 2 ? neon(c, 1.8) : mat('#3a3344'), Math.sin(a) * s * 1.16, Math.cos(a) * s * 1.16, 0, 0, 0, -a / D); } const cl = swarm(g, 60, mat(o.cloud || '#3a0c14', { rough: 1 }), s * .34, (i, a) => { const q = rng(i * 3 + 1), an = q() * TAU + a * .25, r = s * (1.25 + q() * .7); return [Math.sin(an) * r, Math.cos(an) * r, -1.5 - q() * 3, .7 + q(), q() * 6, q() * 6 + a * .3]; }); g.position.y += o.y ?? 24; g.rotation.x = (o.tilt ?? 18) * D; return (a) => { m.uniforms.t.value = a; R.scale.setScalar(1 + .02 * Math.sin(a * 9)); T.rotation.z = -a * .5; cl(a); g.scale.setScalar(back(a / .7) + .001); }; },
  lightning: (g, c, o) => { const B = [0, 1, 2, 3].map((k) => { const q = group(g), r = rng(k * 31 + hash(o.seed || 3)), p = []; const ox = (r() - .5) * 14, oz = (r() - .5) * 6 - 2; for (let i = 0; i <= 9; i++) p.push([ox * (i / 9) + (r() - .5) * 3 * (i && i < 9), i * 4.4, oz + (r() - .5) * 2]); jag(p, .5, neon(c, 3), q); const f = group(q); const s = p[4]; jag([s, [s[0] + 3, s[1] - 3, s[2]], [s[0] + 4, s[1] - 7, s[2] + 1]], .26, neon(c, 2.4), f); return q; }); const gl = new THREE.Sprite(spr(c, 1.6)); gl.scale.setScalar(13); g.add(gl); return (a) => { const n = Math.floor(a / .3), on = a % .3 < .13; B.forEach((b, i) => { b.visible = on && n % 4 === i; }); gl.material.opacity = on ? .8 : .1; }; },
  shield: (g, c, o) => { const s = o.size || 4, gm = new THREE.IcosahedronGeometry(s, 2), m = ghost(c, .5, .16); add(g, new THREE.SphereGeometry(s * .99, 30, 20, 0, TAU, 0, Math.PI / 2), m); const e = group(g), pv = new THREE.EdgesGeometry(gm).attributes.position, nm = neon(c, 1.5); for (let i = 0; i < pv.count; i += 2) { const A = new THREE.Vector3().fromBufferAttribute(pv, i), B = new THREE.Vector3().fromBufferAttribute(pv, i + 1); if (A.y < -.1 || B.y < -.1) continue; const l = add(e, box(1, 1, 1, 0), nm); l.position.copy(A).lerp(B, .5); l.scale.set(.055, .055, A.distanceTo(B)); l.lookAt(B); } bake(e); const base = add(g, tor(s, .1, 60), neon(c, 2), 0, .1, 0, 90); return (a) => { g.scale.setScalar(back(a / .35) + .001); e.rotation.y = a * .25; m.opacity = .1 + .03 * Math.sin(a * 8); base.scale.setScalar(1 + .02 * Math.sin(a * 9)); }; },
  cracks: (g, c, o) => { const r = rng(hash(o.seed || 9)), L = []; for (let i = 0; i < 9; i++) { const an = i / 9 * TAU + r() * .4, p = [[0, .1, 0]]; let x = 0, z = 0, a = an; for (let k = 0; k < 7; k++) { a += (r() - .5) * .9; const l = 1.3 + r() * 1.6; x += Math.sin(a) * l; z += Math.cos(a) * l; p.push([x, .1, z]); } const q = group(g); jag(p, .46, neon(c, 1.9), q); L.push(q); } const rk = swarm(g, 26, mat('#8a8088'), .8, (i, a) => { const q = rng(i * 7 + 4), an = q() * TAU, d = 2 + q() * 9, up = Math.max(0, 9 * q() * a - 10 * a * a); return [Math.sin(an) * d, .2 + up, Math.cos(an) * d, .4 + q(), a * 3 * (up > 0), i]; }); return (a) => { const k = easeOut(a / .5); L.forEach((q) => q.children.forEach((s, i) => { s.visible = i / 7 < k; })); rk(a); }; },
  confetti: (g, c, o) => { const cs = ['#ff4b5c', '#ffd23b', '#4bd0ff', '#7ae05a', '#c86bff'].map((x, j) => swarm(g, 40, neon(x, 1), .34, (i, a) => { const q = rng(i * 9 + j * 101), t = a - q() * .3, vy = 12 + q() * 9, x = (q() - .5) * 22; return [x + Math.sin(t * 3 + i) * .8, Math.max(.05, t < 0 ? -5 : 2 + vy * t * Math.exp(-t * .8) - 2.6 * t * t), (q() - .5) * 14 - 2, .8, t * 7 + i, t * 5, .25]; })); return (a) => cs.forEach((f) => f(a)); },
  smoke: (g, c, o) => { const s = o.size || 1, u = swarm(g, 34, mat(c || '#8a8690', { rough: 1 }), 1.7 * s, (i, a) => { const q = rng(i * 19 + 2), an = q() * TAU, k = (q() * .5 + a * .5) % 1; return [Math.sin(an) * (1 + k * 4) * s, k * 5 * s, Math.cos(an) * (1 + k * 4) * s, Math.sin(Math.PI * k) * (.6 + q() * .7), q() * 4, q() * 4 + a]; }); return (a) => u(a); },
  sparkle: (g, c, o) => { const s = o.size || 3, u = swarm(g, 40, neon(c, 2.4), .24, (i, a) => { const q = rng(i * 23 + 5), k = (q() + a * .7) % 1; return [(q() - .5) * 2 * s, q() * 2 * s + k * 1.2, (q() - .5) * 2 * s, Math.sin(Math.PI * k) ** 3 * (.6 + q()), a * 3, a * 4]; }, gem(.6)); return (a) => u(a); },
  crystals: (g, c, o) => { const L = []; const r = rng(8); for (let i = 0; i < 12; i++) { const a = r() * TAU, d = 1 + r() * (o.size || 5), h = 2 + r() * 4; const q = add(g, cone(.7, h, 5), mat(c, { glow: .9, rough: .2 }), Math.sin(a) * d, 0, Math.cos(a) * d, r() * 40 - 20, 0, r() * 40 - 20); L.push({ q, h, d: r() * .3 }); } return (a) => L.forEach(({ q, h, d }) => { const k = back((a - d) / .3); q.scale.setScalar(k + .001); q.position.y = h / 2 * k - .3; }); },
  meteors: (g, c, o) => { const u = swarm(g, 14, mat('#5a4a4a'), 1.9, (i, a) => { const q = rng(i * 29 + 1), T = 1.5, k = (q() + a / T) % 1; return [(q() - .5) * 44 + (1 - k) * 12, (1 - k) * 42, -10 - q() * 26, .6 + q(), a * 4, a * 3]; }), v = swarm(g, 14, neon(c, 2), 1.2, (i, a) => { const q = rng(i * 29 + 1), k = (q() + a / 1.5) % 1; const x = (q() - .5) * 44 + (1 - k) * 12; return [x + .9, (1 - k) * 42 + 3, -10 - q() * 26, 1.1, 0, 0, 3.4]; }); return (a) => { u(a); v(a); }; },
  beam: (g, c, o) => { const f = o.from || [0, 4, 0], t = o.to_at || [0, 3, -10], A = new THREE.Vector3(...f), B = new THREE.Vector3(...t), L = A.distanceTo(B), q = group(g, ...f); q.lookAt(B); const m1 = add(q, box(1, 1, 1, 0), neon('#ffffff', 2)), m2 = add(q, box(1, 1, 1, 0), ghost(c, 2, .6)), s = new THREE.Sprite(spr(c, 2.5)); s.position.copy(B); g.add(s); return (a, d) => { const l = L * clamp(a / .14), w = (.3 + .08 * Math.sin(a * 60)) * smooth(d, d - .2, a); for (const [m, k] of [[m1, 1], [m2, 2.6]]) { m.scale.set(w * k + .001, w * k + .001, l + .01); m.position.z = l / 2; } s.scale.setScalar(a > .12 ? 6 + Math.sin(a * 50) : .01); }; },
  hearts: (g, c, o) => { const sh = new THREE.Shape(); for (let i = 0; i <= 30; i++) { const a = i / 30 * TAU, x = .06 * 16 * Math.sin(a) ** 3, y = .06 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); i ? sh.lineTo(x, y) : sh.moveTo(x, y); } const u = swarm(g, 12, neon('#ff4b7a', 1.3), .7, (i, a) => { const q = rng(i * 3 + 7), k = (q() + a * .5) % 1; return [(q() - .5) * 5 + Math.sin(a * 3 + i) * .4, 3 + k * 6, (q() - .5) * 3, Math.sin(Math.PI * k), 0, 0]; }, new THREE.ExtrudeGeometry(sh, { depth: .3, bevelEnabled: false })); return (a) => u(a); },
  coins: (g, c, o) => { const u = swarm(g, 60, mat('#ffc62e', { rough: .25, metal: .5, glow: .25 }), .8, (i, a) => { const q = rng(i * 37 + 3), t = a - q() * .8, x = (q() - .5) * 12; return [x, Math.max(.1 + (i % 5) * .1, 16 - 13 * Math.max(0, t) ** 2), (q() - .5) * 7, .8, 1.57, t * 6 * (16 - 13 * t * t > .5)]; }, cyl(.6, .6, .16, 12)); return (a) => u(a); },
  egg: (g, c, o) => { const s = o.size || 1.2, e = group(g), m = mat(c, { rough: .35, glow: .25 }); add(e, sph(s, 24, 18), m, 0, s * 1.2, 0).scale.y = 1.28; const r = rng(4); for (let i = 0; i < 14; i++) { const a = r() * TAU, b = r() * 2 - 1, q = Math.sqrt(1 - b * b); add(e, box(.34 * s, .34 * s, .1, .03), neon('#ffffff', .9), Math.sin(a) * q * s, s * 1.2 + b * s * 1.28, Math.cos(a) * q * s).lookAt(new THREE.Vector3(Math.sin(a) * q * 9, s * 1.2 + b * 9, Math.cos(a) * q * 9)); } add(g, cyl(s * .9, s * 1.1, .4, 16), mat('#f2b01e', { rough: .3, metal: .5 }), 0, .2, 0); const gl = new THREE.Sprite(spr(c, 1, .5)); gl.position.y = s * 1.3; gl.scale.setScalar(s * 5); g.add(gl); return (a) => { e.rotation.z = (o.shake ? 9 : 1.5) * Math.sin(a * (o.shake ? 26 : 3)) * D; gl.material.opacity = .35 + .15 * Math.sin(a * 5); }; },
  sign: (g, c, o) => { const t = String(o.text || 'SIGN').toUpperCase(), L = t.split('|'); const m = new THREE.MeshStandardMaterial({ roughness: .8, map: paint(1024, 640, (q) => { q.fillStyle = '#f7e6bd'; q.fillRect(0, 0, 1024, 640); q.fillStyle = '#3a2010'; q.textAlign = 'center'; q.textBaseline = 'middle'; let s = 230; const f = () => { q.font = `700 ${s}px Fredoka`; }; f(); while (s > 40 && (Math.max(...L.map((x) => q.measureText(x).width)) > 920 || s * L.length > 540)) { s -= 6; f(); } L.forEach((x, i) => q.fillText(x, 512, 330 + (i - (L.length - 1) / 2) * s * 1.05)); }) }); for (const s of [-1, 1]) add(g, box(.4, 6, .4, .05), '#6b3f22', s * 2.6, 3, -.2); add(g, box(6.8, 4.3, .36, .1), '#6b3f22', 0, 5.4, 0); const p = add(g, new THREE.PlaneGeometry(6.2, 3.8), m, 0, 5.4, .2); p.castShadow = false; return (a) => { g.scale.setScalar(.7 + .3 * back(a / .3)); }; },
  chest: (g, c, o) => { const w = mat('#8a4a22', { tex: 'wood' }), gd = mat('#f2b01e', { rough: .3, metal: .5 }); add(g, box(3, 1.6, 2, .1), w, 0, .8, 0); const l = group(g, 0, 1.6, -1); add(l, box(3, .9, 2, .2), w, 0, .4, 1); for (const x of [-1.2, 0, 1.2]) { add(g, box(.26, 1.66, 2.06, .04), gd, x, .8, 0); add(l, box(.26, .96, 2.06, .04), gd, x, .4, 1); } const s = new THREE.Sprite(spr('#ffe06a', 1.8)); s.position.y = 2.2; g.add(s); return (a) => { const k = back((a - .3) / .4); l.rotation.x = -100 * k * D; s.scale.setScalar(7 * clamp(k) + .01); }; },
};
export const FX_NAMES = [...Object.keys(FX), 'flash', 'shake', 'alert', 'glitch', 'slowzoom'];
export function makeFx(scene, spec) { const g = group(scene), q = group(g), f = FX[spec.type]; if (!f) return null; const u = f(q, spec.color || '#59e6ff', spec); g.visible = false; return { g, u, spec }; }
// ---- air: things that float in every shot
export function makeAir(scene) {
  const S = {}, def = { motes: ['#fff6d8', 1.1, 40, .1, .3], embers: ['#ff8a3a', 2, 60, .15, 1.6], embersP: ['#c86bff', 2, 60, .15, 1.2], fireflies: ['#d8ff7a', 2, 34, .15, .5], snow: ['#ffffff', 1, 220, .24, -4], rain: ['#b8d8ff', .9, 260, .09, -34] };
  for (const k in def) { const [c, i, n, s, v] = def[k], g = group(scene), f = swarm(g, n, neon(c, i), s, (j, t) => { const q = rng(j * 41 + 11), H = 24; let y = (q() * H + t * v * (.6 + q() * .8)) % H; if (y < 0) y += H; return [(q() - .5) * 44 + Math.sin(t * .8 + j) * (k === 'rain' ? 0 : 1.2), y, -32 + q() * 37, k === 'rain' ? 1 : .5 + .5 * Math.abs(Math.sin(t * 2 + j)), t + j, j, k === 'rain' ? 14 : 1]; }); g.visible = false; S[k] = { g, f }; }
  return (kind, t) => { for (const k in S) { S[k].g.visible = k === kind; if (k === kind) S[k].f(t); } };
}
