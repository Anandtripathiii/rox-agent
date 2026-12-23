# Production workflow

## 1. Script and narration

A script is enough to begin. Preserve the spoken words and any established narrator. If the user gives a premise, draft an original script with a visible hook, a clear rule, rising stakes, and a payoff. Put the strongest readable image in the first frame. If an episode introduced a mystery, show the answer in the next episode through action as well as narration.

Run `python studio.py plan stories/<name>.txt` to synthesize the voice and align the words. Direct the resulting plan before previewing. Cuts and effects follow the recorded words. New drafts use `castle_story`, the guide's Kokoro Adam voice at 1.2× playback speed. Set the established preset for returning series, including `bell_narrator` for The Thirteenth Bell.

## 2. Direct the frame

Read [Claude's video guide](VIDEO_GUIDE.md), especially sections 7, 8, and 12. Read [the worked production standard](THIRTEENTH_BELL_STANDARD.md) for the editorial checks. New drafts use the `town_cinematic` look. A directed plan can specify it explicitly. This look uses cool ambient light, warm practical highlights, restrained bloom, grounded contact shadows, and Montserrat 800 captions at about 70% of the frame.

- Establish the destination before cutting inside. A character who says they are running to the arena should be outside it.
- Mount props where they belong. Put clocks on towers, candles in hands, and stones in sockets or mechanisms. Show grip, contact, and reaction on the action word.
- Give crowds faces, hair, and staggered reactions. Check outfits and props across cuts.
- Use wides for geography, mediums for action, and close-ups for reactions. Keep faces and action clear of captions. Keep ranks in scene props or ordinary captions.
- Use light shafts and close-up depth of field when the renderer and scene support them. Check for blown highlights and trim overlap before raising exposure.

## 3. Run the four review passes

Run `python studio.py review stories/<name>.txt`. A script-only `make` stops at this same approval stage. Review saves its evidence in `output/<name>/review/`.

1. Read `staging.json`. It samples five points per shot for framing warnings. Check intentional camera-only inserts and actor contact by eye.
2. Open every `shot-*.jpg` strip. Inspect the opening, quarter points, midpoint, and end for intersecting props, floating elements, broken poses, or blocked action.
3. Inspect the ×6 neighboring-frame difference panel. Fix unexpected bright patches on still geometry. Camera movement, effects, characters and caption changes can register differences.
4. Watch the short `motion-*.mp4` tests and step through the 10 fps strips. Inspect any additional fast action that the automatic selection missed.

Record issues and fixes, rerun review after edits, then show `frame-sheet.jpg`. Wait for the user's OK. An approved sheet is tied to its resolved plan, narration and renderer, so edits require a fresh review.

## 4. Final local export

After approval, run `python studio.py render stories/<name>.txt --approved`. Review the encoded 1080×1920 MP4, the opening and payoff frames, the word timing, and sound levels. Duck the score under the voice and use original or registered audio. Deliver the local MP4 and editing tracks. Commit and push authorized source changes only. Keep video exports, editing audio exports, and review images local.
