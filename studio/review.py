
"""Generate the evidence for the four visual review passes."""
import hashlib
import json
from pathlib import Path

from .common import save


def signature(plan, voice, engine):
    digest = hashlib.sha256()
    for path in (plan, voice, *sorted(p for p in engine.rglob("*") if p.is_file()),
                 engine.parent / "package-lock.json"):
        digest.update(path.name.encode())
        digest.update(path.read_bytes())
    return digest.hexdigest()


def prepare(out, sig, node, plan):
    target = out / "review"
    target.mkdir(exist_ok=True)
    marker = target / "review.json"
    marker.unlink(missing_ok=True)
    audit = json.loads(node(out / "resolved.json", "audit", "review", quiet=True))
    issues = sorted({row["shot"] + 1 for row in audit
                     if not row["free"] or (row["heads"] and not any(h["in"] for h in row["heads"]))})
    save(target / "staging.json", {"flagged_shots": issues, "shots": audit})
    starts = {}
    for word in plan["words"]:
        starts.setdefault(word["shot"], word)
    save(target / "timing.json", [
        {"shot": i + 1, "frame": shot["start_frame"], "picture_start": shot["start"],
         "first_word": starts[i]["w"], "word_start": starts[i]["s"],
         "cut_minus_word_ms": round(1000 * (shot["start"] - starts[i]["s"]), 1),
         "sfx": shot.get("sound"), "effects": shot.get("fx", [])}
        for i, shot in enumerate(plan["shots"]) if i in starts
    ])
    node(out / "resolved.json", "review", target)
    save(marker, {"signature": sig, "shots": len(plan["shots"]), "flagged_shots": issues})
    return target, issues
