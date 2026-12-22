# Audio direction

Choose a narrator, a background bed and a handful of sounds for the story before designing individual shots. Keep voice, music, effects and room tone on separate tracks. Use only the cues that tell the audience something or make the scene feel alive.

## Reference listening

- [While they are out partying, larpniverse](https://www.tiktok.com/@larpniverse/video/7707635922652630285) uses deadpan narration, a repeating dribble-and-breathing motif and an eerie musical bed. [Songseek identifies the bed as TEMPOREX's Numbers](https://songseek.com/sound/in-this-town-everybody-goes-out-partying-except-me-huss-huss-huss). The transferable idea is to give an action its own short, recognizable sound and bring it back at the payoff.
- [Natok's GreenBroRants study and original short](https://natokhd.com/video/how-i-make-roblox-in-this-town-shorts-with-claude-7-steps/Au2QRZARddI) describes fast narration, cuts timed to words and a calm instrumental underneath. The author credits Kevin MacLeod's Perspectives for their own short.
- [Natok's In This Town workflow](https://www.youtube.com/watch?v=tLwUxViXynU) credits trailer music, light outdoor ambience and small cash-register and pop effects. The listed tracks belong to that example.
- [In This Town story channel](https://www.youtube.com/channel/UCF1FfFP63_n3twCyBqaffdw) offers contrasting eerie and comic episodes. Use it as a listening reference.
- The three supplied story mixes in `voice-references/` cover beast academy, necromancer and magical ring. The cleaned Beast Academy stem is a reference for pace and delivery. Creator audio is for reference listening unless you have reuse permission.

## Match sound to the script

| Story | Narrator audition | Background | Hook or payoff |
|---|---|---|---|
| Magical discovery | storyteller, hero or warm | `wonder-music-box` or built-in `wonder` | `hook-magic`, then `reveal-sparkle` at the reveal |
| Mystery or strange rule | calm or british | `mystery-perspectives` | `transition-air` or a recurring prop sound |
| Comedy | hero, storyteller or british | `comedy-sneaky-snitch` or built-in `fun` | `hook-comic`, a short pause before the punch line, then `caption-pop` if useful |
| Horror or danger | calm, deep or warm | `tension-long-note` or built-in `dark` | `hook-dread`, `reveal-distortion` or `cliffhanger-hit` |
| Adventure or big reversal | hero, storyteller or deep | built-in `auto` or `epic` | `reveal-impact` on the action and `cliffhanger-rise` only if the ending earns it |

Audition two voices in `voice-library/` for a new story and choose based on point of view and emotional tone. Set `# voice: calm`, for example. Keep that narrator for the same character across episodes. Use `# voice file:` for your own recording or an approved voice track. Reserve separate character voices for dialogue.

For a music file, use `# music file: music/library/wonder-music-box.mp3`. Start at `# music volume: 0.7` and adjust by ear. The built-in `auto` option follows shot moods for stories that need bigger changes. Use quiet ambience to establish the location. Pull the bed down before the reveal and let the payoff sound carry the beat. Check the hook and the loudest scene on phone speakers.

Cues live in `sounds/`. In the shot plan, add `"sound": {"name": "hook-magic", "t": 0.05, "volume": 0.22}` for an opening cue, or use `"t": "@cracked"` when the cue should land on a word. The caption cues `caption-tick`, `caption-pop` and `caption-alert` are optional. Use one for a significant word, panel or reveal. Leave ordinary captions quiet. Reuse a recognizable story motif when it comes back in the plot, and vary unrelated effects between scenes.

The render outputs separate `voice.wav`, `music.wav`, `sfx.wav`, `ambience.wav` and the final `mix.wav`. The music, effects and ambience stems include the mixer's levels and speech ducking. Apply master loudness normalization after combining tracks for an edit. Add the credit from `music/library/CREDITS.md` whenever a library track is used.



## Where to start listening

- `voice-references/beast-academy-voice-cleaned.wav` is the full editing reference at its original length. The last pass attenuated short pauses and preserved the speech waveform from the original isolated stem.
- `voice-references/study/` holds the first eight seconds of each supplied story as separate narration and background estimates. Compare these for rhythm, texture and mix balance. Separation can leave some of each layer in the other.
- `output/audio_design_demo/final.mp4` is The Smallest Egg with Music Box Theme, original hook and reveal cues, and the existing 3D scenes. Its folder also contains the separate tracks and the music credit.
- `music/library/` contains the full Music Box Theme and 60-second excerpts of Perspectives, Sneaky Snitch and Long Note One, each with a short fade.
