#!/usr/bin/env python3
"""TOWN VIDEO AGENT - script in, finished 9:16 story video out.

  python studio.py make    stories/my_story.txt     prepare narration, plan and approval frame sheet
  python studio.py plan    stories/my_story.txt     voice + a first plan.json (then improve plan.json by hand or with an AI)
  python studio.py stills  stories/my_story.txt     one quick picture per shot, to check before the full render
  python studio.py render  stories/my_story.txt     export after the latest frame sheet is approved (--approved)
  python studio.py review  stories/my_story.txt     labelled frames, motion strips and staging audit
  python studio.py ideas                            story ideas
  python studio.py voices                           list of voices     |   python studio.py catalog   all places, actions, effects

Options:  --workers 3   (more = faster, needs a stronger computer)      --fresh   (throw away the old plan and direct again)"""
import argparse, json, os, shutil, subprocess, sys, time
from pathlib import Path
ROOT = Path(__file__).resolve().parent; sys.path.insert(0, str(ROOT))
def venv():
    if os.environ.get('TOWN_VENV'): return
    for b in (ROOT, Path.home() / '.claude' / 'animation-skills' / 'kit'):
        for q in ('Scripts/python.exe', 'bin/python'):
            if (b / '.venv' / q).exists(): sys.exit(subprocess.call([str(b / '.venv' / q), str(ROOT / 'studio.py'), *sys.argv[1:]], env={**os.environ, 'TOWN_VENV': '1', 'PYTHONIOENCODING': 'utf-8', 'PYTHONDONTWRITEBYTECODE': '1'}))
    sys.exit('Not set up yet. Run this once:  python setup.py')
def node(*a, quiet=False):
    r = subprocess.run(['node', str(ROOT / 'engine' / 'render.mjs'), *map(str, a)], stdout=subprocess.PIPE if quiet else None, text=True, encoding='utf-8')
    if r.returncode: sys.exit('The picture engine stopped. The message above says why.')
    return r.stdout
def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); ap.add_argument('cmd', choices='make plan stills review render ideas voices catalog'.split()); ap.add_argument('script', nargs='?'); ap.add_argument('--workers', type=int, default=3); ap.add_argument('--fresh', action='store_true'); ap.add_argument('--seed', type=int); ap.add_argument('--approved', action='store_true', help='confirm the user approved this exact reviewed cut'); o = ap.parse_args()
    from studio import ideas
    if o.cmd == 'ideas': return print(ideas.make(8, o.seed))
    if o.cmd == 'catalog': return print(node('x', 'catalog', quiet=True))
    if o.cmd == 'render' and not o.approved:
        ap.error('Run review, show the frame sheet, then use render --approved after the user approves it.')
    venv(); from studio import director, finish, plan as P, review, rights, sound, voice; from studio.common import load, read_script, save
    if o.cmd == 'voices': return print('\n'.join(f'{k:12} based on Kokoro {v[0]}, speed {v[1]}, pitch {v[2]}' for k, v in voice.VOICES.items()))
    if not o.script or not Path(o.script).exists(): sys.exit(f'Script not found: {o.script}')
    src = Path(o.script); out = ROOT / 'output' / src.stem; out.mkdir(parents=True, exist_ok=True); meta, segs = read_script(src); pf = src.with_suffix('.plan.json'); T = time.time(); say = lambda s: print(f'[{time.time() - T:5.0f}s] {s}', flush=True)
    if not segs: sys.exit('The script is empty.')
    cat = ROOT / 'output' / '.cache' / 'catalog.json'; newest = max(f.stat().st_mtime for f in (ROOT / 'engine').iterdir())
    if not cat.exists() or cat.stat().st_mtime < newest: save(cat, json.loads(node('x', 'catalog', quiet=True)))
    if o.fresh and pf.exists(): b = pf.with_name(f'{src.stem}.plan.{int(time.time())}.bak.json'); shutil.move(pf, b); say(f'old plan kept as {b.name}')
    audio_inputs = [rights.input_path(meta[key]) for key in ('voice file', 'music file') if meta.get(key)]
    rights.review(audio_inputs)
    draft = None if pf.exists() else director.make(segs, meta, src.stem); pl = draft or load(pf)
    if pl.get('look') == 'town_cinematic':
        meta.setdefault('voice', 'castle_story')
    say(f'voice: {len(segs)} sentences'); words = voice.make(segs, meta, pl['cast'], out); say(f'{len(words)} words, {words[-1]["e"]:.1f} s of speech')
    if draft: save(pf, draft); say(f'plan written: {pf.name} ({len(draft["shots"])} shots)')
    R = P.resolve(pl, words, load(cat)); save(out / 'resolved.json', R)
    if o.cmd == 'plan': return say(f'next: improve {pf.name}, then  python studio.py stills {o.script}')
    if o.cmd == 'stills':
        d = out / 'stills'; [f.unlink() for f in d.glob('still_*.jpg')] if d.exists() else None; ts = [round(s['start'] + (s['end'] - s['start']) * .6, 3) for s in R['shots']]; node(out / 'resolved.json', 'stills', d, ','.join(map(str, ts))); from studio.common import run
        run(['ffmpeg', '-v', 'error', '-y', '-framerate', 1, '-i', d / 'still_%03d.jpg', '-vf', f'scale=220:-2,tile=8x{-(-len(ts) // 8)}', '-frames:v', 1, '-update', 1, out / 'stills_sheet.jpg'])
        for a in json.loads(node(out / 'resolved.json', 'audit', quiet=True)):
            if not a['free'] or (a['heads'] and not any(h['in'] for h in a['heads'])): print(f'  look at shot {a["shot"] + 1}: ' + ('something blocks the camera' if not a['free'] else 'the subject is out of frame'))
        return say(f'look at {out.relative_to(ROOT) / "stills_sheet.jpg"} (shots run left to right)')
    signature = review.signature(out / 'resolved.json', out / 'voice.wav', ROOT / 'engine')
    if o.cmd in ('make', 'review'):
        target, issues = review.prepare(out, signature, node, R)
        if issues:
            say(f'Inspect staging flags in shots: {issues}')
        return say(f'Inspect the review strips and show {target / "frame-sheet.jpg"} before requesting approval.')
    marker = out / 'review' / 'review.json'
    if not marker.is_file() or load(marker).get('signature') != signature:
        sys.exit('This cut differs from the reviewed version. Run review and get approval for the updated frame sheet.')
    beasts = {k for k, v in R['cast'].items() if v['role'] in load(cat)['creatures']}
    effects = {name: sound.effect_file(name) for _, name, _ in sound.events(R, beasts)}
    credits = rights.review([*audio_inputs, *effects.values()])
    say('drawing pictures'); node(out / 'resolved.json', 'frames', out / 'frames', o.workers)
    say('music and sound effects'); n = sound.make(R, meta, out, beasts, effects); say(f'{n} sound effects placed'); finish.assemble(out, R); finish.sheets(out, R); t, ok = finish.report(out, R, json.loads(node(out / 'resolved.json', 'audit', quiet=True))); finish.publish(out, R, segs, meta, credits); print('\n' + t); say(f'DONE: {(out / "final.mp4").relative_to(ROOT)}')
if __name__ == '__main__': main()
