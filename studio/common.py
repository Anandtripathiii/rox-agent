"""Paths, settings and small helpers shared by every step."""
import json, os, re, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
FPS, SR = 30, 44100
KITS = [ROOT, Path.home() / '.claude' / 'animation-skills' / 'kit']      # where voice models may already be installed
def model(name):
    for k in KITS:
        for p in sorted((k / 'models').glob(name)):
            return p
def run(cmd, **k):
    r = subprocess.run([str(c) for c in cmd], capture_output=True, **k)
    if r.returncode: sys.exit(f'{Path(str(cmd[0])).name} failed:\n' + r.stderr.decode(errors='replace')[-2500:])
    return r.stdout
def load(p): return json.loads(Path(p).read_text(encoding='utf-8'))
def save(p, d): Path(p).parent.mkdir(parents=True, exist_ok=True); Path(p).write_text(json.dumps(d, indent=1, ensure_ascii=False), encoding='utf-8')
norm = lambda w: re.sub(r"[^a-z0-9]", '', w.lower().replace('’', "'"))
SPOKEN_MOODS = {
    "calm", "happy", "proud", "smirk", "sad", "scared", "shock", "brave", "angry",
}

def read_script(path):
    """-> (settings, [{'text','speaker','para'}]). '# key: value' lines are settings; a [Name] tag gives the next words to that character."""
    meta, segs, para = {}, [], 0
    for ln in Path(path).read_text(encoding='utf-8-sig').splitlines():
        ln = ln.strip()
        if not ln: para += 1; continue
        m = re.match(r'#\s*([\w ]+?)\s*:\s*(.*)', ln)
        if m: meta[m[1].lower()] = m[2]; continue
        if ln.startswith('#'): continue
        for part in re.split(r'(?=\[[A-Za-z][\w ]*\])', ln):
            m = re.match(r'\[([^\]]+)\]\s*(.*)', part); who, txt = (m[1].strip().lower(), m[2]) if m else (None, part)
            if '[/' in txt: txt = txt.replace('[/]', '')
            for s in re.findall(r'.+?(?:[.!?…]+["”’\']*(?=\s|$)|$)', txt.strip()):
                if norm(s):
                    tagged_mood = m[1] if m and m[1] in SPOKEN_MOODS else None
                    segs.append({'text': s.strip(), 'speaker': None if tagged_mood else who,
                                 'para': para, 'mood': tagged_mood})
    return meta, segs
