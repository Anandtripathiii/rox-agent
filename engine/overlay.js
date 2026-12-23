// overlay.js - everything flat: captions, game panels, stickers, end card.
import { W, H, TAU, back, clamp, easeOut, lerp, rng, smooth } from './core.js';
const clean = (w) => w.replace(/[“”"()\[\]]/g, '').replace(/[.,;:!?…]+$/g, '').replace(/^[-–—]+|[-–—]+$/g, '');
function drawPhraseCaption(g, words, index, t, st) {
  const start = index - words[index].phrase_offset;
  const phrase = words.slice(start, start + words[index].phrase_size);
  const text = phrase.map(({w}) => st.upper ? w.toUpperCase() : w.toLowerCase());
  const font = st.font || "700 Fredoka";
  const [weight, family] = font.split(" ");
  let size = st.font ? st.size : Math.min(st.size, 72);
  g.save();
  g.font = `${weight} ${size}px ${family}`;
  size *= Math.min(1, 810 / g.measureText(text.join(' ')).width);
  g.font = `${weight} ${size}px ${family}`;
  g.textAlign = 'left';
  g.textBaseline = 'middle';
  g.lineJoin = 'round';
  g.lineWidth = size * (st.font ? .155 : .20);
  g.strokeStyle = '#0c0a10';
  const y = H * st.y;
  const space = g.measureText(' ').width;
  let x = (W - g.measureText(text.join(' ')).width) / 2;
  for (const [i, token] of text.entries()) {
    g.strokeText(token, x, y);
    g.fillStyle = phrase[i].hi && t >= phrase[i].s - .03 ? st.highlight : '#ffffff';
    g.fillText(token, x, y);
    x += g.measureText(token).width + space;
  }
  g.restore();
}

export function drawCaption(g, words, t, st, shot) {
  const i = words.findIndex((w, k) => (w.shot === undefined || w.shot === shot) && t >= w.s - .03 && t < (k + 1 < words.length ? Math.min(words[k + 1].s - .03, w.e + .35) : w.e + .35)); if (i < 0) return;
  if (st.mode === 'phrase' && words[i].phrase_size) {
    drawPhraseCaption(g, words, i, t, st);
    return;
  }
  const w = words[i], s = clean(w.w); if (!s) return; const a = t - (w.s - .03), k = .72 + .28 * back(clamp(a / .1)), txt = st.upper ? s.toUpperCase() : s.toLowerCase();
  let z = st.size; g.save(); g.font = `700 ${z}px Fredoka`; const m = g.measureText(txt).width; if (m > 900) z *= 900 / m; g.font = `700 ${z}px Fredoka`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, st.y * H); g.scale(k, k); g.lineJoin = 'round';
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowOffsetY = 7; g.shadowBlur = 8; g.strokeStyle = '#0c0a10'; g.lineWidth = z * .24; g.strokeText(txt, 0, 0); g.shadowColor = 'transparent'; g.fillStyle = w.hi ? st.highlight : '#ffffff'; g.fillText(txt, 0, 0); g.restore();
}
const COL = { cyan: '#54e4ff', red: '#ff4a5c', green: '#5dffa0', gold: '#ffc93b', purple: '#b56bff', white: '#ffffff', orange: '#ff9a3b', pink: '#ff7ac8' };
export function drawSticker(g, s, a, d) {   // !, ???, ZZZ, lines, or any short text
  if (a < 0 || a > d) return; const k = back(clamp(a / .16)) * smooth(d, d - .1, a), x = (s.x ?? .5) * W, y = (s.y ?? .2) * H; g.save();
  if (s.text === 'lines') { const r = rng(Math.floor(a * 14)); g.translate(W / 2, H * .42); g.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 44; i++) { const an = i / 44 * TAU + r() * .1, q = 560 + r() * 260, w = .006 + r() * .012; g.beginPath(); g.moveTo(Math.cos(an) * q, Math.sin(an) * q * 1.35); g.lineTo(Math.cos(an - w) * 1500, Math.sin(an - w) * 1900); g.lineTo(Math.cos(an + w) * 1500, Math.sin(an + w) * 1900); g.fill(); } g.restore(); return; }
  g.translate(x, y); g.rotate((s.tilt ?? -7) * Math.PI / 180 + Math.sin(a * 18) * .03); g.scale(k, k); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; let z = s.size || (s.text.length < 4 ? 210 : 110); g.font = `700 ${z}px Fredoka`; const m = g.measureText(s.text).width; if (m > 860) { z *= 860 / m; g.font = `700 ${z}px Fredoka`; } g.lineWidth = z * .26; g.strokeStyle = '#120d18'; g.strokeText(s.text, 0, 0); g.fillStyle = COL[s.color] || s.color || COL.gold; g.fillText(s.text, 0, 0); g.restore();
}
export function drawEnd(g, e, a) {
  g.save(); g.globalAlpha = clamp(a / .08); g.fillStyle = '#050409'; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; const L = e.lines || ['FOLLOW', 'FOR', 'PART 2'], n = L.length; let y = H * .46 - (n - 1) * 80;
  L.forEach((s, i) => { const k = back(clamp((a - .06 - i * .09) / .22)), last = i === n - 1, small = s.length <= 3 && !last; let z = small ? 92 : last ? 176 : 150; g.font = `700 ${z}px Fredoka`; const m = g.measureText(s).width; if (m > 920) { z *= 920 / m; g.font = `700 ${z}px Fredoka`; } g.save(); g.translate(W / 2, y); g.scale(k, Math.max(k, .001)); g.shadowColor = last ? '#ffc93b' : '#fff'; g.shadowBlur = last ? 40 : 14; g.fillStyle = last ? '#ffcf3b' : '#fff'; g.fillText(s, 0, 0); g.restore(); y += small ? 130 : 165; });
  if (e.question) { g.globalAlpha = clamp((a - .5) / .2); g.font = '600 56px Fredoka'; g.fillStyle = '#cfc8e8'; const w = e.question.split(' '); let l = '', yy = y + 60; for (const q of w) { if (g.measureText(l + q).width > 860) { g.fillText(l.trim(), W / 2, yy); l = ''; yy += 70; } l += q + ' '; } g.fillText(l.trim(), W / 2, yy); } g.restore();
}
