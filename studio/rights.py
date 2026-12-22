"""Check the provenance of file-based audio before the agent uses it."""
from hashlib import sha256
from pathlib import Path

from .common import ROOT, load

REFERENCE_FOLDERS = {"reference-videos", "voice-references"}
LICENSE_URL = "https://creativecommons.org/licenses/by/4.0/"


def input_path(name):
    local = ROOT / name
    return (local if local.exists() else Path(name)).resolve()


def review(paths):
    """Validate inputs and return the public credits for approved files."""
    library = load(ROOT / "audio-assets.json")
    permissions_path = ROOT / "asset-permissions.json"
    permissions = load(permissions_path) if permissions_path.is_file() else {}
    credits = []
    for path in dict.fromkeys(path.resolve() for path in paths if path is not None):
        relative = path.relative_to(ROOT).as_posix() if path.is_relative_to(ROOT) else None
        if relative and Path(relative).parts[0].casefold() in REFERENCE_FOLDERS:
            raise SystemExit(f"Reference audio is for listening only: {relative}. Choose a production track or record an original voice.")
        if not path.is_file():
            raise SystemExit(f"Audio file could not be found: {path}")
        name = relative or path.as_posix()
        entry = library.get(name) or permissions.get(name)
        if not entry or not entry.get("permission"):
            raise SystemExit(f"Audio permission is missing for {name}. See AUDIO_DIRECTION.md or use original built-in audio.")
        with path.open("rb") as audio:
            checksum = sha256()
            for block in iter(lambda: audio.read(1024 * 1024), b""):
                checksum.update(block)
            digest = checksum.hexdigest()
        if digest != entry.get("sha256", "").lower():
            raise SystemExit(f"Audio differs from the registered file: {name}. Verify the replacement's permission before using it.")
        if entry.get("track_url"):
            credits.append(
                f'{entry["title"]} by Kevin MacLeod (incompetech.com), CC BY 4.0 '
                f'({LICENSE_URL}). Source: {entry["track_url"]}. Edited and mixed under narration.'
            )
        elif entry.get("credit"):
            credits.append(entry["credit"])
    return list(dict.fromkeys(credits))
