"""Mix original synthesized music and sound effects with optional production audio.
Put your own files in sounds/<name>.wav (roar.wav, boom.wav ...) to replace any effect, and use '# music file: music/mysong.mp3' for your own music."""
import wave
import numpy as np
from .common import ROOT, SR, run
R = np.random.default_rng(7); PI2 = 2 * np.pi
T = lambda d: np.arange(int(d * SR)) / SR
def filt(x, lo=None, hi=None):
    n = len(x); X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR)
    if lo: X *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1e-3)) ** 6)
    if hi: X *= 1 / np.sqrt(1 + (f / hi) ** 6)
    return np.fft.irfft(X, n)
noise = lambda n: R.standard_normal(n)
def env(n, a, d, p=1.0): t = np.arange(n) / SR; return np.clip(t / max(a, 1e-4), 0, 1) * np.exp(-np.maximum(0, t - a) / d) ** p
def sweep(f0, f1, d, k=1.0): t = T(d); f = f1 + (f0 - f1) * np.exp(-t * k * 5 / d); return np.sin(PI2 * np.cumsum(f) / SR)
def smooth(x, w):
    """running average (same result as a convolution, thousands of times faster)"""
    h = w // 2; c = np.cumsum(np.concatenate([[0.0], np.pad(x, (h, w - h), 'edge')])); return (c[w:] - c[:-w])[:len(x)] / w
nz = lambda x: x / (np.max(np.abs(x)) + 1e-9)
def verb(x, s=1.2, w=.3): k = int(s * SR); ir = noise(k) * np.exp(-np.arange(k) / SR / (s * .22)); n = len(x) + k; y = np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(ir, n), n); return np.concatenate([x, np.zeros(k)]) + nz(y) * w * np.max(np.abs(x))
def whoosh(d=.42): n = int(d * SR); x = noise(n); b = [filt(x, 250, 900), filt(x, 700, 2600), filt(x, 1800, 7000)]; t = np.linspace(0, 1, n); return nz(sum(q * np.exp(-((t - c) / .2) ** 2) for q, c in zip(b, (.3, .5, .66))))
def boom(d=1.6): x = sweep(150, 34, d, 2) * env(int(d * SR), .002, .4); y = filt(noise(len(x)), 40, 1400) * env(len(x), .001, .13); return nz(np.tanh(2.2 * (x + .7 * y)))
def explosion(): x = boom(2.0); y = filt(noise(len(x)), 60, 3200) * env(len(x), .003, .42); return nz(np.tanh(1.8 * (x + 1.0 * y)))
def shimmer(d=1.3): t = T(d); return nz(verb(sum(np.sin(PI2 * f * t + k) * env(len(t), .02 + k * .05, .32) * np.roll(np.ones(len(t)), 0) for k, f in enumerate([1046, 1318, 1568, 2093, 2637, 3136])), 1.2, .35))
def ui(): t = T(.16); return nz(np.concatenate([np.sin(PI2 * 880 * t) * env(len(t), .003, .05), np.sin(PI2 * 1318 * t) * env(len(t), .003, .08)]))
def pop(): return nz(sweep(320, 1100, .12, .6) * env(int(.12 * SR), .003, .05))
def roar(d=1.7):
    t = T(d); n = len(t); f = 74 * (1 + .25 * np.sin(np.pi * t / d)) * (1 + .05 * filt(noise(n), None, 30) * 30); ph = np.cumsum(f) / SR; x = sum(((ph * m) % 1 - .5) * a for m, a in ((1, 1), (.5, .9), (1.51, .5))); x = x * (1 + .8 * np.sin(PI2 * 27 * t)) + .9 * filt(noise(n), 200, 2400)
    y = filt(x, 260, 720) * 1.3 + filt(x, 900, 1700) * .8 + filt(x, 40, 170); e = np.clip(t / .12, 0, 1) * np.clip((d - t) / .6, 0, 1); return nz(verb(np.tanh(2.6 * nz(y)) * e, 1.0, .25))
def thunder(): d = 2.2; n = int(d * SR); x = filt(noise(n), 30, 500) * env(n, .01, .7); c = filt(noise(n), 1500, 9000) * env(n, .001, .05); return nz(np.tanh(2 * nz(x)) + .8 * nz(c))
def rumble(d=2.0): n = int(d * SR); x = filt(noise(n), 22, 130) * np.sin(np.pi * np.arange(n) / n) ** .5; k = np.zeros(n); [k.__setitem__(slice(i, min(n, i + 900)), k[i:min(n, i + 900)] + noise(min(n, i + 900) - i) * np.exp(-np.arange(min(n, i + 900) - i) / 180)) for i in R.integers(0, n - 10, 40)]; return nz(nz(x) + .4 * filt(k, 300, 3000))
def fire(d=2.2): n = int(d * SR); x = filt(noise(n), 90, 700) * (.7 + .3 * np.sin(PI2 * 5 * T(d)[:n])); k = np.zeros(n); k[R.integers(0, n, 150)] = R.uniform(.3, 1, 150); y = filt(np.convolve(k, np.exp(-np.arange(400) / 40) * noise(400), 'same'), 1000, 8000); return nz((nz(x) + .8 * nz(y)) * np.clip(np.arange(n) / 4000, 0, 1) * np.clip((n - np.arange(n)) / 12000, 0, 1))
def sword(): t = T(.7); return nz(sum(np.sin(PI2 * f * t) * env(len(t), .001, q) for f, q in ((2210, .2), (3470, .16), (5130, .1), (6890, .07))) + .5 * filt(noise(len(t)), 3000, 11000) * env(len(t), .001, .03))
def shield(): t = T(1.0); return nz(verb((np.sin(PI2 * 420 * t) + .6 * np.sin(PI2 * 634 * t) + .4 * np.sin(PI2 * 1270 * t)) * env(len(t), .01, .25), .9, .3))
def riser(d=1.0): n = int(d * SR); t = np.linspace(0, 1, n); return nz((filt(noise(n), 800, 7000) * .6 + sweep(200, 200, d) * 0 + np.sin(PI2 * np.cumsum(180 + 900 * t ** 2) / SR) * .5) * t ** 2.2)
def portal(d=2.4): t = T(d); return nz(filt(sum(((f * t * (1 + .01 * np.sin(PI2 * .7 * t + k))) % 1 - .5) for k, f in enumerate((55, 55.6, 82.6, 110.4))), 40, 900) * np.sin(np.pi * t / d) ** .6)
def step(): n = int(.11 * SR); return nz(filt(noise(n), 90, 900) * env(n, .002, .025))
def crowd(kind, d):
    n = int(d * SR) + 1; t = np.arange(n) / SR; out = np.zeros(n)
    for _ in range(26):   # many small "voices": buzzing tone + formants
        f0 = R.uniform(140, 380) * (1.35 if kind in ('cheer', 'scared') else 1); r = R.uniform(2.4, 5.5) if kind != 'laugh' else R.uniform(4.6, 6.2); p = R.uniform(0, 6); g = f0 * (1 + .12 * np.sin(PI2 * r * .5 * t + p) + (.3 * np.exp(-t * 2.2) if kind == 'scared' else 0)); am = np.clip(np.sin(PI2 * r * t + p), 0, 1) ** (.6 if kind != 'cheer' else .25); out += ((np.cumsum(g) / SR) % 1 - .5) * am
    out = filt(out, 420, 1300) + .6 * filt(out, 1700, 3000) + (6 if kind == 'cheer' else 2.5) * filt(noise(n), 600, 3500) * .3; return nz(out) * np.clip(t / .15, 0, 1) * np.clip((d - t) / .3, 0, 1)
def ambience(kind, d):
    n = int(d * SR) + 1; t = np.arange(n) / SR
    if kind in ('wind', 'night', 'forest', 'snow'): x = filt(noise(n), 150, 700) * (.6 + .4 * np.sin(PI2 * .17 * t)); return nz(x) * (.5 if kind != 'wind' else .8)
    if kind == 'cave': return nz(filt(noise(n), 30, 160))
    if kind == 'fire': return nz(filt(noise(n), 60, 500))
    return nz(filt(noise(n), 200, 900)) * .35
# ---------- music
A4 = 440.0; hz = lambda m: A4 * 2 ** ((m - 69) / 12)
STYLE = {   # chords as midi roots + quality, and how loud each layer is: pad, pluck, bass, drums, strings, bell
    'wonder': ([(57, 'm'), (53, 'M'), (48, 'M'), (55, 'M')], (.8, .9, .6, .25, .2, .7)), 'epic': ([(57, 'm'), (53, 'M'), (48, 'M'), (55, 'M')], (.7, .3, 1, 1, 1, .2)), 'tension': ([(57, 'm'), (57, 'm'), (53, 'M'), (52, 'M')], (1, .15, .9, .55, .75, .0)), 'dark': ([(57, 'm'), (58, 'M'), (57, 'm'), (56, 'd')], (1, .25, .7, .3, .35, .5)), 'sad': ([(57, 'm'), (52, 'm'), (53, 'M'), (48, 'M')], (.9, .7, .35, 0, .3, .6)), 'fun': ([(60, 'M'), (57, 'm'), (53, 'M'), (55, 'M')], (.3, 1, .7, .7, .1, .4)) }
TRI = {'m': (0, 3, 7), 'M': (0, 4, 7), 'd': (0, 3, 6)}
def style_of(s, song):
    if song in STYLE: return song
    m, act = s.get('mood') or {'crypt': 'purple', 'graveyard': 'night', 'prison': 'red', 'volcano': 'red', 'arena': 'sunset'}.get(s.get('place'), 'day'), {a.get('action') for a in s.get('actors', [])}
    if act & {'attack', 'roar', 'rise', 'power', 'run'} or any(f['type'] in ('explosion', 'portal', 'meteors') for f in s.get('fx') or []): return 'epic'
    if act & {'sad'}: return 'sad'
    if s.get('crowd') == 'laugh' or act & {'laugh'}: return 'fun'
    return {'red': 'tension', 'purple': 'dark', 'night': 'dark', 'storm': 'tension', 'dark': 'dark', 'green': 'dark', 'space': 'wonder'}.get(m, 'wonder')
def music(plan):
    dur, bpm = plan['duration'], 104; beat = 60 / bpm; bar = 4 * beat; n = int((dur + 1) * SR); out = np.zeros((n, 2)); cur, start, blocks = None, 0.0, []
    for s in plan['shots']:
        k = style_of(s, plan['music']) if not s.get('black') else cur or 'wonder'
        if k != cur and (cur is None or s['start'] - start > 3.2): blocks += [[cur, start, s['start']]] if cur else []; cur, start = k, s['start']
    blocks.append([cur, start, dur + 1]); sty = [k for k in STYLE if any(b[0] == k for b in blocks)]
    def put(buf, x, t, g=1.0):
        i = int(t * SR)
        if i < n: q = x[:n - i]; buf[i:i + len(q)] += q * g
    kick = nz(sweep(120, 42, .4, 3) * env(int(.4 * SR), .001, .12)); taiko = nz(sweep(95, 55, .7, 2) * env(int(.7 * SR), .002, .2) + .35 * filt(noise(int(.7 * SR)), 100, 700) * env(int(.7 * SR), .001, .06)); snare = nz(filt(noise(int(.22 * SR)), 700, 6000) * env(int(.22 * SR), .001, .06)); hat = nz(filt(noise(int(.06 * SR)), 6000, 14000) * env(int(.06 * SR), .001, .015)); memo = {}
    def note(kind, m):
        if (kind, m) in memo: return memo[kind, m]
        f = hz(m)
        if kind == 'pluck': t = T(.7); x = sum(np.sin(PI2 * f * h * t) * np.exp(-t * (5 + 3 * h)) / h for h in (1, 2, 3, 4))
        elif kind == 'bell': t = T(1.6); x = (np.sin(PI2 * f * t) + .5 * np.sin(PI2 * f * 2.76 * t) * np.exp(-t * 5)) * np.exp(-t * 2.6)
        elif kind == 'str': t = T(beat * .46); x = filt(sum(((f * d * t) % 1 - .5) for d in (.996, 1, 1.004)), None, 2600) * np.clip(t / .012, 0, 1) * np.clip((t[-1] - t) / .06, 0, 1)
        elif kind == 'bass': t = T(beat * .95); x = filt(((f * t) % 1 - .5) + .8 * np.sin(PI2 * f * t), None, 420) * np.clip(t / .01, 0, 1) * np.clip((t[-1] - t) / .08, 0, 1)
        else: t = T(bar * 1.12); x = filt(sum(((f * d * t) % 1 - .5) for d in (.994, .999, 1.003, 1.007)), None, 1100) * np.clip(t / .35, 0, 1) * np.clip((t[-1] - t) / .4, 0, 1)
        memo[kind, m] = nz(x); return memo[kind, m]
    for k in sty:
        ch, g = STYLE[k]; L, Rr = np.zeros(n), np.zeros(n); mask = np.zeros(n)
        for b in blocks:
            if b[0] == k: mask[int(b[1] * SR):int(b[2] * SR)] = 1
        w = int(.35 * SR); mask = smooth(mask, w)
        for bi in range(int((dur + 1) / bar) + 1):
            t0 = bi * bar
            if not mask[int(max(0, t0 - .4) * SR):int((t0 + bar + .5) * SR)].any(): continue
            root, q = ch[bi % 4]; tr = [root + x for x in TRI[q]]
            for x in tr: put(L, note('pad', x), t0, .10 * g[0]); put(Rr, note('pad', x), t0 + .012, .10 * g[0])
            for s in range(8):
                t = t0 + s * beat / 2; x = (tr + [root + 12])[[0, 2, 1, 3, 2, 1, 3, 2][s]] + 12
                if g[1]: put(L if s % 2 else Rr, note('pluck', x), t, .16 * g[1]); put(Rr if s % 2 else L, note('pluck', x), t, .08 * g[1])
                if g[4]:
                    for z in (0, .5): put(L, note('str', tr[0]), t + z * beat / 2, .09 * g[4]); put(Rr, note('str', tr[2]), t + z * beat / 2, .08 * g[4])
                if s % 2 == 0: put(L, note('bass', root - 24), t, .2 * g[2]); put(Rr, note('bass', root - 24), t, .2 * g[2])
                if g[3]:
                    if s in (0, 3, 4): put(L, taiko if k in ('epic', 'tension') else kick, t, .42 * g[3]); put(Rr, taiko if k in ('epic', 'tension') else kick, t, .42 * g[3])
                    if s in (2, 6) and k != 'tension': put(L, snare, t, .15 * g[3]); put(Rr, snare, t, .15 * g[3])
                    put(Rr, hat, t, .05 * g[3])
            if g[5]: x = tr[bi % 3] + 24; put(L, note('bell', x), t0 + beat * (bi % 2), .1 * g[5]); put(Rr, note('bell', x), t0 + beat * (bi % 2) + .02, .1 * g[5])
        out[:, 0] += L * mask; out[:, 1] += Rr * mask
    return out / (np.max(np.abs(out)) + 1e-9)
def bell():
    t = T(2.0)
    partials = ((156,.42,2.1),(312,.31,3.4),(413,.17,4.8),(797,.10,7))
    return nz(sum(weight*np.sin(PI2*hz*t)*np.exp(-t*decay)
                  for hz, weight, decay in partials) * np.clip(t*280,0,1))

SFX = {'bell_toll': bell, 'whoosh': whoosh, 'boom': boom, 'explosion': explosion, 'shimmer': shimmer, 'ui': ui, 'pop': pop, 'roar': roar, 'thunder': thunder, 'rumble': rumble, 'fire': fire, 'sword': sword, 'shield': shield, 'riser': riser, 'portal': portal, 'step': step}
FXS = {'explosion': ('explosion', .85), 'runes': ('shimmer', .35), 'pillar': ('shimmer', .5), 'aura': ('portal', .3), 'fire': ('fire', .5), 'portal': ('portal', .6), 'lightning': ('thunder', .7), 'shield': ('shield', .5), 'cracks': ('rumble', .6), 'shockwave': ('boom', .6), 'confetti': ('pop', .5), 'sparkle': ('shimmer', .35), 'crystals': ('shield', .4), 'meteors': ('rumble', .6), 'beam': ('portal', .5), 'hearts': ('shimmer', .3), 'coins': ('shimmer', .4), 'chest': ('shimmer', .45), 'alert': ('ui', .5), 'glitch': ('ui', .3), 'smoke': ('whoosh', .3), 'egg': ('shimmer', .22), 'sign': ('pop', .3)}
def events(plan, beasts):
    E, last = [], {}
    def ev(t, n, g, gap=1.2):
        if t - last.get(n, -9) >= gap: E.append((t, n, g)); last[n] = t
    for i, s in enumerate(plan['shots']):
        a = s['start']; tr = s.get('transition')
        if s.get('black'): ev(a, 'boom', .7, 0); ev(a + .3, 'shimmer', .4, 0); continue
        if tr in ('whip', 'zoom'): ev(a - .22, 'whoosh', .42, .3)
        if tr in ('flash', 'zoom'): ev(a, 'boom', .38, .8)
        if tr == 'glitch': ev(a, 'ui', .4)
        if tr == 'cut' and i % 3 == 0: ev(a - .16, 'whoosh', .16, .5)
        for f in s.get('fx') or []:
            if f['type'] in FXS: ev(a + float(f.get('t') or 0), *FXS[f['type']])
        for h in ([s['hud']] if isinstance(s.get('hud'), dict) else s.get('hud') or []): ev(a + float(h.get('t') or 0), 'ui', .32, .3)
        for h in ([s['sticker']] if isinstance(s.get('sticker'), dict) else s.get('sticker') or []): ev(a + float(h.get('t') or 0), 'pop', .5, .3)
        for A in s.get('actors') or []:
            for act, t in ((A.get('action'), a), (A.get('then'), a + float(A.get('then_at') or (s['end'] - a) / 2))):
                if A['id'] in beasts and act in ('roar', 'rise', 'attack', 'power'): ev(t, 'roar', .62, 2.4)
                elif act == 'attack': ev(t + .3, 'sword', .4, .7)
                elif act in ('shock', 'jump'): ev(t, 'pop', .3)
                elif act == 'fall': ev(t + .4, 'boom', .5)
                elif act in ('walk', 'run') and act == A.get('action'):
                    p = .39 if act == 'walk' else .225; [E.append((t + k * p, 'step', .16)) for k in range(int((s['end'] - t) / p))]
        if s.get('sound'): [ev(a + float(q.get('t') or 0), q['name'], q.get('volume', .5), 0) for q in ([s['sound']] if isinstance(s['sound'], dict) else s['sound'])]
    return E
def readwav(p, ch=1): x = np.frombuffer(run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ar', SR, '-ac', ch, '-']), np.float32).astype(float); return x.reshape(-1, ch) if ch > 1 else x
def effect_file(name):
    if "/" in name or "\\" in name or name in ("", ".", ".."):
        raise SystemExit(f"Invalid sound cue name: {name!r}")
    folder = ROOT / "sounds"
    if folder.is_dir():
        return next((path for path in sorted(folder.iterdir()) if path.is_file() and path.stem == name), None)
    return None

def make(plan, meta, out, beasts, effect_files=None):
    n = int((plan['duration']) * SR); V = readwav(out / 'voice.wav')[:n]; V = np.pad(V, (0, n - len(V))); fx = np.zeros(n + SR * 5); E = events(plan, beasts); lib = {}
    for t, name, g in E:
        if name not in lib: own = effect_file(name) if effect_files is None else effect_files.get(name); lib[name] = nz(readwav(own)) if own else SFX[name]() if name in SFX else np.zeros(10)
        i = max(0, int(t * SR)); x = lib[name][:len(fx) - i]; fx[i:i + len(x)] += x * g
    bed, k0 = np.zeros(n + SR * 5), None
    for s in plan['shots']:
        c = s.get('crowd'); d = s['end'] - s['start']; i = int(s['start'] * SR)
        if c in ('cheer', 'laugh', 'scared', 'run', 'angry'): x = crowd('scared' if c == 'run' else c, d + .3); bed[i:i + len(x)] += x * (.22 if c != 'scared' else .16)
        if not s.get('black'): x = ambience({'crypt': 'cave', 'prison': 'cave', 'graveyard': 'night', 'forest': 'forest', 'snow': 'wind', 'temple': 'wind', 'volcano': 'fire'}.get(s.get('place'), 'room'), d); bed[i:i + len(x)] += x * .035
    fx, bed = fx[:n], bed[:n]; mf = meta.get('music file')
    if mf: p = ROOT / mf if (ROOT / mf).exists() else mf; M = readwav(p, 2); M = np.tile(M, (int(np.ceil(n / len(M))), 1))[:n]; M /= np.max(np.abs(M)) + 1e-9
    elif plan['music'] == 'none': M = np.zeros((n, 2))
    else: M = music(plan)[:n]
    w = int(.16 * SR); act = smooth(np.abs(V), w); duck = 1 - .5 * np.clip(act / .05, 0, 1); duck = smooth(duck, w); fade = np.clip((n - np.arange(n)) / (SR * .7), 0, 1); rms = lambda x: np.sqrt(np.mean(x ** 2)) + 1e-9; vr = rms(V[np.abs(V) > .01]) if (np.abs(V) > .01).any() else .1
    music_ratio = 10**(-21/20) if plan.get('look') == 'town_cinematic' else .42
    mg = float(meta.get('music volume', 1)) * vr * music_ratio / (rms(M) if rms(M) > 1e-6 else 1)
    effects_gain = (.72 + .28 * duck) * (vr / .13)
    music_stem = M * (mg * duck * fade)[:, None]
    effects_stem = fx * .5 * effects_gain * fade
    ambience_stem = bed * effects_gain * fade
    mix = (V * fade + effects_stem + ambience_stem)[:, None] + music_stem
    mix = np.tanh(mix / (np.max(np.abs(mix)) + 1e-9) * 1.25) * .85

    def write_stem(name, samples, channels):
        quantized = (np.clip(samples, -1, 1) * 32767).astype('<i2')
        with wave.open(str(out / name), 'wb') as stem:
            stem.setnchannels(channels)
            stem.setsampwidth(2)
            stem.setframerate(SR)
            stem.writeframes(quantized.tobytes())

    write_stem('music.wav', music_stem, 2)
    write_stem('sfx.wav', effects_stem, 1)
    write_stem('ambience.wav', ambience_stem, 1)
    write_stem('mix.wav', mix, 2)
    return len(E)
