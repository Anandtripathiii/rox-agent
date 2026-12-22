#!/usr/bin/env python3
"""Run once: python setup.py   Installs everything the agent needs. Safe to run again: finished parts are skipped."""
import os, shutil, subprocess, sys, tarfile, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parent; M = ROOT / 'models'; WIN = os.name == 'nt'; PY = ROOT / '.venv' / ('Scripts/python.exe' if WIN else 'bin/python')
KOKORO = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
PARA = 'sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8'; PARA_URL = f'https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/{PARA}.tar.bz2'
def run(*c):
    print('>', ' '.join(map(str, c)), flush=True)
    if subprocess.call([str(x) for x in c], cwd=ROOT): sys.exit('This step failed. Read the message above, fix it, then run  python setup.py  again.')
def get(url, to):
    if to.exists(): return print('already there:', to.name)
    tmp = to.with_name(to.name + '.part'); print('downloading', to.name, flush=True); last = [-1]
    def show(n, size, total):
        p = min(100, n * size * 100 // total) if total > 0 else 0
        if p // 10 != last[0]: last[0] = p // 10; print(f'  {p}%', flush=True)
    urllib.request.urlretrieve(url, tmp, show); tmp.replace(to)
def main():
    if not (3, 10) <= sys.version_info[:2] <= (3, 13): sys.exit(f'Python 3.10 to 3.13 is needed. This is {sys.version.split()[0]}.')
    miss = [n for n in ('node', 'npm', 'ffmpeg', 'ffprobe') if not shutil.which(n)]
    if miss: sys.exit('Please install first: ' + ', '.join(miss) + '\n  Node.js: https://nodejs.org   ffmpeg on Windows: winget install Gyan.FFmpeg   on Mac: brew install ffmpeg\nThen open a new terminal.')
    if ' rubberband ' not in subprocess.run(['ffmpeg', '-hide_banner', '-filters'], capture_output=True, text=True, errors='replace').stdout: print('WARNING: this ffmpeg has no "rubberband" filter, which the voices need. Install a full build (guide, chapter 17).')
    for d in ('models', 'stories', 'music', 'sounds', 'output'): (ROOT / d).mkdir(exist_ok=True)
    print('\n1/4 3D library and fonts'); run(shutil.which('npm'), 'install', '--no-audit', '--no-fund')
    print('\n2/4 Python packages')
    if not PY.exists(): run(sys.executable, '-m', 'venv', ROOT / '.venv')
    run(PY, '-m', 'pip', 'install', '-q', 'numpy', 'kokoro-onnx==0.6.1', 'sherpa-onnx==2.0.4')
    print('\n3/4 Voice'); get(KOKORO + 'kokoro-v1.0.onnx', M / 'kokoro-v1.0.onnx'); get(KOKORO + 'voices-v1.0.bin', M / 'voices-v1.0.bin')
    print('\n4/4 Word timing')
    if (M / PARA / 'tokens.txt').exists(): print('already there:', PARA)
    else:
        a = M / 'timing.tar.bz2'; get(PARA_URL, a); print('unpacking, this takes a few minutes', flush=True)
        with tarfile.open(a) as t: t.extractall(M, filter='data') if hasattr(tarfile, 'data_filter') else t.extractall(M)
        a.unlink()
    print('\nREADY. Next:  python studio.py make stories/the_smallest_egg.txt')
if __name__ == '__main__': main()
