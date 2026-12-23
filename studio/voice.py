"""Text to speech on your own computer (Kokoro, free, commercial use allowed) + the exact time of every word (Parakeet)."""
import difflib, hashlib, re, subprocess, sys
import numpy as np
from .common import ROOT, SR, load, model, norm, run, save
# name: (Kokoro voice, speed, pitch, extra ffmpeg filter). 'storyteller' is tuned to the measured pitch of the viral references (~170-205 Hz) - it is not a copy of anyone's voice.
VOICES = {
    'castle_story': ('am_adam', 1, 1, 'asetrate=28800,aresample=48000'),
    'bell_narrator': ('am_adam', .92, 1, 'asetrate=32400,aresample=48000'),
    'storyteller': ('am_eric', 1.1, 1.17, ''), 'hero': ('am_fenrir', 1.08, 1.3, ''), 'girl': ('af_bella', 1.05, 1.04, ''), 'warm': ('af_heart', 1.05, 1, ''), 'calm': ('am_michael', 1.05, 1, ''), 'british': ('bm_george', 1.12, 1.04, ''),
    'boy': ('am_puck', 1.05, 1.42, ''), 'rival': ('am_liam', 1.08, 1.14, ''), 'wise': ('bm_george', 1.0, .92, ''), 'king': ('bm_lewis', 1.02, .97, ''), 'deep': ('am_onyx', 1.0, .88, ''), 'granny': ('bf_emma', .95, 1.08, ''),
    'dark': ('am_onyx', .94, .76, 'aecho=0.8:0.7:45|80:0.35|0.2'), 'monster': ('am_onyx', .88, .62, 'aecho=0.8:0.8:30|60:0.45|0.3'), 'system': ('af_nicole', 1.12, 1, 'aecho=0.8:0.88:8:0.5,highpass=f=300'),
}
ROLE_VOICE = {'hero': 'hero', 'girl': 'girl', 'friend': 'boy', 'rival': 'rival', 'professor': 'wise', 'king': 'king', 'mayor': 'king', 'guard': 'deep', 'knight': 'deep', 'necromancer': 'dark', 'villain': 'dark', 'witch': 'granny', 'mother': 'warm', 'princess': 'girl', 'grandma': 'granny', 'teacher': 'warm', 'grandpa': 'wise', 'chef': 'british', 'robot': 'system', 'golem': 'monster', 'dragon': 'monster', 'skeleton': 'dark'}
_k = _r = None
MOOD_PACE = {"scared":1.08, "brave":1.04, "happy":1.02, "shock":1,
             "smirk":.98, "calm":.97, "proud":.96, "sad":.92, "angry":1.04}

def tts(text, v, mood=None):
    global _k
    voice, speed, pitch, fx = VOICES.get(v) or (v, 1.05, 1, '')
    if v == 'castle_story':
        speed *= MOOD_PACE.get(mood, 1)
    f = ROOT / 'output' / '.cache' / (hashlib.md5(f'{text}|{voice}|{speed}|{pitch}|{fx}|2'.encode()).hexdigest() + '.f32')
    if f.exists(): return np.fromfile(f, np.float32)
    if _k is None:
        from kokoro_onnx import Kokoro
        a, b = model('kokoro-v1.0*.onnx'), model('voices-v1.0.bin')
        if not a or not b: sys.exit('The voice model is missing. Run:  python setup.py')
        _k = Kokoro(str(a), str(b))
    say = re.sub(r'["“”]', '', text).replace('—', ', ')
    a, sr = _k.create(say, voice=voice, speed=speed, lang='en-gb' if voice[0] == 'b' else 'en-us')
    af = ','.join(x for x in [f'rubberband=pitch={pitch}:formant=shifted' if pitch != 1 else '', fx, 'highpass=f=75,equalizer=f=3200:t=q:w=1.2:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=6:release=90:makeup=2'] if x)
    r = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', af, '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-'], input=np.asarray(a, np.float32).tobytes(), capture_output=True)
    if r.returncode: sys.exit('voice effect failed: ' + r.stderr.decode()[-500:])
    x = np.frombuffer(r.stdout, np.float32).copy(); on = np.where(np.abs(x) > .012)[0]
    if len(on): x = x[max(0, on[0] - 600):on[-1] + 2600]
    x *= .5 / (np.sqrt(np.mean(x ** 2)) * 4 + 1e-6); x = np.tanh(x)
    f.parent.mkdir(parents=True, exist_ok=True); x.tofile(f); return x
def heard(x16):
    """[(word, start)] as recognised, or None if the word-timing model is not installed"""
    global _r
    d = model('sherpa-onnx-nemo-parakeet*')
    if not d: return None
    if _r is None:
        import sherpa_onnx
        _r = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f'{d}/encoder.int8.onnx', decoder=f'{d}/decoder.int8.onnx', joiner=f'{d}/joiner.int8.onnx', tokens=f'{d}/tokens.txt', model_type='nemo_transducer', num_threads=4)
    s = _r.create_stream(); s.accept_waveform(16000, x16); _r.decode_stream(s); out = []
    for tok, ts in zip(s.result.tokens, s.result.timestamps):
        if tok.startswith((' ', '▁')) or not out: out.append([tok.strip(' ▁'), float(ts)])
        else: out[-1][0] += tok
    return [w for w in out if w[0]]
def align(words, x, sr=SR):
    """start and end of each script word inside one clip"""
    n = len(x) / sr; wt = np.array([len(norm(w)) + 1.6 + (2.2 if re.search(r'[,;:]$', w) else 0) for w in words], float); c = np.concatenate([[0], np.cumsum(wt)]) / wt.sum(); guess = c[:-1] * (n - .1)
    from numpy import interp
    m = max(1, int(n * 16000)); h = heard(interp(np.arange(m) / 16000, np.arange(len(x)) / sr, x).astype(np.float32)); st = [None] * len(words)
    if h:
        for b in difflib.SequenceMatcher(a=[norm(w) for w in words], b=[norm(w[0]) for w in h], autojunk=False).get_matching_blocks():
            for k in range(b.size): st[b.a + k] = h[b.b + k][1]
    known = [(i, s) for i, s in enumerate(st) if s is not None]
    if not known: st = list(guess)
    else:
        pts = [(-1e-6, 0.0)] + [(guess[i], s) for i, s in known] + [(n, n)]; pts.sort(); st = [s if s is not None else float(np.interp(guess[i], [p[0] for p in pts], [p[1] for p in pts])) for i, s in enumerate(st)]
    for i in range(1, len(st)): st[i] = max(st[i], st[i - 1] + .05)
    return [(s, min(n, st[i + 1] if i + 1 < len(st) else n)) for i, s in enumerate(st)]
def make(segs, meta, cast, out):
    """writes voice.wav + words.json. Returns the word list"""
    import wave
    nar = meta.get('voice', 'storyteller'); own = meta.get('voice file')
    if own:
        p = (ROOT / own) if (ROOT / own).exists() else own; x = np.frombuffer(run(['ffmpeg', '-v', 'error', '-i', p, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB', '-f', 'f32le', '-ar', SR, '-ac', 1, '-']), np.float32).copy(); x *= .12 / (np.sqrt(np.mean(x ** 2)) + 1e-6)
        W = [(w, i) for i, s in enumerate(segs) for w in s['text'].split() if norm(w)]; H = []; step = SR * 25
        for k in range(0, len(x), step):
            c = x[k:k + step]; m = int(len(c) / SR * 16000); H += [[w, t + k / SR] for w, t in heard(np.interp(np.arange(m) / 16000, np.arange(len(c)) / SR, c).astype(np.float32)) or []]
        if not H: sys.exit('Your own recording needs the word-timing model. Run:  python setup.py')
        st = [None] * len(W)
        for b in difflib.SequenceMatcher(a=[norm(w) for w, _ in W], b=[norm(h[0]) for h in H], autojunk=False).get_matching_blocks():
            for j in range(b.size): st[b.a + j] = H[b.b + j][1]
        ok = [i for i, s in enumerate(st) if s is not None]
        if len(ok) < len(W) * .5: sys.exit('Less than half of the script was recognised in your recording. Is it the same text?')
        st = np.interp(range(len(W)), ok, [st[i] for i in ok]); words = [{'w': w, 's': round(float(st[i]), 3), 'e': round(float(min(st[i + 1] if i + 1 < len(W) else len(x) / SR, st[i] + 1.2)), 3), 'line': l} for i, (w, l) in enumerate(W)]
    else:
        parts, words, t = [], [], .12; parts.append(np.zeros(int(t * SR), np.float32))
        for i, s in enumerate(segs):
            who = s['speaker']; v = nar
            if who: v = (cast.get(who) or {}).get('voice') or ROLE_VOICE.get((cast.get(who) or {}).get('role'), who if who in VOICES else nar)
            x = tts(s['text'], v, s.get('mood')); ws = [w for w in s['text'].split() if norm(w)]
            for w, (a, b) in zip(ws, align(ws, x)): words.append({'w': w, 's': round(t + a, 3), 'e': round(t + b, 3), 'line': i})
            gap = .16 if i + 1 < len(segs) and segs[i + 1]['para'] == s['para'] else .3
            if v == 'castle_story' and s.get('mood'):
                gap = {'shock':.75, 'sad':.75, 'proud':.7}.get(s['mood'],.6) / 1.2
            parts += [x, np.zeros(int(gap * SR), np.float32)]; t += len(x) / SR + gap
        x = np.concatenate(parts)
    x = np.clip(x, -1, 1)
    with wave.open(str(out / 'voice.wav'), 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x * 32767).astype('<i2').tobytes())
    save(out / 'words.json', words); return words
