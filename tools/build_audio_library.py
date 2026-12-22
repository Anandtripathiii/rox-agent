"""Build reusable sound cues and narrator auditions from the installed Town Video Agent."""
from pathlib import Path
import sys
import wave

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

import numpy as np
from studio import sound, voice

SAMPLE = "In this town, every lantern remembers one secret. Mine started whispering before sunset."


def write_audio(path, samples):
    if path.exists():
        return
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2)
        wav.setframerate(sound.SR)
        wav.writeframes((np.clip(samples, -1, 1) * 32767).astype("<i2").tobytes())


def cue(name, samples):
    samples = np.array(samples, copy=True)
    tail_length = min(len(samples), int(sound.SR * .038))
    samples[-tail_length:] *= np.linspace(1, 0, tail_length)
    write_audio(ROOT / "sounds" / f"{name}.wav", sound.nz(samples) * .72)


def main():
    cue("hook-magic", np.concatenate([sound.whoosh(.16) * .30, sound.shimmer(.55)]))
    cue("hook-dread", np.concatenate([sound.riser(.30) * .40, sound.boom(.7)]))
    cue("hook-comic", np.concatenate([sound.pop() * .58, sound.ui()]))
    cue("reveal-sparkle", sound.shimmer(.75))
    cue("reveal-impact", sound.boom(1.25))
    cue("reveal-distortion", sound.portal(1.25))
    cue("transition-air", sound.whoosh(.25))
    cue("caption-tick", sound.ui()[:int(sound.SR * .12)])
    cue("caption-pop", sound.pop())
    cue("caption-alert", sound.sweep(230, 150, .24) * sound.env(int(.24 * sound.SR), .005, .055))
    cue("cliffhanger-rise", sound.riser(1.20))
    cue("cliffhanger-hit", np.concatenate([sound.boom(.75), sound.shimmer(.45) * .4]))

    for name in ("storyteller", "calm", "warm", "british", "deep", "hero"):
        target = ROOT / "voice-library" / f"{name}.wav"
        if not target.exists():
            write_audio(target, voice.tts(SAMPLE, name))


if __name__ == "__main__":
    main()
