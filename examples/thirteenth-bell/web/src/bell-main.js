
import { E } from './engine.js';
import { buildBell } from './bell.js';

window.ready = (async () => {
  const base = '/out/thirteenth-bell';
  const get = async name => {
    const response = await fetch(base + '/' + name);
    if (!response.ok) throw new Error('Missing ' + name);
    return response.json();
  };
  const [plan, words, meta] = await Promise.all([
    get('shot-plan.json'), get('audio/words.json'), get('voice-meta.json'), document.fonts.load('800 58px Cap')
  ]);
  window.timeline = buildBell(plan,words,meta.seconds);
  const scriptWords = plan.flatMap(shot => shot.say.split(/\s+/)); E.setWords(words.map(({start,end},i) => ({w:scriptWords[i],s:start,e:end})));
})();
window.renderAt = t => E.render(t);
window.checkAll = () => E.check();
window.duration = () => E.DURATION;
window.shotTimes = () => E.shots.map(s => [s.start,s.end]);
