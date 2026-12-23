import * as THREE from 'three';
import { E, scene, renderer } from './engine.js';
import { makeChar, setPose, act, add, walk, blinkAt } from './rig.js';
import { makeFlame, makeParticles, flick } from './fx.js';

let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;           // seeded, never Math.random()
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function build() {
  // ---------- light ----------
  renderer.toneMappingExposure = 1.05; scene.background = new THREE.Color(0x192951); scene.fog = new THREE.Fog(0x273858, 31, 89);
  scene.add(new THREE.HemisphereLight(0x6a7ac0, 0x2a1c14, 0.8));
  const moon = new THREE.DirectionalLight(0x9fb4ff, 1.4); moon.position.set(-20, 35, 15); moon.castShadow = true; moon.shadow.mapSize.set(4096, 4096); moon.shadow.bias = -0.0004; moon.shadow.normalBias = 0.09;
  Object.assign(moon.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 120 }); scene.add(moon);
  const fill = new THREE.DirectionalLight(0xffd9b8, 1.25); fill.position.set(4, 8, 20); scene.add(fill);      // soft front light so faces never go dark
  // ---------- set: brick wall, floor, instanced rubble ----------
  const brick = (base, rx, ry) => { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#2c211a'; g.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { g.fillStyle = `hsl(${base},28%,${36 + rnd() * 12}%)`; g.fillRect(x * 128 + (y % 2) * 64 + 3, y * 64 + 3, 122, 58); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const b = t.clone(); b.colorSpace = THREE.NoColorSpace; return new THREE.MeshStandardMaterial({ map: t, bumpMap: b, bumpScale: .36, roughness: 0.9 }); };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), brick(28, 20, 20)); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(60, 9, 2), brick(24, 10, 1.6)); wall.position.set(0, 4.5, -12); wall.receiveShadow = true; scene.add(wall); E.solid('the wall', wall);

  // Original fortress silhouette, with layered trim and intentional material offsets.
  const slate = new THREE.MeshStandardMaterial({color: 0x354b68, roughness: .8});
  const trim = new THREE.MeshStandardMaterial({color: 0x8595ad, roughness: .66});
  const window = new THREE.MeshStandardMaterial({color: 0x246684, emissive: 0x1b79a1, emissiveIntensity: 1.15});
  const inset = new THREE.MeshStandardMaterial({color: 0x172540, roughness: .85});
  const banner = new THREE.MeshStandardMaterial({color: 0x763680, roughness: .8});
  function masonry(name, xyz, dims, material) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...dims), material);
    mesh.position.set(...xyz); mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh); return E.solid(name, mesh);
  }
  for (const x of [-18,-10,0,10,18]) {
    const h = x === 0 ? 20 : Math.abs(x) === 10 ? 16 : 13;
    masonry('tower', [x,h/2,-18], [5.8,h,6.4], slate);
    masonry('tower cornice', [x,h,-18], [6.3,.42,6.8], trim);
    for (let i=-2;i<=2;i++) masonry('battlement',[x+i*1.2,h+.66,-14.85],[.76,1.1,.8],slate);
    for (const dx of [-1.2,1.2]) {
      masonry('window surround',[x+dx,h-4,-14.73],[1.28,3.4,.15],trim);
      masonry('lit window',[x+dx,h-4,-14.61],[.87,2.91,.09],window);
      masonry('window mullion',[x+dx,h-4,-14.54],[.09,2.91,.07],slate);
    }
  }
  for (const x of [-14,-7,0,7,14]) {
    masonry('arch back',[x,3.8,-10.93],[4.55,7.6,.12],inset);
    for (const direction of [-1,1]) {
      masonry('column',[x+direction*2.45,3.33,-10.96],[.65,6.6,.72],slate);
      const cap = masonry('capital',[x+direction*2.45,6.34,-10.36],[.97,.36,.91],trim); cap.castShadow = cap.receiveShadow = false;
    }
    for (let i=0;i<11;i++) {
      const theta = i*Math.PI/10;
      const stone = masonry('arch stone',[x+2.4*Math.cos(theta),5.9+2.4*Math.sin(theta),-10.62+(i%2)*.17],[.74,.56,.7],trim);
      stone.castShadow = stone.receiveShadow = false; stone.rotation.z=theta-Math.PI/2; stone.updateMatrixWorld(true);
      E.solids.at(-1).box.setFromObject(stone);
    }
  }
  for (const x of [-10.7,10.7]) {
    masonry('banner',[x,4.9,-10.03],[1.43,3.32,.12],banner);
    masonry('banner stripe',[x,3.93,-9.94],[1.43,.14,.04],trim);
  }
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
  shot(0, 2, ['hero'], ['hero'], (lt, t) => { at(hero, -1.5, 0); at(rival, 4, -3, -0.7); mood(rival, 'shock', t); mood(hero, 'brave', t, { RightArm: [-2.5, 0, 0] }); burn(t, 1); E.place([1.5, 2.6, 11 - lt * 0.5], [-1.45, 4.9, 0], 54); });
  shot(2, 4, ['rival'], ['rival'], (lt, t) => { at(rival, 4, -3, 0); mood(rival, 'scared', t); E.place([4.8, 4.4, 4.2 - lt * 0.3], [4, 3.9, -3], 40); E.dof(7, 0.0015); });
  shot(4, 6, ['hero'], ['hero'], (lt, t) => { at(hero, -4 + lt * 1.6, 0, Math.PI / 4); mood(hero, 'smirk', t, walk(t * 7, 0.7)); E.place([1 + lt, 4.4, 9], [-3 + lt * 1.4, 3.7, 0], 42); });
  E.DURATION = 6; return {hero,rival,at,mood,shot,torches};
}
