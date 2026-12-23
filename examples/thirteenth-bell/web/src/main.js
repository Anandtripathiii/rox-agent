import { E } from './engine.js';
import { build } from './shots.js';
window.ready = (async () => {
  await document.fonts.load('800 58px Cap'); build();
  const r = await fetch('../audio/vo.words.json').catch(() => null);
  E.setWords(r?.ok ? await r.json() : 'Every flame bowed to mine. Even his. So I walked away.'.split(' ').map((w, i) => ({ w, s: i * 0.5, e: i * 0.5 + 0.45 })));
})();
window.renderAt = t => E.render(t); window.checkAll = () => E.check(); window.duration = () => E.DURATION; window.shotTimes = () => E.shots.map(s => [s.start, s.end]);
