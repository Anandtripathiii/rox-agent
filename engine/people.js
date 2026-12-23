// people.js - blocky people: looks, faces, poses, crowds. A person is 5.4 studs tall, stands on y 0 and faces +z.
import { THREE, D, TAU, add, back, box, clamp, cone, cyl, easeOut, gem, gold, group, hash, lerp, mat, neon, noise1, once, paint, rng, shadeHex, smooth, sph, tor } from './core.js';

// ---------- faces: eyes, brow angle (+ angry), brow lift, mouth
const FACES = {
  neutral: ['open', 0, 0, 'line'], smile: ['open', -4, 4, 'smile'], happy: ['arc', -6, 10, 'open'], laugh: ['arc', -8, 14, 'big'], angry: ['narrow', 20, -10, 'frown'], yell: ['open', 18, -4, 'big'],
  shock: ['wide', -8, 26, 'o'], scared: ['wide', -20, 20, 'wavy'], sad: ['open', -20, 6, 'frown'], cry: ['tear', -22, 6, 'wavy'], smug: ['half', 8, 6, 'side'], closed: ['down', 0, 0, 'smile'],
  determined: ['narrow', 16, -8, 'line'], evil: ['narrow', 22, -6, 'grin'], tired: ['half', -10, 0, 'line'], love: ['heart', -6, 12, 'smile'], dead: ['x', 0, 6, 'wavy'], glow: ['glow', 14, -8, 'none'],
};
export const FACE_NAMES = Object.keys(FACES);
export function face(name, o = {}, talk = 0) {
  if (!FACES[name]) name = 'neutral';
  return once('face' + name + JSON.stringify(o) + talk, () => paint(512, 480, (g) => {
    let [eyes, tilt, lift, mouth] = FACES[name]; if (talk) mouth = talk === 1 ? 'talk1' : 'talk2';
    const ink = '#1d1512', iris = o.iris || '#5a3a22', brow = o.brow || '#3b2618'; g.lineCap = g.lineJoin = 'round';
    const line = (p, w, c = ink) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); p.forEach((q, i) => (i ? (q.length > 2 ? g.quadraticCurveTo(...q) : g.lineTo(...q)) : g.moveTo(...q))); g.stroke(); };
    const oval = (x, y, a, b, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, TAU); g.fill(); };
    if (o.blush) for (const s of [-1, 1]) oval(256 + s * 165, 290, 34, 20, 'rgba(255,90,80,.33)');
    if (o.scar) line([[352, 120], [392, 262]], 7, 'rgba(150,50,40,.75)');
    for (const s of [-1, 1]) {
      const x = 256 + s * 98, y = 205;
      if (eyes === 'glow') { g.shadowColor = iris; g.shadowBlur = 40; g.fillStyle = iris; g.beginPath(); g.moveTo(x - s * 58, y + 24); g.lineTo(x + s * 52, y - 34); g.lineTo(x + s * 40, y + 26); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.shadowBlur = 0; g.beginPath(); g.moveTo(x - s * 30, y + 14); g.lineTo(x + s * 34, y - 12); g.lineTo(x + s * 26, y + 14); g.fill(); continue; }
      if (['open', 'wide', 'narrow', 'half', 'tear'].includes(eyes)) {
        const h = { open: 50, wide: 64, narrow: 36, half: 30, tear: 48 }[eyes], w = eyes === 'wide' ? 52 : 44, i = eyes === 'wide' ? 23 : 31, py = eyes === 'half' ? y + 10 : y;
        g.save(); g.beginPath(); g.ellipse(x, y, w, eyes === 'half' ? 48 : h, 0, 0, TAU); g.clip(); if (eyes === 'half') { g.beginPath(); g.rect(x - 60, y - 4, 120, 70); g.clip(); }
        g.fillStyle = '#fff'; g.fillRect(x - 60, y - 80, 120, 160); oval(x - s * 5, py + 3, i, i * 1.2, iris); oval(x - s * 5, py + 3, i * .62, i * .78, '#120c0a'); g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(x - 60, y - 80, 120, 80 - h + 14); g.restore();
        oval(x - s * 5 + 11, py - 11, eyes === 'wide' ? 7 : 10, eyes === 'wide' ? 8 : 12, '#fff'); oval(x - s * 5 - 10, py + 14, 5, 6, 'rgba(255,255,255,.75)');
        if (eyes === 'half') line([[x - w, y - 3], [x + w, y - 3]], 12); else { g.strokeStyle = ink; g.lineWidth = 10; g.beginPath(); g.ellipse(x, y, w, h, 0, Math.PI * 1.08, TAU - .25); g.stroke(); }
        if (eyes === 'tear') { oval(x + s * 12, y + 76, 13, 24, 'rgba(110,200,255,.95)'); }
      }
      if (eyes === 'arc') line([[x - 40, y + 16], [x, y - 40, x + 40, y + 16]], 15); if (eyes === 'down') line([[x - 38, y], [x, y + 24, x + 38, y]], 13);
      if (eyes === 'x') { line([[x - 28, y - 28], [x + 28, y + 28]], 15); line([[x + 28, y - 28], [x - 28, y + 28]], 15); }
      if (eyes === 'heart') { g.fillStyle = '#ff3b6b'; g.beginPath(); g.moveTo(x, y + 42); g.bezierCurveTo(x - 80, y - 20, x - 34, y - 62, x, y - 20); g.bezierCurveTo(x + 34, y - 62, x + 80, y - 20, x, y + 42); g.fill(); }
      const by = 118 - lift, a = Math.tan(tilt * D) * 46; line([[x - 46, by - s * -a], [x, by - 8, x + 46, by - s * a]], 20, brow);
    }
    const X = 256, Y = 345, hole = (w, h) => { g.save(); g.beginPath(); g.moveTo(X - w, Y - h * .4); g.quadraticCurveTo(X, Y - h * .7, X + w, Y - h * .4); g.quadraticCurveTo(X + w * .9, Y + h, X, Y + h); g.quadraticCurveTo(X - w * .9, Y + h, X - w, Y - h * .4); g.fillStyle = '#6e1220'; g.fill(); g.clip(); g.fillStyle = '#fff'; g.fillRect(X - w, Y - h, w * 2, h * .72); oval(X, Y + h, w * .62, h * .55, '#f0626c'); g.restore(); };
    const M = { smile: () => line([[X - 46, Y - 8], [X, Y + 34, X + 46, Y - 8]], 12), line: () => line([[X - 30, Y + 4], [X + 30, Y + 4]], 12), frown: () => line([[X - 42, Y + 20], [X, Y - 16, X + 42, Y + 20]], 12), side: () => line([[X - 36, Y + 8], [X + 8, Y + 14, X + 48, Y - 12]], 12), o: () => { oval(X, Y + 8, 28, 40, '#6e1220'); oval(X, Y + 30, 16, 14, '#f0626c'); }, wavy: () => line([[X - 52, Y + 8], [X - 34, Y - 16, X - 16, Y + 6], [X, Y + 26, X + 18, Y + 4], [X + 34, Y - 14, X + 52, Y + 8]], 12), open: () => hole(54, 44), big: () => hole(76, 68), talk1: () => hole(40, 26), talk2: () => hole(52, 50), grin: () => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(X - 74, Y - 22); g.quadraticCurveTo(X, Y + 10, X + 74, Y - 22); g.quadraticCurveTo(X + 40, Y + 46, X, Y + 46); g.quadraticCurveTo(X - 40, Y + 46, X - 74, Y - 22); g.fill(); g.strokeStyle = ink; g.lineWidth = 9; g.stroke(); for (const k of [-36, -12, 12, 36]) line([[X + k, Y - 6], [X + k, Y + 40]], 4); }, none: () => {} };
    (M[mouth] || M.line)();
    if (o.moustache) { g.fillStyle = o.moustache; g.beginPath(); g.moveTo(X, Y - 42); g.quadraticCurveTo(X + 60, Y - 54, X + 104, Y - 8); g.quadraticCurveTo(X + 46, Y - 20, X, Y - 16); g.quadraticCurveTo(X - 46, Y - 20, X - 104, Y - 8); g.quadraticCurveTo(X - 60, Y - 54, X, Y - 42); g.fill(); }
  }));
}
// ---------- hair and hats. The head is a 1.5 wide, 1.42 high block centred on its group
const HAIR = {
  none: () => {},
  short: (g, m) => { add(g, box(1.6, .42, 1.56, .16), m, 0, .62, -.03); add(g, box(1.6, .8, .5, .12), m, 0, .3, -.56); for (const s of [-1, 1]) add(g, box(.16, .55, .9, .06), m, s * .76, .38, -.22); for (let i = 0; i < 4; i++) add(g, box(.4, .3, .2, .07), m, -.56 + i * .37, .5 - (i % 2) * .05, .74, 8, 0, i * 5 - 8); },
  messy: (g, m) => { HAIR.short(g, m); const r = rng(5); for (let i = 0; i < 20; i++) add(g, box(.34, .4, .34, .08), m, r() * 1.3 - .65, .82 + r() * .14, r() * 1.2 - .62, r() * 60 - 30, r() * 90, r() * 60 - 30); },
  spiky: (g, m) => { HAIR.short(g, m); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) add(g, cone(.24, .7, 4), m, -.62 + i * .31, 1.0, .5 - j * .36, 14 - j * 14, 45, (2 - i) * 11); },
  long: (g, m) => { HAIR.short(g, m); add(g, box(1.62, 1.9, .46, .16), m, 0, -.35, -.66); for (const s of [-1, 1]) add(g, box(.24, 1.45, .6, .09), m, s * .78, -.15, -.3); },
  bun: (g, m) => { HAIR.short(g, m); add(g, box(.72, .62, .72, .2), m, 0, 1.08, -.15); },
  pony: (g, m) => { HAIR.short(g, m); add(g, box(.44, 1.4, .4, .16), m, 0, .02, -1.02, 14); add(g, box(.5, .2, .46, .08), '#ff4f8b', 0, .62, -.9); },
  afro: (g, m) => { const r = rng(4); for (let i = 0; i < 26; i++) { const a = r() * TAU, e = r(); if (Math.cos(a) > .5 && e < .4) continue; add(g, box(.56, .56, .56, .18), m, Math.sin(a) * .72, .3 + e * .62, Math.cos(a) * .66 - .06, r() * 90, r() * 90); } },
  bald: (g, m) => { for (const s of [-1, 1]) add(g, box(.14, .5, .8, .06), m, s * .76, .05, -.25); add(g, box(1.5, .5, .14, .06), m, 0, .05, -.72); },
};
const HATS = {
  crown: (g, c) => { add(g, box(1.66, .34, 1.6, .06), gold(), 0, .72, 0); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { add(g, box(.36, .36, .14, .03), gold(), -.6 + i * .4, 1.0, s * .72, 0, 0, 45); add(g, box(.14, .36, .36, .03), gold(), s * .76, 1.0, -.6 + i * .4, 45); } add(g, gem(.16), neon(c || '#ff3b5c', 1.3), 0, .8, .84); },
  hood: (g, c) => { const m = mat(c || '#241a3a'); add(g, box(1.86, .3, 1.75, .12), m, 0, .84, -.06); add(g, box(1.86, 1.9, .32, .12), m, 0, .05, -.8); for (const s of [-1, 1]) add(g, box(.26, 1.8, 1.65, .1), m, s * .88, .05, -.05); add(g, box(1.5, .34, .24, .08), m, 0, .72, .8, 16); add(g, cone(.75, 1, 4), m, 0, 1.2, -.42, -34, 45); add(g, box(1.46, 1.4, .06, .02), '#08050f', 0, 0, .7); },
  helmet: (g, c) => { const m = mat(c || '#b9c2d3', { rough: .35, metal: .5 }); add(g, box(1.68, .5, 1.64, .16), m, 0, .66, 0); add(g, box(1.68, 1.2, .3, .1), m, 0, .1, -.7); for (const s of [-1, 1]) add(g, box(.18, 1.0, 1.2, .06), m, s * .8, .1, -.05); add(g, box(.2, .66, .16, .04), gold(), 0, .36, .82); add(g, box(.24, .5, 1.2, .1), '#c22638', 0, 1.1, -.15); },
  wizard: (g, c) => { const m = mat(c || '#3b2a86'); add(g, cyl(1.5, 1.5, .14, 8), m, 0, .7, 0); add(g, cone(.95, 1.7, 6), m, 0, 1.55, 0, -6); add(g, cyl(.96, .98, .24, 6), gold(), 0, .84, 0); },
  cap: (g, c) => { const m = mat(c || '#e23b3b'); add(g, box(1.64, .5, 1.6, .2), m, 0, .72, 0); add(g, box(1.3, .12, .8, .05), m, 0, .54, 1.05, 6); },
  chef: (g) => { add(g, cyl(.8, .8, .5, 12), '#ffffff', 0, .85, 0); add(g, sph(.95), '#ffffff', 0, 1.45, 0).scale.y = .7; },
  tophat: (g, c) => { const m = mat(c || '#1c1b25'); add(g, cyl(1.2, 1.2, .12, 16), m, 0, .74, 0); add(g, cyl(.8, .74, 1.2, 16), m, 0, 1.35, 0); add(g, cyl(.79, .77, .24, 16), '#c22638', 0, .95, 0); },
  horns: (g, c) => { for (const s of [-1, 1]) { add(g, cone(.2, .8, 6), c || '#2a1b1b', s * .62, 1.05, .1, 0, 0, -s * 24); add(g, cone(.12, .5, 6), c || '#2a1b1b', s * .84, 1.45, .1, 0, 0, s * 12); } },
  beanie: (g, c) => { add(g, box(1.66, .7, 1.62, .26), mat(c || '#ffc928', { rough: .9 }), 0, .72, 0); add(g, sph(.24), '#fff', 0, 1.2, 0); },
};
const ITEMS = {
  staff: (g, c) => { add(g, cyl(.09, .09, 5.4, 8), '#2c2030', 0, .6, 0); add(g, gem(.42), neon(c || '#5cf0ff', 1.8), 0, 3.7, 0).scale.y = 1.6; for (let i = 0; i < 3; i++) add(g, box(.12, .7, .12, .03), gold(), Math.sin(i * 2.1) * .34, 3.35, Math.cos(i * 2.1) * .34, 0, 0, 0); },
  sword: (g, c) => { add(g, box(.34, 3.0, .1, .03), c ? neon(c, 1.7) : mat('#dfe6f0', { rough: .25, metal: .6 }), 0, 1.95, 0); add(g, cone(.24, .5, 4), c ? neon(c, 1.7) : mat('#dfe6f0', { rough: .25, metal: .6 }), 0, 3.6, 0, 0, 45).scale.z = .35; add(g, box(1.1, .18, .24, .05), gold(), 0, .42, 0); add(g, cyl(.09, .09, .7, 8), '#5a3420', 0, 0, 0); },
  shield: (g, c) => { add(g, box(2.1, 2.6, .22, .16), mat(c || '#2d6cdf', { rough: .4, metal: .3 }), 0, 0, .3); add(g, box(2.3, .2, .3, .05), gold(), 0, 1.25, .3); add(g, box(2.3, .2, .3, .05), gold(), 0, -1.25, .3); add(g, gem(.45), neon('#7df3ff', 1.3), 0, 0, .46).scale.z = .4; },
  book: (g, c) => { add(g, box(1.0, 1.3, .3, .05), c || '#7a2f8f', 0, 0, .3); add(g, box(.9, 1.2, .2, .02), '#f7eed2', .06, 0, .32); add(g, gem(.18), gold(), 0, 0, .48); },
  candle: (g) => {
    add(g,cyl(.235,.235,.12,16),gold(),0,.28,0);
    add(g,cyl(.122,.151,.53,18),mat('#fff0cf'),0,.57,0);
    add(g,cyl(.025,.025,.09,8),'#2c2026',0,.87,0);
    add(g,sph(.1,14,10),neon('#ff9f38',2),0,1.03,0).scale.set(.84,1.85,.72);
    add(g,sph(.05,10,8),neon('#ffe0a0',2.3),0,.97,.045).scale.y=1.3;
  },
  torch: (g) => { add(g, cyl(.1, .07, 1.6, 6), '#5a3420', 0, .4, 0); add(g, cone(.26, .7, 5), neon('#ffa028', 2.4), 0, 1.5, 0); },
  phone: (g) => { add(g, box(.5, .95, .08, .04), '#15151c', 0, .1, .3); add(g, box(.43, .84, .02, 0), neon('#9fe0ff', 1.1), 0, .1, .35); },
  egg: (g, c) => { add(g, sph(.42), mat(c || '#c22638', { glow: .35 }), 0, .1, .35).scale.y = 1.3; },
  burger: (g) => { add(g, sph(.5), '#e09a44', 0, .2, .3).scale.y = .6; add(g, cyl(.52, .52, .12, 12), '#5a2f1c', 0, .06, .3); add(g, cyl(.56, .56, .06, 12), '#5fc23c', 0, .14, .3); add(g, cyl(.5, .46, .2, 12), '#e09a44', 0, -.1, .3); },
  ring: (g, c) => { const m = add(g, tor(.3, .08, 24), gold(), 0, .1, .35); add(m, gem(.14), neon(c || '#c34bff', 2), 0, .34, 0); },
  lantern: (g) => { add(g, box(.5, .7, .5, .06), neon('#ffc25a', 1.8), 0, -.6, 0); add(g, box(.62, .12, .62, .03), '#2a2430', 0, -.2, 0); add(g, box(.62, .12, .62, .03), '#2a2430', 0, -1.0, 0); },
};
export const ITEM_NAMES = Object.keys(ITEMS);
// ---------- ready-made looks. A plan can start from a role and override any field
export const ROLES = {
  hero: { skin: '#f0bd94', hair: ['messy', '#5b3420'], outfit: 'tunic', color: '#2f9a45', accent: '#6b3f22', pants: '#6b4a30', iris: '#5a3a22', voice: 'hero' },
  girl: { skin: '#f3c6a2', hair: ['pony', '#8f3b1d'], outfit: 'tunic', color: '#e0567a', accent: '#5b2c55', pants: '#4a3f63', iris: '#2f7d4a', blush: true },
  friend: { skin: '#8a5534', hair: ['afro', '#1d1412'], outfit: 'casual', color: '#f2a51e', accent: '#ffffff', pants: '#34527e', iris: '#33200f' },
  rival: { skin: '#f6cda6', hair: ['spiky', '#f4c53a'], outfit: 'uniform', color: '#f4f1e8', accent: '#f2b01e', pants: '#26222e', iris: '#2f86c9', face: 'smug' },
  professor: { skin: '#e9b48c', hair: ['short', '#17151c'], outfit: 'robe', color: '#23367f', accent: '#9fb6ff', pants: '#1a1d33', iris: '#3f86d8', moustache: '#17151c', item: ['staff', '#5cf0ff'] },
  king: { skin: '#eebd96', hair: ['short', '#efefef'], hat: ['crown', '#ff3b5c'], outfit: 'royal', color: '#f0b41c', accent: '#5a2aa8', pants: '#5a2aa8', iris: '#7a4a22', moustache: '#ffffff', face: 'smug' },
  mayor: { skin: '#eebd96', hair: ['bald', '#8a8a8a'], hat: ['tophat'], outfit: 'suit', color: '#2a2a3a', accent: '#f0b41c', pants: '#23232f', iris: '#4a3a2a', moustache: '#6a5a50', face: 'smug' },
  guard: { skin: '#e2ad86', hair: ['short', '#3b2618'], hat: ['helmet'], outfit: 'armor', color: '#aeb8cb', accent: '#c22638', pants: '#3c4257', item: ['sword'], face: 'determined' },
  knight: { skin: '#e2ad86', hair: ['spiky', '#e0402a'], outfit: 'armor', color: '#5b2a1c', accent: '#ff9a1e', pants: '#2b1a18', iris: '#e06a1a', item: ['sword', '#ff7a1a'], glow: '#ff7a1a', face: 'determined' },
  necromancer: { skin: '#1a1226', hair: ['none', '#000'], hat: ['hood', '#2b1d4a'], outfit: 'robe', color: '#2b1d4a', accent: '#b14bff', pants: '#120c1e', iris: '#d08bff', face: 'glow', item: ['staff', '#c34bff'], glow: '#9a3bff' },
  villain: { skin: '#cfa3b0', hair: ['spiky', '#1a1420'], hat: ['horns', '#5a1420'], outfit: 'armor', color: '#2a1420', accent: '#ff2a3c', pants: '#1a0f18', iris: '#ff2a3c', face: 'evil', glow: '#ff2a3c' },
  witch: { skin: '#b9d6a0', hair: ['long', '#3b1f55'], hat: ['wizard', '#2b1d4a'], outfit: 'robe', color: '#4a2a78', accent: '#8dff5a', pants: '#1a1226', iris: '#4fae2a', face: 'evil' },
  mother: { skin: '#f0bd94', hair: ['bun', '#6b3a1f'], outfit: 'dress', color: '#4f8fd8', accent: '#ffffff', pants: '#f0bd94', iris: '#4a3322' },
  father: { skin: '#e6b088', hair: ['short', '#4a2c18'], outfit: 'casual', color: '#8f3b2a', accent: '#e8d9b8', pants: '#3b4a68', iris: '#4a3322' },
  grandma: { skin: '#f0c4a4', hair: ['bun', '#f0f0f0'], outfit: 'dress', color: '#a05bb8', accent: '#f7e6ff', pants: '#f0c4a4', iris: '#5a6a7a' },
  grandpa: { skin: '#eab894', hair: ['bald', '#f0f0f0'], outfit: 'casual', color: '#6b7a4a', accent: '#efe6cc', pants: '#5a4a3a', moustache: '#ffffff', iris: '#5a6a7a' },
  teacher: { skin: '#f0bd94', hair: ['long', '#2a1a14'], outfit: 'suit', color: '#2f6b6b', accent: '#ffffff', pants: '#243a3a', iris: '#3a2a1a', item: ['book'] },
  chef: { skin: '#e9b48c', hair: ['short', '#2a1a14'], hat: ['chef'], outfit: 'apron', color: '#ffffff', accent: '#e23b3b', pants: '#33333f', moustache: '#2a1a14' },
  police: { skin: '#c98d62', hair: ['short', '#1d1412'], hat: ['cap', '#1f2f5f'], outfit: 'uniform', color: '#27408b', accent: '#f2b01e', pants: '#1a2448', face: 'determined' },
  student: { skin: '#f0bd94', hair: ['short', '#7a3b1d'], outfit: 'uniform', color: '#2a4aa0', accent: '#f2b01e', pants: '#3b4055' },
  villager: { skin: '#e6b088', hair: ['short', '#4a2c18'], outfit: 'tunic', color: '#9a7a52', accent: '#5b4030', pants: '#4f4438' },
  princess: { skin: '#f6d0b0', hair: ['long', '#f4c53a'], hat: ['crown', '#ff7ad0'], outfit: 'dress', color: '#ff8fc4', accent: '#fff0fa', pants: '#f6d0b0', iris: '#3f86d8', blush: true },
  skeleton: { skin: '#eee8d8', hair: ['none', '#000'], outfit: 'bones', color: '#eee8d8', accent: '#8dff5a', pants: '#eee8d8', iris: '#8dff5a', face: 'glow', item: ['sword'] },
  robot: { skin: '#aab6c8', hair: ['none', '#000'], outfit: 'armor', color: '#8c98ac', accent: '#3be0ff', pants: '#5a6578', iris: '#3be0ff', face: 'glow', glow: '#3be0ff' },
};
export function makePerson(look) {
  const s = { ...(ROLES[look.role] || ROLES.villager), ...look }, K = { kind: 'person', spec: s, h: 5.4, root: group(null) }, c = s.color, ac = s.accent, o = s.outfit;
  K.tilt = group(K.root, 0, 2, 0); K.trunk = group(K.tilt); K.head = group(K.trunk, 0, 2.75, 0);
  const metal = o === 'armor' || o === 'royal', cm = metal ? mat(c, { rough: .34, metal: .42 }) : mat(c, { rough: .75 }), am = s.glow ? neon(s.glow, 1.5) : ac === '#f2b01e' ? gold() : mat(ac), dark = mat(shadeHex(c, .72));
  if (o === 'bones') { add(K.trunk, box(.4, 2, .4, .1), c, 0, 1, 0); for (let i = 0; i < 4; i++) add(K.trunk, box(1.8 - i * .2, .2, .8, .08), c, 0, 1.75 - i * .4, 0); add(K.trunk, box(1.3, .4, .7, .1), c, 0, .15, 0); }
  else add(K.trunk, box(2, 2, 1, .1), cm, 0, 1, 0);
  if (o === 'tunic') { add(K.trunk, box(2.1, .3, 1.1, .05), ac, 0, .32, 0); add(K.trunk, box(.44, .36, .12, .04), gold(), 0, .32, .55); add(K.trunk, box(.26, 2.5, 1.08, .04), ac, 0, 1.12, 0, 0, 0, 42); add(K.trunk, box(2.14, .5, 1.12, .08), cm, 0, -.08, 0); add(K.trunk, box(.7, .16, 1.06, .04), '#efe0c0', 0, 1.95, 0); }
  if (o === 'robe') { add(K.trunk, box(.5, 2, .1, .03), '#5b6684', 0, 1, .49); for (const x of [-1, 1]) add(K.trunk, box(.14, 2, .12, .03), am, x * .34, 1, .5); add(K.trunk, box(2.12, .26, 1.12, .05), dark, 0, .3, 0); add(K.trunk, gem(.2), neon(s.item?.[1] || '#5cf0ff', 1.4), 0, 1.6, .58); for (const x of [-1, 1]) add(K.trunk, box(.5, .5, .9, .08), dark, x * .78, 2.02, -.05, 0, 0, x * -14); }
  if (o === 'armor') { add(K.trunk, box(2.12, 1.1, 1.16, .12), cm, 0, 1.45, 0); add(K.trunk, box(1.5, .1, 1.2, .03), am, 0, .92, 0); add(K.trunk, gem(.3), am, 0, 1.5, .58).scale.z = .5; for (const x of [-1, 1]) add(K.trunk, box(.09, 1.0, .1, .02), am, x * .55, 1.45, .58, 0, 0, x * 16); add(K.trunk, box(2.1, .3, 1.12, .05), dark, 0, .2, 0); }
  if (o === 'royal') { add(K.trunk, box(.1, 1.7, .1, .02), '#c8860c', 0, 1.05, .52); add(K.trunk, sph(.24), neon('#ffb0c8', 1.1), 0, 1.35, .5); add(K.trunk, box(2.1, .26, 1.1, .05), ac, 0, .1, 0); for (const x of [-1, 1]) add(K.trunk, sph(.2), gold(), x * .72, 1.78, .5); }
  if (o === 'uniform') { add(K.trunk, box(.62, 1.9, .08, .02), '#f7f2e6', 0, 1.02, .49); for (const x of [-1, 1]) { add(K.trunk, box(.1, 1.98, .12, .03), am, x * .36, 1, .5); for (let i = 0; i < 3; i++) add(K.trunk, sph(.08, 8, 6), gold(), x * .62, .6 + i * .45, .52); add(K.trunk, box(.62, .16, 1.06, .04), am, x * .9, 2.0, 0); } add(K.trunk, box(2.06, .14, 1.06, .04), am, 0, .06, 0); }
  if (o === 'suit') { add(K.trunk, box(.6, 1.4, .08, .02), '#ffffff', 0, 1.3, .49); add(K.trunk, box(.2, 1.2, .1, .02), '#c22638', 0, 1.25, .52); for (const x of [-1, 1]) add(K.trunk, box(.3, 1.4, .12, .03), dark, x * .4, 1.3, .5, 0, 0, x * 8); add(K.trunk, sph(.12, 8, 6), am, .7, 1.5, .5); }
  if (o === 'casual') { add(K.trunk, box(2.04, .34, 1.04, .05), ac, 0, 1.12, 0); add(K.trunk, box(2.06, .2, 1.06, .05), dark, 0, .1, 0); }
  if (o === 'apron') { add(K.trunk, box(1.4, 1.7, .1, .04), ac, 0, .8, .52); add(K.trunk, box(2.06, .14, 1.06, .03), ac, 0, .7, 0); }
  if (o === 'dress') { add(K.trunk, box(2.08, .22, 1.08, .05), ac, 0, .3, 0); add(K.trunk, box(.9, .2, 1.05, .05), ac, 0, 1.95, 0); }
  if (['dress', 'robe'].includes(o)) { K.skirt = group(K.tilt); add(K.skirt, once('skirt', () => { const g = new THREE.CylinderGeometry(1.32, 1.75, 1.7, 4, 1, true); g.rotateY(Math.PI / 4); g.scale(1, 1, .72); return g.toNonIndexed(); }), mat(c, { rough: .75, double: true }), 0, -.8, 0); }
  if (s.cape || o === 'royal') { K.cape = group(K.trunk, 0, 2, -.6); add(K.cape, box(1.9, 3.4, .1, .04), s.cape || ac, 0, -1.7, 0); }
  add(K.head, box(1.5, 1.42, 1.4, .2), s.skin, 0, 0, 0);
  K.faceO = { iris: s.iris, brow: s.brow || (s.hair?.[0] === 'none' ? '#1a1020' : shadeHex(s.hair?.[1] || '#3b2618', .8)), moustache: s.moustache, blush: s.blush, scar: s.scar };
  const fgeo = once('facegeo', () => new THREE.PlaneGeometry(1.36, 1.275)); K.faceM = new THREE.MeshStandardMaterial({ map: face(s.face || 'neutral', K.faceO), transparent: true, roughness: .6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false });
  if ((s.face || '') === 'glow') { K.faceM.emissive = new THREE.Color('#fff'); K.faceM.emissiveMap = K.faceM.map; K.faceM.emissiveIntensity = 1.6; }
  const fm = new THREE.Mesh(fgeo, K.faceM); fm.position.set(0, -.02, s.hat?.[0] === 'hood' ? .745 : .712); fm.receiveShadow = true; K.head.add(fm);
  (HAIR[s.hair?.[0]] || HAIR.short)(K.head, mat(s.hair?.[1] || '#3b2618', { rough: .8 })); if (s.hat) (HATS[s.hat[0]] || (() => {}))(K.head, s.hat[1]);
  for (const [S, x] of [['L', -1], ['R', 1]]) {
    const a = (K['arm' + S] = group(K.trunk, x * 1.5, 1.75, 0)), bone = o === 'bones';
    add(a, box(bone ? .4 : .96, 1.2, bone ? .4 : .98, .1), bone ? c : cm, 0, -.3, 0); add(a, box(bone ? .36 : .9, .86, bone ? .36 : .92, .12), s.skin, 0, -1.3, 0);
    if (metal) { add(a, box(1.2, .6, 1.2, .12), cm, x * .06, .16, 0); add(a, box(1.24, .1, 1.24, .03), am, x * .06, -.12, 0); add(a, box(1.06, .5, 1.08, .08), cm, 0, -1.05, 0); }
    if (['uniform', 'robe'].includes(o)) add(a, box(1.02, .16, 1.04, .04), am, 0, -.84, 0);
    const l = (K['leg' + S] = group(K.tilt, x * .5, 0, 0)); add(l, box(bone ? .4 : .97, 1.62, bone ? .4 : .98, .08), s.pants, 0, -.8, 0); add(l, box(1.02, .46, 1.14, .1), bone ? c : s.shoes || (metal ? cm : mat('#3a2417')), 0, -1.76, .04);
    if (metal) add(l, box(1.08, .4, 1.1, .08), cm, 0, -.75, .02);
  }
  if (s.badge !== undefined) {
    const map = paint(256,112,c => {
      c.fillStyle='#d59b4a'; c.fillRect(0,0,256,112);
      c.fillStyle='#101827'; c.fillRect(7,7,242,98);
      c.fillStyle='#fff1c2'; c.font='bold 70px sans-serif'; c.textAlign='center';
      c.fillText(String(s.badge),128,80,224);
    });
    add(K.trunk,new THREE.PlaneGeometry(.72,.32),new THREE.MeshBasicMaterial({map}),0,1.33,.625);
  }
  K.hand = group(K.armR, 0, -1.55, 0); K.items = {}; if (s.item) K.item = s.item;
  return K;
}
export function hold(K, item) {   // item: ['sword', '#color'] | null
  for (const k in K.items) K.items[k].visible = false; if (!item) return; const key = item.join();
  if (!K.items[key]) { const g = group(K.hand); g.rotation.x = item[0] === 'staff' ? 0 : ['sword', 'torch', 'candle'].includes(item[0]) ? 75 * D : 0; if (['shield', 'book', 'phone', 'egg', 'burger', 'ring'].includes(item[0])) g.rotation.x = 70 * D; (ITEMS[item[0]] || (() => {}))(g, item[1]); K.items[key] = g; } K.items[key].visible = true;
}
// ---------- acting. limbs: [swing forward, out to the side]. Returns a pose for time t (a = seconds since the shot began)
const P0 = { armL: [0, 3], armR: [0, 3], legL: [0, 0], legR: [0, 0], lean: 0, twist: 0, roll: 0, head: [0, 0, 0], y: 0, pitch: 0, face: null };
const mix = (a, b, k) => { a = { ...P0, ...a }; b = { ...P0, ...b }; const o = {}; for (const q in P0) o[q] = Array.isArray(a[q]) ? a[q].map((v, i) => lerp(v, b[q][i], k)) : typeof a[q] === 'number' ? lerp(a[q], b[q], k) : k < .5 ? a[q] : b[q]; return o; };
const stride = (p, amp) => { const s = Math.sin(p); return { legL: [amp * s, 0], legR: [-amp * s, 0], armL: [-amp * 1.1 * s, 4], armR: [amp * 1.1 * s, 4], y: Math.abs(Math.cos(p)) * .12, twist: 6 * s }; };
export const ACTIONS = {
  idle: (t, a, s) => ({ armL: [3 * Math.sin(t * 2 + s), 4], armR: [-3 * Math.sin(t * 2 + s), 4], lean: Math.sin(t * 2 + s), head: [2 * noise1(t, s), 7 * noise1(t * .7, s), 0], y: .03 * Math.sin(t * 3 + s) }),
  talk: (t, a, s) => { const b = noise1(t * 2.4, s); return { armL: [18 + 14 * b, 8], armR: [46 + 26 * noise1(t * 2.7, s + 3), 10], lean: 3 + 2 * b, head: [4 * b, 6 * noise1(t * 1.3, s), 3 * b], talk: 1 }; },
  walk: (t, a, s) => ({ ...stride(t * 8 + s, 34), lean: 4 }), run: (t, a, s) => ({ ...stride(t * 14 + s, 62), lean: 14, y: Math.abs(Math.sin(t * 14 + s)) * .35 }),
  cheer: (t, a, s) => { const b = Math.sin(t * 11 + s); return { armL: [168 + 10 * b, 14 + 8 * b], armR: [168 - 10 * b, 14 + 8 * b], y: Math.max(0, b) * .5, head: [-8, 0, 4 * b], face: 'happy' }; },
  laugh: (t, a, s) => { const b = Math.sin(t * 15 + s); return { armL: [38, -8], armR: [38 + 4 * b, -8], lean: -8 + 7 * b, head: [-10 + 7 * b, 0, 3 * b], y: .06 * b, face: 'laugh' }; },
  point: (t, a, s) => ({ armR: [92 * back(a / .3) + 2 * Math.sin(t * 5), 2], armL: [-12, 8], twist: -10, lean: 5, head: [0, 4, 0], face: 'yell' }),
  scared: (t, a, s) => { const b = Math.sin(t * 30 + s); return { armL: [62, 12 + b], armR: [62, 12 - b], lean: -12, twist: 2 * b, head: [4, 3 * b, 0], legL: [14, 0], legR: [-8, 0], face: 'scared' }; },
  shock: (t, a, s) => { const k = back(a / .28); return { armL: [30 * k, 46 * k], armR: [30 * k, 46 * k], lean: -12 * k, head: [-6 * k, 0, 0], legR: [-14 * k, 0], y: .5 * Math.sin(Math.PI * clamp(a / .28)), face: 'shock' }; },
  raise: (t, a) => ({ armR: [172 * back(a / .4), 8], armL: [-10, 12], lean: -5, head: [-12, 0, 0], face: 'determined' }),
  cast: (t, a) => { const k = back(a / .35), b = Math.sin(t * 24); return { armL: [90 * k + b, 6], armR: [90 * k - b, 6], lean: 8 * k, legL: [22 * k, 0], legR: [-24 * k, 0], face: 'determined' }; },
  attack: (t, a) => { const c = (a % .95) / .95, k = c < .35 ? smooth(0, .35, c) * 165 : lerp(165, 28, easeOut((c - .35) / .2)); return { armR: [k, 6], armL: [-24, 14], twist: c < .35 ? 16 : -20, lean: c < .35 ? -6 : 18, legL: [26, 0], legR: [-26, 0], face: 'yell' }; },
  block: (t, a) => ({ armR: [84, -14], armL: [70, -22], lean: 6, legL: [22, 0], legR: [-22, 0], head: [6, 0, 0], face: 'determined' }),
  kneel: (t, a) => { const k = smooth(0, .5, a); return { legL: [84 * k, 0], legR: [-4, 0], y: -.95 * k, lean: 16 * k, armR: [52 * k, 0], armL: [30 * k, 8], head: [10 * k, 0, 0] }; },
  reach: (t, a) => ({ armR: [84 * smooth(0, .8, a) + 2 * Math.sin(t * 4), 0], armL: [6, 6], lean: 6 * smooth(0, .8, a), legL: [14, 0], legR: [-10, 0], head: [2, 0, 0] }),
  fall: (t, a) => { const k = easeOut(a / .55); return { pitch: -88 * k, y: .5 * k + 1.6 * Math.sin(Math.PI * clamp(a / .55)), armL: [150 * k, 30], armR: [120 * k, 40], legL: [30 * (1 - k), 8], legR: [-10, 8], face: 'dead' }; },
  sleep: () => ({ pitch: -90, y: .5, face: 'closed' }),
  sit: (t, a, s) => ({ legL: [88, 4], legR: [88, 4], y: -1.05, armL: [34, 2], armR: [34, 2], head: [2, 5 * noise1(t * .7, s), 0] }),
  cross: (t, a, s) => ({ armL: [70, -38], armR: [62, -38], lean: -5, head: [-4, 5 * noise1(t * .6, s), 0], face: 'smug' }),
  think: (t, a, s) => ({ armR: [118, -26], armL: [44, -30], head: [6, 8, 8], lean: 2 }),
  sad: (t, a, s) => ({ armL: [6, 2], armR: [6, 2], lean: 7, head: [12 + 2 * Math.sin(t * 2), 0, 0], face: 'sad' }),
  jump: (t, a) => { const k = clamp(a / .8), y = 4 * k * (1 - k) * 3.4; return { y, armL: [150, 20], armR: [150, 20], legL: [30, 4], legR: [-26, 4], face: 'yell' }; },
  wave: (t, a) => ({ armR: [165, 14 + 18 * Math.sin(t * 11)], armL: [0, 5], head: [0, 0, 4], face: 'happy' }),
  float: (t, a, s) => ({ y: 2.2 * smooth(0, 1, a) + .3 * Math.sin(t * 2.2 + s), armL: [20, 42], armR: [20, 42], legL: [6, 3], legR: [-12, 3], head: [-10, 0, 0], face: 'determined' }),
  power: (t, a) => { const b = Math.sin(t * 40); return { armL: [-12, 34 + b], armR: [-12, 34 - b], lean: -10, head: [-20, 0, 0], legL: [0, 12], legR: [0, 12], y: .05 * b, face: 'yell' }; },
  brace_clapper: () => ({armR:[91,3],armL:[25,9],lean:2,face:'determined'}),
  break_stone: (t,a) => ({armR:[54 + 59 * Math.sin(Math.PI*clamp(a/.52)),3],armL:[30,9],lean:6,face:'determined'}),
  hold: (t, a, s) => ({ armR: [74 + 2 * Math.sin(t * 2), -6], armL: [66, -10], head: [12, 0, 0], lean: 2 }),
  sneak: (t, a, s) => ({ ...stride(t * 5 + s, 22), lean: 22, head: [-14, 14 * Math.sin(t * 1.6), 0] }),
};
export const ACTION_NAMES = Object.keys(ACTIONS);
export function posePerson(K, act, { t, a, x = 0, y = 0, z = 0, yaw = 0, face: f, scale = 1, headYaw = 0, item }) {
  const s = (hash(K.id || 'x') % 100) / 16, fn = ACTIONS[act] || ACTIONS.idle; let p = { ...P0, ...fn(t, a, s) }; const talk = p.talk;
  if (a < .22 && !['shock', 'fall', 'sleep', 'walk', 'run', 'sit'].includes(act)) p = mix(ACTIONS.idle(t, a, s), p, back(a / .22));
  K.root.position.set(x, y + p.y * scale, z); K.root.rotation.set(0, yaw * D, 0); K.root.scale.setScalar(scale);
  K.tilt.rotation.x = p.pitch * D; K.tilt.position.y = lerp(2, .1, clamp(Math.abs(p.pitch) / 90)); K.trunk.rotation.set(p.lean * D, p.twist * D, p.roll * D);
  for (const [S, q] of [['L', -1], ['R', 1]]) { K['arm' + S].rotation.set(-p['arm' + S][0] * D, 0, q * p['arm' + S][1] * D); K['leg' + S].rotation.set(-p['leg' + S][0] * D, 0, q * p['leg' + S][1] * D); }
  K.head.rotation.set(p.head[0] * D, (p.head[1] + clamp(headYaw, -55, 55)) * D, p.head[2] * D, 'YXZ');
  if (K.cape) K.cape.rotation.x = (8 + 5 * Math.sin(t * 3 + s) + (act === 'run' ? 45 : act === 'walk' ? 18 : 0)) * D; if (K.skirt) K.skirt.rotation.x = p.lean * .4 * D;
  let name = f || (K.spec.face === 'glow' ? 'glow' : p.face) || K.spec.face || 'neutral'; const blink = (t + s) % 3.1 < .12 && !['closed', 'happy', 'laugh', 'glow', 'dead'].includes(name);
  const mouth = talk && name !== 'glow' ? [0, 1, 2, 1][Math.floor(t * 11 + s) % 4] : 0; K.faceM.map = blink ? face('closed', K.faceO) : face(name, K.faceO, mouth); if (K.faceM.emissiveMap) K.faceM.emissiveMap = K.faceM.map;
  hold(K, item === undefined ? K.item : item);
}
// ---------- crowds: hundreds of people in a handful of draw calls
const STY = { town: ['#b5523b', '#3f78b5', '#c89b3c', '#5b8a4a', '#8a5aa0', '#d9cdb4', '#4a5a78'], academy: ['#24409a', '#2a4aa8', '#1f3888'], royal: ['#c22638', '#5a2aa8', '#f0b41c'], school: ['#e25b45', '#3f9ad8', '#f2b83a', '#62b45a', '#a96bd0'], undead: ['#e8e2d2'] };
export function makeCrowd(spots, style = 'town', seed = 1) {
  const r = rng(seed), n = spots.length, root = group(null), cols = STY[style] || STY.town, skins = style === 'undead' ? ['#e8e2d2'] : ['#f0bd94', '#e2ad86', '#8a5534', '#c98d62', '#f6d0b0', '#6b3f26'], hairs = ['#3b2618', '#17131a', '#a8471f', '#e9e6e0', '#d9a83a', '#6b3a1f'];
  const white = once('white', () => new THREE.MeshStandardMaterial({ roughness: .75 })), inst = (g, m = white) => { const o = new THREE.InstancedMesh(g, m, n); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; root.add(o); return o; };
  const parts = { torso: inst(box(2, 2, 1, .1)), trim: inst(box(.56, 2.02, 1.04, .03)), head: inst(box(1.5, 1.42, 1.4, .2)), hair: inst(box(1.62, .62, 1.58, .16)), back: inst(box(1.6, .9, .4, .1)), aL: inst(box(.96, 1.2, .98, .1)), aR: inst(box(.96, 1.2, .98, .1)), hL: inst(box(.9, .86, .92, .1)), hR: inst(box(.9, .86, .92, .1)), lL: inst(box(.97, 2, .98, .08)), lR: inst(box(.97, 2, .98, .08)) };
  const expressions = ['smile', 'neutral', 'happy', 'laugh', 'scared', 'shock', 'closed', 'evil', 'yell'];
  const faces = Object.fromEntries(expressions.map(expression => {
    const material = new THREE.MeshStandardMaterial({
      map: face(expression), transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    const batch = inst(once('facegeo', () => new THREE.PlaneGeometry(1.36, 1.275)), material);
    batch.castShadow = false;
    return [expression, batch];
  }));
  const who = spots.map((p) => ({ p, s: r() * 40, k: .92 + r() * .16, st: r() })), C = new THREE.Color(); const pick = (a) => a[Math.floor(r() * a.length)];
  who.forEach((_, i) => { const c = pick(cols), sk = pick(skins), h = style === 'undead' ? sk : pick(hairs); const set = (m, v) => m.setColorAt(i, C.set(v)); set(parts.torso, c); set(parts.aL, c); set(parts.aR, c); set(parts.trim, style === 'academy' ? '#efe6d0' : shadeHex(c, 1.25)); set(parts.head, sk); set(parts.hL, sk); set(parts.hR, sk); set(parts.hair, h); set(parts.back, h); const pc = style === 'undead' ? sk : pick(['#3b4055', '#4f4438', '#2b2f42', '#6b4a30']); set(parts.lL, pc); set(parts.lR, pc); });
  const M = new THREE.Matrix4(), B = new THREE.Matrix4(), T = new THREE.Matrix4(), E = new THREE.Euler(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S1 = new THREE.Vector3();
  const loc = (x, y, z, rx = 0, rz = 0, py = 0, sc = 1) => { T.makeRotationFromEuler(E.set(rx, 0, rz)); T.setPosition(x, y, z); if (py) T.multiply(M.makeTranslation(0, py, 0)); return T; };
  function pose(state, t, look) {
    const counts = Object.fromEntries(expressions.map(expression => [expression, 0]));
    const base = {cheer:'happy', laugh:'laugh', scared:'scared', shock:'shock', bow:'closed',
      angry:'yell', run:'scared', idle:style==='undead'?'evil':'smile'}[state] || 'neutral';
    who.forEach((w, i) => {
      const [x, y, z, yaw] = w.p, s = w.s, b = Math.sin(t * (state === 'cheer' ? 9 : state === 'laugh' ? 14 : 2.2) * w.k + s); let up = 0, aL = 3 * b, aR = -3 * b, lean = 0, out = 4, yw = yaw;
      if (state === 'cheer') { up = Math.max(0, b) * .55; aL = 160 + 14 * b; aR = w.st > .4 ? 160 - 14 * b : 20; out = 12; } if (state === 'laugh') { lean = -6 + 7 * b; aL = 34; aR = w.st > .5 ? 95 : 34; }
      if (state === 'scared') { aL = aR = 70 + 3 * Math.sin(t * 28 + s); lean = -10; } if (state === 'shock') { aL = aR = w.st > .5 ? 130 : 30; out = 24; lean = -8; } if (state === 'angry') { aR = 150 + 20 * b; lean = 6; } if (state === 'bow') { lean = 34; aL = aR = 20; } if (state === 'run') { aL = 60 * Math.sin(t * 13 + s); aR = -aL; lean = 12; up = Math.abs(Math.sin(t * 13 + s)) * .3; yw += 180; }
      if (look && state !== 'run') yw = Math.atan2(look[0] - x, look[1] - z) / D;
      yw += 6 * Math.sin(t * 1.1 + s);
      B.compose(V.set(x, y + up, z), Q.setFromEuler(E.set(0, yw * D, 0)), S1.setScalar(w.k)); const L = lean * D, cl = Math.cos(L), sl = Math.sin(L), put = (m, q) => m.setMatrixAt(i, M.multiplyMatrices(B, q).clone());
      const at = (px, py, pz) => [px, 2 + py * cl - pz * sl, py * sl + pz * cl], tr = (m, px, py, pz, rx = L, rz = 0, down = 0) => { const q = at(px, py, pz); const A = new THREE.Matrix4().makeRotationFromEuler(E.set(rx, 0, rz)); A.setPosition(...q); if (down) A.multiply(new THREE.Matrix4().makeTranslation(0, down, 0)); put(m, A); };
      tr(parts.torso, 0, 1, 0); tr(parts.trim, 0, 1, 0); tr(parts.head, 0, 2.75, 0); tr(parts.hair, 0, 3.28, -.04); tr(parts.back, 0, 2.95, -.62);
      const blink = (t + s) % 3.2 < .10;
      const expression = blink ? 'closed' : state === 'shock' && w.st < .42 ? 'scared'
        : state === 'idle' && w.st < .36 ? 'neutral' : base;
      const headFront = at(0, 2.73, .712);
      faces[expression].setMatrixAt(counts[expression]++, M.multiplyMatrices(B, loc(...headFront,L)));
      for (const [k, q, ang] of [['L', -1, aL], ['R', 1, aR]]) { tr(parts['a' + k], q * 1.5, 1.75, 0, L - ang * D, q * out * D, -.3); tr(parts['h' + k], q * 1.5, 1.75, 0, L - ang * D, q * out * D, -1.3); }
      const lg = state === 'run' ? 50 * Math.sin(t * 13 + s) : 0; for (const [k, q] of [['L', -1], ['R', 1]]) { const A = new THREE.Matrix4().makeRotationX(q * lg * D); A.setPosition(q * .5, 2, 0); A.multiply(new THREE.Matrix4().makeTranslation(0, -1, 0)); put(parts['l' + k], A); }
    });
    for (const expression of expressions) faces[expression].count = counts[expression];
    root.traverse((o) => { if (o.isInstancedMesh) o.instanceMatrix.needsUpdate = true; });
  }
  return { root, pose, n };
}
