// core.js - maths, renderer, materials, building blocks. Everything is a pure function of time: any frame can be rendered in any order.
import * as THREE from 'three';
export { THREE };
export const W = 1080, H = 1920, D = Math.PI / 180, TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const easeOut = (x) => 1 - (1 - clamp(x)) ** 3;
export const easeIn = (x) => clamp(x) ** 2.4;
export const back = (x) => { x = clamp(x) - 1; return 1 + 2.9 * x ** 3 + 1.9 * x ** 2; };
export const wobble = (a, f = 22, d = 6) => (a > 0 ? Math.exp(-d * a) * Math.sin(f * a) : 0);
export const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const hash = (s) => { let h = 7; for (const c of String(s)) h = (Math.imul(h, 31) + c.charCodeAt(0)) | 0; return Math.abs(h); };
export const noise1 = (t, s = 0) => (Math.sin(t * 1.7 + s) + Math.sin(t * 2.9 + s * 2.1) * .6 + Math.sin(t * 4.3 + s * .7) * .3) / 1.9;

const cache = new Map();
export const once = (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); };

// ---------- textures drawn in code
export function paint(w, h, draw, repeat = false) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
const shadeHex = (hex, k) => { const c = new THREE.Color(hex); const h = {}; c.getHSL(h); c.setHSL(h.h, h.s, clamp(h.l * k)); return '#' + c.getHexString(); };
export { shadeHex };
const TEX = {   // each covers 8x8 studs
  brick: (g, n, c) => { const r = rng(3), rows = 8, bh = n / rows; g.fillStyle = shadeHex(c, .68); g.fillRect(0, 0, n, n);
    for (let y = 0; y < rows; y++) for (let x = -1; x < 5; x++) { const bw = n / 4, o = y % 2 ? bw / 2 : 0; g.fillStyle = shadeHex(c, .88 + r() * .2); g.beginPath(); g.roundRect(x * bw + o + 3, y * bh + 3, bw - 6, bh - 6, 6); g.fill(); g.fillStyle = 'rgba(255,255,255,.13)'; g.fillRect(x * bw + o + 7, y * bh + 4, bw - 14, 5); g.fillStyle = 'rgba(0,0,0,.10)'; g.fillRect(x * bw + o + 7, y * bh + bh - 9, bw - 14, 5); } },
  slab: (g, n, c) => { const r = rng(9), k = 4, s = n / k; g.fillStyle = shadeHex(c, .7); g.fillRect(0, 0, n, n); for (let y = 0; y < k; y++) for (let x = 0; x < k; x++) { g.fillStyle = shadeHex(c, .86 + r() * .22); g.fillRect(x * s + 2, y * s + 2, s - 4, s - 4); g.fillStyle = 'rgba(255,255,255,.10)'; g.fillRect(x * s + 2, y * s + 2, s - 4, 4); } },
  wood: (g, n, c) => { const r = rng(5), k = 8, s = n / k; for (let x = 0; x < k; x++) { g.fillStyle = shadeHex(c, .84 + r() * .26); g.fillRect(x * s, 0, s, n); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x * s, 0, 3, n); g.strokeStyle = 'rgba(0,0,0,.09)'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { const q = x * s + 8 + r() * (s - 14); g.beginPath(); g.moveTo(q, 0); g.lineTo(q + r() * 6 - 3, n); g.stroke(); } const y = r() * n; g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x * s, y, s, 3); } },
  grass: (g, n, c) => { const r = rng(8); g.fillStyle = c; g.fillRect(0, 0, n, n); for (let i = 0; i < 260; i++) { g.fillStyle = shadeHex(c, .86 + r() * .3); const s = 8 + r() * 26; g.fillRect(r() * n, r() * n, s, s); } },
  tiles: (g, n, c) => { const k = 8, s = n / k; g.fillStyle = shadeHex(c, .75); g.fillRect(0, 0, n, n); for (let y = 0; y < k; y++) for (let x = 0; x < k; x++) { g.fillStyle = shadeHex(c, (x + y) % 2 ? 1.05 : .8); g.fillRect(x * s + 1, y * s + 1, s - 2, s - 2); } },
  roof: (g, n, c) => { const r = rng(4), k = 10, s = n / k; g.fillStyle = shadeHex(c, .55); g.fillRect(0, 0, n, n); for (let y = 0; y < k; y++) for (let x = -1; x < k; x++) { g.fillStyle = shadeHex(c, .85 + r() * .35); g.fillRect(x * s + (y % 2 ? s / 2 : 0) + 1, y * s, s - 2, s - 5); } },
};
export const tex = (kind, color) => once('tex' + kind + color, () => paint(512, 512, (g, n) => TEX[kind](g, n, color), true));
// ---------- materials
export const mat = (color, o = {}) => once('m' + color + JSON.stringify(o), () => new THREE.MeshStandardMaterial({
  color: o.tex ? '#ffffff' : color, map: o.tex ? tex(o.tex, color) : null, bumpMap: o.tex ? tex(o.tex, color) : null, bumpScale: 1.4,
  roughness: o.rough ?? .62, metalness: o.metal ?? 0, emissive: new THREE.Color(o.glow ? color : '#000'), emissiveIntensity: o.glow ?? 0, side: o.double ? THREE.DoubleSide : THREE.FrontSide }));
export const gold = () => mat('#f2b01e', { rough: .3, metal: .55 });
export const neon = (color, k = 2.2) => once('n' + color + k, () => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) }));
export const ghost = (color, k = 1, op = .5) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
// ---------- shapes. box: soft edges, UVs scaled to the world so textures never stretch
export function box(w, h, d, r = .08) {
  return once(`b${w.toFixed(3)},${h.toFixed(3)},${d.toFixed(3)},${r}`, () => {
    const seg = r > 0 ? 3 : 1, g = new THREE.BoxGeometry(1, 1, 1, seg, seg, seg).toNonIndexed(), p = g.attributes.position, q = Math.min(r, w / 2.01, h / 2.01, d / 2.01);
    const uv = g.attributes.uv, nn = g.attributes.normal, v = new THREE.Vector3(), c = new THREE.Vector3();
    const snap = (x, s) => (seg === 1 ? x * s : Math.abs(x) > .4 ? Math.sign(x) * s / 2 : Math.sign(x) * (s / 2 - q));
    for (let i = 0; i < p.count; i++) {
      const fn = [nn.getX(i), nn.getY(i), nn.getZ(i)];
      v.set(snap(p.getX(i), w), snap(p.getY(i), h), snap(p.getZ(i), d));
      if (seg > 1) { c.set(clamp(v.x, -w / 2 + q, w / 2 - q), clamp(v.y, -h / 2 + q, h / 2 - q), clamp(v.z, -d / 2 + q, d / 2 - q)); v.sub(c); const l = v.length(); if (l > 1e-6) { v.multiplyScalar(1 / l); nn.setXYZ(i, v.x, v.y, v.z); v.multiplyScalar(q); } v.add(c); }
      p.setXYZ(i, v.x, v.y, v.z);
      const a = Math.abs(fn[0]) > .5 ? [v.z, v.y] : Math.abs(fn[1]) > .5 ? [v.x, v.z] : [v.x, v.y]; uv.setXY(i, a[0] / 8, a[1] / 8);
    }
    return g;
  });
}
export const cyl = (r1, r2, h, n = 20, open = false) => once(`c${r1},${r2},${h},${n},${open}`, () => { const g = new THREE.CylinderGeometry(r1, r2, h, n, 1, open), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * Math.max(1, Math.round(TAU * Math.max(r1, r2) / 8)), uv.getY(i) * h / 8); return g; });
export const sph = (r, a = 20, b = 14) => once(`s${r},${a},${b}`, () => new THREE.SphereGeometry(r, a, b));
export const cone = (r, h, n = 5) => once(`k${r},${h},${n}`, () => new THREE.ConeGeometry(r, h, n));
export const tor = (r, t, n = 40, arc = TAU) => once(`t${r},${t},${n},${arc}`, () => new THREE.TorusGeometry(r, t, 10, n, arc));
export const gem = (r) => once('g' + r, () => new THREE.OctahedronGeometry(r));
export function add(parent, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const o = new THREE.Mesh(geo, typeof m === 'string' ? mat(m) : m); o.position.set(x, y, z); o.rotation.set(rx * D, ry * D, rz * D);
  o.castShadow = o.receiveShadow = !(o.material.isMeshBasicMaterial); parent.add(o); return o;
}
export const group = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (parent) parent.add(g); return g; };
// merge all static meshes of a group by material: a castle becomes a few draw calls
export function bake(root) {
  root.updateMatrixWorld(true); const inv = root.matrixWorld.clone().invert(), by = new Map(), gone = [];
  root.traverse((o) => { if (o.isMesh && !o.isInstancedMesh && !o.userData.live && o.visible) { const k = o.material.uuid; if (!by.has(k)) by.set(k, { m: o.material, l: [], s: o.castShadow }); by.get(k).l.push(o); gone.push(o); } });
  for (const { m, l, s } of by.values()) {
    let n = 0; const gs = l.map((o) => { const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); g.applyMatrix4(inv.clone().multiply(o.matrixWorld)); n += g.attributes.position.count; return g; });
    const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2); let i = 0;
    for (const g of gs) { P.set(g.attributes.position.array, i * 3); N.set(g.attributes.normal.array, i * 3); if (g.attributes.uv) U.set(g.attributes.uv.array, i * 2); i += g.attributes.position.count; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2));
    const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = s; o.userData.solid = true; root.add(o);
  }
  gone.forEach((o) => o.removeFromParent()); return root;
}

// ---------- the renderer: light, shadows, contact shading, bloom, colour grade, transitions
export function makeStage(canvas, look) {
  const cinematic = look === "town_cinematic";
  const R = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: true });
  R.setSize(W, H, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(55, W / H, .3, 420); scene.fog = new THREE.Fog('#bfe3ff', 60, 260);
  const hemi = new THREE.HemisphereLight('#fff', '#998', 1), sun = new THREE.DirectionalLight('#fff', 2), rim = new THREE.DirectionalLight('#fff', .5);
  sun.castShadow = true; sun.shadow.mapSize.setScalar(cinematic ? 4096 : 3072); sun.shadow.bias = -.0005; sun.shadow.normalBias = .06; Object.assign(sun.shadow.camera, { near: 1, far: 190 });
  scene.add(hemi, sun, sun.target, rim, rim.target);
  const spots = [0, 1, 2].map(() => { const p = new THREE.PointLight('#fff', 0, 40, 1.4); scene.add(p); return p; });
  // sky dome
  const sky = new THREE.Mesh(new THREE.SphereGeometry(380, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color() }, bot: { value: new THREE.Color() }, cloud: { value: new THREE.Color() }, amt: { value: 1 }, stars: { value: 0 }, t: { value: 0 }, swirl: { value: 0 } },
    vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `varying vec3 p; uniform vec3 top,bot,cloud; uniform float amt,stars,t,swirl;
      float h(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 q){ vec2 i=floor(q),f=fract(q); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fb(vec2 q){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n(q); q=q*2.03+7.; a*=.5; } return s; }
      void main(){ vec3 d=normalize(p); float y=clamp(d.y*1.25,0.,1.); vec3 c=mix(bot,top,pow(y,.7)); vec2 q=d.xz/(abs(d.y)+.28)*1.5; float a=swirl*(1.2-y)*3.; q=mat2(cos(a),-sin(a),sin(a),cos(a))*q;
        float f=fb(q*1.4+vec2(t*.02,0.)); float m=smoothstep(.48,.72,f)*smoothstep(-.02,.14,d.y); c=mix(c,cloud*(.8+.5*f),m*amt);
        vec2 g=floor(vec2(atan(d.x,d.z)*70.,d.y*90.)); float s=step(.988,h(g))*stars*smoothstep(.02,.3,d.y); c+=vec3(s)*(1.2+.8*sin(t*3.+h(g+3.)*40.)); gl_FragColor=vec4(c,1.); }` })); sky.frustumCulled = false; scene.add(sky);
  // post
  const HF = THREE.HalfFloatType, rt = new THREE.WebGLRenderTarget(W, H, { type: HF, samples: 4 }); rt.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType);
  const mk = (k) => new THREE.WebGLRenderTarget(W / k, H / k, { type: HF, depthBuffer: false }), q = [mk(4), mk(4), mk(12), mk(12)], ao = [mk(2), mk(2)];
  const vs = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';
  const pass = (fs, extra = {}) => new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 v; uniform sampler2D a,b,c,e; uniform vec2 d;' + fs, uniforms: { a: { value: null }, b: { value: null }, c: { value: null }, e: { value: null }, d: { value: new THREE.Vector2() }, ...extra }, depthTest: false, depthWrite: false });
  const lin = 'uniform float nr,fr; float L(vec2 u){ float z=texture2D(a,u).x*2.-1.; return 2.*nr*fr/(fr+nr-z*(fr-nr)); }', nf = () => ({ nr: { value: .3 }, fr: { value: 420 }, f: { value: 1 } });
  const aoP = pass(lin + `uniform float f; void main(){ float z=L(v); if(z>150.){ gl_FragColor=vec4(1.); return; } float r=f*.62/z, o=0.; float an=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.2)))*43758.5)*6.283;
      for(int i=0;i<14;i++){ float k=(float(i)+.5)/14., g=an+float(i)*2.4; vec2 u=v+vec2(cos(g)*${(H / W).toFixed(4)},sin(g))*r*sqrt(k); vec2 w=2.*v-u; float q1=z-L(u), q2=z-L(w); float s=q1+q2; o+=smoothstep(.02,.35,s)*(1.-smoothstep(1.,2.6,max(q1,q2))); }
      gl_FragColor=vec4(vec3(1.-o/14.*1.15),1.); }`, nf());
  const aoB = pass('void main(){ float s=0.; for(int x=-2;x<2;x++) for(int y=-2;y<2;y++) s+=texture2D(a,v+(vec2(x,y)+.5)*d).r; gl_FragColor=vec4(vec3(s/16.),1.); }');
  const bright = pass('void main(){ vec3 x=texture2D(a,v).rgb; float m=max(x.r,max(x.g,x.b)); gl_FragColor=vec4(min(x,vec3(5.))*smoothstep(1.05,2.,m),1.); }');
  const blur = pass('void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-6;i<=6;i++){ float g=exp(-float(i*i)/14.); s+=texture2D(a,v+d*float(i)).rgb*g; w+=g; } gl_FragColor=vec4(s/w,1.); }');
  const fin = pass(`uniform float bloom,sat,con,flash,zoom,glitch,vig,alert,fade,whip,grade; uniform vec3 tint,fcol;
    vec3 enc(vec3 x){ return mix(x*12.92,1.055*pow(max(x,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,x)); }
    vec3 col(vec2 u){ return texture2D(a,u).rgb*mix(.42,1.,texture2D(e,u).r)+(texture2D(b,u).rgb*.55+texture2D(c,u).rgb*.6)*bloom; }
    void main(){ vec2 u=v; if(glitch>0.){ float r=floor(v.y*34.); float h=fract(sin(r*91.7+glitch*77.)*4375.5); u.x+=(h-.5)*.14*glitch*step(.55,h); }
      vec3 x=vec3(0.); if(abs(whip)>.001||zoom>.001){ for(int i=0;i<18;i++){ float k=float(i)/17.-.5; vec2 w=u+vec2(k*whip,0.); w=mix(w,.5+(w-.5)*(1.-zoom*(k+.5)),step(.0001,zoom)); w=1.-abs(1.-abs(w)); x+=min(col(w),vec3(4.)); } x/=18.; } else x=col(u);
      if(glitch>0.){ x.r=col(u+vec2(.012*glitch,0.)).r; x.b=col(u-vec2(.012*glitch,0.)).b; }
      x*=tint; float l=dot(x,vec3(.2126,.7152,.0722)); x=max(mix(vec3(l),x,sat),0.); x=x*(1.+x*.12)/(1.+x*.42)*1.22; x=enc(clamp(x,0.,1.)); x=clamp((x-.5)*con+.5,0.,1.);
      float tone=smoothstep(.12,.84,dot(x,vec3(.2126,.7152,.0722)));
      vec3 split=mix(vec3(.86,1.,1.09),vec3(1.06,.99,.9),tone);
      x=mix(x,clamp(x*split,0.,1.),grade);
      vec2 g=v-.5; float vv=dot(g*vec2(1.,.8),g); x*=1.-vig*vv*1.5; x=mix(x,vec3(.95,.04,.05),alert*smoothstep(.09,.34,vv)); x=mix(x,fcol,flash); x*=1.-fade; gl_FragColor=vec4(x,1.); }`,
    { grade: { value: cinematic ? .62 : 0 }, bloom: { value: .8 }, sat: { value: 1.2 }, con: { value: 1.06 }, flash: { value: 0 }, zoom: { value: 0 }, glitch: { value: 0 }, vig: { value: .4 }, alert: { value: 0 }, fade: { value: 0 }, whip: { value: 0 }, tint: { value: new THREE.Color('#fff') }, fcol: { value: new THREE.Color('#fff') } });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), fin); quad.frustumCulled = false; const ps = new THREE.Scene(); ps.add(quad); const pc = new THREE.Camera();
  const run = (m, to, t, x = 0, y = 0) => { quad.material = m; const u = m.uniforms;[u.a.value, u.b.value, u.c.value, u.e.value] = [t[0], t[1] || null, t[2] || null, t[3] || null]; u.d.value.set(x, y); R.setRenderTarget(to); R.render(ps, pc); };
  function render() {
    R.setRenderTarget(rt); R.render(scene, camera);
    aoP.uniforms.f.value = 1 / Math.tan(camera.fov * D / 2) / 2 * 1.0;
    run(aoP, ao[0], [rt.depthTexture]); run(aoB, ao[1], [ao[0].texture], 2 / W, 2 / H);
    run(bright, q[0], [rt.texture]); run(blur, q[1], [q[0].texture], 4 / W, 0); run(blur, q[0], [q[1].texture], 0, 4 / H);
    run(blur, q[3], [q[0].texture], 12 / W, 0); run(blur, q[2], [q[3].texture], 0, 12 / H); run(blur, q[3], [q[2].texture], 18 / W, 0); run(blur, q[2], [q[3].texture], 0, 18 / H);
    run(fin, null, [rt.texture, q[0].texture, q[2].texture, ao[1].texture]);
  }
  return { R, scene, camera, hemi, sun, rim, spots, sky, post: fin.uniforms, render };
}
