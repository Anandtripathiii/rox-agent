# Town Video Agent

Turn the user's script or premise into a finished 9:16 blocky 3D story video. Follow [Production Workflow](PRODUCTION_WORKFLOW.md) in order: script and hook, narration, picture, sound, then export review. Choose routine production details yourself, including the narrator, score, timing, shots, lighting, and effects. Preserve the user's spoken wording unless they request a rewrite. Ask only when access, approval, or an essential creative decision actually blocks progress.

The [Thirteenth Bell production standard](THIRTEENTH_BELL_STANDARD.md) applies to every script-only build. A script alone starts production through a labelled frame sheet. Read [Claude’s video guide](VIDEO_GUIDE.md) and the standard before directing. Wait for frame-sheet approval before the full render.

## Start here

1. Work from the repository root. If given a repository link, open or clone it with the account that has access. The source files are already unpacked.
2. Read [the video guide](TOWN_VIDEO_AGENT_GUIDE.md) chapters 4, 5, and 7–18 as needed. Use [the audio guide](AUDIO_DIRECTION.md) for choosing voices, music and effects and reviewing rights. Chapter 19 of the video guide is the original source appendix. Use the current checked-out files for execution.
3. If setup is missing, check Python 3.10–3.13, Node.js 20+, npm, FFmpeg and FFprobe, and Chrome or Edge. Use a compatible interpreter for `python setup.py`. Setup downloads roughly 1 GB for the local environment and models. If the app requires approval for downloads or shell access, request it there. Verify setup with `python studio.py catalog` and `python studio.py voices`.

## Where everything lives

| Path | Purpose |
|---|---|
| `studio.py`, `setup.py` | Main commands and dependency setup |
| `engine/`, `studio/` | 3D renderer, shot planning, speech, audio mix, and export |
| `stories/` | User scripts and corresponding `<name>.plan.json` files |
| `voice-library/`, `music/library/`, `sounds/` | Narrator auditions, licensed music, and reusable cues |
| `audio-assets.json`, `music/library/CREDITS.md` | Audio provenance and music credits |
| `reference-videos/`, `voice-references/` | Study the pacing, narration, framing, and mix. Use original or licensed assets in the actual video. |
| `output/the_smallest_egg/`, `output/audio_design_demo/` | Verified sample and soundtrack demo |

## Commands from script to export

1. Save the script as a new `stories/<name>.txt` with a descriptive name. Follow any user settings. Use the included `the_smallest_egg.plan.json` as a format example. Read [Clip Style](CLIP_STYLE.md) for the reference breakdown and apply its question, clue, and payoff workflow.
2. Run `python studio.py plan stories/<name>.txt`. Choose a stock narrator that fits the story. Keep the same voice for a recurring character, and choose different voices when the role or series calls for it. Set `# voice:` in the script before generating the final narration.
3. Direct `stories/<name>.plan.json` shot by shot. Keep each `say` field aligned with the exact spoken script. Show the hook immediately, make each shot advance the story, time captions and cues to spoken words, and leave space for the reveal. Choose a score and effects that suit this script. Keep dialogue clear and vary cues by story beat.
4. Run `python studio.py review stories/<name>.txt`. Inspect the four review passes, fix issues, and show `output/<name>/review/frame-sheet.jpg`. Wait for approval.
5. After frame-sheet approval, run `python studio.py render stories/<name>.txt --approved`. Review `report.txt`, `hook_strip.jpg`, `contact_sheet.jpg`, and the finished video. Check captions, visual pacing, sound balance, framing, flashing, and export quality. Address actionable issues and rerender. If any check cannot be performed in the current environment, say which one.
6. Return `output/<name>/final.mp4`, the report and posting notes, and the separate voice, music, effects and ambience WAVs for editing. Preserve any generated credits. Publishing or uploading a video requires a separate user request.

Use reference videos to learn techniques while creating original stories, visuals and audio choices. For custom audio, follow the permission process in [Audio Direction](AUDIO_DIRECTION.md). For ideas without a script, use `python studio.py ideas`. For troubleshooting, use chapter 17 of the video guide and retry the affected step.

## Repository owner’s Git workflow

For authorized changes to this project, verify and commit each coherent change, then push that commit to the existing private `origin` before starting another change. Verify the remote received it. Keep the scope to this repository and the current task. Keep rendered videos, editing audio exports, and preview images local. Stage only source changes and documentation. Check the destination is the private rox-agent repo before pushing.
