# The Thirteenth Bell production standard

A script by itself authorizes the routine steps through a labelled review sheet. Choose the cast, voice, staging, score, effects, and export settings from the script. Keep the user's wording and an established series voice. The user reviews and approves the frame sheet before the full export.

## Direct from the words

1. Read the whole script. Identify the main question, visual clues, emotional turn, and final reveal. Pick the strongest readable image and stage it at frame zero. A flash-forward can show the danger without giving away its cause. Preserve the spoken opening.
2. Select an appropriate stock voice and generate the actual narration first. Use existing voices for established characters. Reference voices are study material for delivery, not tracks to copy. Align spoken words and verify every line is covered. Use exact script text for caption grouping and measured timings for cuts. Anchor action and sound cues to the specific words they illustrate.
3. Start with `python studio.py plan stories/<name>.txt`, then direct the generated plan shot by shot. The automatic planner provides starting coverage. Give each shot one readable action or reaction. Use the engine catalog and original architecture, layered materials, grounded staging, and warm practical lights against cooler shadows. Preview any new effect and check key actions on a phone-size frame.
4. Stage audiences with visible faces, hair, clothes and individual motion. Vary gaze, blink and gesture, and change reactions on the story beat. Give the crowd a close reaction shot when it matters to the plot. Keep ranks and time skips in the scene or the captions. Never use floating boxed HUD callouts or status panels.
5. Keep captions to short phrases, with clear contrast and room around faces and props. Keep the voice forward. Choose an original or licensed score, light ambience, and a few story-specific cues. Bring back the opening sound motif at the payoff. Keep ordinary caption changes quiet.

## Four checks before full render

1. Run the staging audit. Check camera occlusion and visible heads. Check footing, body overlap, hands, props, and scenery in the frames because the audit cannot validate every contact.
2. Review every shot at the start, quarter, middle, three-quarter, and end. Look for broken rigs, floating objects, continuity errors, unreadable action, and captions covering story details.
3. Compare each mid-shot image with the next 30 fps frame. Check unexpected bright patches on stationary walls, floors, or trim. Separate overlapping surfaces or repair the underlying shadow issue.
4. Export 2–3 seconds from the busiest beats and inspect at 10 frames per second. Check reaches, collisions, sudden pops, cut continuity, and cue alignment. Fix issues and repeat affected checks.

After approval, run the full local render. Verify the encoded file, opening, climax, captions, and audio. Return the MP4 and editing tracks. Report the review actually performed and any weak areas. Keep the private repo's verified commit and push workflow for source. Keep the generated video and review media local.

## Worked example

[The Thirteenth Bell](output/the_thirteenth_bell/final.mp4) opens on the charged bell, flashes back to the level-one badge, pays off the rescue, and ends on the bell again. The [frame sheet](output/the_thirteenth_bell/frame-sheet.jpg) shows the 30 spoken beats. Its [approved shot plan](examples/thirteenth-bell/out/thirteenth-bell/shot-plan.json) and browser scene illustrate the decisions. Use them as references for directing new scripts through the main studio workflow.
