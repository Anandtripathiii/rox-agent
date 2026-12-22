# TOWN VIDEO AGENT: the complete guide

For the installed project, follow [Audio Direction](AUDIO_DIRECTION.md) for choosing voices and music by story, registering production audio, carrying credits into your post, and reviewing video and platform requirements.

**You give a script. The agent makes the whole "In this town…" Roblox-style video.**
Voice, 3D pictures, characters, camera, hook, transitions, effects, captions, music, sounds, ending, quality check, title and hashtags.

This one file is everything. It has three parts:

| Part | For whom | What is in it |
|---|---|---|
| **A. Beginner guide** (chapters 1-5) | You | What we are making and exactly what to do |
| **B. Director's book** (chapters 6-18) | The AI, and you if you are curious | Every rule for story, look, camera, VFX, sound, voice, captions, ending |
| **C. Full source code** (chapter 19) | The AI | Every program file, ready to unpack |

---

# PART A: BEGINNER GUIDE

## 1. Start here: what you do

**Step 1.** Make a new empty folder, for example `town-video-agent`. Put this file in it. Keep the name `TOWN_VIDEO_AGENT_GUIDE.md`.

**Step 2.** Open that folder in Codex, in Antigravity (with Claude or Gemini), in Claude Code, or in any other AI that can create files and run commands.

**Step 3.** Paste this message:

> Read `TOWN_VIDEO_AGENT_GUIDE.md`, chapters 1 to 18. Do not read chapter 19 line by line: it is source code, unpack it with the small script in chapter 5. Then build the agent by following chapter 5, step by step. Tell me before you download or install anything. When it works, make the sample video and show it to me. After that, whenever I give you a script, make the full video by following chapter 4.

**Step 4.** From then on, paste a script and say:

> Make this into a video.

**No script?** Say:

> Give me 10 ideas for "In this town" videos, using chapter 7. Then write the script for the one I pick.

A normal chat website that cannot create files or run programs can write scripts and ideas with this guide, but it cannot make the video. Use an AI that works inside a folder.

## 2. What are we making?

A **vertical short video** (phone shape, about 45 to 90 seconds) for TikTok, YouTube Shorts and Reels:

- A storyteller says: *"In this town, …"* and then a strange rule.
- Blocky Roblox-style people act out **every sentence**.
- The picture changes about every 2 seconds.
- One big white word at a time appears on screen, exactly when it is spoken.
- The hero is the weakest or strangest person in town. Something terrible happens. A twist flips everything.
- It ends on a cliffhanger: **FOLLOW FOR PART 2**.

### How a computer can make it

| Real film | Our agent | File that does it |
|---|---|---|
| Writer | You or the AI writes the script | `stories/my_story.txt` |
| Voice actor | A free AI voice on your own computer | `studio/voice.py` |
| Director | Decides what each sentence looks like | `studio/director.py`, then the AI |
| Shooting plan | A list of all shots | `stories/my_story.plan.json` |
| Actors, sets, camera, effects | Our own 3D engine | `engine/` |
| Musician and sound person | Music and sounds made from maths | `studio/sound.py` |
| Editor | Joins picture and sound | `studio/finish.py` |
| Quality checker | Measures the finished video | `output/my_story/report.txt` |

**Good to know:** this does *not* use the Roblox app. It is our own 3D engine that draws a similar blocky style. You need no Roblox account, and nothing is uploaded to Roblox.

### Small dictionary

| Word | Meaning |
|---|---|
| Shot | One piece of picture between two cuts |
| Hook | The first 1-3 seconds that stop the thumb |
| Transition | How one shot changes into the next |
| VFX | Visual effects: fire, magic circles, lightning |
| SFX | Sound effects: whoosh, boom, roar |
| HUD panel | The little game box, like `LEVEL 28,821` |
| Render | Drawing all pictures of the video. 30 pictures per second |
| Still | One single picture, for a quick check |
| Mood | The light and colour of a scene |
| LUFS | A number for how loud a video feels. We aim for -14 |
| Plan / JSON | A text file with a strict form that the program can read |

## 3. Everything you asked for, and where it is

| You asked for | How it is solved | Chapter |
|---|---|---|
| An agent that makes "In this town" videos | One command makes the finished video | 4, 5 |
| "Just by giving the script" | Script in, `final.mp4` out | 4 |
| Codex can build everything from scratch | Build steps plus all source code in this file | 5, 19 |
| Works on Codex, Antigravity, Claude and any AI | Plain files and plain commands, no special plug-in | 1, 5 |
| Good graphics, design, look | Soft plastic 3D, light moods, 17 places, crowds | 8, 9 |
| VFX and effects | 18+ effects placed on the spoken word | 11 |
| Voice pack | 15 ready voices: narrator, hero, king, monster and more | 13 |
| The same familiar voice feeling | Tuned to the measured speed and pitch of your reference videos | 13 |
| Voice from the internet | A free voice model, downloaded once, that then works offline | 13 |
| Best hook | Second-by-second hook recipe and check | 7 |
| Transitions | Six kinds, with rules for when to use each | 11 |
| Ending | Twist, cliffhanger and follow card | 7, 14 |
| Captions | One word at a time, timed to the voice | 12 |
| Music and sound | Music follows the story, sounds follow the action | 14 |
| Suggest ideas | `ideas` command plus an idea method for the AI | 7 |
| "Everything AI does" | The AI writes, directs, checks, repairs and packages | 4, 16 |
| Use the reference zip and go through every little thing | Full breakdown of all four videos with numbers | 6 |
| Makes people wait to see what happens | Open questions, planted details, twist | 7 |
| Very detailed, beginners understand it | Part A, dictionary, problem table | 1-5, 17 |

## 4. Making a video, step by step

### 4.1 Write the script file

Save it as `stories/my_story.txt`:

```text
# title: The Smallest Egg
# cast: Leo = hero, Nolan = rival, Kael = professor
# question: Which beast would hatch for you?

In this town, every kid gets a beast egg on their tenth birthday.
The bigger the egg, the stronger the beast.
Then it was my turn. My egg was the size of a grape.
[Nolan] "Maybe it's a chicken!"

Then, on the day of the tournament, the sky turned red.
```

- Lines starting with `#` are settings. **They are all optional.** A script with no settings also works.
- Normal lines are read by the storyteller.
- `[Nolan]` gives that sentence to Nolan's own voice.
- An empty line makes a slightly longer pause.

| Setting | Example | What it does |
|---|---|---|
| `# title:` | `The Smallest Egg` | Name of the video |
| `# cast:` | `Leo = hero, Mia = girl` | Who plays whom (roles are in chapter 9) |
| `# question:` | `What would you do?` | Comment question on the end card |
| `# end:` | `FOLLOW \| FOR \| PART 2` | Text of the end card |
| `# voice:` | `storyteller` | Narrator voice (chapter 13) |
| `# voice file:` | `my_voice.mp3` | Use **your own recording** instead |
| `# music:` | `auto`, `epic`, `dark`, `none` | Music style |
| `# music file:` | `music/my_song.mp3` | Your own music |
| `# music volume:` | `0.8` | Quieter (below 1) or louder (above 1) |
| `# place:` | `school` | Keep the automatic director in one place |

### 4.2 Fast way: one command

```powershell
python studio.py make stories/my_story.txt
```

This does everything alone. It is fast, but the automatic director only understands key words. Think of it as a **draft**.

### 4.3 Best way: the AI directs (use this for videos you post)

| Step | Command or action | Result |
|---|---|---|
| 1 | AI improves the script with chapter 7. **You say yes.** | `stories/my_story.txt` |
| 2 | `python studio.py plan stories/my_story.txt` | Voice and a first plan |
| 3 | AI rewrites `my_story.plan.json` shot by shot with chapters 7-14 | A real directed plan |
| 4 | `python studio.py stills stories/my_story.txt` | One picture per shot in `stills_sheet.jpg` |
| 5 | AI **looks at the pictures** and repairs bad shots | Better plan |
| 6 | `python studio.py render stories/my_story.txt` | The finished video |
| 7 | AI reads `report.txt`, looks at `hook_strip.jpg` and `contact_sheet.jpg`, repairs | Final video |
| 8 | **You watch it** once with sound and once without | You decide |

Only changed shots are drawn again, so a repair is quick.

### 4.4 What you get in `output/my_story/`

| File | What it is |
|---|---|
| `final.mp4` | **The video.** 1080x1920, 30 pictures per second |
| `publish.txt` | Titles, description, pinned comment, hashtags |
| `contact_sheet.jpg` | One picture from every shot |
| `hook_strip.jpg` | The first 3 seconds, one picture every 0.25 s |
| `report.txt` | The quality report |
| `voice.wav`, `mix.wav`, `words.json` | Voice alone, full sound, time of each word |

### 4.5 How to ask for changes

Say what you **feel**. The AI finds the technical answer.

| You say | The AI changes |
|---|---|
| "The start is boring" | Shot 1: a stranger object, a bigger camera dive, a shorter first line |
| "The dragon should feel huge" | Low camera, tiny hero in front, shake, crowd scared |
| "Too fast, I can't follow" | Fewer shots, or a slower voice |
| "The joke doesn't land" | Close-up, still camera, `off` crowd, then a reaction shot |
| "Music is too loud" | `# music volume: 0.7` |

## 5. Building the agent (instructions for the AI)

**AI: do these steps in order. Do not skip the checks. Explain each step to the user in one simple sentence. Ask before downloading or installing.**

### Step 1: Check the computer

| Needed | Check | If missing |
|---|---|---|
| Python 3.10-3.13 | `python --version` | python.org, tick "Add to PATH" |
| Node.js 20 or newer | `node --version` | nodejs.org, LTS version |
| ffmpeg, full build | `ffmpeg -version` | Windows: `winget install Gyan.FFmpeg`. Mac: `brew install ffmpeg` |
| Chrome or Edge | Usually there | google.com/chrome |
| About 3 GB free space | | Voice files and pictures need it |
| A graphics card | Recommended | Without one it may still work, but slowly. Use `--workers 1` |

### Step 2: Unpack the source code

Create `unpack.py` next to this guide with exactly this content, then run `python unpack.py`:

```python
import pathlib, re
text = pathlib.Path("TOWN_VIDEO_AGENT_GUIDE.md").read_text(encoding="utf-8")
for name, body in re.findall(r"^### FILE: (\S+)\n+`{4}\w*\n(.*?)^`{4}$", text, re.S | re.M):
    f = pathlib.Path(name)
    if f.exists():
        print("kept, already there:", name); continue
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(body, encoding="utf-8", newline="\n")
    print("wrote", name)
```

It never overwrites a file that already exists. You should now have:

```text
town-video-agent/
  TOWN_VIDEO_AGENT_GUIDE.md   this guide
  AGENTS.md CLAUDE.md GEMINI.md   short rules that point each AI to this guide
  setup.py                    installs what is needed, once
  studio.py                   the main command
  package.json
  engine/                     3D: people, animals, places, effects, camera, captions
  studio/                     voice, director, sound, finishing, ideas
  stories/                    your scripts and plans
  music/  sounds/             optional: your own files (create when needed)
  output/                     finished videos
```

### Step 3: Install (once, needs internet)

```powershell
python setup.py
```

It installs the 3D library and fonts, makes a private Python folder (`.venv`), and downloads the voice model (about 340 MB) and the word-timing model (about 500 MB to download, 630 MB unpacked). It is safe to run again: finished parts are skipped. Sandboxed AIs such as Codex may need the user's permission for internet access here.

### Step 4: Check the parts

```powershell
python studio.py catalog
```

```powershell
python studio.py voices
```

The first must print the lists of places, actions and effects. The second must print the voices.

### Step 5: Make the sample

```powershell
python studio.py stills stories/the_smallest_egg.txt
```

Look at `output/the_smallest_egg/stills_sheet.jpg`. If the pictures are good:

```powershell
python studio.py make stories/the_smallest_egg.txt
```

Done means: `final.mp4` plays, every line in `report.txt` says OK, and you looked at the pictures yourself.

### Step 6: Tell the user

Say in simple words what works, what does not, and where the video is. **Never say "it works" without having looked at the result.**

### If the source code cannot be used

Build it again from the rules in Part B. Do it in this order and get each one working before the next: (1) one blocky person in one place as a still, (2) 30 pictures per second to mp4, (3) voice and word times, (4) captions on the words, (5) plan file and camera, (6) more places, roles and creatures, (7) effects, (8) sound, (9) automatic director, (10) quality report. The most important technical rule: **every picture is a pure function of time.** `renderAt(12.4)` must always draw the same picture. Use no real clock and no unseeded random numbers, or crowds and sparks will flicker.

---

# PART B: DIRECTOR'S BOOK

## 6. What the reference videos really do

All four videos in the reference zip were measured (length, cuts, loudness, voice) and looked at.

| | Video 1: beast academy | Video 2: necromancer | Video 3: magical ring | Video 4: product ad |
|---|---|---|---|---|
| Length | 88.0 s | 117.8 s | 104.4 s | 20.9 s |
| Words | 289 | 340 | 277 | 61 |
| Words per second | 3.29 | 2.89 | 2.66 | 2.93 |
| Cuts (about) | 48 | 53 | 58 | - |
| Longest gap between words | 0.88 s | 2.48 s | 2.96 s | - |
| Loudness | -14.2 LUFS | -14.1 LUFS | -14.1 LUFS | -14.3 LUFS |
| Voice pitch, middle | 205 Hz | 195 Hz | 186 Hz | - |

**Video 1, the dragon egg.** Almost everything happens in **one great hall**. The story moves by *changing the light*: gold and cyan when safe, red in danger, gold again, then bright day outside. The magic circle in the floor changes colour with the mood. Lesson: one good place with four lights is better than ten poor places.

**Video 2, the necromancer.** Every hero has **their own colour world**: fire red, pink, cyan, purple. The viewer knows who has power without reading. A castle by day, then a purple crypt, then an arena at sunset. Game panels such as "TRAINING DAY 24" and "NEW SUMMON ACQUIRED" explain time and progress. It ends on a black card: FOLLOW FOR PART 2, white with a yellow last line.

**Video 3, the magical ring.** The best hook of the four: a **giant gold ring flies past the camera** while the camera dives to the hero in a pillar of light. Many game panels with huge numbers. Very big things next to very small people: a giant golem, an obelisk, a portal in a red sky. It ends before the answer.

**Video 4, the ad.** Uses the same style to sell a product, with whole-phrase captions. Good for studying the look, not the story.

### The common recipe

1. The first words are always **"In this town, …"**.
2. A new picture about every 1.2 to 3.5 seconds, usually near 2.
3. Square heads, **big eyes**, chunky hair, simple clear clothes.
4. One strong light colour per scene.
5. Places are **full of people**. An empty town feels cheap.
6. Glowing circles on the floor, pillars of light, giant beasts.
7. One small-letter white word with a thick black edge, a little below the middle.
8. The hero is often seen **from behind**, with the huge thing in front.
9. The camera almost never stands completely still.
10. Voice, music and sound never leave a dead silent hole.
11. It ends on a question.

**Use the recipe, not the content.** Do not copy the stories, characters, names, pictures or sound of these creators. That is their work, and platforms can remove copies.

## 7. Story: hook, waiting, twist, ending, ideas

### 7.1 The shape

| Part | Share of the video | What happens |
|---|---|---|
| 1. Rule | 0-6% | "In this town, [strange rule]." |
| 2. Proof | 6-15% | Someone else shows how the rule works. A number or level helps |
| 3. The exception | 15-25% | The hero is the only one who is different. People laugh |
| 4. Small hope | 25-40% | The hero tries. It fails. We begin to like them |
| 5. Danger | 40-55% | The light changes. Something huge arrives |
| 6. The strong fail | 55-65% | The rival who laughed loses in seconds |
| 7. The turn | 65-80% | The hero's "useless" thing does something |
| 8. Twist | 80-95% | The rule meant something else all along |
| 9. New question | last 3-5 s | A bigger problem, then the follow card |

### 7.2 The hook, second by second

| Time | Picture | Sound |
|---|---|---|
| 0.0-0.3 s | The strange thing is already visible. The camera is already diving. No logo, no slow fade | Voice starts at about 0.1 s, soft magic sound |
| 0.3-1.0 s | A **readable face** in the middle | "In this town…" |
| 1.0-2.5 s | The rule is *shown*, not only spoken | Rule is said |
| 2.5-4.0 s | First big proof, or a game panel | Boom or flash |

Hook test. All five must be yes:

1. Can a person with the sound **off** see something strange within 1 second?
2. Is the first sentence under about 12 words?
3. Does it make the viewer ask "why?" or "what about you?"
4. Is there one clear main character?
5. Would the first picture still look interesting as a thumbnail?

Hook sentence patterns:

- In this town, everyone gets **X** at age **Y**. *Mine was empty.*
- In this town, **normal thing** is forbidden. *Nobody would tell me why.*
- In this town, your **ordinary thing** decides your **future**.
- In this town, you can never **simple action** after **time**. *Last night, I did.*
- In this town, everybody can see a number above your head. *Mine was going down.*

### 7.3 Make people wait

- **Plant early, use late.** A tiny detail in the first 15 seconds must return in the twist.
- Always keep **one question open**. Answer one only after you opened the next.
- Every 10-15 seconds something gets bigger, stranger or worse.
- Use *but* and *so*, not *and then*.
- Short sentences, 4 to 12 words. One idea in each. If you cannot draw a sentence, rewrite it.
- Use exact things: "the size of a grape" is better than "very small".
- A joke just before danger makes the danger stronger.
- Never let the hero win by pure luck. The planted detail must cause it.

### 7.4 Length

45 to 90 seconds is about **130 to 270 words** at roughly 3 words per second.

### 7.5 The ending

1. The twist must change the meaning of the **first sentence**. Example: "This town was never built on a hill. It was built on her back."
2. One last short line that opens a bigger question.
3. A black card: `FOLLOW` / `FOR` / `PART 2`, last line yellow, and a question that is easy to answer in the comments.

If the story is complete, use another honest ending, for example `# end: WOULD YOU | OPEN IT?`. Only promise Part 2 if you will make it.

### 7.6 Ideas on demand

Offline idea machine:

```powershell
python studio.py ideas
```

For better ideas, the AI combines one from each column, makes 20, throws away everything it has seen before, and shows the best 10 with **hook, big moment, twist and why people will comment**:

| Strange rule about… | The hero is… | Twist |
|---|---|---|
| shadows, names, clocks, eggs, doors, walls, dreams, birthdays, masks, pets, colours | the only one without it, the weakest, the one who broke it, the first in 300 years | the rule protected everyone, the villain was helping, the town is alive, the prize was a prison, the hero made the rule |

Score each 1-5 on: understood in one second, easy to show in 3D, new, emotional, good for part 2. Make only ideas with 20 or more out of 25.

### 7.7 Prompt: from rough idea to script

> Write an "In this town" script of 150-200 words from this idea: [IDEA]. Follow chapter 7. First sentence under 12 words. Plant one small detail in the first 15 seconds that causes the twist. Every sentence must be easy to show with blocky characters. Use at most 5 places, chosen from chapter 9. End with a bigger question. Then list: the planted detail, the big moment, the twist, and the five hook answers.

## 8. The look

| Thing | Rule |
|---|---|
| Material | Smooth toy plastic with soft edges, never realistic skin |
| Bodies | Square head, block body, two block arms, two block legs. About 5.4 units tall |
| Faces | Large, simple, drawn. Big eyes. One clear feeling |
| Clothes | 2-3 strong colours. The hero must be recognisable as a small shape |
| Hero | Keep the same colours in the whole video, and use a colour the crowd does not have |
| Light | One sun with soft shadows, sky light, a coloured rim light from behind |
| Glow | Only magic, eyes, lamps and lava glow. If everything glows, nothing does |
| Depth | Something in front, the actor in the middle, a big shape behind |
| Crowd | Different hair, skin and shirts. They react to the story |
| Textures | Drawn in code, so there are no copied pictures |

### Colour tells the feeling

| Feeling | Mood name | Use for |
|---|---|---|
| Safe, funny, start | `day`, `gold` | Rule, proof, happy moments |
| Adventure, last fight | `sunset`, `evening` | Tournament, hero moment |
| Quiet, alone | `night` | Bedroom, secret |
| Dark magic | `purple` | Crypts, spirits |
| Danger | `red` | Sky turns, giant arrives |
| Strange, poison | `green` | Potions, slime |
| Cold, fight weather | `snowday`, `storm` | Snow, lightning |
| Mystery | `dark`, `space` | Void, planet |

Change the mood **on a word**, for example on "red" in "the sky turned red". Keep one mood for several shots.

## 9. The catalog: everything the engine can show

**Places:** castle, hall, arena, crypt, graveyard, prison, throne, street, school, forest, snow, bedroom, shop, temple, volcano, world, void

**People:** hero, girl, friend, rival, professor, king, mayor, guard, knight, necromancer, villain, witch, mother, father, grandma, grandpa, teacher, chef, police, student, villager, princess, skeleton, robot

**Creatures:** wolf, lion, dog, cat, bear, horse, dragon, golem, chicken, slime, snowman

**Actions, people:** idle, talk, walk, run, cheer, laugh, point, scared, shock, raise, cast, attack, block, kneel, reach, fall, sleep, sit, cross, think, sad, jump, wave, float, power, hold, sneak

**Extra actions, creatures:** roar, rise, fly, bow, descend

**Faces:** neutral, smile, happy, laugh, angry, yell, shock, scared, sad, cry, smug, closed, determined, evil, tired, love, dead, glow

**Things in the hand:** staff, sword, shield, book, torch, phone, egg, burger, ring, lantern

**Effects:** runes, pillar, aura, explosion, shockwave, fire, portal, lightning, shield, cracks, confetti, smoke, sparkle, crystals, meteors, beam, hearts, coins, egg, sign, chest

**Screen effects:** flash, shake, alert, glitch, slowzoom

**Crowd:** idle, cheer, laugh, scared, shock, angry, bow, run, off

If the story needs something that is missing, first find an honest replacement (a "wizard school" can be `hall`). If it is important, the AI adds it in `engine/`: a new place in `places.js`, a role in `people.js`, an animal in `creatures.js`, an effect in `fx.js`.

## 10. Camera

### Where to stand

Positions are seen from the camera. `x`: minus is left, plus is right. `z`: plus is nearer to the camera, minus is farther away.

```text
                 sky (0,-22)
                 far (0,-14)
 backleft (-5,-6)   back (0,-7)   backright (5,-6)
farleft (-6.5,-1)                 farright (6.5,-1)
   left (-3.2,0)   center (0,0)   right (3.2,0)
                 front (0,4.5)
                 [ camera ]
```

You can use a name (`"at": "left"`) or numbers (`"at": [-2, 3]`).

### Shot sizes

| `shot` | What you see | Use for |
|---|---|---|
| `wide` | Whole place, small person | New place, big thing, lonely hero |
| `player` | Whole person and surroundings, like a game | The normal shot |
| `full` | Whole person at eye level | Action, two people |
| `medium` | Waist up | Talking |
| `close` | Face | Feeling, joke, secret. About 10-15% of shots |
| `low` | From the ground upward | Giants, villains |
| `hero` | Slightly from below | Hero moment |
| `top` | From above | Trapped, magic circle |
| `drone` | High and far | The whole town |
| `insert` | A small thing | Egg, key, ring |

### Camera moves

| `move` | Feeling |
|---|---|
| `push` | Slowly closer: tension. The normal move |
| `pull` | Away: alone, or a surprise appears |
| `orbit` | Around: power, hero |
| `glide` | Sideways: calm story telling |
| `crane` | From high down to the person: a new place |
| `rise` | Upward: something is huge |
| `crash` | Very fast to the face: shock, joke |
| `dive` | Flying in: the hook |
| `static` | Still: a joke, or silence before a boom |

### Rules

1. Two neighbouring shots must differ clearly in size or angle.
2. Start a new place with `wide`, or with a strange detail.
3. Something very big needs something very small in the same picture.
4. After a big event show a **reaction**.
5. Turn faces toward the camera. Backs only when we look at the thing with the hero.
6. In most shots of the story, show more than one person. A crowd counts.
7. Median shot 1.2-2.6 s. No shot over 5 s.
8. The camera must never be inside a wall, a tree or a head. `stills` and `report.txt` warn about shots to check, and the AI must also look.

Special camera: `{"over": "leo", "on": "kael", "side": "left"}` looks over Leo's shoulder at Kael. For full control use `{"pos": [2,5,50], "pos_to": [1,5,46], "look": [0,24,-46], "look_to": [0,34,-46], "fov": 62}`.

## 11. Transitions and VFX

### Transitions

A plain cut is the normal choice. If every cut is special, none is.

| `transition` | Use it when | Sound |
|---|---|---|
| `cut` | Most shots | None, or a very soft whoosh |
| `whip` | We jump to another place | Whoosh |
| `zoom` | We enter a thought, a home, a memory, a planet | Whoosh and soft boom |
| `flash` | Magic, a hit, a reveal | Boom |
| `glitch` | The world breaks, the sky changes | Digital sound |
| `black` | Before a secret, or time has passed | Quiet |

Rough guide: 70-80% plain cuts, and never the same special transition three times in a row.

### Effects

| Moment | Effects | Extra |
|---|---|---|
| Someone is chosen | `pillar`, `runes`, `sparkle` | Game panel |
| Someone has power | `aura` | `orbit` camera |
| A hit | `explosion` or `shockwave`, `shake` | Crowd `run` |
| A giant walks | `cracks`, `shake` | `low` camera |
| Something arrives | `portal`, `smoke`, `lightning` | Mood changes |
| Danger is announced | `alert`, `glitch` | Red panel |
| Victory | `confetti` | Crowd `cheer` |
| Love, care | `hearts` | Warm light |
| Money | `coins`, `chest` | Gold panel |
| Town built on something | `cracks`, `rise` camera | Everybody looks |

**Place effects on the spoken word.** `"t": "@smashed"` starts the effect exactly when "smashed" is said. `"t": "@smashed+0.2"` is 0.2 s later.

Every effect must answer *what caused this?* Use one main effect per shot and at most two helpers. Do not cover the face. Do not flash many times in a row: that can hurt people with photosensitive epilepsy.

### Game panels and stickers

```json
"hud": {"title": "Leo", "lines": [{"t": "Beast level: {0>99999}", "c": "green"}], "color": "green", "t": 0.2}
```

`{0>99999}` counts up. Colours: `cyan`, `green`, `red`, `gold`, `purple`. Use panels for the rule, a level, time passed or a warning. At most 3 short lines, about 4-8 panels per video.

```json
"sticker": {"text": "HA HA!", "dur": 1.1, "y": 0.16}
```

Stickers are for reactions: `!`, `???`, `HA HA!`, `ZZZ`. The special text `lines` draws speed lines. At most one in about four shots.

## 12. Captions

| Setting | Value |
|---|---|
| Words at once | 1 |
| Timing | From the real time of each spoken word |
| Letters | Small letters, thick round font (Fredoka Bold) |
| Colour | White, thick black edge |
| Place | 60% of the way down the picture |
| Size | 92 on a 1080 wide picture |
| Special word | Yellow. Only 5-8 in the whole video |

In a shot: `"highlight": ["red"]`. For the whole video: `"caption": {"size": 92, "y": 0.6, "highlight": "#ffd23b"}`.

Keep important things away from the edges: apps put buttons on the right and text at the bottom. Safe area: x 120-900, y 240-1260 on a 1080x1920 picture.

## 13. The voice pack

### The familiar feeling

The storytellers in the three story references speak at **2.7-3.3 words per second** with a middle pitch near **186-205 Hz**: young, bright, quick, a little excited, almost no pauses. The default voice `storyteller` is tuned toward those numbers.

It is a **similar type of voice, not the same person**. Copying a real creator's voice without permission is not built in: it can break the law and platform rules, and it can cost you the channel. To get even closer to the feeling, use one of these:

1. **Your own voice.** Record the script on your phone and write `# voice file: my_voice.mp3`. This is the most special option, because nobody else has it.
2. A voice you have permission or a licence for. Export its audio and use it the same way.
3. Try the other voices below and change speed and pitch in the `VOICES` list in `studio/voice.py`.

### Voices

| Name | Good for | Name | Good for |
|---|---|---|---|
| `storyteller` | **Narrator (default)** | `wise` | Professor, grandpa |
| `hero` | Young hero | `king` | King, mayor |
| `girl` | Girl, princess | `deep` | Guard, knight |
| `boy` | Best friend | `granny` | Grandma, witch |
| `rival` | Bully | `dark` | Villain, necromancer |
| `warm` | Mother, teacher | `monster` | Golem, dragon |
| `calm` | Calm narrator | `system` | Game voice, robot |
| `british` | Chef, second narrator | | |

A character's role picks the voice by itself. To choose another: `"kael": {"role": "professor", "voice": "king"}` in the plan.

### Rules

- The storyteller tells about 85-95% of the story. Characters say only short, strong lines.
- The first word starts at about 0.1 s.
- Pauses 0.15-0.3 s. One longer pause (0.6-1 s) before the biggest secret is allowed.
- Full stops give the voice rhythm: "It lasted. Two. Seconds."
- If a name is spoken wrongly, spell it as it sounds.
- Always listen once from start to end. An AI cannot truly judge whether a voice *feels* right. You can.

**How it works:** the Kokoro voice model speaks each sentence on your computer, ffmpeg adjusts pitch and clarity, and the Parakeet model listens to the result and finds the time of every word. No internet, no key and no payment after setup.

## 14. Music, sound effects, ending sound

### Order of importance

1. Voice. Always clear
2. The sound of the important action
3. Music
4. Crowd and wind

### Music

Made by code, so there is nothing to copy and no licence to buy. `auto` changes the style with the story:

| Style | When |
|---|---|
| `wonder` | Rule, magic, start |
| `fun` | Laughing, jokes |
| `sad` | Hero alone |
| `tension` | Red sky, waiting |
| `dark` | Crypt, villain |
| `epic` | Fight, giant, big reveal |

The music becomes quieter while someone speaks.

**Own music:** put the file in `music/` and write `# music file: music/song.mp3`. Use only music you are allowed to use. A file called "Roblox background music" is not automatically free: check the maker's rules first.

### Sounds

Placed automatically: whoosh, boom, explosion, shimmer, ui, pop, roar, thunder, rumble, fire, sword, shield, riser, portal, step.

- Add one by hand: `"sound": {"name": "riser", "t": 0.2, "volume": 0.5}`.
- Replace one: put your file in `sounds/`, for example `sounds/roar.wav`.
- Sound and picture must hit in the **same moment**.
- The crowd laughs, cheers and screams with the story.
- One second of near quiet before the biggest boom makes it feel twice as big.
- The end card gets one boom and a bright sound.

Final loudness: -14 LUFS, peaks under -0.5 dB.

## 15. The plan file

`stories/my_story.plan.json` is the shooting plan. A complete shot:

```json
{
  "say": "The giant dropped from a portal",
  "why": "the biggest thing so far, so we see it from far away",
  "place": "arena",
  "mood": "red",
  "crowd": "scared",
  "transition": "glitch",
  "actors": [
    {"id": "giant", "at": "back", "action": "descend", "face_to": "camera"},
    {"id": "leo", "at": [1, 9], "action": "scared", "face_to": "giant"}
  ],
  "camera": {"shot": "wide", "move": "push", "angle": 0, "on": "giant"},
  "fx": [
    {"type": "portal", "color": "#1fe0b8", "at": "sky", "y": 30, "size": 9},
    {"type": "shake", "t": "@portal", "power": 1.4}
  ],
  "hud": {"title": "Warning", "lines": ["Unknown giant"], "color": "red", "t": "@dropped"},
  "highlight": ["giant"]
}
```

### Rules the program checks

1. Put all `say` texts together and you must get the **exact script**, same words, same order, nothing missing.
2. Every actor `id` must be in `cast`.
3. Only names from chapter 9 are allowed.
4. A word after `@` must be spoken **in that shot**.

If something is wrong, the program says which shot and which words.

### All fields

| Field | Values |
|---|---|
| `actors[].at` / `to` | Position / walk to this position |
| `actors[].action`, `then`, `then_at` | First action, second action, when it changes |
| `actors[].expression`, `then_expression` | Face |
| `actors[].face_to` | `camera`, `away`, another actor's id, a position, or degrees |
| `actors[].item`, `scale`, `y` | Thing in hand, size, height above ground |
| `actors[].from`, `until` | Appear and disappear time |
| `camera.angle`, `zoom`, `tilt`, `follow` | Side angle, closer, crooked, follow a walking person |
| `camera.on` | Whom to look at, one id or a list |
| `fx[].type`, `color`, `at`, `t`, `dur`, `size`, `power`, `y` | The effect |
| `fx[].text` | Text for `sign` |
| `hud`, `sticker`, `sound` | One, or a list |

At the top of the plan: `title`, `cast`, `music`, `end`, `shots`. Cast example with changed looks: `"lion": {"role": "lion", "mane": "#7fd8ff", "body": "#5a78b8"}`.

### Turning a sentence into a shot

Ask these seven questions for every sentence:

1. **What is the one thing** the viewer must understand?
2. How can I **show** it, not only say it?
3. How can it be bigger, funnier or stranger **without changing the story**?
4. Who is there, and what do they feel?
5. From where do I look?
6. Which word is the hit? Put the effect there.
7. Does it look different from the shot before?

| Sentence | Weak | Strong |
|---|---|---|
| "My egg was the size of a grape." | Boy stands there | Close-up, sad face, panel: BEAST LEVEL: 0 |
| "Everyone laughed." | Boy laughs | Tiny boy alone in a huge laughing hall |
| "It lasted two seconds." | Rival stands | Lion lies on the ground, sticker: 2 SECONDS |
| "Two red eyes opened behind the castle." | Someone looks | Eyes bigger than the towers rise behind the castle |

The full example is `stories/the_smallest_egg.plan.json` in chapter 19. Read it before writing your first plan.

## 16. The AI's working rules

**AI: follow these for every video.**

1. The user's story comes first. Improve it, but do not replace it. Show script changes and get a yes before making the video.
2. If the user only gives a script and says "make it", do not ask technical questions. Choose well and continue.
3. Always write your own plan. The automatic plan is only the start.
4. **Look at the pictures.** A good report does not mean a good video.
5. Repair everything you see in one round, then check only the changed shots.
6. Keep old versions. `--fresh` saves the old plan as a backup before making a new one.
7. Never use other people's characters, names, stories, voices or music without permission.
8. Tell the truth: what works, what does not, what you could not check. You cannot judge the voice by ear, so ask the user to listen.
9. Speak simply. The user is not a programmer.
10. Never post anything or log in anywhere unless the user clearly asks.

### Check before you show it

**First 3 seconds:** strange thing visible at once · readable face · voice starts immediately · moving camera

**Every shot:** I understand it without sound · face visible · nothing in front of the camera · nobody cut off by accident · different from the shot before · caption readable

**Whole video:** at most 8 places, better 3-5 · crowd reacts · colour changes with the feeling · the planted detail returns · the twist changes the first sentence · no silent hole · ending asks a question

**Numbers:** 1080x1920 · 30 fps · median shot 1.2-2.6 s · 2.6-4.7 words per second · no pause over 1.6 s · -16 to -13 LUFS

### What is honest to expect

- The automatic director finds key words. It does not understand jokes, irony or "it". That is why the AI should rewrite the plan.
- It can choose a poor camera for giants. Check those shots first.
- The look is blocky and toy-like, close to the references but not identical to Roblox.
- No tool can promise that a video goes viral. This one gives you the craft that the successful examples share. The idea still decides.

## 17. Problems and solutions

| Problem | Solution |
|---|---|
| `python` is not found | Install Python and tick "Add to PATH", open a new terminal. On Mac use `python3` |
| "Not set up yet" or "voice model is missing" | Run `python setup.py` again |
| `ffmpeg` is not found | Install it, then close and open the terminal and the AI app |
| Error with `rubberband` | Your ffmpeg is a small build. Install a full build. Emergency fix: in `studio/voice.py` replace the filter by `asetrate=24000*PITCH,aresample=44100,atempo=1/PITCH` with real numbers |
| "No Chrome or Edge found" | Install Chrome, or run `npx playwright-core install chromium` |
| Some pictures are empty or it stops | Use `--workers 1`, close games, run the same command again |
| Very slow | Is the graphics card used? Update the driver. Try 2, then 3 workers |
| "say does not follow the script" | The plan and script have different words. Correct the shot named in the message |
| I changed the script | Change the `say` texts too, or run `make` with `--fresh` for a new plan |
| Camera is in a wall | Change `angle`, use a nearer shot, or move the actor toward `center` |
| Actor is cut off | Use `player` instead of `close`, or put both actors in `on` |
| Giant does not fit | `shot: wide`, `on: giant`, actor `at: back` |
| Scene is too dark | Another `mood`. Do not make everything glow |
| Captions are too early or late | Check that the word-timing model is installed (`python setup.py`) |
| A name is spoken wrongly | Spell it as it sounds |
| Music too loud | `# music volume: 0.7` |
| Codex cannot download | Allow internet access for that step, or run `python setup.py` yourself in a terminal |

## 18. Posting, rights and next steps

### Posting

- Cover picture: the strangest shot, a face, at most 3-4 words.
- Title: the rule, without the twist. Example: *In this town, every kid gets a beast egg…*
- 3 to 5 fitting hashtags are enough.
- Pin the comment question and answer early comments.
- Post Part 2 soon, and begin it with one sentence about what happened.
- After 48 hours look at the curve that shows when people leave. Leaving in the first 3 seconds: change the hook. Leaving in the middle: that part is too long. Good watching but few comments: ask a better question.
- Check the app's current rules for AI-made content and turn on its AI label where required.

### Rights

| Part | Where it comes from |
|---|---|
| 3D models, textures, music, sounds | Made by the code in this guide |
| three.js, playwright-core | Free open source (MIT, Apache 2.0) |
| Fredoka and Rajdhani fonts | Free fonts (SIL Open Font License) |
| Kokoro voice | Open model (Apache 2.0) |
| Parakeet word timing | Open model by NVIDIA (CC BY 4.0). Check its page if you share the model itself |
| "Roblox" | A trademark of Roblox Corporation. Say "Roblox-style", and do not pretend to be official |

Licences can change, so check them again before you sell this as a product.

### Good next steps

1. Make three videos with the same hero. A series is easier to follow than single videos.
2. Build one new place per video. After ten videos you own a whole world.
3. Record your own voice for one video and compare.
4. Keep a list: hook, views, how many watched to the end. Make more of what works.

---

# PART C: SOURCE CODE

## 19. All files

**AI: do not read this part line by line and do not type it again. Unpack it with the script in chapter 5, step 2.** Open a single file only when you must change it.

### FILE: AGENTS.md

````markdown
# Town Video Agent
You turn a script into a finished vertical "In this town..." blocky 3D story video. The user is a beginner: use simple words.

1. Read `TOWN_VIDEO_AGENT_GUIDE.md` chapters 1-18 before the first video. Never read chapter 19 line by line: it is the source code that is already unpacked here.
2. Not installed yet (no `node_modules`)? Follow chapter 5. Ask before downloading.
3. The user gives a script: follow chapter 4.3. `plan` -> rewrite the plan yourself with chapters 7-15 -> `stills` -> look and repair -> `render` -> look and repair -> show `output/<name>/final.mp4`.
4. The user wants ideas: chapter 7.6.
5. Obey the working rules and checklist in chapter 16. Look at the pictures before you say it is good.
6. Do not clone real people's voices and do not copy other creators' stories, characters or music.

Commands: `python studio.py make|plan|stills|render <script>`, `python studio.py ideas|voices|catalog`
````

### FILE: CLAUDE.md

````markdown
Read and follow `AGENTS.md` in this folder. It holds all rules for this project.
````

### FILE: GEMINI.md

````markdown
Read and follow `AGENTS.md` in this folder. It holds all rules for this project.
````

### FILE: package.json

````json
{
  "name": "town-video-agent",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "description": "Script in, finished blocky 'In this town' story short out.",
  "dependencies": {
    "@fontsource/fredoka": "5.1.0",
    "@fontsource/rajdhani": "5.1.0",
    "playwright-core": "1.49.1",
    "three": "0.169.0"
  }
}
````

### FILE: setup.py

````python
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
````

### FILE: studio.py

````python
#!/usr/bin/env python3
"""TOWN VIDEO AGENT - script in, finished 9:16 story video out.

  python studio.py make    stories/my_story.txt     everything: voice, plan, pictures, sound, video, report
  python studio.py plan    stories/my_story.txt     voice + a first plan.json (then improve plan.json by hand or with an AI)
  python studio.py stills  stories/my_story.txt     one quick picture per shot, to check before the full render
  python studio.py render  stories/my_story.txt     render the plan as it is now (only changed shots are drawn again)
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
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); ap.add_argument('cmd', choices='make plan stills render ideas voices catalog'.split()); ap.add_argument('script', nargs='?'); ap.add_argument('--workers', type=int, default=3); ap.add_argument('--fresh', action='store_true'); ap.add_argument('--seed', type=int); o = ap.parse_args()
    from studio import ideas
    if o.cmd == 'ideas': return print(ideas.make(8, o.seed))
    if o.cmd == 'catalog': return print(node('x', 'catalog', quiet=True))
    venv(); from studio import director, finish, plan as P, sound, voice; from studio.common import load, read_script, save
    if o.cmd == 'voices': return print('\n'.join(f'{k:12} based on Kokoro {v[0]}, speed {v[1]}, pitch {v[2]}' for k, v in voice.VOICES.items()))
    if not o.script or not Path(o.script).exists(): sys.exit(f'Script not found: {o.script}')
    src = Path(o.script); out = ROOT / 'output' / src.stem; out.mkdir(parents=True, exist_ok=True); meta, segs = read_script(src); pf = src.with_suffix('.plan.json'); T = time.time(); say = lambda s: print(f'[{time.time() - T:5.0f}s] {s}', flush=True)
    if not segs: sys.exit('The script is empty.')
    cat = ROOT / 'output' / '.cache' / 'catalog.json'; newest = max(f.stat().st_mtime for f in (ROOT / 'engine').iterdir())
    if not cat.exists() or cat.stat().st_mtime < newest: save(cat, json.loads(node('x', 'catalog', quiet=True)))
    if o.fresh and pf.exists(): b = pf.with_name(f'{src.stem}.plan.{int(time.time())}.bak.json'); shutil.move(pf, b); say(f'old plan kept as {b.name}')
    draft = None if pf.exists() else director.make(segs, meta, src.stem); pl = draft or load(pf); say(f'voice: {len(segs)} sentences'); words = voice.make(segs, meta, pl['cast'], out); say(f'{len(words)} words, {words[-1]["e"]:.1f} s of speech')
    if draft: save(pf, draft); say(f'plan written: {pf.name} ({len(draft["shots"])} shots)')
    R = P.resolve(pl, words, load(cat)); save(out / 'resolved.json', R)
    if o.cmd == 'plan': return say(f'next: improve {pf.name}, then  python studio.py stills {o.script}')
    if o.cmd == 'stills':
        d = out / 'stills'; [f.unlink() for f in d.glob('still_*.jpg')] if d.exists() else None; ts = [round(s['start'] + (s['end'] - s['start']) * .6, 3) for s in R['shots']]; node(out / 'resolved.json', 'stills', d, ','.join(map(str, ts))); from studio.common import run
        run(['ffmpeg', '-v', 'error', '-y', '-framerate', 1, '-i', d / 'still_%03d.jpg', '-vf', f'scale=220:-2,tile=8x{-(-len(ts) // 8)}', '-frames:v', 1, '-update', 1, out / 'stills_sheet.jpg'])
        for a in json.loads(node(out / 'resolved.json', 'audit', quiet=True)):
            if not a['free'] or (a['heads'] and not any(h['in'] for h in a['heads'])): print(f'  look at shot {a["shot"] + 1}: ' + ('something blocks the camera' if not a['free'] else 'the subject is out of frame'))
        return say(f'look at {out.relative_to(ROOT) / "stills_sheet.jpg"} (shots run left to right)')
    say('drawing pictures'); node(out / 'resolved.json', 'frames', out / 'frames', o.workers)
    say('music and sound effects'); n = sound.make(R, meta, out, {k for k, v in R['cast'].items() if v['role'] in load(cat)['creatures']}); say(f'{n} sound effects placed'); finish.assemble(out, R); finish.sheets(out, R); t, ok = finish.report(out, R, json.loads(node(out / 'resolved.json', 'audit', quiet=True))); finish.publish(out, R, segs, meta); print('\n' + t); say(f'DONE: {(out / "final.mp4").relative_to(ROOT)}')
if __name__ == '__main__': main()
````

### FILE: studio/__init__.py

````python
````

### FILE: studio/common.py

````python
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
                if norm(s): segs.append({'text': s.strip(), 'speaker': who, 'para': para})
    return meta, segs
````

### FILE: studio/voice.py

````python
"""Text to speech on your own computer (Kokoro, free, commercial use allowed) + the exact time of every word (Parakeet)."""
import difflib, hashlib, re, subprocess, sys
import numpy as np
from .common import ROOT, SR, load, model, norm, run, save
# name: (Kokoro voice, speed, pitch, extra ffmpeg filter). 'storyteller' is tuned to the measured pitch of the viral references (~170-205 Hz) - it is not a copy of anyone's voice.
VOICES = {
    'storyteller': ('am_eric', 1.1, 1.17, ''), 'hero': ('am_fenrir', 1.08, 1.3, ''), 'girl': ('af_bella', 1.05, 1.04, ''), 'warm': ('af_heart', 1.05, 1, ''), 'calm': ('am_michael', 1.05, 1, ''), 'british': ('bm_george', 1.12, 1.04, ''),
    'boy': ('am_puck', 1.05, 1.42, ''), 'rival': ('am_liam', 1.08, 1.14, ''), 'wise': ('bm_george', 1.0, .92, ''), 'king': ('bm_lewis', 1.02, .97, ''), 'deep': ('am_onyx', 1.0, .88, ''), 'granny': ('bf_emma', .95, 1.08, ''),
    'dark': ('am_onyx', .94, .76, 'aecho=0.8:0.7:45|80:0.35|0.2'), 'monster': ('am_onyx', .88, .62, 'aecho=0.8:0.8:30|60:0.45|0.3'), 'system': ('af_nicole', 1.12, 1, 'aecho=0.8:0.88:8:0.5,highpass=f=300'),
}
ROLE_VOICE = {'hero': 'hero', 'girl': 'girl', 'friend': 'boy', 'rival': 'rival', 'professor': 'wise', 'king': 'king', 'mayor': 'king', 'guard': 'deep', 'knight': 'deep', 'necromancer': 'dark', 'villain': 'dark', 'witch': 'granny', 'mother': 'warm', 'princess': 'girl', 'grandma': 'granny', 'teacher': 'warm', 'grandpa': 'wise', 'chef': 'british', 'robot': 'system', 'golem': 'monster', 'dragon': 'monster', 'skeleton': 'dark'}
_k = _r = None
def tts(text, v):
    global _k
    voice, speed, pitch, fx = VOICES.get(v) or (v, 1.05, 1, '')
    f = ROOT / 'output' / '.cache' / (hashlib.md5(f'{text}|{voice}|{speed}|{pitch}|{fx}|2'.encode()).hexdigest() + '.f32')
    if f.exists(): return np.fromfile(f, np.float32)
    if _k is None:
        from kokoro_onnx import Kokoro
        a, b = model('kokoro-v1.0*.onnx'), model('voices-v1.0.bin')
        if not a or not b: sys.exit('The voice model is missing. Run:  python setup.py')
        _k = Kokoro(str(a), str(b))
    say = re.sub(r'["“”]', '', text).replace('—', ', ')
    a, sr = _k.create(say, voice=voice, speed=speed, lang='en-gb' if voice[0] == 'b' else 'en-us')
    af = ','.join(x for x in [f'rubberband=pitch={pitch}:formant=shifted' if pitch != 1 else '', fx, 'highpass=f=75,equalizer=f=3200:t=q:w=1.2:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=6:release=90:makeup=2'] if x)
    r = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', af, '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-'], input=np.asarray(a, np.float32).tobytes(), capture_output=True)
    if r.returncode: sys.exit('voice effect failed: ' + r.stderr.decode()[-500:])
    x = np.frombuffer(r.stdout, np.float32).copy(); on = np.where(np.abs(x) > .012)[0]
    if len(on): x = x[max(0, on[0] - 600):on[-1] + 2600]
    x *= .5 / (np.sqrt(np.mean(x ** 2)) * 4 + 1e-6); x = np.tanh(x)
    f.parent.mkdir(parents=True, exist_ok=True); x.tofile(f); return x
def heard(x16):
    """[(word, start)] as recognised, or None if the word-timing model is not installed"""
    global _r
    d = model('sherpa-onnx-nemo-parakeet*')
    if not d: return None
    if _r is None:
        import sherpa_onnx
        _r = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f'{d}/encoder.int8.onnx', decoder=f'{d}/decoder.int8.onnx', joiner=f'{d}/joiner.int8.onnx', tokens=f'{d}/tokens.txt', model_type='nemo_transducer', num_threads=4)
    s = _r.create_stream(); s.accept_waveform(16000, x16); _r.decode_stream(s); out = []
    for tok, ts in zip(s.result.tokens, s.result.timestamps):
        if tok.startswith((' ', '▁')) or not out: out.append([tok.strip(' ▁'), float(ts)])
        else: out[-1][0] += tok
    return [w for w in out if w[0]]
def align(words, x, sr=SR):
    """start and end of each script word inside one clip"""
    n = len(x) / sr; wt = np.array([len(norm(w)) + 1.6 + (2.2 if re.search(r'[,;:]$', w) else 0) for w in words], float); c = np.concatenate([[0], np.cumsum(wt)]) / wt.sum(); guess = c[:-1] * (n - .1)
    from numpy import interp
    m = max(1, int(n * 16000)); h = heard(interp(np.arange(m) / 16000, np.arange(len(x)) / sr, x).astype(np.float32)); st = [None] * len(words)
    if h:
        for b in difflib.SequenceMatcher(a=[norm(w) for w in words], b=[norm(w[0]) for w in h], autojunk=False).get_matching_blocks():
            for k in range(b.size): st[b.a + k] = h[b.b + k][1]
    known = [(i, s) for i, s in enumerate(st) if s is not None]
    if not known: st = list(guess)
    else:
        pts = [(-1e-6, 0.0)] + [(guess[i], s) for i, s in known] + [(n, n)]; pts.sort(); st = [s if s is not None else float(np.interp(guess[i], [p[0] for p in pts], [p[1] for p in pts])) for i, s in enumerate(st)]
    for i in range(1, len(st)): st[i] = max(st[i], st[i - 1] + .05)
    return [(s, min(n, st[i + 1] if i + 1 < len(st) else n)) for i, s in enumerate(st)]
def make(segs, meta, cast, out):
    """writes voice.wav + words.json. Returns the word list"""
    import wave
    nar = meta.get('voice', 'storyteller'); own = meta.get('voice file')
    if own:
        p = (ROOT / own) if (ROOT / own).exists() else own; x = np.frombuffer(run(['ffmpeg', '-v', 'error', '-i', p, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB', '-f', 'f32le', '-ar', SR, '-ac', 1, '-']), np.float32).copy(); x *= .12 / (np.sqrt(np.mean(x ** 2)) + 1e-6)
        W = [(w, i) for i, s in enumerate(segs) for w in s['text'].split() if norm(w)]; H = []; step = SR * 25
        for k in range(0, len(x), step):
            c = x[k:k + step]; m = int(len(c) / SR * 16000); H += [[w, t + k / SR] for w, t in heard(np.interp(np.arange(m) / 16000, np.arange(len(c)) / SR, c).astype(np.float32)) or []]
        if not H: sys.exit('Your own recording needs the word-timing model. Run:  python setup.py')
        st = [None] * len(W)
        for b in difflib.SequenceMatcher(a=[norm(w) for w, _ in W], b=[norm(h[0]) for h in H], autojunk=False).get_matching_blocks():
            for j in range(b.size): st[b.a + j] = H[b.b + j][1]
        ok = [i for i, s in enumerate(st) if s is not None]
        if len(ok) < len(W) * .5: sys.exit('Less than half of the script was recognised in your recording. Is it the same text?')
        st = np.interp(range(len(W)), ok, [st[i] for i in ok]); words = [{'w': w, 's': round(float(st[i]), 3), 'e': round(float(min(st[i + 1] if i + 1 < len(W) else len(x) / SR, st[i] + 1.2)), 3), 'line': l} for i, (w, l) in enumerate(W)]
    else:
        parts, words, t = [], [], .12; parts.append(np.zeros(int(t * SR), np.float32))
        for i, s in enumerate(segs):
            who = s['speaker']; v = nar
            if who: v = (cast.get(who) or {}).get('voice') or ROLE_VOICE.get((cast.get(who) or {}).get('role'), who if who in VOICES else nar)
            x = tts(s['text'], v); ws = [w for w in s['text'].split() if norm(w)]
            for w, (a, b) in zip(ws, align(ws, x)): words.append({'w': w, 's': round(t + a, 3), 'e': round(t + b, 3), 'line': i})
            gap = .16 if i + 1 < len(segs) and segs[i + 1]['para'] == s['para'] else .3; parts += [x, np.zeros(int(gap * SR), np.float32)]; t += len(x) / SR + gap
        x = np.concatenate(parts)
    x = np.clip(x, -1, 1)
    with wave.open(str(out / 'voice.wav'), 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x * 32767).astype('<i2').tobytes())
    save(out / 'words.json', words); return words
````

### FILE: studio/director.py

````python
"""The automatic director: script -> first draft of the shot plan. An AI (or you) then improves plan.json.
It works from word lists, so it always runs, offline and free. It is a good draft, not the final taste."""
import hashlib, re
from .common import norm
def find(t, table):
    for k, words in table:
        if re.search(r'\b(' + words + r')\b', t): return k
PLACE = [('graveyard', r'graveyard|cemetery|graves?|tombs?|buried'), ('crypt', r'crypt|underground|cave|catacombs?|dungeon|beneath|skeletons?|bones'), ('prison', r'prison(er)?|cell|jail|locked (me|him|her|us)|chains?'), ('throne', r'throne|king\'?s? (room|hall)|palace|queen|mayor\'?s? office'),
         ('arena', r'arena|tournament|battle|opponent|duel|fight(ing)?|stadium|championship|match'), ('hall', r'academy|great hall|ceremony|council|professor|hall|library'), ('school', r'school|class(room|mates?)?|teacher|homework|exam|lesson'), ('snow', r'snow(ball|man|y)?|ice|winter|frozen|christmas'),
         ('forest', r'forest|woods|trees?|jungle|camp(ing)?'), ('bedroom', r'bed(room)?|woke up|asleep|pillow|my (house|room)|(at|it|went|came|ran) home|midnight'), ('shop', r'shop|store|restaurant|burgers?|pizza|market|cafe|sells?|bought|buy'), ('volcano', r'volcano|lava|hell|underworld'), ('temple', r'temple|ancient|thousands of years|shrine|sky island|tower'),
         ('world', r'entire world|whole world|the earth|planet|universe'), ('street', r'street|road|neighbou?rs?|houses?|bus|cars?|police|traffic'), ('castle', r'castle|kingdom|village|town square|square|gates?|warriors?|knights?|heroes?|magic(al)?|dragons?|guardian|beasts?|egg')]
MOOD = [('red', r'red sky|sky turned|blood|curse[ds]?|forbidden|warning|apocalypse|doom|destroy(ed)?|evil'), ('night', r'night|midnight|moon|dark(ness)?|stars'), ('purple', r'necromancer|shadows?|undead|spirits?|ghosts?|cemetery'), ('storm', r'storm|rain|thunder|lightning'), ('sunset', r'sunset|evening|tournament|arena'), ('green', r'poison|toxic|witch|slime'), ('day', r'morning|next day|sun(ny|rise)?|birthday')]
ROLE = [('necromancer', r'necromancer|reaper|dark lord'), ('professor', r'professor|wizard|headmaster|sage|elder|master'), ('king', r'king|emperor'), ('mayor', r'mayor|president|boss|billionaire'), ('princess', r'princess|queen|empress'), ('guard', r'guards?|soldiers?'), ('knight', r'knights?|warriors?|champion|swordsman'), ('villain', r'villain|demon|devil|enemy'), ('witch', r'witch'), ('teacher', r'teacher|miss|principal'), ('mother', r'mother|mom|mum|mama'), ('father', r'father|dad|papa'), ('grandma', r'grandma|grandmother|old woman'), ('grandpa', r'grandpa|grandfather|old man'), ('chef', r'chef|cook'), ('police', r'police(man)?|cops?|officer'), ('rival', r'rival|bully|opponent'), ('friend', r'best friend|friend|brother'), ('girl', r'girl|sister'), ('skeleton', r'skeletons?'), ('robot', r'robot'),
        ('dragon', r'dragons?'), ('wolf', r'wol(f|ves)'), ('lion', r'lions?|tiger'), ('golem', r'golem|giant|guardian|titan|stone creature|colossus'), ('bear', r'bears?'), ('dog', r'dogs?|puppy'), ('cat', r'cats?|kitten'), ('horse', r'horses?|unicorn'), ('chicken', r'chickens?'), ('slime', r'slimes?'), ('snowman', r'snowman|snowmen')]
BEASTS = {'dragon', 'wolf', 'lion', 'golem', 'bear', 'dog', 'cat', 'horse', 'chicken', 'slime', 'snowman'}
ACT = [('fall', r'fell|falls?|collapsed|knocked|defeated|died|crash(ed)?'), ('laugh', r'laugh(ed|ing|s)?|joke|mocked'), ('scared', r'scared|terrified|afraid|froze|trembl\w+|hid|scream(ed|ing)?|panic\w*'), ('shock', r'gasp(ed)?|shock(ed)?|suddenly|couldn\'t believe|stared|impossible|realized|discovered|vanished|disappeared'), ('attack', r'attack(ed|s)?|swung|punch(ed)?|hit|fought|struck|charged|smash(ed)?|destroyed|sword'), ('run', r'ran|run(ning)?|rushed|chased|escaped?|fled'), ('walk', r'walk(ed|ing)?|went|entered|arrived|stepped|followed|left|returned|came'), ('cheer', r'cheer(ed|ing)?|won|celebrat\w+|happy|victory|party'), ('cast', r'magic|spell|summon(ed)?|cast|fire|power(s|ful)?|glow\w*|lightning'), ('raise', r'raised|lifted|held up|chose|chosen|chooses?'), ('kneel', r'knelt|bow(ed)?|begged'), ('point', r'yell(ed)?|shout(ed)?|point(ed)?|ordered|get out|stop'), ('sad', r'sad|cried|crying|alone|lost|weakest|useless|nobody|never|poor'), ('reach', r'touch(ed)?|reached|picked up|took|grabbed|opened|hand'), ('float', r'fl(ew|y|ying)|floated|rose'), ('sleep', r'slept|asleep|sleeping'), ('think', r'thought|wondered|remember\w*|why|how'), ('talk', r'said|told|asked|whispered|explained|replied|says?|called')]
BACT = [('rise', r'emerged|burst|rose|appeared|awoke|woke|summon\w*|hatched|came out'), ('attack', r'attack(ed)?|charged|leaped|bit|swiped|struck|swung'), ('fall', r'fell|collapsed|defeated|crash(ed)?|died'), ('fly', r'fl(ew|y|ying)|soared|wings'), ('bow', r'lowered|bow(ed)?|gentle|friend|touched'), ('sleep', r'slept|sleeping|asleep'), ('descend', r'descended|landed|dropped|came down'), ('roar', r'roar(ed|s)?|scream\w*|massive|gigantic|huge|eyes|teeth|giant|enormous'), ('walk', r'walk\w*|step\w*|followed')]
FXW = [('explosion', r'explod(ed|es)|explosion|burst|blew up|shattered|smashed|destroyed', '#ff7a1e'), ('lightning', r'lightning|thunder|storm', '#9fd8ff'), ('portal', r'portal|sky (opened|split|turned)|gate to', '#1fe0b8'), ('shield', r'shield|defen[sc]e|protect(ed|ion)?|barrier', '#3fe8ff'), ('fire', r'fire|flames?|burn(ed|ing)?|flaming', '#ff7a1e'), ('cracks', r'ground (began|shook|cracked|split)|shaking|earthquake|cracked|shook', '#ff4a1e'), ('coins', r'coins?|gold|money|rich(er|est)?|million', '#ffc62e'), ('hearts', r'love[ds]?|kiss|crush', '#ff4b7a'), ('egg', r'egg', '#c22638'), ('chest', r'chest|treasure', '#ffc62e'), ('smoke', r'smoke|vanished|disappeared|dust', '#8a8690'), ('crystals', r'crystals?|ice|frozen', '#7fe0ff'), ('pillar', r'receives?|received|chosen|chooses?|blessing|title|hero|birthday|level(ed)? up', '#ffe07a'), ('aura', r'power(s|ful)?|curse[ds]?|glow(ed|ing)?|magic(al)?|strongest', '#b14bff'), ('runes', r'spell|symbol|ritual|summon(ed)?|ceremony|rule|system', '#3fe8ff'), ('confetti', r'won|winner|celebrat\w+|party|victory', '#ffd23b')]
CROWD = [('cheer', r'cheer\w*|won|celebrat\w+|tournament|loved|crowd went'), ('laugh', r'laugh\w*|joke|mocked|useless'), ('run', r'everyone ran|fled|ran away'), ('scared', r'scream\w*|terrified|dragon|monster|attack\w*|emerged|shook|warning'), ('shock', r'gasp\w*|silent|stared|nobody|impossible|froze')]
NOTNAME = set('i in the a an this that my his her our your their its but and so then when if for from every everyone nobody no one two three finally suddenly instead even only just because before after until while what why how who where he she it we they you there now once not never all most some warning level unknown at on to as is was'.split())
STEP = 'thirteen fourteen fifteen sixteen seventeen eighteen nineteen'
def h(s): return int(hashlib.md5(s.encode()).hexdigest()[:8], 16)
def cast_from(segs, meta):
    cast, alias = {'hero': {'role': 'hero'}}, {}
    for pair in filter(None, re.split(r'[,;]', meta.get('cast', ''))):
        a, _, b = pair.partition('='); b = b.strip().lower() or 'villager'; cast[norm(a)] = {'role': b, **({'name': a.strip()})}; alias[norm(a)] = norm(a)
        if b == 'hero': cast.pop('hero', None); alias['hero'] = norm(a)
    seen = {}; full = ' '.join(s['text'] for s in segs)
    for m in re.finditer(r"(?<![.!?\"“”'] )(?<!^)\b(?:(Professor|King|Queen|Princess|Mayor|Captain|Sir|Lord|Master|Doctor|Miss|Mr|Mrs)\.? )?([A-Z][a-z]{2,})\b", full):
        n = norm(m[2])
        if n in NOTNAME or n in alias: continue
        seen.setdefault(n, [m[2], m[1], 0]); seen[n][2] += 1
    pool = ['rival', 'friend', 'girl', 'student', 'villager']
    for n, (name, title, c) in seen.items():
        role = find((title or '').lower() + ' ' + n, ROLE)
        if not role and (c < 2 or not re.search(rf'\b{name}\b[^.]*\b(said|yelled|shouted|asked|stepped|stared|laughed|ran|was|had|looked|smiled|froze)\b|{name}\'s', full)): continue
        cast[n] = {'role': role or pool[len([1 for v in cast.values() if v['role'] in pool]) % len(pool)], 'name': name}; alias[n] = n
    return cast, alias
def chunks(words):
    """split one sentence into pieces of ~3-9 words, at commas and joining words"""
    out, cur = [], []
    for i, w in enumerate(words):
        left = len(words) - i - 1; cur.append(w)
        if left >= 3 and ((re.search(r'[,;:—]$', w) and len(cur) >= 3) or (len(cur) >= 6 and norm(words[i + 1]) in {'and', 'but', 'because', 'so', 'when', 'before', 'until', 'while', 'that', 'where', 'who', 'then', 'from', 'with', 'to', 'into'}) or len(cur) >= 10): out.append(cur); cur = []
    return out + [cur] if cur else out
def merged(segs):
    """one-word sentences join the next one, so no shot lasts only a few frames"""
    out = []
    for s in segs:
        if out and out[-1]['speaker'] == s['speaker'] and len(out[-1]['text'].split()) < 2: out[-1] = {**s, 'text': out[-1]['text'] + ' ' + s['text']}
        else: out.append(dict(s))
    return out
def number_hud(t, raw):
    m = re.search(r'\blevel ([\w,\- ]+?)(?=[.,!?]|$| and| than| to )', t)
    if m and len(m[1]) < 26: return {'title': 'Level', 'lines': [m[1]], 'color': 'green'}
    m = re.search(r'\b((?:\w+teen|ten|twenty|thirty|\d+)(?:th|st|nd|rd|eenth)?) (birthday)', t)
    if m: return {'title': 'Special day', 'lines': [f'{m[1]} birthday'], 'color': 'cyan'}
    m = re.search(r'\b((?:[a-z]+|[\d,]+)(?: hundred| thousand| million)?) (years|days|hours|months|minutes|seconds|weeks)\b (later|ago|passed)?', t)
    if m and m[1] not in ('of', 'the', 'few', 'many', 'some', 'every', 'for'): return {'title': 'Time', 'lines': [f'{m[1]} {m[2]} {m[3] or ""}'.strip()], 'color': 'gold'}
    if re.search(r'\bwarning\b|forbidden', t): return {'title': 'Warning', 'lines': [raw.strip(' .!')[:26]], 'color': 'red'}
def make(segs, meta, name):
    segs = merged(segs)
    cast, alias = cast_from(segs, meta); hero = alias.get('hero', 'hero'); shots, place, mood, prev, look = [], None, None, [], 0; force = meta.get('place'); allt = ' '.join(s['text'] for s in segs).lower()
    doom = False; default = force or find(allt, PLACE) or 'castle'; since = 0; here = [hero]
    for si, s in enumerate(segs):
        raw = s['text']; full = raw.lower().replace('’', "'"); p = find(full, PLACE); p = None if p == 'castle' and place and not re.search(r'castle|kingdom|village|square|gates?', full) else p; m = find(full, MOOD); start = True
        if force: p = force
        for ci, c in enumerate(chunks([w for w in raw.split() if norm(w)])):
            t = ' '.join(c).lower().replace('’', "'"); idx = len(shots); cp = find(t, PLACE) if not force else None; cp = None if cp == 'castle' and p != 'castle' else cp
            newp = (cp if cp and since >= 2 else None) or (p if start and p and (since >= 3 or place is None) else None) or place or default
            if newp != place: since = 0; mood = 'red' if doom and newp not in ('bedroom', 'shop') else None
            place = newp; since += 1
            if m == 'red' and re.search(r'sky|forbidden|apocalypse', full): doom = True
            if m == 'day': doom = False
            if m == 'storm' and place in ('hall', 'throne', 'crypt', 'prison', 'bedroom', 'shop', 'school'): m = None
            if m and start and not (doom and m != 'red'): mood = m if not (m == 'day' and place in ('hall', 'throne', 'arena', 'crypt', 'prison', 'graveyard')) else None
            # who is in the picture
            who = []
            for w in re.findall(r"[a-z']+", t):
                w = norm(re.sub(r"'s$", '', w))
                if w in alias and alias[w] not in who and w != 'hero': who.append(alias[w])
            for role, pat in ROLE:
                if re.search(r'\b(' + pat + r')\b', t) and not any(cast[x]['role'] == role for x in who):
                    k = next((n for n, v in cast.items() if v['role'] == role), role); cast.setdefault(k, {'role': role}); who.append(k)
            if s['speaker'] and s['speaker'] in cast: who = [s['speaker']] + [x for x in who if x != s['speaker']]
            if re.search(r"\b(i|me|my|i'm|i'd|mine|myself)\b", t) and not s['speaker'] and hero not in who: who.insert(0, hero) if re.search(r"\bi\b|\bi'", t) else who.append(hero)
            if not who: who = [x for x in here[:1]] or [hero]
            who = who[:3]; here = who; A, beast = [], [x for x in who if cast[x]['role'] in BEASTS]; ppl = [x for x in who if x not in beast]; quote = s['speaker'] or re.search(r'["“]', raw)
            act = find(t, ACT) or ('talk' if quote else 'cheer' if idx == 0 else ['hold', 'talk', 'idle', 'think', 'cross'][idx % 5]); lead = who[0]; giants = [x for x in beast if cast[x]['role'] not in ('dog', 'cat', 'chicken', 'slime', 'snowman')]
            if place in ('world',): ppl, beast = [], []
            pos = [['center'], ['left', 'right'], ['left', 'center', 'right']][min(len(ppl), 3) - 1] if ppl else []
            for i, x in enumerate(ppl):
                a = {'id': x, 'at': pos[i], 'action': act if x == lead or len(ppl) == 1 else ('scared' if act in ('attack', 'point') else 'idle'), 'face_to': 'camera'}
                if giants: a['at'] = [[-2.4, 6], [2.6, 6], [0, 7]][i]; a['face_to'] = beast[0]; a['action'] = 'scared' if act in ('scared', 'shock', 'idle') else act
                elif len(ppl) == 2 and idx: a['face_to'] = ppl[1 - i]
                if a['action'] in ('walk', 'run') and not giants: a['at'] = [[-1, -5], [2, -5], [-3, -6]][i]; a['to'] = [[0, 1.5], [3, .5], [-3, .5]][i]
                A.append(a)
            for i, x in enumerate(beast):
                r = cast[x]['role']; small = r in ('dog', 'cat', 'chicken', 'slime', 'snowman'); A.append({'id': x, 'at': ([3, 0] if ppl else 'center') if small else ['back', [-7, -6]][i % 2], 'action': find(t, BACT) or ('idle' if small else 'roar'), 'face_to': 'camera'})
            # camera: hook wide-to-close, then rotate through sizes so no two neighbours look the same
            big = [x for x in beast if cast[x]['role'] not in ('dog', 'cat', 'chicken', 'slime', 'snowman')]
            if idx == 0: cam = {'shot': 'player', 'move': 'dive', 'angle': 0}
            elif big: cam = {'shot': ['wide', 'low', 'wide', 'close'][look % 4], 'move': ['push', 'push', 'orbit', 'crash'][look % 4], 'on': big[0], 'angle': [0, 14, -16, 20][look % 4]}; look += 1
            elif place == 'world': cam = {'shot': 'wide', 'move': 'push', 'on': 'center', 'angle': 0}
            elif since == 1: cam = {'shot': 'wide', 'move': 'push', 'angle': [0, 12, -12][idx % 3]}
            elif quote or act in ('shock', 'scared', 'sad', 'think'): cam = {'shot': ['medium', 'close', 'player'][look % 3], 'move': ['push', 'crash', 'glide'][look % 3], 'angle': [16, -14, 24][look % 3]}; look += 1
            else: cam = {'shot': ['player', 'full', 'hero', 'medium', 'wide', 'player'][look % 6], 'move': ['orbit', 'glide', 'push', 'push', 'crane', 'pull'][look % 6], 'angle': [14, -20, 10, -12, 0, 24][look % 6]}; look += 1
            if len(ppl) > 1 and not big and cam['shot'] in ('close', 'medium'): cam['shot'] = 'player'
            if len(ppl) > 1 and not big: cam['on'] = ppl
            sh = {'say': ' '.join(c), 'place': place, 'mood': mood, 'actors': A, 'camera': cam, 'fx': [], 'why': f'auto: {act}'}
            f = next(((k, w, col) for k, w, col in FXW if re.search(r'\b(' + w + r')\b', t)), None); lastfx = shots[-1]['fx'][0]['type'] if shots and shots[-1]['fx'] else None
            if f and f[0] != lastfx and place != 'world':
                k, w, col = f; mm = re.search(r'\b(' + w + r')\b', t); key = norm(mm[0].split()[0]); at = big[0] if big else (A[0]['id'] if A and k in ('aura', 'pillar', 'runes', 'shield', 'hearts', 'smoke') else 'far' if k in ('portal', 'lightning') else 'back' if k in ('explosion', 'fire', 'crystals') else [3.4, 1] if k in ('egg', 'chest') else 'center')
                sh['fx'].append({'type': k, 'color': col, 'at': at, 't': f'@{key}' if k in ('explosion', 'cracks', 'confetti', 'coins', 'pillar') else 0, **({'size': 5} if k == 'runes' else {})})
            if big and not sh['fx']: sh['fx'].append({'type': 'cracks', 'color': '#ff4a1e', 'at': big[0], 't': 0})
            hud = number_hud(t, ' '.join(c)); 
            if hud: sh['hud'] = hud
            if place not in ('bedroom', 'world', 'volcano'):
                cr = find(t, CROWD); sh['crowd'] = cr or ('scared' if big else ('idle' if place in ('castle', 'hall', 'arena', 'school', 'throne', 'street', 'shop', 'temple') else 'off'))
            if re.search(r'\?', raw) and ci == 0 and not hud: sh['sticker'] = {'text': '???', 'dur': 1.0}
            if act == 'shock' and not hud and not big: sh['sticker'] = {'text': '!', 'color': 'red', 'dur': .8}; sh['fx'].append({'type': 'shake', 'power': .5, 't': 0})
            if idx: sh['transition'] = ('whip' if since == 1 and idx % 2 else 'zoom' if since == 1 else 'flash' if f and f[0] in ('explosion', 'pillar', 'lightning') else 'cut')
            shots.append(sh); start = False
    end = [x.strip() for x in meta.get('end', 'FOLLOW | FOR | PART 2').split('|')]
    return {'title': meta.get('title') or name.replace('_', ' ').title(), 'cast': cast, 'music': meta.get('music', 'auto'), 'end': {'lines': end, 'question': meta.get('question', '')}, 'shots': shots}
````

### FILE: studio/plan.py

````python
"""plan.json (written by the director, an AI or you) + the spoken words -> resolved.json with exact seconds."""
import re, sys
from .common import FPS, norm
BASE = {'size': 92, 'y': .6, 'highlight': '#ffd23b', 'upper': False}
def check(plan, cat):
    e = []; roles = cat['roles'] + cat['creatures']
    for k, v in plan['cast'].items():
        if v.get('role') not in roles: e.append(f'cast "{k}": unknown role "{v.get("role")}". Use one of: {", ".join(roles)}')
    for i, s in enumerate(plan['shots']):
        w = f'shot {i + 1} ("{s.get("say", "")[:34]}")'
        def one(x, l, n):
            if x and x not in l: e.append(f'{w}: unknown {n} "{x}". Use one of: {", ".join(l)}')
        one(s.get('place'), cat['places'], 'place'); one(s.get('mood'), cat['moods'], 'mood')
        for a in s.get('actors', []):
            if a.get('id') not in plan['cast']: e.append(f'{w}: "{a.get("id")}" is not in the cast'); continue
            beast = plan['cast'][a['id']].get('role') in cat['creatures']
            for q in ('action', 'then'): one(a.get(q), cat['actions'] + (['roar', 'rise', 'fly', 'bow', 'descend'] if beast else []), 'action')
            one(a.get('expression'), cat['faces'], 'expression')
        for f in s.get('fx') or []: one(f.get('type'), cat['fx'], 'effect')
        one((s.get('camera') or {}).get('shot'), 'wide player full medium close low top drone insert hero'.split(), 'camera shot'); one((s.get('camera') or {}).get('move'), 'push pull orbit glide crane rise crash dive static'.split(), 'camera move'); one(s.get('transition'), 'cut whip zoom flash glitch black'.split(), 'transition'); one(s.get('crowd'), 'idle cheer laugh scared shock angry bow run off'.split(), 'crowd')
    return e
def resolve(plan, words, cat):
    err = check(plan, cat); i, out = 0, []
    for n, s in enumerate(plan['shots']):
        w = [norm(x) for x in s.get('say', '').split() if norm(x)]; got = [norm(x['w']) for x in words[i:i + len(w)]]
        if not w: err.append(f'shot {n + 1}: "say" is empty'); continue
        if w != got: err.append(f'shot {n + 1}: "say" does not follow the script. Expected the next words to be: "{" ".join(x["w"] for x in words[i:i + len(w) + 2])}" but the plan says: "{s["say"]}"'); break
        out.append((s, i, i + len(w))); i += len(w)
    else:
        if i < len(words): err.append(f'The plan stops too early. Words without a shot: "{" ".join(x["w"] for x in words[i:i + 12])} ..."')
    if err: sys.exit('plan.json has problems:\n - ' + '\n - '.join(err[:14]))
    fr = lambda t: round(t * FPS) / FPS; shots, t0 = [], 0.0
    for k, (s, a, b) in enumerate(out):
        end = fr(words[b]['s'] - .05) if b < len(words) else fr(words[-1]['e'] + .35); end = max(end, t0 + 4 / FPS); ws = words[a:b]
        def sec(v):
            if isinstance(v, str) and v.startswith('@'):
                m = re.match(r'@([^+\-]+)([+\-][\d.]+)?$', v); q = next((x for x in ws if norm(x['w']) == norm(m[1])), None) or next((x for x in ws if norm(m[1]) in norm(x['w'])), None) if m else None
                if q is None: err.append(f'shot {k + 1}: the word in "{v}" is not spoken in this shot'); return 0
                return round(max(0, q['s'] - t0 + float(m[2] or 0)), 3)
            return {x: sec(y) for x, y in v.items()} if isinstance(v, dict) else [sec(y) for y in v] if isinstance(v, list) else v
        shots.append({**sec({x: y for x, y in s.items() if x not in ('say', 'why', 'highlight')}), 'start': round(t0, 4), 'end': round(end, 4), 'text': s['say']})
        for h in s.get('highlight', []):
            for x in ws:
                if norm(x['w']) == norm(h): x['hi'] = True
        t0 = end
    if err: sys.exit('plan.json has problems:\n - ' + '\n - '.join(err))
    e = plan.get('end')
    if e: shots.append({'black': True, 'start': round(t0, 4), 'end': round(t0 + (2.6 if e.get('question') else 1.7), 4), 'end_card': e}); t0 = shots[-1]['end']
    return {'title': plan.get('title', ''), 'fps': FPS, 'duration': round(t0, 4), 'cast': plan['cast'], 'caption': {**BASE, **plan.get('caption', {})}, 'music': plan.get('music', 'auto'), 'shots': shots, 'words': words}
````

### FILE: studio/sound.py

````python
"""Music and sound effects made from maths: no downloads, no copyright claims.
Put your own files in sounds/<name>.wav (roar.wav, boom.wav ...) to replace any effect, and use '# music file: music/mysong.mp3' for your own music."""
import wave
import numpy as np
from .common import ROOT, SR, run
R = np.random.default_rng(7); PI2 = 2 * np.pi
T = lambda d: np.arange(int(d * SR)) / SR
def filt(x, lo=None, hi=None):
    n = len(x); X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR)
    if lo: X *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1e-3)) ** 6)
    if hi: X *= 1 / np.sqrt(1 + (f / hi) ** 6)
    return np.fft.irfft(X, n)
noise = lambda n: R.standard_normal(n)
def env(n, a, d, p=1.0): t = np.arange(n) / SR; return np.clip(t / max(a, 1e-4), 0, 1) * np.exp(-np.maximum(0, t - a) / d) ** p
def sweep(f0, f1, d, k=1.0): t = T(d); f = f1 + (f0 - f1) * np.exp(-t * k * 5 / d); return np.sin(PI2 * np.cumsum(f) / SR)
def smooth(x, w):
    """running average (same result as a convolution, thousands of times faster)"""
    h = w // 2; c = np.cumsum(np.concatenate([[0.0], np.pad(x, (h, w - h), 'edge')])); return (c[w:] - c[:-w])[:len(x)] / w
nz = lambda x: x / (np.max(np.abs(x)) + 1e-9)
def verb(x, s=1.2, w=.3): k = int(s * SR); ir = noise(k) * np.exp(-np.arange(k) / SR / (s * .22)); n = len(x) + k; y = np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(ir, n), n); return np.concatenate([x, np.zeros(k)]) + nz(y) * w * np.max(np.abs(x))
def whoosh(d=.42): n = int(d * SR); x = noise(n); b = [filt(x, 250, 900), filt(x, 700, 2600), filt(x, 1800, 7000)]; t = np.linspace(0, 1, n); return nz(sum(q * np.exp(-((t - c) / .2) ** 2) for q, c in zip(b, (.3, .5, .66))))
def boom(d=1.6): x = sweep(150, 34, d, 2) * env(int(d * SR), .002, .4); y = filt(noise(len(x)), 40, 1400) * env(len(x), .001, .13); return nz(np.tanh(2.2 * (x + .7 * y)))
def explosion(): x = boom(2.0); y = filt(noise(len(x)), 60, 3200) * env(len(x), .003, .42); return nz(np.tanh(1.8 * (x + 1.0 * y)))
def shimmer(d=1.3): t = T(d); return nz(verb(sum(np.sin(PI2 * f * t + k) * env(len(t), .02 + k * .05, .32) * np.roll(np.ones(len(t)), 0) for k, f in enumerate([1046, 1318, 1568, 2093, 2637, 3136])), 1.2, .35))
def ui(): t = T(.16); return nz(np.concatenate([np.sin(PI2 * 880 * t) * env(len(t), .003, .05), np.sin(PI2 * 1318 * t) * env(len(t), .003, .08)]))
def pop(): return nz(sweep(320, 1100, .12, .6) * env(int(.12 * SR), .003, .05))
def roar(d=1.7):
    t = T(d); n = len(t); f = 74 * (1 + .25 * np.sin(np.pi * t / d)) * (1 + .05 * filt(noise(n), None, 30) * 30); ph = np.cumsum(f) / SR; x = sum(((ph * m) % 1 - .5) * a for m, a in ((1, 1), (.5, .9), (1.51, .5))); x = x * (1 + .8 * np.sin(PI2 * 27 * t)) + .9 * filt(noise(n), 200, 2400)
    y = filt(x, 260, 720) * 1.3 + filt(x, 900, 1700) * .8 + filt(x, 40, 170); e = np.clip(t / .12, 0, 1) * np.clip((d - t) / .6, 0, 1); return nz(verb(np.tanh(2.6 * nz(y)) * e, 1.0, .25))
def thunder(): d = 2.2; n = int(d * SR); x = filt(noise(n), 30, 500) * env(n, .01, .7); c = filt(noise(n), 1500, 9000) * env(n, .001, .05); return nz(np.tanh(2 * nz(x)) + .8 * nz(c))
def rumble(d=2.0): n = int(d * SR); x = filt(noise(n), 22, 130) * np.sin(np.pi * np.arange(n) / n) ** .5; k = np.zeros(n); [k.__setitem__(slice(i, min(n, i + 900)), k[i:min(n, i + 900)] + noise(min(n, i + 900) - i) * np.exp(-np.arange(min(n, i + 900) - i) / 180)) for i in R.integers(0, n - 10, 40)]; return nz(nz(x) + .4 * filt(k, 300, 3000))
def fire(d=2.2): n = int(d * SR); x = filt(noise(n), 90, 700) * (.7 + .3 * np.sin(PI2 * 5 * T(d)[:n])); k = np.zeros(n); k[R.integers(0, n, 150)] = R.uniform(.3, 1, 150); y = filt(np.convolve(k, np.exp(-np.arange(400) / 40) * noise(400), 'same'), 1000, 8000); return nz((nz(x) + .8 * nz(y)) * np.clip(np.arange(n) / 4000, 0, 1) * np.clip((n - np.arange(n)) / 12000, 0, 1))
def sword(): t = T(.7); return nz(sum(np.sin(PI2 * f * t) * env(len(t), .001, q) for f, q in ((2210, .2), (3470, .16), (5130, .1), (6890, .07))) + .5 * filt(noise(len(t)), 3000, 11000) * env(len(t), .001, .03))
def shield(): t = T(1.0); return nz(verb((np.sin(PI2 * 420 * t) + .6 * np.sin(PI2 * 634 * t) + .4 * np.sin(PI2 * 1270 * t)) * env(len(t), .01, .25), .9, .3))
def riser(d=1.0): n = int(d * SR); t = np.linspace(0, 1, n); return nz((filt(noise(n), 800, 7000) * .6 + sweep(200, 200, d) * 0 + np.sin(PI2 * np.cumsum(180 + 900 * t ** 2) / SR) * .5) * t ** 2.2)
def portal(d=2.4): t = T(d); return nz(filt(sum(((f * t * (1 + .01 * np.sin(PI2 * .7 * t + k))) % 1 - .5) for k, f in enumerate((55, 55.6, 82.6, 110.4))), 40, 900) * np.sin(np.pi * t / d) ** .6)
def step(): n = int(.11 * SR); return nz(filt(noise(n), 90, 900) * env(n, .002, .025))
def crowd(kind, d):
    n = int(d * SR) + 1; t = np.arange(n) / SR; out = np.zeros(n)
    for _ in range(26):   # many small "voices": buzzing tone + formants
        f0 = R.uniform(140, 380) * (1.35 if kind in ('cheer', 'scared') else 1); r = R.uniform(2.4, 5.5) if kind != 'laugh' else R.uniform(4.6, 6.2); p = R.uniform(0, 6); g = f0 * (1 + .12 * np.sin(PI2 * r * .5 * t + p) + (.3 * np.exp(-t * 2.2) if kind == 'scared' else 0)); am = np.clip(np.sin(PI2 * r * t + p), 0, 1) ** (.6 if kind != 'cheer' else .25); out += ((np.cumsum(g) / SR) % 1 - .5) * am
    out = filt(out, 420, 1300) + .6 * filt(out, 1700, 3000) + (6 if kind == 'cheer' else 2.5) * filt(noise(n), 600, 3500) * .3; return nz(out) * np.clip(t / .15, 0, 1) * np.clip((d - t) / .3, 0, 1)
def ambience(kind, d):
    n = int(d * SR) + 1; t = np.arange(n) / SR
    if kind in ('wind', 'night', 'forest', 'snow'): x = filt(noise(n), 150, 700) * (.6 + .4 * np.sin(PI2 * .17 * t)); return nz(x) * (.5 if kind != 'wind' else .8)
    if kind == 'cave': return nz(filt(noise(n), 30, 160))
    if kind == 'fire': return nz(filt(noise(n), 60, 500))
    return nz(filt(noise(n), 200, 900)) * .35
# ---------- music
A4 = 440.0; hz = lambda m: A4 * 2 ** ((m - 69) / 12)
STYLE = {   # chords as midi roots + quality, and how loud each layer is: pad, pluck, bass, drums, strings, bell
    'wonder': ([(57, 'm'), (53, 'M'), (48, 'M'), (55, 'M')], (.8, .9, .6, .25, .2, .7)), 'epic': ([(57, 'm'), (53, 'M'), (48, 'M'), (55, 'M')], (.7, .3, 1, 1, 1, .2)), 'tension': ([(57, 'm'), (57, 'm'), (53, 'M'), (52, 'M')], (1, .15, .9, .55, .75, .0)), 'dark': ([(57, 'm'), (58, 'M'), (57, 'm'), (56, 'd')], (1, .25, .7, .3, .35, .5)), 'sad': ([(57, 'm'), (52, 'm'), (53, 'M'), (48, 'M')], (.9, .7, .35, 0, .3, .6)), 'fun': ([(60, 'M'), (57, 'm'), (53, 'M'), (55, 'M')], (.3, 1, .7, .7, .1, .4)) }
TRI = {'m': (0, 3, 7), 'M': (0, 4, 7), 'd': (0, 3, 6)}
def style_of(s, song):
    if song in STYLE: return song
    m, act = s.get('mood') or {'crypt': 'purple', 'graveyard': 'night', 'prison': 'red', 'volcano': 'red', 'arena': 'sunset'}.get(s.get('place'), 'day'), {a.get('action') for a in s.get('actors', [])}
    if act & {'attack', 'roar', 'rise', 'power', 'run'} or any(f['type'] in ('explosion', 'portal', 'meteors') for f in s.get('fx') or []): return 'epic'
    if act & {'sad'}: return 'sad'
    if s.get('crowd') == 'laugh' or act & {'laugh'}: return 'fun'
    return {'red': 'tension', 'purple': 'dark', 'night': 'dark', 'storm': 'tension', 'dark': 'dark', 'green': 'dark', 'space': 'wonder'}.get(m, 'wonder')
def music(plan):
    dur, bpm = plan['duration'], 104; beat = 60 / bpm; bar = 4 * beat; n = int((dur + 1) * SR); out = np.zeros((n, 2)); cur, start, blocks = None, 0.0, []
    for s in plan['shots']:
        k = style_of(s, plan['music']) if not s.get('black') else cur or 'wonder'
        if k != cur and (cur is None or s['start'] - start > 3.2): blocks += [[cur, start, s['start']]] if cur else []; cur, start = k, s['start']
    blocks.append([cur, start, dur + 1]); sty = [k for k in STYLE if any(b[0] == k for b in blocks)]
    def put(buf, x, t, g=1.0):
        i = int(t * SR)
        if i < n: q = x[:n - i]; buf[i:i + len(q)] += q * g
    kick = nz(sweep(120, 42, .4, 3) * env(int(.4 * SR), .001, .12)); taiko = nz(sweep(95, 55, .7, 2) * env(int(.7 * SR), .002, .2) + .35 * filt(noise(int(.7 * SR)), 100, 700) * env(int(.7 * SR), .001, .06)); snare = nz(filt(noise(int(.22 * SR)), 700, 6000) * env(int(.22 * SR), .001, .06)); hat = nz(filt(noise(int(.06 * SR)), 6000, 14000) * env(int(.06 * SR), .001, .015)); memo = {}
    def note(kind, m):
        if (kind, m) in memo: return memo[kind, m]
        f = hz(m)
        if kind == 'pluck': t = T(.7); x = sum(np.sin(PI2 * f * h * t) * np.exp(-t * (5 + 3 * h)) / h for h in (1, 2, 3, 4))
        elif kind == 'bell': t = T(1.6); x = (np.sin(PI2 * f * t) + .5 * np.sin(PI2 * f * 2.76 * t) * np.exp(-t * 5)) * np.exp(-t * 2.6)
        elif kind == 'str': t = T(beat * .46); x = filt(sum(((f * d * t) % 1 - .5) for d in (.996, 1, 1.004)), None, 2600) * np.clip(t / .012, 0, 1) * np.clip((t[-1] - t) / .06, 0, 1)
        elif kind == 'bass': t = T(beat * .95); x = filt(((f * t) % 1 - .5) + .8 * np.sin(PI2 * f * t), None, 420) * np.clip(t / .01, 0, 1) * np.clip((t[-1] - t) / .08, 0, 1)
        else: t = T(bar * 1.12); x = filt(sum(((f * d * t) % 1 - .5) for d in (.994, .999, 1.003, 1.007)), None, 1100) * np.clip(t / .35, 0, 1) * np.clip((t[-1] - t) / .4, 0, 1)
        memo[kind, m] = nz(x); return memo[kind, m]
    for k in sty:
        ch, g = STYLE[k]; L, Rr = np.zeros(n), np.zeros(n); mask = np.zeros(n)
        for b in blocks:
            if b[0] == k: mask[int(b[1] * SR):int(b[2] * SR)] = 1
        w = int(.35 * SR); mask = smooth(mask, w)
        for bi in range(int((dur + 1) / bar) + 1):
            t0 = bi * bar
            if not mask[int(max(0, t0 - .4) * SR):int((t0 + bar + .5) * SR)].any(): continue
            root, q = ch[bi % 4]; tr = [root + x for x in TRI[q]]
            for x in tr: put(L, note('pad', x), t0, .10 * g[0]); put(Rr, note('pad', x), t0 + .012, .10 * g[0])
            for s in range(8):
                t = t0 + s * beat / 2; x = (tr + [root + 12])[[0, 2, 1, 3, 2, 1, 3, 2][s]] + 12
                if g[1]: put(L if s % 2 else Rr, note('pluck', x), t, .16 * g[1]); put(Rr if s % 2 else L, note('pluck', x), t, .08 * g[1])
                if g[4]:
                    for z in (0, .5): put(L, note('str', tr[0]), t + z * beat / 2, .09 * g[4]); put(Rr, note('str', tr[2]), t + z * beat / 2, .08 * g[4])
                if s % 2 == 0: put(L, note('bass', root - 24), t, .2 * g[2]); put(Rr, note('bass', root - 24), t, .2 * g[2])
                if g[3]:
                    if s in (0, 3, 4): put(L, taiko if k in ('epic', 'tension') else kick, t, .42 * g[3]); put(Rr, taiko if k in ('epic', 'tension') else kick, t, .42 * g[3])
                    if s in (2, 6) and k != 'tension': put(L, snare, t, .15 * g[3]); put(Rr, snare, t, .15 * g[3])
                    put(Rr, hat, t, .05 * g[3])
            if g[5]: x = tr[bi % 3] + 24; put(L, note('bell', x), t0 + beat * (bi % 2), .1 * g[5]); put(Rr, note('bell', x), t0 + beat * (bi % 2) + .02, .1 * g[5])
        out[:, 0] += L * mask; out[:, 1] += Rr * mask
    return out / (np.max(np.abs(out)) + 1e-9)
SFX = {'whoosh': whoosh, 'boom': boom, 'explosion': explosion, 'shimmer': shimmer, 'ui': ui, 'pop': pop, 'roar': roar, 'thunder': thunder, 'rumble': rumble, 'fire': fire, 'sword': sword, 'shield': shield, 'riser': riser, 'portal': portal, 'step': step}
FXS = {'explosion': ('explosion', .85), 'runes': ('shimmer', .35), 'pillar': ('shimmer', .5), 'aura': ('portal', .3), 'fire': ('fire', .5), 'portal': ('portal', .6), 'lightning': ('thunder', .7), 'shield': ('shield', .5), 'cracks': ('rumble', .6), 'shockwave': ('boom', .6), 'confetti': ('pop', .5), 'sparkle': ('shimmer', .35), 'crystals': ('shield', .4), 'meteors': ('rumble', .6), 'beam': ('portal', .5), 'hearts': ('shimmer', .3), 'coins': ('shimmer', .4), 'chest': ('shimmer', .45), 'alert': ('ui', .5), 'glitch': ('ui', .3), 'smoke': ('whoosh', .3), 'egg': ('shimmer', .22), 'sign': ('pop', .3)}
def events(plan, beasts):
    E, last = [], {}
    def ev(t, n, g, gap=1.2):
        if t - last.get(n, -9) >= gap: E.append((t, n, g)); last[n] = t
    for i, s in enumerate(plan['shots']):
        a = s['start']; tr = s.get('transition')
        if s.get('black'): ev(a, 'boom', .7, 0); ev(a + .3, 'shimmer', .4, 0); continue
        if tr in ('whip', 'zoom'): ev(a - .22, 'whoosh', .42, .3)
        if tr in ('flash', 'zoom'): ev(a, 'boom', .38, .8)
        if tr == 'glitch': ev(a, 'ui', .4)
        if tr == 'cut' and i % 3 == 0: ev(a - .16, 'whoosh', .16, .5)
        for f in s.get('fx') or []:
            if f['type'] in FXS: ev(a + float(f.get('t') or 0), *FXS[f['type']])
        for h in ([s['hud']] if isinstance(s.get('hud'), dict) else s.get('hud') or []): ev(a + float(h.get('t') or 0), 'ui', .32, .3)
        for h in ([s['sticker']] if isinstance(s.get('sticker'), dict) else s.get('sticker') or []): ev(a + float(h.get('t') or 0), 'pop', .5, .3)
        for A in s.get('actors') or []:
            for act, t in ((A.get('action'), a), (A.get('then'), a + float(A.get('then_at') or (s['end'] - a) / 2))):
                if A['id'] in beasts and act in ('roar', 'rise', 'attack', 'power'): ev(t, 'roar', .62, 2.4)
                elif act == 'attack': ev(t + .3, 'sword', .4, .7)
                elif act in ('shock', 'jump'): ev(t, 'pop', .3)
                elif act == 'fall': ev(t + .4, 'boom', .5)
                elif act in ('walk', 'run') and act == A.get('action'):
                    p = .39 if act == 'walk' else .225; [E.append((t + k * p, 'step', .16)) for k in range(int((s['end'] - t) / p))]
        if s.get('sound'): [ev(a + float(q.get('t') or 0), q['name'], q.get('volume', .5), 0) for q in ([s['sound']] if isinstance(s['sound'], dict) else s['sound'])]
    return E
def readwav(p, ch=1): x = np.frombuffer(run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ar', SR, '-ac', ch, '-']), np.float32).astype(float); return x.reshape(-1, ch) if ch > 1 else x
def make(plan, meta, out, beasts):
    n = int((plan['duration']) * SR); V = readwav(out / 'voice.wav')[:n]; V = np.pad(V, (0, n - len(V))); fx = np.zeros(n + SR * 5); E = events(plan, beasts); lib = {}
    for t, name, g in E:
        if name not in lib: own = next(iter(sorted((ROOT / 'sounds').glob(name + '.*'))), None) if (ROOT / 'sounds').exists() else None; lib[name] = nz(readwav(own)) if own else SFX[name]() if name in SFX else np.zeros(10)
        i = max(0, int(t * SR)); x = lib[name][:len(fx) - i]; fx[i:i + len(x)] += x * g
    bed, k0 = np.zeros(n + SR * 5), None
    for s in plan['shots']:
        c = s.get('crowd'); d = s['end'] - s['start']; i = int(s['start'] * SR)
        if c in ('cheer', 'laugh', 'scared', 'run', 'angry'): x = crowd('scared' if c == 'run' else c, d + .3); bed[i:i + len(x)] += x * (.22 if c != 'scared' else .16)
        if not s.get('black'): x = ambience({'crypt': 'cave', 'prison': 'cave', 'graveyard': 'night', 'forest': 'forest', 'snow': 'wind', 'temple': 'wind', 'volcano': 'fire'}.get(s.get('place'), 'room'), d); bed[i:i + len(x)] += x * .035
    fx, bed = fx[:n], bed[:n]; mf = meta.get('music file')
    if mf: p = ROOT / mf if (ROOT / mf).exists() else mf; M = readwav(p, 2); M = np.tile(M, (int(np.ceil(n / len(M))), 1))[:n]; M /= np.max(np.abs(M)) + 1e-9
    elif plan['music'] == 'none': M = np.zeros((n, 2))
    else: M = music(plan)[:n]
    w = int(.16 * SR); act = smooth(np.abs(V), w); duck = 1 - .5 * np.clip(act / .05, 0, 1); duck = smooth(duck, w); fade = np.clip((n - np.arange(n)) / (SR * .7), 0, 1); rms = lambda x: np.sqrt(np.mean(x ** 2)) + 1e-9; vr = rms(V[np.abs(V) > .01]) if (np.abs(V) > .01).any() else .1
    mg = float(meta.get('music volume', 1)) * vr * .42 / (rms(M) if rms(M) > 1e-6 else 1); mix = np.stack([V + (fx * .5 + bed) * (.72 + .28 * duck) * (vr / .13) + M[:, c] * mg * duck for c in (0, 1)], 1) * fade[:, None]; mix = np.tanh(mix / (np.max(np.abs(mix)) + 1e-9) * 1.25)
    with wave.open(str(out / 'mix.wav'), 'wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(mix * .85, -1, 1) * 32767).astype('<i2').tobytes())
    return len(E)
````

### FILE: studio/finish.py

````python
"""Join pictures + sound, make the cover, contact sheet and quality report."""
import json, re, subprocess
from .common import FPS, run, save
def assemble(out, plan):
    m = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(out / 'mix.wav'), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr; j = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
    ln = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}"
    run(['ffmpeg', '-v', 'error', '-y', '-framerate', FPS, '-i', out / 'frames' / 'f%05d.jpg', '-i', out / 'mix.wav', '-frames:v', round(plan['duration'] * FPS), '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-preset', 'fast', '-crf', 20, '-af', ln, '-c:a', 'aac', '-b:a', '192k', '-ar', 48000, '-movflags', '+faststart', '-t', plan['duration'], out / 'final.mp4'])
def sheets(out, plan):
    S = [s for s in plan['shots']]; pick = [min(round((s['start'] + (s['end'] - s['start']) * .6) * FPS), round(plan['duration'] * FPS) - 1) for s in S]; lst = out / 'sheet.txt'
    def tile(fr, name, w, c): lst.write_text(''.join(f"file 'frames/f{f:05d}.jpg'\nduration 1\n" for f in fr), encoding='utf-8'); run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', 0, '-i', lst, '-vf', f'scale={w}:-2,tile={c}x{-(-len(fr) // c)}', '-frames:v', 1, '-update', 1, out / name]); lst.unlink()
    tile(pick, 'contact_sheet.jpg', 200, 9); tile([round(i * .25 * FPS) for i in range(12)], 'hook_strip.jpg', 230, 6)
def report(out, plan, audit):
    v = out / 'final.mp4'; p = json.loads(run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,width,height,duration:format=duration,size', '-of', 'json', v])); vs = next(s for s in p['streams'] if s['codec_type'] == 'video'); e = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(v), '-af', 'ebur128=peak=true', '-vf', 'scale=180:-2,blackdetect=d=0.1:pix_th=0.05', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
    lufs = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1]); peak = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', e)[-1]); S = [s for s in plan['shots'] if not s.get('black')]; L = sorted(s['end'] - s['start'] for s in S); med = L[len(L) // 2]; W = plan['words']; talk = W[-1]['e'] - W[0]['s']; wps = len(W) / talk; endt = S[-1]['end']; gap = max((b['s'] - a['s'] for a, b in zip(W, W[1:])), default=0); black = [float(x) for x in re.findall(r'black_start:([\d.]+)', e) if float(x) < endt - .1]
    places = {s['place'] for s in S}; h0 = max((h['size'] for a in audit if a['shot'] == 0 for h in a['heads'] if h['in']), default=0); out_f = [a['shot'] + 1 for a in audit if a['heads'] and not any(h['in'] for h in a['heads'])]; blocked = [a['shot'] + 1 for a in audit if not a['free']]
    R = [('Size 1080x1920', (vs['width'], vs['height']) == (1080, 1920), f"{vs['width']}x{vs['height']}"), ('Picture and sound same length', abs(float(p['format']['duration']) - plan['duration']) < .12, f"{float(p['format']['duration']):.1f} s"), ('Loudness -16 to -13 LUFS', -16 <= lufs <= -13, f'{lufs:.1f}'), ('No clipping (peak below -0.5)', peak < -.5, f'{peak:.1f} dB'), ('Shot length median 1.2-2.6 s', 1.2 <= med <= 2.6, f'{med:.2f} s, {len(S)} shots'), ('Longest shot under 5 s', L[-1] < 5, f'{L[-1]:.1f} s'), ('Speech 2.6-4.7 words/s', 2.6 <= wps <= 4.7, f'{wps:.2f}'), ('No pause over 1.6 s', gap < 1.6, f'{gap:.2f} s'), ('Few places, revisited (max 8)', len(places) <= 8, ', '.join(sorted(places))), ('A character is readable in shot 1', h0 >= .035, f'head = {h0 * 100:.0f}% of the height'), ('Subject in frame in every shot', not out_f, f'check shots {out_f}' if out_f else 'yes'), ('Nothing blocks the camera', not blocked, f'check shots {blocked}' if blocked else 'yes'), ('No accidental black frames', not black, str(black) if black else 'yes')]
    t = f'QUALITY REPORT - {plan["title"]}\n' + '\n'.join(f'[{"OK" if ok else "LOOK"}] {n}: {x}' for n, ok, x in R) + '\n\nNumbers never replace looking. Open contact_sheet.jpg and hook_strip.jpg, then watch final.mp4 once with sound and once without.\n'; (out / 'report.txt').write_text(t, encoding='utf-8'); return t, all(ok for _, ok, _ in R)
def publish(out, plan, segs, meta):
    first = segs[0]['text']; q = meta.get('question') or 'What would you do?'; tags = '#roblox #robloxstory #inthistown #storytime #animation #fyp #shorts'
    (out / 'publish.txt').write_text(f"TITLE (pick one)\n1. {first.rstrip('.')}...\n2. {plan['title']}\n3. In this town, everyone followed the rule. Except me.\n\nDESCRIPTION\n{first} {q}\n\nPINNED COMMENT\n{q}\n\nHASHTAGS\n{tags}\n\nBefore posting: switch on the app's AI-generated label if its current rules ask for it.\n", encoding='utf-8')
````

### FILE: studio/ideas.py

````python
"""Story starters: rule x twist x stakes. Free and offline. An AI should develop the best one with GUIDE.md chapter 4."""
import random
RULES = ['every child is given a sealed box at birth, and opening it is forbidden', 'your shadow has its own level', 'everyone can hear a clock counting down, but nobody knows to what', 'the last person to fall asleep must guard the gate', 'every lie you tell grows a new door in your house', 'your pet decides which job you get', 'people pay with memories instead of money', 'nobody is allowed to look up after sunset', 'every wall is built from old promises', 'the weakest student is crowned king for one day', 'every birthday, one thing you own comes alive', 'you must fight the statue of your future self', 'each family protects one monster', 'the snow never melts, because it is listening', 'your name disappears when people forget you']
ME = ['Mine was empty.', 'Except me.', 'Mine had been broken since birth.', 'Mine was the only one that spoke back.', 'I was the first in three hundred years to say no.', 'Mine was the size of a grape.', 'I had two.']
TWIST = ['the thing everyone mocked was holding the town together', 'the villain was the last person who tried to save them', 'the hero is the reason the rule exists', 'the prize was a prison', 'the monster was only trying to return something', 'the town itself is alive', 'the rule was written by the hero, years from now']
BEAT = ['the sky turns red', 'the ground cracks open', 'every bell rings at once', 'the statues turn their heads', 'the gates close by themselves', 'everyone freezes except the hero']
PLACES = ['castle -> hall -> arena -> castle', 'street -> school -> crypt -> street', 'snow -> bedroom -> forest -> snow', 'castle -> throne -> prison -> castle', 'school -> graveyard -> temple -> school']
def make(n=8, seed=None):
    r = random.Random(seed); L = []
    for i in range(n): L.append(f'{i + 1}. HOOK: "In this town, {r.choice(RULES)}. {r.choice(ME)}"\n   BIG MOMENT: {r.choice(BEAT)}.\n   TWIST: {r.choice(TWIST)}.\n   PLACES: {r.choice(PLACES)}')
    return '\n\n'.join(L)
````

### FILE: engine/index.html

````html
<!doctype html><html><head><meta charset="utf-8"><title>town video engine</title><style>
@font-face{font-family:Fredoka;font-weight:700;src:url(/node_modules/@fontsource/fredoka/files/fredoka-latin-700-normal.woff2)}
@font-face{font-family:Fredoka;font-weight:600;src:url(/node_modules/@fontsource/fredoka/files/fredoka-latin-600-normal.woff2)}
@font-face{font-family:Rajdhani;font-weight:700;src:url(/node_modules/@fontsource/rajdhani/files/rajdhani-latin-700-normal.woff2)}
@font-face{font-family:Rajdhani;font-weight:600;src:url(/node_modules/@fontsource/rajdhani/files/rajdhani-latin-600-normal.woff2)}
body{margin:0;background:#111}canvas{display:block}</style>
<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script></head>
<body><canvas id="out" width="1080" height="1920"></canvas><script type="module" src="/engine/main.js"></script></body></html>
````

### FILE: engine/render.mjs

````javascript
// render.mjs - node engine/render.mjs <resolved.json> frames <dir> [workers]   | stills <dir> t1,t2,...   | audit | catalog
// Frames are cached per shot: change one shot in the plan and only that shot is drawn again.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url'; import { chromium } from 'playwright-core';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), [, , planFile, mode, dir, arg] = process.argv, MIME = { '.js': 'text/javascript', '.html': 'text/html', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !/[\\/](engine|node_modules)[\\/]/.test(f) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok)); const url = `http://127.0.0.1:${srv.address().port}/engine/index.html`;
async function open() {
  const args = ['--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--force_high_performance_gpu', ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : process.platform === 'darwin' ? ['--use-angle=metal'] : ['--use-angle=gl'])]; let b, err;
  for (const o of [{ channel: 'chrome' }, { channel: 'msedge' }, {}]) { try { b = await chromium.launch({ ...o, headless: true, args }); break; } catch (e) { err = e; } } if (!b) throw new Error('No Chrome or Edge found. Install Google Chrome, or run: npx playwright-core install chromium\n' + err);
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', (e) => console.error('PAGE ERROR', e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/404/.test(m.text())) console.error('PAGE', m.text().slice(0, 400)); }); await p.goto(url); await p.waitForFunction('window.ready===true', null, { timeout: 60000 }); return { b, p };
}
const plan = mode === 'catalog' ? null : JSON.parse(fs.readFileSync(planFile, 'utf8')); const done = async (l) => { for (const x of l) await x.b.close(); srv.close(); };
if (mode === 'catalog') { const x = await open(); console.log(JSON.stringify(await x.p.evaluate(() => window.CATALOG), null, 1)); await done([x]); process.exit(0); }
if (mode === 'audit') { const x = await open(); await x.p.evaluate((p) => window.load(p), plan); console.log(JSON.stringify(await x.p.evaluate(() => window.audit()))); await done([x]); process.exit(0); }
fs.mkdirSync(dir, { recursive: true });
if (mode === 'stills') { const x = await open(); await x.p.evaluate((p) => window.load(p), plan); let i = 0; for (const t of arg.split(',').map(Number)) { const d = await x.p.evaluate((q) => { window.renderAt(q); return window.grab(.92); }, t); fs.writeFileSync(path.join(dir, `still_${String(i++).padStart(3, '0')}.jpg`), Buffer.from(d, 'base64')); } await done([x]); process.exit(0); }
// frames
const eng = crypto.createHash('md5'); for (const f of fs.readdirSync(path.join(ROOT, 'engine')).sort()) if (f.endsWith('.js')) eng.update(fs.readFileSync(path.join(ROOT, 'engine', f))); const E = eng.digest('hex'), fps = plan.fps, total = Math.round(plan.duration * fps), stampF = path.join(dir, 'shots.json'), old = fs.existsSync(stampF) ? JSON.parse(fs.readFileSync(stampF, 'utf8')) : {}, now = {}, todo = [];
plan.shots.forEach((s, i) => { const nx = plan.shots[i + 1]?.transition || '', w = plan.words.filter((q) => q.s < s.end && q.e > s.start), k = crypto.createHash('md5').update(E + JSON.stringify([s, nx, w, plan.cast, plan.caption, fps])).digest('hex'), a = Math.round(s.start * fps), b = i === plan.shots.length - 1 ? total : Math.round(s.end * fps); now[k] = [a, b]; for (let f = a; f < b; f++) if (!old[k] || !fs.existsSync(path.join(dir, `f${String(f).padStart(5, '0')}.jpg`))) todo.push(f); });
fs.writeFileSync(stampF, '{}'); console.log(`${total} frames, ${todo.length} to draw`); const n = Math.max(1, Math.min(+arg || 2, Math.ceil(todo.length / 40) || 1)), t0 = Date.now(); let c = 0, last = 0, bad = false;
if (todo.length) { const size = Math.ceil(todo.length / n), W = await Promise.all([...Array(n)].map(async (_, k) => { const x = await open(); await x.p.evaluate((p) => window.load(p), plan); for (const f of todo.slice(k * size, (k + 1) * size)) { const d = await x.p.evaluate((t) => { window.renderAt(t); return window.grab(.95); }, (f + .001) / fps); if (d.length < 8000 && !plan.shots.find((s) => s.black && f / fps >= s.start - .05)) bad = true; fs.writeFileSync(path.join(dir, `f${String(f).padStart(5, '0')}.jpg`), Buffer.from(d, 'base64')); c++; if (Date.now() - last > 10000) { last = Date.now(); console.log(`  ${c}/${todo.length}  ${(c / ((Date.now() - t0) / 1000)).toFixed(1)} frames/s`); } } return x; })); await done(W); } else srv.close();
if (bad) { console.error('Some frames came out empty: the graphics card may have reset. Run the same command again.'); process.exit(2); }
fs.writeFileSync(stampF, JSON.stringify(now)); console.log(`drew ${c} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s`); process.exit(0);
````

### FILE: engine/main.js

````javascript
// main.js - plays a resolved plan. window.renderAt(t) draws the exact frame for time t; window.grab() returns it as a JPEG.
import { THREE, W, H, D, TAU, clamp, easeOut, hash, lerp, makeStage, noise1, smooth, wobble } from './core.js';
import { ACTION_NAMES, FACE_NAMES, ITEM_NAMES, ROLES, makePerson, posePerson } from './people.js';
import { CREATURES, makeCreature, poseCreature } from './creatures.js';
import { MOODS, MOOD_NAMES, PLACE_NAMES, allBuilt, getPlace } from './places.js';
import { FX, FX_NAMES, makeAir, makeFx } from './fx.js';
import { drawCaption, drawEnd, drawHud, drawSticker } from './overlay.js';
window.CATALOG = { roles: Object.keys(ROLES), creatures: Object.keys(CREATURES), places: PLACE_NAMES, moods: MOOD_NAMES, actions: ACTION_NAMES, faces: FACE_NAMES, items: ITEM_NAMES, fx: FX_NAMES };
const out = document.getElementById('out'), g2 = out.getContext('2d', { alpha: false }), gl = document.createElement('canvas'); let S, P, air, actors, shots; const ray = new THREE.Raycaster();
const SLOT = { center: [0, 0], left: [-3.2, 0], right: [3.2, 0], farleft: [-6.5, -1], farright: [6.5, -1], front: [0, 4.5], back: [0, -7], backleft: [-5, -6], backright: [5, -6], far: [0, -14], sky: [0, -22] };
const xz = (v) => (Array.isArray(v) ? (v.length > 2 ? [v[0], v[2]] : v) : SLOT[v] || SLOT.center);
const SHOT = {   // distance, camera height, look height (all x subject height / 5.4), field of view, subject height on screen
  wide: [20, 6.2, 5.3, 60], player: [12, 5.6, 4.5, 60], full: [11.5, 3.6, 3.2, 52], medium: [8.2, 4.6, 3.75, 48], close: [6.5, 4.7, 4.0, 42], low: [9, 1.1, 5.0, 60], top: [14, 17, 1, 54], drone: [44, 22, 8, 60], insert: [6.4, 3.6, 1.9, 42], hero: [9.5, 1.9, 4.4, 60],
};
const ROOM = { hall: { r: 27, h: 24 }, crypt: { r: 26.5, h: 22 }, prison: { r: 17, h: 20 }, throne: { x: 11, z: 34, h: 20 }, school: { x: 14.5, z: 28, h: 13.5 }, bedroom: { x: 11.5, z: 19, h: 11.5 }, shop: { x: 14, z: 22, h: 12.5 }, arena: { r: 23, h: 60 } };
window.load = async (plan) => {
  await Promise.all(['700 80px Fredoka', '600 80px Fredoka', '700 60px Rajdhani', '600 40px Rajdhani'].map((f) => document.fonts.load(f)));
  P = plan; S = makeStage(gl); air = makeAir(S.scene); actors = {}; const wn = [];
  for (const [id, l] of Object.entries(P.cast)) { const K = CREATURES[l.role] ? makeCreature(l) : makePerson(l); K.id = id; K.root.visible = false; S.scene.add(K.root); actors[id] = K; }
  shots = P.shots.map((s, i) => { const Q = { ...s, i, fxo: [], screen: [] }; getPlace(s.place, S.scene); for (const f of s.fx || []) { if (FX[f.type]) { const o = makeFx(S.scene, f); Q.fxo.push(o); } else Q.screen.push(f); } return Q; });
  for (const Q of shots) if (!Q.black) settle(Q); return { warnings: wn, catalog: window.CATALOG };
};
const placeOf = (A, k) => { const p = xz(A.at), q = A.to ? xz(A.to) : p; return [lerp(p[0], q[0], k), lerp(p[1], q[1], k)]; };
function actorState(Q, A, t) { const d = Q.end - Q.start, a = t - Q.start, m = clamp((a - (A.move_from || 0)) / Math.max(.1, (A.move_to || d) - (A.move_from || 0))), k = A.to ? (A.ease === false ? m : smooth(0, 1, m)) : 0, [x, z] = placeOf(A, k); let act = A.action || 'idle', a0 = a; if (A.then && a > (A.then_at ?? d * .5)) { act = A.then; a0 = a - (A.then_at ?? d * .5); } if (A.to && m >= 1 && ['walk', 'run'].includes(act)) act = 'idle'; return { x, z, y: A.y || 0, act, a: a0, k }; }
function yawOf(Q, A, st, t) {
  const f = A.face_to ?? 'camera'; if (A.to && ['walk', 'run'].includes(A.action) && A.face_to === undefined) { const p = xz(A.at), q = xz(A.to); return Math.atan2(q[0] - p[0], q[1] - p[1]) / D; } if (typeof f === 'number') return f; if (f === 'camera') return Q.az ?? (Q.camera?.angle || 0) * .8; if (f === 'away') return 180 + (Q.camera?.angle || 0) * .5;
  const o = (Q.actors || []).find((b) => b.id === f); if (o) { const s = actorState(Q, o, t); const y = Math.atan2(s.x - st.x, s.z - st.z) / D; if (Math.abs(s.z - st.z) < 3.6 && !A.profile && !Q.camera?.over) { const az = Q.az || 0, r = ((y - az + 540) % 360) - 180; return az + clamp(r, -50, 50); } return y; } if (SLOT[f] || Array.isArray(f)) { const p = xz(f); return Math.atan2(p[0] - st.x, p[1] - st.z) / D; } return 0;
}
const tall = (id, A) => (actors[id]?.h || 5.4) * (A?.scale || 1);
function subject(Q, t) { const c = Q.camera || {}, L = c.on === undefined ? (Q.actors || []).slice(0, 1).map((a) => a.id) : [].concat(c.on); const pts = []; for (const o of L) { const A = (Q.actors || []).find((a) => a.id === o); if (A) { const s = actorState(Q, A, t); pts.push([s.x, s.y + (s.act === 'fly' ? 5 * (actors[o].base || 1) : 0), s.z, tall(o, A)]); } else if (Array.isArray(o) || SLOT[o]) { const p = Array.isArray(o) && o.length === 3 ? o : [xz(o)[0], 0, xz(o)[1]]; pts.push([...p, 5.4]); } } if (!pts.length) pts.push([0, 0, 0, 5.4]); const n = pts.length, sp = Math.max(...pts.map((p) => p[0])) - Math.min(...pts.map((p) => p[0])); return { x: pts.reduce((a, p) => a + p[0], 0) / n, y: pts.reduce((a, p) => a + p[1], 0) / n, z: pts.reduce((a, p) => a + p[2], 0) / n, h: Math.max(...pts.map((p) => p[3])), sp }; }
function cam(Q, t, az) {
  if (Q.camera?.pos) { const c = Q.camera, k = smooth(-.1, 1.1, (t - Q.start) / (Q.end - Q.start)), m = (a, b) => a.map((v, i) => lerp(v, (b || a)[i], k)); return { p: m(c.pos, c.pos_to), l: m(c.look || [0, 4, 0], c.look_to), fov: c.fov || 58 }; }
  const c = Q.camera || {}, d = Q.end - Q.start, k = clamp((t - Q.start) / d), e = smooth(-.12, 1.12, k), sh = SHOT[c.shot] || SHOT.player; let [dist, ch, lh, fov] = sh, s = subject(Q, Q.track || c.follow ? t : (Q.start + Q.end) / 2); if (c.follow === false) s = subject(Q, Q.start);
  if (c.over) { const A = Q.actors.find((a) => a.id === c.over), B = Q.actors.find((a) => a.id === [].concat(c.on)[0]); if (A && B) { const a = actorState(Q, A, t), b = actorState(Q, B, t), dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1, ux = dx / l, uz = dz / l, side = c.side === 'left' ? -1 : 1, ha = tall(c.over, A), hb = tall(B.id, B), bk = ha * (1.2 - .14 * e); return { p: [a.x - ux * bk - uz * side * ha * .6, a.y + ha * 1.02, a.z - uz * bk + ux * side * ha * .6], l: [b.x, b.y + hb * .56, b.z], fov: 50 }; } }
  let u = s.h / 5.4, ly; if (u > 1.3) { u = ['close', 'medium'].includes(c.shot) ? u * (c.shot === 'close' ? 1.62 : 1.26) : c.shot === 'low' || c.shot === 'hero' ? u * 1.02 : u ** .86; if (['wide', 'player'].includes(c.shot || 'player')) ly = s.h * .62 + 1; } else u = Math.max(u, .6); const zoom = (c.zoom || 1), wd = s.sp > 1 ? Math.max(0, (s.sp + 2.6) / .5625 / (2 * Math.tan(fov * D / 2)) - dist * u) : 0; let R = dist * u / zoom + wd, hy = ch * u, ang = az, lx = 0; ly ??= lh * u; if (wd > 0) { hy += wd * .1; }
  const m = c.move || 'push'; if (m === 'push') R *= lerp(1.1, .86, e); if (m === 'pull') R *= lerp(.8, 1.28, e); if (m === 'orbit') ang += lerp(-17, 17, e) * (c.side === 'left' ? -1 : 1); if (m === 'glide') lx = lerp(-1.7, 1.7, e) * u * (c.side === 'left' ? -1 : 1); if (m === 'crane') { hy += lerp(5, -.6, e) * u; } if (m === 'rise') { hy += lerp(-.4, 5, e) * u; R *= lerp(.92, 1.16, e); } if (m === 'crash') R *= lerp(1.5, .82, easeOut(k * d / .3)); if (m === 'dive') { R *= lerp(1.6, .84, easeOut(k * 1.2)); hy += lerp(6, 0, easeOut(k * 1.2)); }
  const a = ang * D, X = s.x + Math.sin(a) * R + Math.cos(a) * lx, Z = s.z + Math.cos(a) * R - Math.sin(a) * lx; const lk = [s.x + Math.cos(a) * lx * .5, s.y + ly, s.z - Math.sin(a) * lx * .5]; let x1 = X, y1 = Math.max(.7, s.y + hy), z1 = Z; const rm = ROOM[Q.place];
  if (rm) { let q = 1; const ex = X - lk[0], ey = y1 - lk[1], ez = Z - lk[2]; for (; q > .2; q -= .02) { const nx = lk[0] + ex * q, ny = lk[1] + ey * q, nz = lk[2] + ez * q; if (rm.r ? Math.hypot(nx, nz) < rm.r && ny < rm.h : Math.abs(nx) < rm.x && nz < rm.z && ny < rm.h) break; } if (q < 1) { x1 = lk[0] + ex * q; y1 = Math.max(.7, lk[1] + ey * q); z1 = lk[2] + ez * q; fov = Math.min(84, 2 * Math.atan(Math.tan(fov * D / 2) / q) / D); } }
  return { p: [x1, y1, z1], l: lk, fov };
}
function settle(Q) {   // choose the camera side: if a wall or tower blocks the view, try the neighbouring angles
  const want = Q.camera?.angle ?? 0, PL = getPlace(Q.place, S.scene); PL.root.updateMatrixWorld(true); const solids = PL.root.children.filter((o) => o.isMesh && !o.isInstancedMesh); if (Q.camera?.over || Q.camera?.pos) { Q.az = want; return; }
  for (const off of [0, 18, -18, 36, -36, 55, -55, 80, -80]) { let ok = true; for (const k of [.05, .5, .95]) { const t = lerp(Q.start, Q.end, k), c = cam(Q, t, want + off), a = new THREE.Vector3(...c.p), b = new THREE.Vector3(...c.l), L = a.distanceTo(b); ray.set(b, a.clone().sub(b).normalize()); ray.far = L + .8; if (ray.intersectObjects(solids, false).length) { ok = false; break; } } if (ok) { Q.az = want + off; Q.free = true; return; } } Q.az = want; Q.free = false;
}
function mood(name, PL, t, Q) {
  const m = MOODS[name] || MOODS[PL.P.mood], u = S.sky.material.uniforms; u.top.value.set(m.top); u.bot.value.set(m.bot); u.cloud.value.set(m.cloud); u.amt.value = m.amt; u.stars.value = m.stars || 0; u.swirl.value = m.swirl || 0; u.t.value = t; const s = subject(Q, t);
  S.sun.color.set(m.sun[0]); S.sun.intensity = m.sun[1]; const sp = Math.max(24, s.h * 2.4); S.sun.position.set(m.sun[2][0] + s.x * .5, m.sun[2][1] + 20, m.sun[2][2]).multiplyScalar(1.25); S.sun.target.position.set(s.x * .5, 0, -4); Object.assign(S.sun.shadow.camera, { left: -sp, right: sp, top: sp, bottom: -sp }); S.sun.shadow.camera.updateProjectionMatrix();
  S.hemi.color.set(m.hemi[0]); S.hemi.groundColor.set(m.hemi[1]); S.hemi.intensity = m.hemi[2]; S.rim.color.set(m.rim[0]); S.rim.intensity = m.rim[1] * 1.6; S.rim.position.set(18, 16, -26); S.rim.target.position.set(0, 2, 0); S.scene.fog.color.set(m.fog[0]); S.scene.fog.near = m.fog[1]; S.scene.fog.far = m.fog[2]; S.post.tint.value.set(m.tint); S.post.sat.value = m.sat;
  S.spots.forEach((p, i) => { const l = PL.P.lights?.[i]; p.intensity = l ? l[4] * (1 + .06 * Math.sin(t * 9 + i * 2)) : 0; if (l) { p.color.set(['red', 'purple', 'green'].includes(name) && name !== PL.P.mood ? m.rim[0] : l[0]); p.position.set(l[1], l[2], l[3]); } }); air(Q.air || m.amb, t);
}
function pose(t) {
  const Q = shots.find((s) => t >= s.start && t < s.end) || shots[shots.length - 1]; if (Q.black) return Q; const PL = getPlace(Q.place, S.scene), a = t - Q.start, d = Q.end - Q.start; for (const b of allBuilt()) b.root.visible = b === PL; if (PL.root.userData.spin) PL.root.userData.spin.rotation.set(.25, t * .3, 0);
  for (const s of shots) for (const f of s.fxo) f.g.visible = false; for (const k in actors) actors[k].root.visible = false; mood(Q.mood, PL, t, Q);
  const st = {}; for (const A of Q.actors || []) { const K = actors[A.id]; if (!K) continue; const s = actorState(Q, A, t), yaw = yawOf(Q, A, s, t); st[A.id] = s; if (a < (A.from || 0) || (A.until && a > A.until)) continue; K.root.visible = true; const o = { t, a: s.a, x: s.x, y: s.y, z: s.z, yaw, face: A.then && a > (A.then_at ?? d * .5) ? A.then_expression || null : A.expression, scale: A.scale || 1, item: A.item === null ? null : A.item ? [].concat(A.item) : undefined }; (K.kind === 'person' ? posePerson : poseCreature)(K, s.act, o); }
  if (PL.crowd) { const c = Q.crowd ?? 'idle'; PL.crowd.root.visible = c !== 'off'; if (c !== 'off') PL.crowd.pose(c, t, Q.crowd_look === undefined ? null : xz(Q.crowd_look)); }
  for (const f of Q.fxo) { const fa = a - (f.spec.t || 0), fd = f.spec.dur || d; f.g.visible = fa >= 0 && fa <= fd; if (!f.g.visible) continue; const on = st[f.spec.at], p = on ? [on.x, on.y, on.z] : [xz(f.spec.at)[0], 0, xz(f.spec.at)[1]]; f.g.position.set(...p); f.u(fa, fd); }
  return Q;
}
function shoot(Q, t) {
  const a = t - Q.start, d = Q.end - Q.start, c = cam(Q, t, Q.az || 0), C = S.camera; let sh = .02, roll = 0; const U = S.post; U.flash.value = U.zoom.value = U.glitch.value = U.alert.value = U.whip.value = U.fade.value = 0; U.fcol.value.set('#ffffff');
  for (const f of Q.screen) { const q = a - (f.t || 0), k = f.power || 1; if (q < 0) continue; if (f.type === 'shake') sh += k * .55 * Math.exp(-q * (f.hold ? 0 : 4.2)); if (f.type === 'flash') { U.flash.value = Math.max(U.flash.value, .9 * k * (1 - clamp(q / .28))); U.fcol.value.set(f.color || '#fff'); } if (f.type === 'alert') U.alert.value = (.45 + .3 * Math.sin(q * 9)) * k; if (f.type === 'glitch') U.glitch.value = Math.max(0, k * (1 - q / .4)); if (f.type === 'slowzoom') U.zoom.value = .1 * k * Math.exp(-q * 5); }
  for (const f of Q.fxo) { const q = a - (f.spec.t || 0); if (q < 0) continue; if (f.spec.type === 'explosion') { sh += .7 * Math.exp(-q * 3.6); U.flash.value = Math.max(U.flash.value, .55 * (1 - clamp(q / .16))); } if (['cracks', 'shockwave', 'lightning'].includes(f.spec.type)) sh += .32 * Math.exp(-q * 3); }
  const T = Q.transition || 'cut', N = shots[Q.i + 1], TN = N && N.transition, r = d - a, ai = clamp(a / .15), ao = clamp(r / .13); if (Q.i && T === 'whip') { U.whip.value = -.5 * (1 - ai) ** 2; } if (TN === 'whip') U.whip.value = .5 * (1 - ao) ** 2; if (Q.i && T === 'zoom') U.zoom.value = .55 * (1 - ai) ** 2; if (TN === 'zoom') U.zoom.value = Math.max(U.zoom.value, .6 * (1 - ao) ** 2); if (Q.i && T === 'flash') U.flash.value = Math.max(U.flash.value, .95 * (1 - clamp(a / .24))); if (Q.i && T === 'glitch') U.glitch.value = Math.max(U.glitch.value, 1 - clamp(a / .22)); if (Q.i && T === 'black') U.fade.value = 1 - clamp(a / .3);
  if (Q.i && T === 'cut') { c.fov *= 1 + .035 * (1 - easeOut(a / .22)); } const w = sh * (Math.hypot(c.p[0] - c.l[0], c.p[1] - c.l[1], c.p[2] - c.l[2]) / 10) ** .7, f = sh > .1 ? 13 : 1.1; C.fov = c.fov; C.position.set(c.p[0] + w * noise1(t * f, 1), c.p[1] + w * noise1(t * f, 4), c.p[2] + w * .4 * noise1(t * f, 7)); C.up.set(0, 1, 0); C.lookAt(c.l[0] + w * .5 * noise1(t * f, 9), c.l[1] + w * .5 * noise1(t * f, 12), c.l[2]); C.rotateZ((sh * 2.4 * noise1(t * f, 15) + (Q.camera?.tilt || 0)) * D); C.updateProjectionMatrix(); C.updateMatrixWorld();
}
window.renderAt = (t) => {
  const Q = pose(t); if (Q.black) { g2.fillStyle = '#000'; g2.fillRect(0, 0, W, H); drawEnd(g2, Q.end_card || {}, t - Q.start); return; }
  shoot(Q, t); S.render(); g2.drawImage(gl, 0, 0); const a = t - Q.start, d = Q.end - Q.start; for (const s of [].concat(Q.sticker || [])) drawSticker(g2, s, a - (s.t || 0), s.dur || Math.min(1.4, d - (s.t || 0))); for (const h of [].concat(Q.hud || [])) drawHud(g2, h, a - (h.t || 0), h.dur || d - (h.t || 0)); drawCaption(g2, P.words, t, P.caption);
};
window.grab = (q = .95) => out.toDataURL('image/jpeg', q).slice(23);
// audit: where is each shot's subject on screen, and is anything in front of it?
window.audit = () => shots.filter((q) => !q.black).map((Q) => { const t = lerp(Q.start, Q.end, .6); pose(t); shoot(Q, t); const o = { shot: Q.i, place: Q.place, free: Q.free !== false, people: 0, heads: [] }; for (const A of Q.actors || []) { const K = actors[A.id]; if (!K || !K.root.visible) continue; K.root.updateMatrixWorld(true); const h = K.head ? K.head.getWorldPosition(new THREE.Vector3()) : K.root.position.clone().setY(K.h * .8), s = h.clone().project(S.camera), inn = Math.abs(s.x) < .92 && Math.abs(s.y) < .95 && s.z < 1; if (inn) o.people++; o.heads.push({ id: A.id, x: +(s.x * .5 + .5).toFixed(2), y: +(.5 - s.y * .5).toFixed(2), in: inn, size: +((1.5 * (A.scale || 1)) / (h.distanceTo(S.camera.position) * 2 * Math.tan(S.camera.fov * D / 2))).toFixed(3) }); } return o; });
window.ready = true;
````

### FILE: engine/core.js

````javascript
// core.js - maths, renderer, materials, building blocks. Everything is a pure function of time: any frame can be rendered in any order.
import * as THREE from 'three';
export { THREE };
export const W = 1080, H = 1920, D = Math.PI / 180, TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const easeOut = (x) => 1 - (1 - clamp(x)) ** 3;
export const easeIn = (x) => clamp(x) ** 2.4;
export const back = (x) => { x = clamp(x) - 1; return 1 + 2.9 * x ** 3 + 1.9 * x ** 2; };
export const wobble = (a, f = 22, d = 6) => (a > 0 ? Math.exp(-d * a) * Math.sin(f * a) : 0);
export const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const hash = (s) => { let h = 7; for (const c of String(s)) h = (Math.imul(h, 31) + c.charCodeAt(0)) | 0; return Math.abs(h); };
export const noise1 = (t, s = 0) => (Math.sin(t * 1.7 + s) + Math.sin(t * 2.9 + s * 2.1) * .6 + Math.sin(t * 4.3 + s * .7) * .3) / 1.9;

const cache = new Map();
export const once = (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); };

// ---------- textures drawn in code
export function paint(w, h, draw, repeat = false) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
const shadeHex = (hex, k) => { const c = new THREE.Color(hex); const h = {}; c.getHSL(h); c.setHSL(h.h, h.s, clamp(h.l * k)); return '#' + c.getHexString(); };
export { shadeHex };
const TEX = {   // each covers 8x8 studs
  brick: (g, n, c) => { const r = rng(3), rows = 8, bh = n / rows; g.fillStyle = shadeHex(c, .68); g.fillRect(0, 0, n, n);
    for (let y = 0; y < rows; y++) for (let x = -1; x < 5; x++) { const bw = n / 4, o = y % 2 ? bw / 2 : 0; g.fillStyle = shadeHex(c, .88 + r() * .2); g.beginPath(); g.roundRect(x * bw + o + 3, y * bh + 3, bw - 6, bh - 6, 6); g.fill(); g.fillStyle = 'rgba(255,255,255,.13)'; g.fillRect(x * bw + o + 7, y * bh + 4, bw - 14, 5); g.fillStyle = 'rgba(0,0,0,.10)'; g.fillRect(x * bw + o + 7, y * bh + bh - 9, bw - 14, 5); } },
  slab: (g, n, c) => { const r = rng(9), k = 4, s = n / k; g.fillStyle = shadeHex(c, .7); g.fillRect(0, 0, n, n); for (let y = 0; y < k; y++) for (let x = 0; x < k; x++) { g.fillStyle = shadeHex(c, .86 + r() * .22); g.fillRect(x * s + 2, y * s + 2, s - 4, s - 4); g.fillStyle = 'rgba(255,255,255,.10)'; g.fillRect(x * s + 2, y * s + 2, s - 4, 4); } },
  wood: (g, n, c) => { const r = rng(5), k = 8, s = n / k; for (let x = 0; x < k; x++) { g.fillStyle = shadeHex(c, .84 + r() * .26); g.fillRect(x * s, 0, s, n); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x * s, 0, 3, n); g.strokeStyle = 'rgba(0,0,0,.09)'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { const q = x * s + 8 + r() * (s - 14); g.beginPath(); g.moveTo(q, 0); g.lineTo(q + r() * 6 - 3, n); g.stroke(); } const y = r() * n; g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x * s, y, s, 3); } },
  grass: (g, n, c) => { const r = rng(8); g.fillStyle = c; g.fillRect(0, 0, n, n); for (let i = 0; i < 260; i++) { g.fillStyle = shadeHex(c, .86 + r() * .3); const s = 8 + r() * 26; g.fillRect(r() * n, r() * n, s, s); } },
  tiles: (g, n, c) => { const k = 8, s = n / k; g.fillStyle = shadeHex(c, .75); g.fillRect(0, 0, n, n); for (let y = 0; y < k; y++) for (let x = 0; x < k; x++) { g.fillStyle = shadeHex(c, (x + y) % 2 ? 1.05 : .8); g.fillRect(x * s + 1, y * s + 1, s - 2, s - 2); } },
  roof: (g, n, c) => { const r = rng(4), k = 10, s = n / k; g.fillStyle = shadeHex(c, .55); g.fillRect(0, 0, n, n); for (let y = 0; y < k; y++) for (let x = -1; x < k; x++) { g.fillStyle = shadeHex(c, .85 + r() * .35); g.fillRect(x * s + (y % 2 ? s / 2 : 0) + 1, y * s, s - 2, s - 5); } },
};
export const tex = (kind, color) => once('tex' + kind + color, () => paint(512, 512, (g, n) => TEX[kind](g, n, color), true));
// ---------- materials
export const mat = (color, o = {}) => once('m' + color + JSON.stringify(o), () => new THREE.MeshStandardMaterial({
  color: o.tex ? '#ffffff' : color, map: o.tex ? tex(o.tex, color) : null, bumpMap: o.tex ? tex(o.tex, color) : null, bumpScale: 1.4,
  roughness: o.rough ?? .62, metalness: o.metal ?? 0, emissive: new THREE.Color(o.glow ? color : '#000'), emissiveIntensity: o.glow ?? 0, side: o.double ? THREE.DoubleSide : THREE.FrontSide }));
export const gold = () => mat('#f2b01e', { rough: .3, metal: .55 });
export const neon = (color, k = 2.2) => once('n' + color + k, () => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) }));
export const ghost = (color, k = 1, op = .5) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
// ---------- shapes. box: soft edges, UVs scaled to the world so textures never stretch
export function box(w, h, d, r = .08) {
  return once(`b${w.toFixed(3)},${h.toFixed(3)},${d.toFixed(3)},${r}`, () => {
    const seg = r > 0 ? 3 : 1, g = new THREE.BoxGeometry(1, 1, 1, seg, seg, seg).toNonIndexed(), p = g.attributes.position, q = Math.min(r, w / 2.01, h / 2.01, d / 2.01);
    const uv = g.attributes.uv, nn = g.attributes.normal, v = new THREE.Vector3(), c = new THREE.Vector3();
    const snap = (x, s) => (seg === 1 ? x * s : Math.abs(x) > .4 ? Math.sign(x) * s / 2 : Math.sign(x) * (s / 2 - q));
    for (let i = 0; i < p.count; i++) {
      const fn = [nn.getX(i), nn.getY(i), nn.getZ(i)];
      v.set(snap(p.getX(i), w), snap(p.getY(i), h), snap(p.getZ(i), d));
      if (seg > 1) { c.set(clamp(v.x, -w / 2 + q, w / 2 - q), clamp(v.y, -h / 2 + q, h / 2 - q), clamp(v.z, -d / 2 + q, d / 2 - q)); v.sub(c); const l = v.length(); if (l > 1e-6) { v.multiplyScalar(1 / l); nn.setXYZ(i, v.x, v.y, v.z); v.multiplyScalar(q); } v.add(c); }
      p.setXYZ(i, v.x, v.y, v.z);
      const a = Math.abs(fn[0]) > .5 ? [v.z, v.y] : Math.abs(fn[1]) > .5 ? [v.x, v.z] : [v.x, v.y]; uv.setXY(i, a[0] / 8, a[1] / 8);
    }
    return g;
  });
}
export const cyl = (r1, r2, h, n = 20, open = false) => once(`c${r1},${r2},${h},${n},${open}`, () => { const g = new THREE.CylinderGeometry(r1, r2, h, n, 1, open), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * Math.max(1, Math.round(TAU * Math.max(r1, r2) / 8)), uv.getY(i) * h / 8); return g; });
export const sph = (r, a = 20, b = 14) => once(`s${r},${a},${b}`, () => new THREE.SphereGeometry(r, a, b));
export const cone = (r, h, n = 5) => once(`k${r},${h},${n}`, () => new THREE.ConeGeometry(r, h, n));
export const tor = (r, t, n = 40, arc = TAU) => once(`t${r},${t},${n},${arc}`, () => new THREE.TorusGeometry(r, t, 10, n, arc));
export const gem = (r) => once('g' + r, () => new THREE.OctahedronGeometry(r));
export function add(parent, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const o = new THREE.Mesh(geo, typeof m === 'string' ? mat(m) : m); o.position.set(x, y, z); o.rotation.set(rx * D, ry * D, rz * D);
  o.castShadow = o.receiveShadow = !(o.material.isMeshBasicMaterial); parent.add(o); return o;
}
export const group = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (parent) parent.add(g); return g; };
// merge all static meshes of a group by material: a castle becomes a few draw calls
export function bake(root) {
  root.updateMatrixWorld(true); const inv = root.matrixWorld.clone().invert(), by = new Map(), gone = [];
  root.traverse((o) => { if (o.isMesh && !o.isInstancedMesh && !o.userData.live && o.visible) { const k = o.material.uuid; if (!by.has(k)) by.set(k, { m: o.material, l: [], s: o.castShadow }); by.get(k).l.push(o); gone.push(o); } });
  for (const { m, l, s } of by.values()) {
    let n = 0; const gs = l.map((o) => { const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); g.applyMatrix4(inv.clone().multiply(o.matrixWorld)); n += g.attributes.position.count; return g; });
    const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2); let i = 0;
    for (const g of gs) { P.set(g.attributes.position.array, i * 3); N.set(g.attributes.normal.array, i * 3); if (g.attributes.uv) U.set(g.attributes.uv.array, i * 2); i += g.attributes.position.count; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2));
    const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = s; o.userData.solid = true; root.add(o);
  }
  gone.forEach((o) => o.removeFromParent()); return root;
}

// ---------- the renderer: light, shadows, contact shading, bloom, colour grade, transitions
export function makeStage(canvas) {
  const R = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: true });
  R.setSize(W, H, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(55, W / H, .3, 420); scene.fog = new THREE.Fog('#bfe3ff', 60, 260);
  const hemi = new THREE.HemisphereLight('#fff', '#998', 1), sun = new THREE.DirectionalLight('#fff', 2), rim = new THREE.DirectionalLight('#fff', .5);
  sun.castShadow = true; sun.shadow.mapSize.set(3072, 3072); sun.shadow.bias = -.0005; sun.shadow.normalBias = .06; Object.assign(sun.shadow.camera, { near: 1, far: 190 });
  scene.add(hemi, sun, sun.target, rim, rim.target);
  const spots = [0, 1, 2].map(() => { const p = new THREE.PointLight('#fff', 0, 40, 1.4); scene.add(p); return p; });
  // sky dome
  const sky = new THREE.Mesh(new THREE.SphereGeometry(380, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color() }, bot: { value: new THREE.Color() }, cloud: { value: new THREE.Color() }, amt: { value: 1 }, stars: { value: 0 }, t: { value: 0 }, swirl: { value: 0 } },
    vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `varying vec3 p; uniform vec3 top,bot,cloud; uniform float amt,stars,t,swirl;
      float h(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 q){ vec2 i=floor(q),f=fract(q); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fb(vec2 q){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n(q); q=q*2.03+7.; a*=.5; } return s; }
      void main(){ vec3 d=normalize(p); float y=clamp(d.y*1.25,0.,1.); vec3 c=mix(bot,top,pow(y,.7)); vec2 q=d.xz/(abs(d.y)+.28)*1.5; float a=swirl*(1.2-y)*3.; q=mat2(cos(a),-sin(a),sin(a),cos(a))*q;
        float f=fb(q*1.4+vec2(t*.02,0.)); float m=smoothstep(.48,.72,f)*smoothstep(-.02,.14,d.y); c=mix(c,cloud*(.8+.5*f),m*amt);
        vec2 g=floor(vec2(atan(d.x,d.z)*70.,d.y*90.)); float s=step(.988,h(g))*stars*smoothstep(.02,.3,d.y); c+=vec3(s)*(1.2+.8*sin(t*3.+h(g+3.)*40.)); gl_FragColor=vec4(c,1.); }` })); sky.frustumCulled = false; scene.add(sky);
  // post
  const HF = THREE.HalfFloatType, rt = new THREE.WebGLRenderTarget(W, H, { type: HF, samples: 4 }); rt.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType);
  const mk = (k) => new THREE.WebGLRenderTarget(W / k, H / k, { type: HF, depthBuffer: false }), q = [mk(4), mk(4), mk(12), mk(12)], ao = [mk(2), mk(2)];
  const vs = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';
  const pass = (fs, extra = {}) => new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 v; uniform sampler2D a,b,c,e; uniform vec2 d;' + fs, uniforms: { a: { value: null }, b: { value: null }, c: { value: null }, e: { value: null }, d: { value: new THREE.Vector2() }, ...extra }, depthTest: false, depthWrite: false });
  const lin = 'uniform float nr,fr; float L(vec2 u){ float z=texture2D(a,u).x*2.-1.; return 2.*nr*fr/(fr+nr-z*(fr-nr)); }', nf = () => ({ nr: { value: .3 }, fr: { value: 420 }, f: { value: 1 } });
  const aoP = pass(lin + `uniform float f; void main(){ float z=L(v); if(z>150.){ gl_FragColor=vec4(1.); return; } float r=f*.62/z, o=0.; float an=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.2)))*43758.5)*6.283;
      for(int i=0;i<14;i++){ float k=(float(i)+.5)/14., g=an+float(i)*2.4; vec2 u=v+vec2(cos(g)*${(H / W).toFixed(4)},sin(g))*r*sqrt(k); vec2 w=2.*v-u; float q1=z-L(u), q2=z-L(w); float s=q1+q2; o+=smoothstep(.02,.35,s)*(1.-smoothstep(1.,2.6,max(q1,q2))); }
      gl_FragColor=vec4(vec3(1.-o/14.*1.15),1.); }`, nf());
  const aoB = pass('void main(){ float s=0.; for(int x=-2;x<2;x++) for(int y=-2;y<2;y++) s+=texture2D(a,v+(vec2(x,y)+.5)*d).r; gl_FragColor=vec4(vec3(s/16.),1.); }');
  const bright = pass('void main(){ vec3 x=texture2D(a,v).rgb; float m=max(x.r,max(x.g,x.b)); gl_FragColor=vec4(min(x,vec3(5.))*smoothstep(1.05,2.,m),1.); }');
  const blur = pass('void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-6;i<=6;i++){ float g=exp(-float(i*i)/14.); s+=texture2D(a,v+d*float(i)).rgb*g; w+=g; } gl_FragColor=vec4(s/w,1.); }');
  const fin = pass(`uniform float bloom,sat,con,flash,zoom,glitch,vig,alert,fade,whip; uniform vec3 tint,fcol;
    vec3 enc(vec3 x){ return mix(x*12.92,1.055*pow(max(x,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,x)); }
    vec3 col(vec2 u){ return texture2D(a,u).rgb*mix(.42,1.,texture2D(e,u).r)+(texture2D(b,u).rgb*.55+texture2D(c,u).rgb*.6)*bloom; }
    void main(){ vec2 u=v; if(glitch>0.){ float r=floor(v.y*34.); float h=fract(sin(r*91.7+glitch*77.)*4375.5); u.x+=(h-.5)*.14*glitch*step(.55,h); }
      vec3 x=vec3(0.); if(abs(whip)>.001||zoom>.001){ for(int i=0;i<18;i++){ float k=float(i)/17.-.5; vec2 w=u+vec2(k*whip,0.); w=mix(w,.5+(w-.5)*(1.-zoom*(k+.5)),step(.0001,zoom)); w=1.-abs(1.-abs(w)); x+=min(col(w),vec3(4.)); } x/=18.; } else x=col(u);
      if(glitch>0.){ x.r=col(u+vec2(.012*glitch,0.)).r; x.b=col(u-vec2(.012*glitch,0.)).b; }
      x*=tint; float l=dot(x,vec3(.2126,.7152,.0722)); x=max(mix(vec3(l),x,sat),0.); x=x*(1.+x*.12)/(1.+x*.42)*1.22; x=enc(clamp(x,0.,1.)); x=clamp((x-.5)*con+.5,0.,1.);
      vec2 g=v-.5; float vv=dot(g*vec2(1.,.8),g); x*=1.-vig*vv*1.5; x=mix(x,vec3(.95,.04,.05),alert*smoothstep(.09,.34,vv)); x=mix(x,fcol,flash); x*=1.-fade; gl_FragColor=vec4(x,1.); }`,
    { bloom: { value: .8 }, sat: { value: 1.2 }, con: { value: 1.06 }, flash: { value: 0 }, zoom: { value: 0 }, glitch: { value: 0 }, vig: { value: .4 }, alert: { value: 0 }, fade: { value: 0 }, whip: { value: 0 }, tint: { value: new THREE.Color('#fff') }, fcol: { value: new THREE.Color('#fff') } });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), fin); quad.frustumCulled = false; const ps = new THREE.Scene(); ps.add(quad); const pc = new THREE.Camera();
  const run = (m, to, t, x = 0, y = 0) => { quad.material = m; const u = m.uniforms;[u.a.value, u.b.value, u.c.value, u.e.value] = [t[0], t[1] || null, t[2] || null, t[3] || null]; u.d.value.set(x, y); R.setRenderTarget(to); R.render(ps, pc); };
  function render() {
    R.setRenderTarget(rt); R.render(scene, camera);
    aoP.uniforms.f.value = 1 / Math.tan(camera.fov * D / 2) / 2 * 1.0;
    run(aoP, ao[0], [rt.depthTexture]); run(aoB, ao[1], [ao[0].texture], 2 / W, 2 / H);
    run(bright, q[0], [rt.texture]); run(blur, q[1], [q[0].texture], 4 / W, 0); run(blur, q[0], [q[1].texture], 0, 4 / H);
    run(blur, q[3], [q[0].texture], 12 / W, 0); run(blur, q[2], [q[3].texture], 0, 12 / H); run(blur, q[3], [q[2].texture], 18 / W, 0); run(blur, q[2], [q[3].texture], 0, 18 / H);
    run(fin, null, [rt.texture, q[0].texture, q[2].texture, ao[1].texture]);
  }
  return { R, scene, camera, hemi, sun, rim, spots, sky, post: fin.uniforms, render };
}
````

### FILE: engine/people.js

````javascript
// people.js - blocky people: looks, faces, poses, crowds. A person is 5.4 studs tall, stands on y 0 and faces +z.
import { THREE, D, TAU, add, back, box, clamp, cone, cyl, easeOut, gem, gold, group, hash, lerp, mat, neon, noise1, once, paint, rng, shadeHex, smooth, sph, tor } from './core.js';

// ---------- faces: eyes, brow angle (+ angry), brow lift, mouth
const FACES = {
  neutral: ['open', 0, 0, 'line'], smile: ['open', -4, 4, 'smile'], happy: ['arc', -6, 10, 'open'], laugh: ['arc', -8, 14, 'big'], angry: ['narrow', 20, -10, 'frown'], yell: ['open', 18, -4, 'big'],
  shock: ['wide', -8, 26, 'o'], scared: ['wide', -20, 20, 'wavy'], sad: ['open', -20, 6, 'frown'], cry: ['tear', -22, 6, 'wavy'], smug: ['half', 8, 6, 'side'], closed: ['down', 0, 0, 'smile'],
  determined: ['narrow', 16, -8, 'line'], evil: ['narrow', 22, -6, 'grin'], tired: ['half', -10, 0, 'line'], love: ['heart', -6, 12, 'smile'], dead: ['x', 0, 6, 'wavy'], glow: ['glow', 14, -8, 'none'],
};
export const FACE_NAMES = Object.keys(FACES);
export function face(name, o = {}, talk = 0) {
  if (!FACES[name]) name = 'neutral';
  return once('face' + name + JSON.stringify(o) + talk, () => paint(512, 480, (g) => {
    let [eyes, tilt, lift, mouth] = FACES[name]; if (talk) mouth = talk === 1 ? 'talk1' : 'talk2';
    const ink = '#1d1512', iris = o.iris || '#5a3a22', brow = o.brow || '#3b2618'; g.lineCap = g.lineJoin = 'round';
    const line = (p, w, c = ink) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); p.forEach((q, i) => (i ? (q.length > 2 ? g.quadraticCurveTo(...q) : g.lineTo(...q)) : g.moveTo(...q))); g.stroke(); };
    const oval = (x, y, a, b, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, TAU); g.fill(); };
    if (o.blush) for (const s of [-1, 1]) oval(256 + s * 165, 290, 34, 20, 'rgba(255,90,80,.33)');
    if (o.scar) line([[352, 120], [392, 262]], 7, 'rgba(150,50,40,.75)');
    for (const s of [-1, 1]) {
      const x = 256 + s * 98, y = 205;
      if (eyes === 'glow') { g.shadowColor = iris; g.shadowBlur = 40; g.fillStyle = iris; g.beginPath(); g.moveTo(x - s * 58, y + 24); g.lineTo(x + s * 52, y - 34); g.lineTo(x + s * 40, y + 26); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.shadowBlur = 0; g.beginPath(); g.moveTo(x - s * 30, y + 14); g.lineTo(x + s * 34, y - 12); g.lineTo(x + s * 26, y + 14); g.fill(); continue; }
      if (['open', 'wide', 'narrow', 'half', 'tear'].includes(eyes)) {
        const h = { open: 50, wide: 64, narrow: 36, half: 30, tear: 48 }[eyes], w = eyes === 'wide' ? 52 : 44, i = eyes === 'wide' ? 23 : 31, py = eyes === 'half' ? y + 10 : y;
        g.save(); g.beginPath(); g.ellipse(x, y, w, eyes === 'half' ? 48 : h, 0, 0, TAU); g.clip(); if (eyes === 'half') { g.beginPath(); g.rect(x - 60, y - 4, 120, 70); g.clip(); }
        g.fillStyle = '#fff'; g.fillRect(x - 60, y - 80, 120, 160); oval(x - s * 5, py + 3, i, i * 1.2, iris); oval(x - s * 5, py + 3, i * .62, i * .78, '#120c0a'); g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(x - 60, y - 80, 120, 80 - h + 14); g.restore();
        oval(x - s * 5 + 11, py - 11, eyes === 'wide' ? 7 : 10, eyes === 'wide' ? 8 : 12, '#fff'); oval(x - s * 5 - 10, py + 14, 5, 6, 'rgba(255,255,255,.75)');
        if (eyes === 'half') line([[x - w, y - 3], [x + w, y - 3]], 12); else { g.strokeStyle = ink; g.lineWidth = 10; g.beginPath(); g.ellipse(x, y, w, h, 0, Math.PI * 1.08, TAU - .25); g.stroke(); }
        if (eyes === 'tear') { oval(x + s * 12, y + 76, 13, 24, 'rgba(110,200,255,.95)'); }
      }
      if (eyes === 'arc') line([[x - 40, y + 16], [x, y - 40, x + 40, y + 16]], 15); if (eyes === 'down') line([[x - 38, y], [x, y + 24, x + 38, y]], 13);
      if (eyes === 'x') { line([[x - 28, y - 28], [x + 28, y + 28]], 15); line([[x + 28, y - 28], [x - 28, y + 28]], 15); }
      if (eyes === 'heart') { g.fillStyle = '#ff3b6b'; g.beginPath(); g.moveTo(x, y + 42); g.bezierCurveTo(x - 80, y - 20, x - 34, y - 62, x, y - 20); g.bezierCurveTo(x + 34, y - 62, x + 80, y - 20, x, y + 42); g.fill(); }
      const by = 118 - lift, a = Math.tan(tilt * D) * 46; line([[x - 46, by - s * -a], [x, by - 8, x + 46, by - s * a]], 20, brow);
    }
    const X = 256, Y = 345, hole = (w, h) => { g.save(); g.beginPath(); g.moveTo(X - w, Y - h * .4); g.quadraticCurveTo(X, Y - h * .7, X + w, Y - h * .4); g.quadraticCurveTo(X + w * .9, Y + h, X, Y + h); g.quadraticCurveTo(X - w * .9, Y + h, X - w, Y - h * .4); g.fillStyle = '#6e1220'; g.fill(); g.clip(); g.fillStyle = '#fff'; g.fillRect(X - w, Y - h, w * 2, h * .72); oval(X, Y + h, w * .62, h * .55, '#f0626c'); g.restore(); };
    const M = { smile: () => line([[X - 46, Y - 8], [X, Y + 34, X + 46, Y - 8]], 12), line: () => line([[X - 30, Y + 4], [X + 30, Y + 4]], 12), frown: () => line([[X - 42, Y + 20], [X, Y - 16, X + 42, Y + 20]], 12), side: () => line([[X - 36, Y + 8], [X + 8, Y + 14, X + 48, Y - 12]], 12), o: () => { oval(X, Y + 8, 28, 40, '#6e1220'); oval(X, Y + 30, 16, 14, '#f0626c'); }, wavy: () => line([[X - 52, Y + 8], [X - 34, Y - 16, X - 16, Y + 6], [X, Y + 26, X + 18, Y + 4], [X + 34, Y - 14, X + 52, Y + 8]], 12), open: () => hole(54, 44), big: () => hole(76, 68), talk1: () => hole(40, 26), talk2: () => hole(52, 50), grin: () => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(X - 74, Y - 22); g.quadraticCurveTo(X, Y + 10, X + 74, Y - 22); g.quadraticCurveTo(X + 40, Y + 46, X, Y + 46); g.quadraticCurveTo(X - 40, Y + 46, X - 74, Y - 22); g.fill(); g.strokeStyle = ink; g.lineWidth = 9; g.stroke(); for (const k of [-36, -12, 12, 36]) line([[X + k, Y - 6], [X + k, Y + 40]], 4); }, none: () => {} };
    (M[mouth] || M.line)();
    if (o.moustache) { g.fillStyle = o.moustache; g.beginPath(); g.moveTo(X, Y - 42); g.quadraticCurveTo(X + 60, Y - 54, X + 104, Y - 8); g.quadraticCurveTo(X + 46, Y - 20, X, Y - 16); g.quadraticCurveTo(X - 46, Y - 20, X - 104, Y - 8); g.quadraticCurveTo(X - 60, Y - 54, X, Y - 42); g.fill(); }
  }));
}
// ---------- hair and hats. The head is a 1.5 wide, 1.42 high block centred on its group
const HAIR = {
  none: () => {},
  short: (g, m) => { add(g, box(1.6, .42, 1.56, .16), m, 0, .62, -.03); add(g, box(1.6, .8, .5, .12), m, 0, .3, -.56); for (const s of [-1, 1]) add(g, box(.16, .55, .9, .06), m, s * .76, .38, -.22); for (let i = 0; i < 4; i++) add(g, box(.4, .3, .2, .07), m, -.56 + i * .37, .5 - (i % 2) * .05, .74, 8, 0, i * 5 - 8); },
  messy: (g, m) => { HAIR.short(g, m); const r = rng(5); for (let i = 0; i < 20; i++) add(g, box(.34, .4, .34, .08), m, r() * 1.3 - .65, .82 + r() * .14, r() * 1.2 - .62, r() * 60 - 30, r() * 90, r() * 60 - 30); },
  spiky: (g, m) => { HAIR.short(g, m); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) add(g, cone(.24, .7, 4), m, -.62 + i * .31, 1.0, .5 - j * .36, 14 - j * 14, 45, (2 - i) * 11); },
  long: (g, m) => { HAIR.short(g, m); add(g, box(1.62, 1.9, .46, .16), m, 0, -.35, -.66); for (const s of [-1, 1]) add(g, box(.24, 1.45, .6, .09), m, s * .78, -.15, -.3); },
  bun: (g, m) => { HAIR.short(g, m); add(g, box(.72, .62, .72, .2), m, 0, 1.08, -.15); },
  pony: (g, m) => { HAIR.short(g, m); add(g, box(.44, 1.4, .4, .16), m, 0, .02, -1.02, 14); add(g, box(.5, .2, .46, .08), '#ff4f8b', 0, .62, -.9); },
  afro: (g, m) => { const r = rng(4); for (let i = 0; i < 26; i++) { const a = r() * TAU, e = r(); if (Math.cos(a) > .5 && e < .4) continue; add(g, box(.56, .56, .56, .18), m, Math.sin(a) * .72, .3 + e * .62, Math.cos(a) * .66 - .06, r() * 90, r() * 90); } },
  bald: (g, m) => { for (const s of [-1, 1]) add(g, box(.14, .5, .8, .06), m, s * .76, .05, -.25); add(g, box(1.5, .5, .14, .06), m, 0, .05, -.72); },
};
const HATS = {
  crown: (g, c) => { add(g, box(1.66, .34, 1.6, .06), gold(), 0, .72, 0); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { add(g, box(.36, .36, .14, .03), gold(), -.6 + i * .4, 1.0, s * .72, 0, 0, 45); add(g, box(.14, .36, .36, .03), gold(), s * .76, 1.0, -.6 + i * .4, 45); } add(g, gem(.16), neon(c || '#ff3b5c', 1.3), 0, .8, .84); },
  hood: (g, c) => { const m = mat(c || '#241a3a'); add(g, box(1.86, .3, 1.75, .12), m, 0, .84, -.06); add(g, box(1.86, 1.9, .32, .12), m, 0, .05, -.8); for (const s of [-1, 1]) add(g, box(.26, 1.8, 1.65, .1), m, s * .88, .05, -.05); add(g, box(1.5, .34, .24, .08), m, 0, .72, .8, 16); add(g, cone(.75, 1, 4), m, 0, 1.2, -.42, -34, 45); add(g, box(1.46, 1.4, .06, .02), '#08050f', 0, 0, .7); },
  helmet: (g, c) => { const m = mat(c || '#b9c2d3', { rough: .35, metal: .5 }); add(g, box(1.68, .5, 1.64, .16), m, 0, .66, 0); add(g, box(1.68, 1.2, .3, .1), m, 0, .1, -.7); for (const s of [-1, 1]) add(g, box(.18, 1.0, 1.2, .06), m, s * .8, .1, -.05); add(g, box(.2, .66, .16, .04), gold(), 0, .36, .82); add(g, box(.24, .5, 1.2, .1), '#c22638', 0, 1.1, -.15); },
  wizard: (g, c) => { const m = mat(c || '#3b2a86'); add(g, cyl(1.5, 1.5, .14, 8), m, 0, .7, 0); add(g, cone(.95, 1.7, 6), m, 0, 1.55, 0, -6); add(g, cyl(.96, .98, .24, 6), gold(), 0, .84, 0); },
  cap: (g, c) => { const m = mat(c || '#e23b3b'); add(g, box(1.64, .5, 1.6, .2), m, 0, .72, 0); add(g, box(1.3, .12, .8, .05), m, 0, .54, 1.05, 6); },
  chef: (g) => { add(g, cyl(.8, .8, .5, 12), '#ffffff', 0, .85, 0); add(g, sph(.95), '#ffffff', 0, 1.45, 0).scale.y = .7; },
  tophat: (g, c) => { const m = mat(c || '#1c1b25'); add(g, cyl(1.2, 1.2, .12, 16), m, 0, .74, 0); add(g, cyl(.8, .74, 1.2, 16), m, 0, 1.35, 0); add(g, cyl(.79, .77, .24, 16), '#c22638', 0, .95, 0); },
  horns: (g, c) => { for (const s of [-1, 1]) { add(g, cone(.2, .8, 6), c || '#2a1b1b', s * .62, 1.05, .1, 0, 0, -s * 24); add(g, cone(.12, .5, 6), c || '#2a1b1b', s * .84, 1.45, .1, 0, 0, s * 12); } },
  beanie: (g, c) => { add(g, box(1.66, .7, 1.62, .26), mat(c || '#ffc928', { rough: .9 }), 0, .72, 0); add(g, sph(.24), '#fff', 0, 1.2, 0); },
};
const ITEMS = {
  staff: (g, c) => { add(g, cyl(.09, .09, 5.4, 8), '#2c2030', 0, .6, 0); add(g, gem(.42), neon(c || '#5cf0ff', 1.8), 0, 3.7, 0).scale.y = 1.6; for (let i = 0; i < 3; i++) add(g, box(.12, .7, .12, .03), gold(), Math.sin(i * 2.1) * .34, 3.35, Math.cos(i * 2.1) * .34, 0, 0, 0); },
  sword: (g, c) => { add(g, box(.34, 3.0, .1, .03), c ? neon(c, 1.7) : mat('#dfe6f0', { rough: .25, metal: .6 }), 0, 1.95, 0); add(g, cone(.24, .5, 4), c ? neon(c, 1.7) : mat('#dfe6f0', { rough: .25, metal: .6 }), 0, 3.6, 0, 0, 45).scale.z = .35; add(g, box(1.1, .18, .24, .05), gold(), 0, .42, 0); add(g, cyl(.09, .09, .7, 8), '#5a3420', 0, 0, 0); },
  shield: (g, c) => { add(g, box(2.1, 2.6, .22, .16), mat(c || '#2d6cdf', { rough: .4, metal: .3 }), 0, 0, .3); add(g, box(2.3, .2, .3, .05), gold(), 0, 1.25, .3); add(g, box(2.3, .2, .3, .05), gold(), 0, -1.25, .3); add(g, gem(.45), neon('#7df3ff', 1.3), 0, 0, .46).scale.z = .4; },
  book: (g, c) => { add(g, box(1.0, 1.3, .3, .05), c || '#7a2f8f', 0, 0, .3); add(g, box(.9, 1.2, .2, .02), '#f7eed2', .06, 0, .32); add(g, gem(.18), gold(), 0, 0, .48); },
  torch: (g) => { add(g, cyl(.1, .07, 1.6, 6), '#5a3420', 0, .4, 0); add(g, cone(.26, .7, 5), neon('#ffa028', 2.4), 0, 1.5, 0); },
  phone: (g) => { add(g, box(.5, .95, .08, .04), '#15151c', 0, .1, .3); add(g, box(.43, .84, .02, 0), neon('#9fe0ff', 1.1), 0, .1, .35); },
  egg: (g, c) => { add(g, sph(.42), mat(c || '#c22638', { glow: .35 }), 0, .1, .35).scale.y = 1.3; },
  burger: (g) => { add(g, sph(.5), '#e09a44', 0, .2, .3).scale.y = .6; add(g, cyl(.52, .52, .12, 12), '#5a2f1c', 0, .06, .3); add(g, cyl(.56, .56, .06, 12), '#5fc23c', 0, .14, .3); add(g, cyl(.5, .46, .2, 12), '#e09a44', 0, -.1, .3); },
  ring: (g, c) => { const m = add(g, tor(.3, .08, 24), gold(), 0, .1, .35); add(m, gem(.14), neon(c || '#c34bff', 2), 0, .34, 0); },
  lantern: (g) => { add(g, box(.5, .7, .5, .06), neon('#ffc25a', 1.8), 0, -.6, 0); add(g, box(.62, .12, .62, .03), '#2a2430', 0, -.2, 0); add(g, box(.62, .12, .62, .03), '#2a2430', 0, -1.0, 0); },
};
export const ITEM_NAMES = Object.keys(ITEMS);
// ---------- ready-made looks. A plan can start from a role and override any field
export const ROLES = {
  hero: { skin: '#f0bd94', hair: ['messy', '#5b3420'], outfit: 'tunic', color: '#2f9a45', accent: '#6b3f22', pants: '#6b4a30', iris: '#5a3a22', voice: 'hero' },
  girl: { skin: '#f3c6a2', hair: ['pony', '#8f3b1d'], outfit: 'tunic', color: '#e0567a', accent: '#5b2c55', pants: '#4a3f63', iris: '#2f7d4a', blush: true },
  friend: { skin: '#8a5534', hair: ['afro', '#1d1412'], outfit: 'casual', color: '#f2a51e', accent: '#ffffff', pants: '#34527e', iris: '#33200f' },
  rival: { skin: '#f6cda6', hair: ['spiky', '#f4c53a'], outfit: 'uniform', color: '#f4f1e8', accent: '#f2b01e', pants: '#26222e', iris: '#2f86c9', face: 'smug' },
  professor: { skin: '#e9b48c', hair: ['short', '#17151c'], outfit: 'robe', color: '#23367f', accent: '#9fb6ff', pants: '#1a1d33', iris: '#3f86d8', moustache: '#17151c', item: ['staff', '#5cf0ff'] },
  king: { skin: '#eebd96', hair: ['short', '#efefef'], hat: ['crown', '#ff3b5c'], outfit: 'royal', color: '#f0b41c', accent: '#5a2aa8', pants: '#5a2aa8', iris: '#7a4a22', moustache: '#ffffff', face: 'smug' },
  mayor: { skin: '#eebd96', hair: ['bald', '#8a8a8a'], hat: ['tophat'], outfit: 'suit', color: '#2a2a3a', accent: '#f0b41c', pants: '#23232f', iris: '#4a3a2a', moustache: '#6a5a50', face: 'smug' },
  guard: { skin: '#e2ad86', hair: ['short', '#3b2618'], hat: ['helmet'], outfit: 'armor', color: '#aeb8cb', accent: '#c22638', pants: '#3c4257', item: ['sword'], face: 'determined' },
  knight: { skin: '#e2ad86', hair: ['spiky', '#e0402a'], outfit: 'armor', color: '#5b2a1c', accent: '#ff9a1e', pants: '#2b1a18', iris: '#e06a1a', item: ['sword', '#ff7a1a'], glow: '#ff7a1a', face: 'determined' },
  necromancer: { skin: '#1a1226', hair: ['none', '#000'], hat: ['hood', '#2b1d4a'], outfit: 'robe', color: '#2b1d4a', accent: '#b14bff', pants: '#120c1e', iris: '#d08bff', face: 'glow', item: ['staff', '#c34bff'], glow: '#9a3bff' },
  villain: { skin: '#cfa3b0', hair: ['spiky', '#1a1420'], hat: ['horns', '#5a1420'], outfit: 'armor', color: '#2a1420', accent: '#ff2a3c', pants: '#1a0f18', iris: '#ff2a3c', face: 'evil', glow: '#ff2a3c' },
  witch: { skin: '#b9d6a0', hair: ['long', '#3b1f55'], hat: ['wizard', '#2b1d4a'], outfit: 'robe', color: '#4a2a78', accent: '#8dff5a', pants: '#1a1226', iris: '#4fae2a', face: 'evil' },
  mother: { skin: '#f0bd94', hair: ['bun', '#6b3a1f'], outfit: 'dress', color: '#4f8fd8', accent: '#ffffff', pants: '#f0bd94', iris: '#4a3322' },
  father: { skin: '#e6b088', hair: ['short', '#4a2c18'], outfit: 'casual', color: '#8f3b2a', accent: '#e8d9b8', pants: '#3b4a68', iris: '#4a3322' },
  grandma: { skin: '#f0c4a4', hair: ['bun', '#f0f0f0'], outfit: 'dress', color: '#a05bb8', accent: '#f7e6ff', pants: '#f0c4a4', iris: '#5a6a7a' },
  grandpa: { skin: '#eab894', hair: ['bald', '#f0f0f0'], outfit: 'casual', color: '#6b7a4a', accent: '#efe6cc', pants: '#5a4a3a', moustache: '#ffffff', iris: '#5a6a7a' },
  teacher: { skin: '#f0bd94', hair: ['long', '#2a1a14'], outfit: 'suit', color: '#2f6b6b', accent: '#ffffff', pants: '#243a3a', iris: '#3a2a1a', item: ['book'] },
  chef: { skin: '#e9b48c', hair: ['short', '#2a1a14'], hat: ['chef'], outfit: 'apron', color: '#ffffff', accent: '#e23b3b', pants: '#33333f', moustache: '#2a1a14' },
  police: { skin: '#c98d62', hair: ['short', '#1d1412'], hat: ['cap', '#1f2f5f'], outfit: 'uniform', color: '#27408b', accent: '#f2b01e', pants: '#1a2448', face: 'determined' },
  student: { skin: '#f0bd94', hair: ['short', '#7a3b1d'], outfit: 'uniform', color: '#2a4aa0', accent: '#f2b01e', pants: '#3b4055' },
  villager: { skin: '#e6b088', hair: ['short', '#4a2c18'], outfit: 'tunic', color: '#9a7a52', accent: '#5b4030', pants: '#4f4438' },
  princess: { skin: '#f6d0b0', hair: ['long', '#f4c53a'], hat: ['crown', '#ff7ad0'], outfit: 'dress', color: '#ff8fc4', accent: '#fff0fa', pants: '#f6d0b0', iris: '#3f86d8', blush: true },
  skeleton: { skin: '#eee8d8', hair: ['none', '#000'], outfit: 'bones', color: '#eee8d8', accent: '#8dff5a', pants: '#eee8d8', iris: '#8dff5a', face: 'glow', item: ['sword'] },
  robot: { skin: '#aab6c8', hair: ['none', '#000'], outfit: 'armor', color: '#8c98ac', accent: '#3be0ff', pants: '#5a6578', iris: '#3be0ff', face: 'glow', glow: '#3be0ff' },
};
export function makePerson(look) {
  const s = { ...(ROLES[look.role] || ROLES.villager), ...look }, K = { kind: 'person', spec: s, h: 5.4, root: group(null) }, c = s.color, ac = s.accent, o = s.outfit;
  K.tilt = group(K.root, 0, 2, 0); K.trunk = group(K.tilt); K.head = group(K.trunk, 0, 2.75, 0);
  const metal = o === 'armor' || o === 'royal', cm = metal ? mat(c, { rough: .34, metal: .42 }) : mat(c, { rough: .75 }), am = s.glow ? neon(s.glow, 1.5) : ac === '#f2b01e' ? gold() : mat(ac), dark = mat(shadeHex(c, .72));
  if (o === 'bones') { add(K.trunk, box(.4, 2, .4, .1), c, 0, 1, 0); for (let i = 0; i < 4; i++) add(K.trunk, box(1.8 - i * .2, .2, .8, .08), c, 0, 1.75 - i * .4, 0); add(K.trunk, box(1.3, .4, .7, .1), c, 0, .15, 0); }
  else add(K.trunk, box(2, 2, 1, .1), cm, 0, 1, 0);
  if (o === 'tunic') { add(K.trunk, box(2.1, .3, 1.1, .05), ac, 0, .32, 0); add(K.trunk, box(.44, .36, .12, .04), gold(), 0, .32, .55); add(K.trunk, box(.26, 2.5, 1.08, .04), ac, 0, 1.12, 0, 0, 0, 42); add(K.trunk, box(2.14, .5, 1.12, .08), cm, 0, -.08, 0); add(K.trunk, box(.7, .16, 1.06, .04), '#efe0c0', 0, 1.95, 0); }
  if (o === 'robe') { add(K.trunk, box(.5, 2, .1, .03), '#5b6684', 0, 1, .49); for (const x of [-1, 1]) add(K.trunk, box(.14, 2, .12, .03), am, x * .34, 1, .5); add(K.trunk, box(2.12, .26, 1.12, .05), dark, 0, .3, 0); add(K.trunk, gem(.2), neon(s.item?.[1] || '#5cf0ff', 1.4), 0, 1.6, .58); for (const x of [-1, 1]) add(K.trunk, box(.5, .5, .9, .08), dark, x * .78, 2.02, -.05, 0, 0, x * -14); }
  if (o === 'armor') { add(K.trunk, box(2.12, 1.1, 1.16, .12), cm, 0, 1.45, 0); add(K.trunk, box(1.5, .1, 1.2, .03), am, 0, .92, 0); add(K.trunk, gem(.3), am, 0, 1.5, .58).scale.z = .5; for (const x of [-1, 1]) add(K.trunk, box(.09, 1.0, .1, .02), am, x * .55, 1.45, .58, 0, 0, x * 16); add(K.trunk, box(2.1, .3, 1.12, .05), dark, 0, .2, 0); }
  if (o === 'royal') { add(K.trunk, box(.1, 1.7, .1, .02), '#c8860c', 0, 1.05, .52); add(K.trunk, sph(.24), neon('#ffb0c8', 1.1), 0, 1.35, .5); add(K.trunk, box(2.1, .26, 1.1, .05), ac, 0, .1, 0); for (const x of [-1, 1]) add(K.trunk, sph(.2), gold(), x * .72, 1.78, .5); }
  if (o === 'uniform') { add(K.trunk, box(.62, 1.9, .08, .02), '#f7f2e6', 0, 1.02, .49); for (const x of [-1, 1]) { add(K.trunk, box(.1, 1.98, .12, .03), am, x * .36, 1, .5); for (let i = 0; i < 3; i++) add(K.trunk, sph(.08, 8, 6), gold(), x * .62, .6 + i * .45, .52); add(K.trunk, box(.62, .16, 1.06, .04), am, x * .9, 2.0, 0); } add(K.trunk, box(2.06, .14, 1.06, .04), am, 0, .06, 0); }
  if (o === 'suit') { add(K.trunk, box(.6, 1.4, .08, .02), '#ffffff', 0, 1.3, .49); add(K.trunk, box(.2, 1.2, .1, .02), '#c22638', 0, 1.25, .52); for (const x of [-1, 1]) add(K.trunk, box(.3, 1.4, .12, .03), dark, x * .4, 1.3, .5, 0, 0, x * 8); add(K.trunk, sph(.12, 8, 6), am, .7, 1.5, .5); }
  if (o === 'casual') { add(K.trunk, box(2.04, .34, 1.04, .05), ac, 0, 1.12, 0); add(K.trunk, box(2.06, .2, 1.06, .05), dark, 0, .1, 0); }
  if (o === 'apron') { add(K.trunk, box(1.4, 1.7, .1, .04), ac, 0, .8, .52); add(K.trunk, box(2.06, .14, 1.06, .03), ac, 0, .7, 0); }
  if (o === 'dress') { add(K.trunk, box(2.08, .22, 1.08, .05), ac, 0, .3, 0); add(K.trunk, box(.9, .2, 1.05, .05), ac, 0, 1.95, 0); }
  if (['dress', 'robe'].includes(o)) { K.skirt = group(K.tilt); add(K.skirt, once('skirt', () => { const g = new THREE.CylinderGeometry(1.32, 1.75, 1.7, 4, 1, true); g.rotateY(Math.PI / 4); g.scale(1, 1, .72); return g.toNonIndexed(); }), mat(c, { rough: .75, double: true }), 0, -.8, 0); }
  if (s.cape || o === 'royal') { K.cape = group(K.trunk, 0, 2, -.6); add(K.cape, box(1.9, 3.4, .1, .04), s.cape || ac, 0, -1.7, 0); }
  add(K.head, box(1.5, 1.42, 1.4, .2), s.skin, 0, 0, 0);
  K.faceO = { iris: s.iris, brow: s.brow || (s.hair?.[0] === 'none' ? '#1a1020' : shadeHex(s.hair?.[1] || '#3b2618', .8)), moustache: s.moustache, blush: s.blush, scar: s.scar };
  const fgeo = once('facegeo', () => new THREE.PlaneGeometry(1.36, 1.275)); K.faceM = new THREE.MeshStandardMaterial({ map: face(s.face || 'neutral', K.faceO), transparent: true, roughness: .6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false });
  if ((s.face || '') === 'glow') { K.faceM.emissive = new THREE.Color('#fff'); K.faceM.emissiveMap = K.faceM.map; K.faceM.emissiveIntensity = 1.6; }
  const fm = new THREE.Mesh(fgeo, K.faceM); fm.position.set(0, -.02, s.hat?.[0] === 'hood' ? .745 : .712); fm.receiveShadow = true; K.head.add(fm);
  (HAIR[s.hair?.[0]] || HAIR.short)(K.head, mat(s.hair?.[1] || '#3b2618', { rough: .8 })); if (s.hat) (HATS[s.hat[0]] || (() => {}))(K.head, s.hat[1]);
  for (const [S, x] of [['L', -1], ['R', 1]]) {
    const a = (K['arm' + S] = group(K.trunk, x * 1.5, 1.75, 0)), bone = o === 'bones';
    add(a, box(bone ? .4 : .96, 1.2, bone ? .4 : .98, .1), bone ? c : cm, 0, -.3, 0); add(a, box(bone ? .36 : .9, .86, bone ? .36 : .92, .12), s.skin, 0, -1.3, 0);
    if (metal) { add(a, box(1.2, .6, 1.2, .12), cm, x * .06, .16, 0); add(a, box(1.24, .1, 1.24, .03), am, x * .06, -.12, 0); add(a, box(1.06, .5, 1.08, .08), cm, 0, -1.05, 0); }
    if (['uniform', 'robe'].includes(o)) add(a, box(1.02, .16, 1.04, .04), am, 0, -.84, 0);
    const l = (K['leg' + S] = group(K.tilt, x * .5, 0, 0)); add(l, box(bone ? .4 : .97, 1.62, bone ? .4 : .98, .08), s.pants, 0, -.8, 0); add(l, box(1.02, .46, 1.14, .1), bone ? c : s.shoes || (metal ? cm : mat('#3a2417')), 0, -1.76, .04);
    if (metal) add(l, box(1.08, .4, 1.1, .08), cm, 0, -.75, .02);
  }
  K.hand = group(K.armR, 0, -1.55, 0); K.items = {}; if (s.item) K.item = s.item;
  return K;
}
export function hold(K, item) {   // item: ['sword', '#color'] | null
  for (const k in K.items) K.items[k].visible = false; if (!item) return; const key = item.join();
  if (!K.items[key]) { const g = group(K.hand); g.rotation.x = item[0] === 'staff' ? 0 : ['sword', 'torch'].includes(item[0]) ? 75 * D : 0; if (['shield', 'book', 'phone', 'egg', 'burger', 'ring'].includes(item[0])) g.rotation.x = 70 * D; (ITEMS[item[0]] || (() => {}))(g, item[1]); K.items[key] = g; } K.items[key].visible = true;
}
// ---------- acting. limbs: [swing forward, out to the side]. Returns a pose for time t (a = seconds since the shot began)
const P0 = { armL: [0, 3], armR: [0, 3], legL: [0, 0], legR: [0, 0], lean: 0, twist: 0, roll: 0, head: [0, 0, 0], y: 0, pitch: 0, face: null };
const mix = (a, b, k) => { a = { ...P0, ...a }; b = { ...P0, ...b }; const o = {}; for (const q in P0) o[q] = Array.isArray(a[q]) ? a[q].map((v, i) => lerp(v, b[q][i], k)) : typeof a[q] === 'number' ? lerp(a[q], b[q], k) : k < .5 ? a[q] : b[q]; return o; };
const stride = (p, amp) => { const s = Math.sin(p); return { legL: [amp * s, 0], legR: [-amp * s, 0], armL: [-amp * 1.1 * s, 4], armR: [amp * 1.1 * s, 4], y: Math.abs(Math.cos(p)) * .12, twist: 6 * s }; };
export const ACTIONS = {
  idle: (t, a, s) => ({ armL: [3 * Math.sin(t * 2 + s), 4], armR: [-3 * Math.sin(t * 2 + s), 4], lean: Math.sin(t * 2 + s), head: [2 * noise1(t, s), 7 * noise1(t * .7, s), 0], y: .03 * Math.sin(t * 3 + s) }),
  talk: (t, a, s) => { const b = noise1(t * 2.4, s); return { armL: [18 + 14 * b, 8], armR: [46 + 26 * noise1(t * 2.7, s + 3), 10], lean: 3 + 2 * b, head: [4 * b, 6 * noise1(t * 1.3, s), 3 * b], talk: 1 }; },
  walk: (t, a, s) => ({ ...stride(t * 8 + s, 34), lean: 4 }), run: (t, a, s) => ({ ...stride(t * 14 + s, 62), lean: 14, y: Math.abs(Math.sin(t * 14 + s)) * .35 }),
  cheer: (t, a, s) => { const b = Math.sin(t * 11 + s); return { armL: [168 + 10 * b, 14 + 8 * b], armR: [168 - 10 * b, 14 + 8 * b], y: Math.max(0, b) * .5, head: [-8, 0, 4 * b], face: 'happy' }; },
  laugh: (t, a, s) => { const b = Math.sin(t * 15 + s); return { armL: [38, -8], armR: [38 + 4 * b, -8], lean: -8 + 7 * b, head: [-10 + 7 * b, 0, 3 * b], y: .06 * b, face: 'laugh' }; },
  point: (t, a, s) => ({ armR: [92 * back(a / .3) + 2 * Math.sin(t * 5), 2], armL: [-12, 8], twist: -10, lean: 5, head: [0, 4, 0], face: 'yell' }),
  scared: (t, a, s) => { const b = Math.sin(t * 30 + s); return { armL: [62, 12 + b], armR: [62, 12 - b], lean: -12, twist: 2 * b, head: [4, 3 * b, 0], legL: [14, 0], legR: [-8, 0], face: 'scared' }; },
  shock: (t, a, s) => { const k = back(a / .28); return { armL: [30 * k, 46 * k], armR: [30 * k, 46 * k], lean: -12 * k, head: [-6 * k, 0, 0], legR: [-14 * k, 0], y: .5 * Math.sin(Math.PI * clamp(a / .28)), face: 'shock' }; },
  raise: (t, a) => ({ armR: [172 * back(a / .4), 8], armL: [-10, 12], lean: -5, head: [-12, 0, 0], face: 'determined' }),
  cast: (t, a) => { const k = back(a / .35), b = Math.sin(t * 24); return { armL: [90 * k + b, 6], armR: [90 * k - b, 6], lean: 8 * k, legL: [22 * k, 0], legR: [-24 * k, 0], face: 'determined' }; },
  attack: (t, a) => { const c = (a % .95) / .95, k = c < .35 ? smooth(0, .35, c) * 165 : lerp(165, 28, easeOut((c - .35) / .2)); return { armR: [k, 6], armL: [-24, 14], twist: c < .35 ? 16 : -20, lean: c < .35 ? -6 : 18, legL: [26, 0], legR: [-26, 0], face: 'yell' }; },
  block: (t, a) => ({ armR: [84, -14], armL: [70, -22], lean: 6, legL: [22, 0], legR: [-22, 0], head: [6, 0, 0], face: 'determined' }),
  kneel: (t, a) => { const k = smooth(0, .5, a); return { legL: [84 * k, 0], legR: [-4, 0], y: -.95 * k, lean: 16 * k, armR: [52 * k, 0], armL: [30 * k, 8], head: [10 * k, 0, 0] }; },
  reach: (t, a) => ({ armR: [84 * smooth(0, .8, a) + 2 * Math.sin(t * 4), 0], armL: [6, 6], lean: 6 * smooth(0, .8, a), legL: [14, 0], legR: [-10, 0], head: [2, 0, 0] }),
  fall: (t, a) => { const k = easeOut(a / .55); return { pitch: -88 * k, y: .5 * k + 1.6 * Math.sin(Math.PI * clamp(a / .55)), armL: [150 * k, 30], armR: [120 * k, 40], legL: [30 * (1 - k), 8], legR: [-10, 8], face: 'dead' }; },
  sleep: () => ({ pitch: -90, y: .5, face: 'closed' }),
  sit: (t, a, s) => ({ legL: [88, 4], legR: [88, 4], y: -1.05, armL: [34, 2], armR: [34, 2], head: [2, 5 * noise1(t * .7, s), 0] }),
  cross: (t, a, s) => ({ armL: [70, -38], armR: [62, -38], lean: -5, head: [-4, 5 * noise1(t * .6, s), 0], face: 'smug' }),
  think: (t, a, s) => ({ armR: [118, -26], armL: [44, -30], head: [6, 8, 8], lean: 2 }),
  sad: (t, a, s) => ({ armL: [6, 2], armR: [6, 2], lean: 7, head: [12 + 2 * Math.sin(t * 2), 0, 0], face: 'sad' }),
  jump: (t, a) => { const k = clamp(a / .8), y = 4 * k * (1 - k) * 3.4; return { y, armL: [150, 20], armR: [150, 20], legL: [30, 4], legR: [-26, 4], face: 'yell' }; },
  wave: (t, a) => ({ armR: [165, 14 + 18 * Math.sin(t * 11)], armL: [0, 5], head: [0, 0, 4], face: 'happy' }),
  float: (t, a, s) => ({ y: 2.2 * smooth(0, 1, a) + .3 * Math.sin(t * 2.2 + s), armL: [20, 42], armR: [20, 42], legL: [6, 3], legR: [-12, 3], head: [-10, 0, 0], face: 'determined' }),
  power: (t, a) => { const b = Math.sin(t * 40); return { armL: [-12, 34 + b], armR: [-12, 34 - b], lean: -10, head: [-20, 0, 0], legL: [0, 12], legR: [0, 12], y: .05 * b, face: 'yell' }; },
  hold: (t, a, s) => ({ armR: [74 + 2 * Math.sin(t * 2), -6], armL: [66, -10], head: [12, 0, 0], lean: 2 }),
  sneak: (t, a, s) => ({ ...stride(t * 5 + s, 22), lean: 22, head: [-14, 14 * Math.sin(t * 1.6), 0] }),
};
export const ACTION_NAMES = Object.keys(ACTIONS);
export function posePerson(K, act, { t, a, x = 0, y = 0, z = 0, yaw = 0, face: f, scale = 1, headYaw = 0, item }) {
  const s = (hash(K.id || 'x') % 100) / 16, fn = ACTIONS[act] || ACTIONS.idle; let p = { ...P0, ...fn(t, a, s) }; const talk = p.talk;
  if (a < .22 && !['shock', 'fall', 'sleep', 'walk', 'run', 'sit'].includes(act)) p = mix(ACTIONS.idle(t, a, s), p, back(a / .22));
  K.root.position.set(x, y + p.y * scale, z); K.root.rotation.set(0, yaw * D, 0); K.root.scale.setScalar(scale);
  K.tilt.rotation.x = p.pitch * D; K.tilt.position.y = lerp(2, .1, clamp(Math.abs(p.pitch) / 90)); K.trunk.rotation.set(p.lean * D, p.twist * D, p.roll * D);
  for (const [S, q] of [['L', -1], ['R', 1]]) { K['arm' + S].rotation.set(-p['arm' + S][0] * D, 0, q * p['arm' + S][1] * D); K['leg' + S].rotation.set(-p['leg' + S][0] * D, 0, q * p['leg' + S][1] * D); }
  K.head.rotation.set(p.head[0] * D, (p.head[1] + clamp(headYaw, -55, 55)) * D, p.head[2] * D, 'YXZ');
  if (K.cape) K.cape.rotation.x = (8 + 5 * Math.sin(t * 3 + s) + (act === 'run' ? 45 : act === 'walk' ? 18 : 0)) * D; if (K.skirt) K.skirt.rotation.x = p.lean * .4 * D;
  let name = f || (K.spec.face === 'glow' ? 'glow' : p.face) || K.spec.face || 'neutral'; const blink = (t + s) % 3.1 < .12 && !['closed', 'happy', 'laugh', 'glow', 'dead'].includes(name);
  const mouth = talk && name !== 'glow' ? [0, 1, 2, 1][Math.floor(t * 11 + s) % 4] : 0; K.faceM.map = blink ? face('closed', K.faceO) : face(name, K.faceO, mouth); if (K.faceM.emissiveMap) K.faceM.emissiveMap = K.faceM.map;
  hold(K, item === undefined ? K.item : item);
}
// ---------- crowds: hundreds of people in a handful of draw calls
const STY = { town: ['#b5523b', '#3f78b5', '#c89b3c', '#5b8a4a', '#8a5aa0', '#d9cdb4', '#4a5a78'], academy: ['#24409a', '#2a4aa8', '#1f3888'], royal: ['#c22638', '#5a2aa8', '#f0b41c'], school: ['#e25b45', '#3f9ad8', '#f2b83a', '#62b45a', '#a96bd0'], undead: ['#e8e2d2'] };
export function makeCrowd(spots, style = 'town', seed = 1) {
  const r = rng(seed), n = spots.length, root = group(null), cols = STY[style] || STY.town, skins = style === 'undead' ? ['#e8e2d2'] : ['#f0bd94', '#e2ad86', '#8a5534', '#c98d62', '#f6d0b0', '#6b3f26'], hairs = ['#3b2618', '#17131a', '#a8471f', '#e9e6e0', '#d9a83a', '#6b3a1f'];
  const white = once('white', () => new THREE.MeshStandardMaterial({ roughness: .75 })), inst = (g, m = white) => { const o = new THREE.InstancedMesh(g, m, n); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; root.add(o); return o; };
  const parts = { torso: inst(box(2, 2, 1, .1)), trim: inst(box(.56, 2.02, 1.04, .03)), head: inst(box(1.5, 1.42, 1.4, .2)), hair: inst(box(1.62, .62, 1.58, .16)), back: inst(box(1.6, .9, .4, .1)), aL: inst(box(.96, 1.2, .98, .1)), aR: inst(box(.96, 1.2, .98, .1)), hL: inst(box(.9, .86, .92, .1)), hR: inst(box(.9, .86, .92, .1)), lL: inst(box(.97, 2, .98, .08)), lR: inst(box(.97, 2, .98, .08)) };
  const fm = new THREE.MeshStandardMaterial({ map: face('smile'), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), fc = inst(once('facegeo', () => new THREE.PlaneGeometry(1.36, 1.275)), fm); fc.castShadow = false;
  const who = spots.map((p) => ({ p, s: r() * 40, k: .92 + r() * .16, st: r() })), C = new THREE.Color(); const pick = (a) => a[Math.floor(r() * a.length)];
  who.forEach((_, i) => { const c = pick(cols), sk = pick(skins), h = style === 'undead' ? sk : pick(hairs); const set = (m, v) => m.setColorAt(i, C.set(v)); set(parts.torso, c); set(parts.aL, c); set(parts.aR, c); set(parts.trim, style === 'academy' ? '#efe6d0' : shadeHex(c, 1.25)); set(parts.head, sk); set(parts.hL, sk); set(parts.hR, sk); set(parts.hair, h); set(parts.back, h); const pc = style === 'undead' ? sk : pick(['#3b4055', '#4f4438', '#2b2f42', '#6b4a30']); set(parts.lL, pc); set(parts.lR, pc); });
  const M = new THREE.Matrix4(), B = new THREE.Matrix4(), T = new THREE.Matrix4(), E = new THREE.Euler(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S1 = new THREE.Vector3();
  const loc = (x, y, z, rx = 0, rz = 0, py = 0, sc = 1) => { T.makeRotationFromEuler(E.set(rx, 0, rz)); T.setPosition(x, y, z); if (py) T.multiply(M.makeTranslation(0, py, 0)); return T; };
  function pose(state, t, look) {
    fm.map = face({ cheer: 'happy', laugh: 'laugh', scared: 'scared', shock: 'shock', idle: style === 'undead' ? 'evil' : 'smile', bow: 'closed', angry: 'yell', run: 'scared' }[state] || 'neutral');
    who.forEach((w, i) => {
      const [x, y, z, yaw] = w.p, s = w.s, b = Math.sin(t * (state === 'cheer' ? 9 : state === 'laugh' ? 14 : 2.2) * w.k + s); let up = 0, aL = 3 * b, aR = -3 * b, lean = 0, out = 4, yw = yaw;
      if (state === 'cheer') { up = Math.max(0, b) * .55; aL = 160 + 14 * b; aR = w.st > .4 ? 160 - 14 * b : 20; out = 12; } if (state === 'laugh') { lean = -6 + 7 * b; aL = 34; aR = w.st > .5 ? 95 : 34; }
      if (state === 'scared') { aL = aR = 70 + 3 * Math.sin(t * 28 + s); lean = -10; } if (state === 'shock') { aL = aR = w.st > .5 ? 130 : 30; out = 24; lean = -8; } if (state === 'angry') { aR = 150 + 20 * b; lean = 6; } if (state === 'bow') { lean = 34; aL = aR = 20; } if (state === 'run') { aL = 60 * Math.sin(t * 13 + s); aR = -aL; lean = 12; up = Math.abs(Math.sin(t * 13 + s)) * .3; yw += 180; }
      if (look && state !== 'run') yw = Math.atan2(look[0] - x, look[1] - z) / D;
      B.compose(V.set(x, y + up, z), Q.setFromEuler(E.set(0, yw * D, 0)), S1.setScalar(w.k)); const L = lean * D, cl = Math.cos(L), sl = Math.sin(L), put = (m, q) => m.setMatrixAt(i, M.multiplyMatrices(B, q).clone());
      const at = (px, py, pz) => [px, 2 + py * cl - pz * sl, py * sl + pz * cl], tr = (m, px, py, pz, rx = L, rz = 0, down = 0) => { const q = at(px, py, pz); const A = new THREE.Matrix4().makeRotationFromEuler(E.set(rx, 0, rz)); A.setPosition(...q); if (down) A.multiply(new THREE.Matrix4().makeTranslation(0, down, 0)); put(m, A); };
      tr(parts.torso, 0, 1, 0); tr(parts.trim, 0, 1, 0); tr(parts.head, 0, 2.75, 0); tr(parts.hair, 0, 3.28, -.04); tr(parts.back, 0, 2.95, -.62); tr(fc, 0, 2.73, .712);
      for (const [k, q, ang] of [['L', -1, aL], ['R', 1, aR]]) { tr(parts['a' + k], q * 1.5, 1.75, 0, L - ang * D, q * out * D, -.3); tr(parts['h' + k], q * 1.5, 1.75, 0, L - ang * D, q * out * D, -1.3); }
      const lg = state === 'run' ? 50 * Math.sin(t * 13 + s) : 0; for (const [k, q] of [['L', -1], ['R', 1]]) { const A = new THREE.Matrix4().makeRotationX(q * lg * D); A.setPosition(q * .5, 2, 0); A.multiply(new THREE.Matrix4().makeTranslation(0, -1, 0)); put(parts['l' + k], A); }
    });
    root.traverse((o) => { if (o.isInstancedMesh) o.instanceMatrix.needsUpdate = true; });
  }
  return { root, pose, n };
}
````

### FILE: engine/creatures.js

````javascript
// creatures.js - beasts built from blocks. All face +z and stand on y 0.
import { THREE, D, TAU, add, back, box, clamp, cone, easeOut, gem, group, hash, lerp, mat, neon, noise1, once, rng, shadeHex, smooth, sph } from './core.js';
const LOOKS = {
  wolf: { body: '#6d7590', mane: '#8d96b0', eye: '#c34bff', size: 1.5, maneN: 16 }, lion: { body: '#d79a3c', mane: '#8f4a1c', eye: '#ffd23b', size: 1.6, maneN: 60 }, dog: { body: '#b87a45', mane: '#8f5a30', eye: '#1a1210', size: .75, maneN: 0, plain: true }, cat: { body: '#e8913a', mane: '#c86f22', eye: '#5bd84a', size: .6, maneN: 0, plain: true },
  bear: { body: '#5a3a28', mane: '#4a2e20', eye: '#ff5a3b', size: 2, maneN: 0 }, horse: { body: '#e9e4da', mane: '#b8a888', eye: '#2a1a14', size: 1.4, maneN: 0, plain: true },
};
function quad(kind, o) {
  const s = { ...LOOKS[kind], ...o }, K = { kind, root: group(null), legs: [], h: 4.6 * s.size, base: s.size }, B = (K.body = group(K.root, 0, 0, 0)), m = mat(s.body, { rough: .8 }), d = mat(shadeHex(s.body, .72), { rough: .8 }), mm = mat(s.mane, { rough: .85 }), e = s.plain ? mat(s.eye) : neon(s.eye, 2.6), r = rng(hash(kind));
  add(B, box(1.9, 1.8, 3.6, .2), m, 0, 2.7, -.2); add(B, box(2.1, 2.0, 1.5, .2), m, 0, 2.85, 1.1);
  if (!s.plain) for (let i = 0; i < 14; i++) add(B, cone(.24, .7, 4), mm, (r() - .5) * .9, 3.75, 1.4 - i * .28, -40, 45);
  if (s.aura && !s.plain) for (const x of [-1, 1]) for (let i = 0; i < 3; i++) add(B, box(.06, .8, .12, .01), neon(s.eye, 2), x * 1.0, 2.7, -1.4 + i * .9, 24, 0, 0);
  for (const [x, z] of [[-.72, 1.2], [.72, 1.2], [-.72, -1.5], [.72, -1.5]]) { const l = group(B, x, 2.3, z); add(l, box(.72, 1.4, .85, .12), m, 0, -.45, 0); add(l, box(.58, 1.2, .62, .1), d, 0, -1.6, -.05); add(l, box(.8, .36, 1.0, .1), d, 0, -2.12, .14); if (!s.plain) for (const q of [-1, 0, 1]) add(l, cone(.09, .3, 4), '#f4efe2', q * .25, -2.18, .7, 90); K.legs.push(l); }
  K.tail = group(B, 0, 3.2, -2); add(K.tail, box(.4, .4, 1.8, .14), m, 0, 0, -.8, 14); add(K.tail, box(.62, .62, .8, .16), mm, 0, .2, -1.8, 14);
  const N = (K.neck = group(B, 0, 3.5, 1.6)), hd = (K.head = group(N, 0, .7, .7)); add(N, box(1.2, 1.4, 1.2, .16), m, 0, .1, .1, 30);
  add(hd, box(1.6, 1.4, 1.5, .18), m, 0, 0, 0); add(hd, box(1.0, .6, 1.1, .12), m, 0, -.16, 1.1); add(hd, box(.44, .28, .24, .06), '#17131a', 0, .08, 1.66); K.jaw = group(hd, 0, -.44, .5); add(K.jaw, box(.92, .26, 1.1, .08), d, 0, -.08, .5);
  for (const x of [-1, 1]) { add(hd, box(.34, .2, .1, .03), e, x * .46, .24, .76, 0, 0, x * 14); add(hd, cone(.34, .85, 4), d, x * .56, .95, -.2, -8, 45, -x * 8); for (let i = 0; i < 3; i++) { add(hd, cone(.09, .3, 4), '#fffaf0', x * .38, -.5, .8 + i * .3, 180); add(K.jaw, cone(.08, .26, 4), '#fffaf0', x * .34, .14, .3 + i * .3); } }
  for (let i = 0; i < s.maneN; i++) { const a = (i / s.maneN) * TAU * 3, q = 1.0 + (i % 3) * .26; add(N, box(.52, .95, .42, .1), mm, Math.sin(a) * q, .55 + Math.cos(a) * q, .15 - (i % 3) * .34, -18 * Math.cos(a), 0, -a / D); }
  return K;
}
function dragon(o) {
  const s = { body: '#2b2436', belly: '#6a7088', wing: '#a01a2a', eye: '#ff2a1a', size: 2.1, ...o }, K = { kind: 'dragon', root: group(null), legs: [], h: 7 * s.size, base: s.size, segs: [], tails: [] }, B = (K.body = group(K.root)), m = mat(s.body, { rough: .55 }), d = mat(shadeHex(s.body, 1.6), { rough: .6 }), be = mat(s.belly, { rough: .7 }), e = neon(s.eye, 2.8), bone = mat('#e8e0cc');
  add(B, box(2.6, 2.5, 4.2, .3), m, 0, 3.2, -.2); add(B, box(2.0, .3, 3.8, .1), be, 0, 1.95, -.1); add(B, box(2.9, 2.7, 1.6, .3), m, 0, 3.4, 1.4); for (let i = 0; i < 4; i++) add(B, box(1.9, .5, .3, .08), be, 0, 2.5 + i * .55, 2.15 + i * .04, -10);
  for (let i = 0; i < 7; i++) add(B, cone(.32, 1.0, 4), d, 0, 4.85, 1.7 - i * .62, -24, 45); for (const x of [-1, 1]) add(B, box(.08, .16, 3.4, .02), e, x * 1.33, 3.6, -.2);
  for (const [x, z] of [[-1.2, 1.5], [1.2, 1.5], [-1.2, -1.7], [1.2, -1.7]]) { const l = group(B, x, 2.7, z); add(l, box(1.0, 1.7, 1.2, .16), m, 0, -.5, 0); add(l, box(.76, 1.3, .8, .12), m, 0, -1.8, -.1); add(l, box(1.1, .44, 1.5, .12), d, 0, -2.46, .2); for (const q of [-1, 0, 1]) add(l, cone(.13, .5, 4), bone, q * .34, -2.5, 1.1, 90); K.legs.push(l); }
  let p = group(B, 0, 4.2, 2.0); for (let i = 0; i < 5; i++) { K.segs.push(p); const w = 1.5 - i * .12; add(p, box(w, w, 1.3, .18), m, 0, 0, .5); add(p, box(w * .7, .2, 1.1, .05), be, 0, -w / 2, .5); add(p, cone(.24, .7, 4), d, 0, w / 2 + .2, .4, -24, 45); for (const x of [-1, 1]) add(p, box(.05, .12, 1.0, .01), e, x * (w / 2 + .01), 0, .5); p = group(p, 0, 0, 1.1); }
  const h = (K.head = p); add(h, box(1.7, 1.2, 1.6, .18), m, 0, .1, .5); add(h, box(1.25, .62, 1.9, .14), m, 0, .02, 1.9); add(h, box(.5, .2, .3, .05), d, 0, .38, 2.7); K.jaw = group(h, 0, -.36, .7); add(K.jaw, box(1.15, .32, 2.0, .1), d, 0, -.1, 1.05);
  for (const x of [-1, 1]) { add(h, box(.12, .34, .56, .04), e, x * .86, .32, .85, 0, 0, 0); add(h, box(.42, .16, .1, .03), e, x * .48, .46, 1.32, 0, 0, x * 16); add(h, box(.7, .16, .8, .04), d, x * .5, .68, .9, -6, 0, x * 14); add(h, cone(.24, 1.7, 5), d, x * .56, 1.0, -.6, -56, 0, x * 8); add(h, cone(.16, .9, 5), d, x * .9, .3, -.4, -76, x * 24); for (let i = 0; i < 5; i++) { add(h, cone(.1, .4, 4), bone, x * .5, -.42, 1.3 + i * .32, 180); add(K.jaw, cone(.09, .34, 4), bone, x * .46, .2, .6 + i * .32); } }
  p = group(B, 0, 3.3, -2.2); for (let i = 0; i < 7; i++) { K.tails.push(p); const w = 1.5 - i * .18; add(p, box(w, w, 1.3, .16), m, 0, 0, -.5); add(p, cone(.22, .6, 4), d, 0, w / 2 + .14, -.4, -24, 45); p = group(p, 0, 0, -1.1); } add(p, cone(.5, 1.4, 4), d, 0, 0, -.5, -90, 45);
  K.wings = [-1, 1].map((x) => { const w = group(B, x * 1.1, 4.5, .9), q = []; const wm = mat(s.wing, { rough: .8, double: true });
    const tip = [[0, 0], [5.6, 3.0], [8.6, .6], [6.9, -.4], [6.2, -2.6], [4.4, -1.2], [3.2, -3.4], [1.8, -1.4], [.2, -2.2]], sh = new THREE.Shape(tip.map(([a, b]) => new THREE.Vector2(a * x, b))); const g = new THREE.ShapeGeometry(sh); add(w, g, wm, 0, 0, 0, -14);
    for (const [i, j] of [[0, 1], [1, 2], [1, 4], [1, 6]]) { const a = tip[i], b = tip[j], L = Math.hypot(b[0] - a[0], b[1] - a[1]), an = Math.atan2(b[1] - a[1], (b[0] - a[0]) * x), f = group(w); f.rotation.x = -14 * D; add(f, box(L, .3, .3, .06), m, x * (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0, 0, 0, an / D); } return { w, x }; });
  return K;
}
function golem(o) {
  const s = { body: '#8d7a72', eye: '#3fffe0', size: 3.4, ...o }, K = { kind: 'golem', root: group(null), h: 7.6 * s.size, base: s.size }, B = (K.body = group(K.root)), m = mat(s.body, { tex: 'slab' }), d = mat(shadeHex(s.body, .62), { tex: 'brick' }), e = neon(s.eye, 2.2);
  add(B, box(3.6, 2.8, 2.0, .16), m, 0, 4.4, 0); add(B, box(2.4, 1.2, 1.6, .12), d, 0, 2.6, 0); add(B, gem(.7), e, 0, 4.6, 1.0).scale.z = .5; for (const x of [-1, 1]) { add(B, box(.12, 1.8, .1, .01), e, x * 1.2, 4.4, 1.02, 0, 0, x * 12); add(B, box(1.7, 1.2, 1.9, .14), d, x * 2.4, 5.7, 0, 0, 0, -x * 10); for (let i = 0; i < 3; i++) add(B, cone(.3, 1, 4), m, x * (1.9 + i * .5), 6.6 - i * .15, 0, 0, 45, -x * 20); }
  K.head = group(B, 0, 6.3, .2); add(K.head, box(1.8, 1.5, 1.6, .12), m, 0, .3, 0); add(K.head, box(1.3, .18, .1, .02), e, 0, .4, .82); for (let i = -1; i <= 1; i++) add(K.head, box(.1, .4, .1, .01), e, i * .3, -.05, .82); for (const x of [-1, 0, 1]) add(K.head, cone(.3, .9, 4), d, x * .6, 1.4 - Math.abs(x) * .15, 0, 0, 45, -x * 14);
  K.arms = [-1, 1].map((x) => { const a = group(B, x * 2.5, 5.4, 0); add(a, box(1.2, 2.2, 1.3, .12), d, 0, -.9, 0); add(a, box(1.6, 2.4, 1.7, .14), m, 0, -2.9, 0); add(a, box(1.7, .16, 1.8, .02), e, 0, -2.3, 0); return a; }); K.legs = [-1, 1].map((x) => { const l = group(B, x * .9, 2.4, 0); add(l, box(1.3, 1.4, 1.4, .1), d, 0, -.5, 0); add(l, box(1.6, 1.2, 1.9, .12), m, 0, -1.8, .1); return l; });
  K.sword = group(K.arms[1], 0, -4.0, .4); add(K.sword, box(.9, 7, .3, .06), mat('#4a5468', { rough: .4, metal: .5 }), 0, -3.8, 0); add(K.sword, box(.18, 6, .36, .02), e, 0, -3.8, 0); add(K.sword, box(2.4, .5, .6, .1), d, 0, -.2, 0); K.sword.rotation.x = -70 * D; return K;
}
function chicken(o) {
  const s = { body: '#ffffff', size: 1, ...o }, K = { kind: 'chicken', root: group(null), h: 3.6 * s.size, base: s.size, legs: [] }, B = (K.body = group(K.root)); add(B, box(1.6, 1.5, 2, .3), s.body, 0, 1.9, 0); add(B, box(.9, .9, .7, .16), s.body, 0, 2.3, -1.1, 34); K.head = group(B, 0, 2.7, .9); add(K.head, box(1, 1.3, .9, .2), s.body, 0, .3, 0); add(K.head, box(.5, .3, .6, .08), '#f5a01e', 0, .3, .65); add(K.head, box(.24, .5, .7, .08), '#e0322b', 0, 1.1, 0); add(K.head, box(.3, .4, .2, .08), '#e0322b', 0, -.05, .55); for (const x of [-1, 1]) { add(K.head, box(.06, .26, .22, .02), '#15110f', x * .5, .5, .2); add(B, box(.2, .9, 1.3, .1), shadeHex(s.body, .92), x * .86, 1.95, 0); const l = group(B, x * .4, 1.2, 0); add(l, box(.16, 1.1, .16, .04), '#f5a01e', 0, -.6, 0); add(l, box(.5, .14, .7, .04), '#f5a01e', 0, -1.13, .15); K.legs.push(l); } return K;
}
function slime(o) { const s = { body: '#5be06a', size: 1.2, ...o }, K = { kind: 'slime', root: group(null), h: 2.6 * s.size, base: s.size }, B = (K.body = group(K.root)); add(B, box(3, 2.4, 2.8, .5), mat(s.body, { rough: .2, glow: .15 }), 0, 1.2, 0); for (const x of [-1, 1]) { add(B, box(.4, .62, .1, .05), '#14210f', x * .6, 1.45, 1.4); add(B, box(.14, .2, .1, .02), '#fff', x * .6 + .08, 1.6, 1.44); } add(B, box(.7, .16, .1, .04), '#14210f', 0, .85, 1.4); return K; }
function snowman(o) { const s = { size: 1.1, ...o }, K = { kind: 'snowman', root: group(null), h: 6 * s.size, base: s.size }, B = (K.body = group(K.root)), w = mat('#f6fbff', { rough: .85 }); add(B, box(2.8, 2.4, 2.8, .7), w, 0, 1.2, 0); add(B, box(2.1, 1.8, 2.1, .6), w, 0, 3.1, 0); K.head = group(B, 0, 4.7, 0); add(K.head, box(1.6, 1.5, 1.6, .45), w, 0, 0, 0); add(K.head, cone(.18, 1, 6), '#ff8a1e', 0, 0, 1.2, 90); for (const x of [-1, 1]) { add(K.head, sph(.13), '#15151c', x * .36, .28, .8); const a = add(B, box(.16, 1.8, .16, .04), '#5a3420', x * 1.6, 3.5, 0, 0, 0, -x * 58); } add(B, box(2.0, .4, 2.0, .16), '#c22638', 0, 4.0, 0); add(K.head, box(1.5, .14, 1.5, .04), '#1c1b25', 0, .8, 0); add(K.head, box(1, .9, 1, .08), '#1c1b25', 0, 1.25, 0); return K; }
export const CREATURES = { wolf: 1, lion: 1, dog: 1, cat: 1, bear: 1, horse: 1, dragon: 1, golem: 1, chicken: 1, slime: 1, snowman: 1 };
export function makeCreature(look) { const k = look.role; return k === 'dragon' ? dragon(look) : k === 'golem' ? golem(look) : k === 'chicken' ? chicken(look) : k === 'slime' ? slime(look) : k === 'snowman' ? snowman(look) : quad(k, look); }
export function poseCreature(K, act, { t, a, x = 0, y = 0, z = 0, yaw = 0, scale = 1 }) {
  const b = Math.sin(t * 2.2), B = K.body, S = K.base * scale; let py = 0, rx = 0, jaw = 6 + 4 * b, step = 0, amp = 0, head = [4 * noise1(t), 10 * noise1(t * .6, 2)], flap = 14 + 6 * b, armL = 4 * b, armR = -4 * b, roll = 0;
  if (act === 'roar' || act === 'power') { const k = smooth(0, .35, a); jaw = 42 * k + 4 * Math.sin(t * 40) * k; head = [-24 * k + 1.5 * Math.sin(t * 38), 0]; rx = -9 * k; flap = -26 * k + 8 * Math.sin(t * 9); armL = armR = -30 * k; }
  if (act === 'walk') { step = 6; amp = 26; } if (act === 'run') { step = 12; amp = 48; py = Math.abs(Math.sin(t * 12)) * .4; }
  if (act === 'attack') { const c = (a % 1.1) / 1.1, k = c < .4 ? -smooth(0, .4, c) : easeOut((c - .4) / .2) * (1 - smooth(.75, 1, c)); rx = k * 14; jaw = k > 0 ? 40 : 12; head = [k * 22, 0]; armR = k < 0 ? k * 150 : -150 + k * 200; }
  if (act === 'rise') { const k = easeOut(a / 1.3); py = -K.h / S * 1.05 * (1 - k); rx = -16 * (1 - k); jaw = 36 * k; } if (act === 'fly' || act === 'float') { py = 5 + .7 * Math.sin(t * 5); flap = 38 * Math.sin(t * 7.5); amp = 0; rx = -4; } if (act === 'sleep') { py = -1.2; head = [34, 24]; jaw = 0; flap = 40; }
  if (act === 'fall') { const k = easeOut(a / .5); roll = 78 * k; py = .4 * k; jaw = 20; } if (act === 'bow') { const k = smooth(0, .8, a); rx = 9 * k; head = [30 * k, 0]; jaw = 2; } if (act === 'jump' || act === 'cheer') { py = Math.abs(Math.sin(t * 6)) * 1.4; }
  if (act === 'descend') { py = 14 * (1 - easeOut(a / 1.6)); } if (act === 'scared') { head = [16, 0]; roll = 2 * Math.sin(t * 32); }
  K.root.position.set(x, y, z); K.root.rotation.set(0, yaw * D, 0); K.root.scale.setScalar(S); B.position.y = py; B.rotation.set(rx * D, 0, roll * D); if (K.kind === 'slime') B.scale.set(1 - .06 * Math.sin(t * 5), 1 + .1 * Math.sin(t * 5), 1 - .06 * Math.sin(t * 5)); else B.scale.set(1, 1 + .012 * b, 1);
  if (K.jaw) K.jaw.rotation.x = jaw * D; (K.legs || []).forEach((l, i) => { l.rotation.x = (amp * Math.sin(t * step + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI : 0)) + (act === 'fly' && K.kind === 'dragon' ? 36 : 0)) * D; });
  if (K.segs) { const up = act === 'fly' ? [-10, -4, 4, 6, 6] : act === 'bow' ? [6, 12, 12, 8, 4] : act === 'sleep' ? [20, 14, 10, 0, 0] : [-44, -20, 16, 36, 36]; K.segs.forEach((s, i) => s.rotation.set((up[i] + 2.5 * Math.sin(t * 1.8 + i * .7) + (act === 'roar' ? -3 : 0)) * D, (head[1] * .22 + 2 * Math.sin(t * 1.1 + i)) * D, 0)); K.head.rotation.set((head[0] * .5 + 8) * D, 0, 0); K.tails.forEach((s, i) => s.rotation.set((i < 2 ? -10 : 3) * D, 12 * Math.sin(t * 1.7 - i * .55) * D, 0)); K.wings.forEach(({ w, x: q }) => { w.rotation.set(0, q * (act === 'fly' ? 6 : 24) * D, q * (flap * .8 + 8) * D); }); }
  else if (K.neck) { K.neck.rotation.x = head[0] * .4 * D; K.head.rotation.set((head[0] + (K.base > 1.2 ? 15 : 0)) * D, head[1] * D, 0); } else if (K.head) K.head.rotation.set(head[0] * D, head[1] * D, 0);
  if (K.tail) K.tail.rotation.set(18 * D, 18 * Math.sin(t * 3.4) * D, 0); if (K.arms) { K.arms[0].rotation.x = armL * D; K.arms[1].rotation.x = armR * D; }
}
````

### FILE: engine/places.js

````javascript
// places.js - the sets. Stage centre is 0,0,0; actors play within ~10 studs of it; the backdrop is towards -z; the camera looks from +z.
import { THREE, D, TAU, add, bake, box, cone, cyl, gem, gold, group, mat, neon, paint, once, rng, sph, tor, shadeHex } from './core.js';
import { makeCrowd } from './people.js';
const brick = (c) => mat(c, { tex: 'brick', rough: .85 }), slab = (c) => mat(c, { tex: 'slab', rough: .85 }), wood = (c) => mat(c, { tex: 'wood', rough: .8 }), roof = (c) => mat(c, { tex: 'roof', rough: .6 });
const ground = (g, m, r = 150, y = 0) => { const o = add(g, once('gr' + r, () => { const q = new THREE.CircleGeometry(r, 48), u = q.attributes.uv, p = q.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i) / 8, p.getY(i) / 8); return q; }), m, 0, y, 0, -90); o.castShadow = false; return o; };
// ---- pieces
const glass = (seed, a, b, c) => once('glass' + seed + a, () => new THREE.MeshBasicMaterial({ map: paint(128, 192, (g) => { const r = rng(seed); for (let y = 0; y < 24; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x - 7.5, (y - 12) * .8); g.fillStyle = d < 3.6 + r() ? c : r() > .5 ? a : b; g.globalAlpha = .8 + r() * .2; g.fillRect(x * 8 + 1, y * 8 + 1, 7, 7); } }), color: new THREE.Color(1.25, 1.25, 1.25) }));
function archDoor(g, x, y, z, w = 5, h = 7, yaw = 0) { const q = group(g, x, y, z); q.rotation.y = yaw * D; const dm = wood('#6b3418'); add(q, box(w, h, .4, .05), dm, 0, h / 2, 0); add(q, cyl(w / 2, w / 2, .4, 24), dm, 0, h, 0, 90); for (let i = 0; i < 3; i++) add(q, box(w, .3, .55, .05), gold(), 0, 1.2 + i * (h - 2) / 2, 0); add(q, box(.12, h, .5, .02), '#2a140a', 0, h / 2, 0); for (const s of [-1, 1]) { add(q, box(.9, h, .9, .1), brick('#d9cfba'), s * (w / 2 + .4), h / 2, .1); add(q, box(.24, 1, .3, .05), gold(), s * .6, h / 2, .35); } for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI; add(q, box(1.15, 1, 1, .1), i === 4 ? gold() : brick('#e6dcc6'), Math.cos(a) * (w / 2 + .45), h + Math.sin(a) * (w / 2 + .45), .1, 0, 0, a / D - 90); } return q; }
function banner(g, x, y, z, w, h, c, yaw = 0, icon = 'gem') { const q = group(g, x, y, z); q.rotation.y = yaw * D; add(q, box(w + .4, .24, .3, .06), gold(), 0, h / 2 + .1, 0); add(q, box(w, h, .12, .02), c, 0, 0, 0); for (const s of [-1, 1]) add(q, box(.16, h, .16, .02), gold(), s * w / 2, 0, 0); if (icon === 'sword') { add(q, box(.24, h * .42, .1, .02), gold(), 0, 0, .1); add(q, box(w * .42, .24, .1, .02), gold(), 0, h * .1, .1); } else { add(q, gem(w * .24), gold(), 0, .1, .08).scale.z = .3; add(q, gem(w * .12), neon('#ffffff', 1), 0, .1, .2).scale.z = .3; } add(q, cone(w * .5, h * .16, 4), c, 0, -h / 2 - h * .06, 0, 180, 45).scale.z = .12; }
function tower(g, x, z, r, h, c = '#e9e1cf', rc = '#2b3fa6', flag = '#7a35d8') { const q = group(g, x, 0, z), m = brick(c); add(q, cyl(r, r * 1.06, h, 12), m, 0, h / 2, 0); add(q, cyl(r * 1.12, r * 1.12, .5, 12), gold(), 0, h * .55, 0); add(q, cyl(r * 1.28, r * 1.05, 1.4, 12), m, 0, h, 0); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; add(q, box(.62 * r / 2.4, 1, .6, .05), m, Math.sin(a) * r * 1.2, h + 1.1, Math.cos(a) * r * 1.2, 0, a / D); } add(q, cone(r * 1.22, r * 3.1, 12), roof(rc), 0, h + .9 + r * 1.55, 0); add(q, cyl(r * 1.26, r * 1.26, .3, 12), gold(), 0, h + 1.0, 0); add(q, cyl(.09, .09, 2.6, 6), gold(), 0, h + r * 3.1 + 2, 0); add(q, box(1.8, 1, .08, .01), flag, .95, h + r * 3.1 + 2.7, 0); for (let k = 0; k < 3; k++) for (const a of [-40, 0, 40]) { const s = Math.sin(a * D), co = Math.cos(a * D), y = h * (.2 + k * .27); add(q, box(r * .34, 1.7, .2, .05), gold(), s * r * 1.03, y, co * r * 1.03, 0, a); add(q, box(r * .22, 1.4, .26, .03), neon('#7fd0ff', .9), s * r * 1.04, y, co * r * 1.04, 0, a); } }
function castle(g, z = -46, c = '#ebe3d2', rc = '#2b3fa6') {
  const q = group(g, 0, 0, z), m = brick(c); add(q, box(26, 20, 12, .1), m, 0, 10, 0); add(q, box(17, 12, 10, .1), m, 0, 25, -1); add(q, once('gable' + c, () => { const s = new THREE.Shape([[-6.5, 0], [6.5, 0], [0, 8]].map((p) => new THREE.Vector2(...p))); const e = new THREE.ExtrudeGeometry(s, { depth: 1.2, bevelEnabled: false }); return e; }), m, 0, 17, 5.4); for (const s of [-1, 1]) add(q, box(10.6, .6, 1.6, .1), gold(), s * 3.3, 21.2, 6.2, 0, 0, -s * 51);
  add(q, cyl(2.3, 2.3, .4, 20), gold(), 0, 19.8, 6.7, 90); add(q, cyl(1.9, 1.9, .5, 12), glass(4, '#ff5fae', '#8a3bff', '#ffd23b'), 0, 19.8, 6.75, 90); archDoor(q, 0, 0, 6.4, 7, 8.5); add(q, box(26.6, .5, 12.6, .1), gold(), 0, 15.6, 0); for (let i = 0; i < 9; i++) add(q, box(1.5, 1.4, 1, .08), m, -12 + i * 3, 20.7, 5.6);
  for (const s of [-1, 1]) { for (let i = 0; i < 2; i++) { add(q, box(2, 4.4, .3, .1), gold(), s * (6.4 + i * 3.6), 10, 6.05); add(q, box(1.5, 3.9, .4, .05), glass(7 + i, '#3b8bff', '#ffd23b', '#ffffff'), s * (6.4 + i * 3.6), 10, 6.1); } banner(q, s * 6.2, 5.2, 6.5, 2.6, 5.4, s > 0 ? '#c22638' : '#5a2aa8'); }
  for (const s of [-1, 1]) { tower(q, s * 13.5, 4.5, 2.9, 25, c, rc); tower(q, s * 22, -1, 3.4, 18, c, rc, '#c22638'); tower(q, s * 8, -5, 2.3, 36, c, rc); add(q, box(14, 11, 5, .1), m, s * 25, 5.5, 0); } tower(q, 0, -4, 3.6, 40, c, rc); return q;
}
function house(g, x, z, yaw, c, rc, h = 7, w = 9) { const q = group(g, x, 0, z); q.rotation.y = yaw * D; add(q, box(w, h, 8, .1), mat(c), 0, h / 2, 0); add(q, box(w + .2, 1.2, 8.2, .08), brick('#9a9088'), 0, .6, 0); for (const s of [-1, 1]) { add(q, box(.5, h, .3, .04), wood('#5a3420'), s * (w / 2 - .25), h / 2, 4); add(q, box(w * .74, .7, 9.4, .08), roof(rc), s * w * .28, h + 1.9, 0, 0, 0, -s * 40); add(q, box(2.2, 2.2, .3, .06), wood('#5a3420'), s * w * .27, h * .56, 4.02); add(q, box(1.7, 1.7, .4, .02), neon('#ffdf8a', .95), s * w * .27, h * .56, 4.04); add(q, box(.14, 1.7, .46, .01), '#5a3420', s * w * .27, h * .56, 4.05); } add(q, box(w, .4, .3, .04), wood('#5a3420'), 0, h - .2, 4.02); add(q, once('hg' + w, () => new THREE.ExtrudeGeometry(new THREE.Shape([[-w / 2, 0], [w / 2, 0], [0, w * .42]].map((p) => new THREE.Vector2(...p))), { depth: 7.8, bevelEnabled: false })), mat(c), 0, h, -3.9); add(q, box(1.9, 3.4, .3, .06), wood('#8a4a24'), 0, 1.7, 4.06); add(q, sph(.14, 8, 6), gold(), .6, 1.7, 4.3); add(q, box(1.1, 3, 1.1, .06), brick('#a8573f'), w * .26, h + 3.4, -1.6); }
function tree(g, x, z, s = 1, c = '#3f9a3a') { const q = group(g, x, 0, z), r = rng(Math.round(x * 13 + z * 7)); q.scale.setScalar(s); add(q, box(1, 5, 1, .1), wood('#6b4426'), 0, 2.5, 0); for (let i = 0; i < 9; i++) { const k = 2.2 + r() * 1.5; add(q, box(k, k, k, .16), mat(shadeHex(c, .85 + r() * .35)), r() * 3.6 - 1.8, 5.2 + r() * 3.2, r() * 3.6 - 1.8, 0, r() * 40); } }
const pine = (g, x, z, s = 1, c = '#2e6b46') => { const q = group(g, x, 0, z); q.scale.setScalar(s); add(q, box(.8, 3, .8, .06), wood('#5a3a22'), 0, 1.5, 0); for (let i = 0; i < 4; i++) add(q, cone(3 - i * .6, 3.2, 6), mat(shadeHex(c, 1 + i * .08)), 0, 3.6 + i * 1.8, 0, 0, i * 24); };
const lamp = (g, x, z, c = '#ffd27a') => { add(g, cyl(.16, .24, 6, 8), '#2a2832', x, 3, z); add(g, box(.9, 1.1, .9, .1), neon(c, 1.7), x, 6.4, z); add(g, cone(.8, .6, 4), '#2a2832', x, 7.2, z, 0, 45); };
const mountains = (g, c, z = -150, n = 9) => { const r = rng(21); for (let i = 0; i < n; i++) { const h = 40 + r() * 46; add(g, cone(h * .8, h, 5), mat(c, { rough: 1 }), (i - n / 2) * 42 + r() * 20, h / 2 - 4, z - r() * 40, 0, r() * 90); add(g, cone(h * .25, h * .31, 5), mat('#f3f7ff'), (i - n / 2) * 42 + 0, -500, 0); } };
const torch = (g, x, y, z, c = '#ffa028') => { add(g, cyl(.16, .1, 1.3, 6), '#3a2417', x, y, z); add(g, cyl(.34, .2, .4, 8), gold(), x, y + .7, z); add(g, cone(.34, 1.1, 5), neon(c, 2.2), x, y + 1.4, z); };
const dais = (g, r = 5, c = '#f3ecdc', n = 2) => { for (let i = 0; i < n; i++) { add(g, cyl(r + (n - 1 - i) * 1.1, r + (n - 1 - i) * 1.1, .3, 48), mat(c), 0, .15 + i * .3 - .3 * n + .02, 0); } for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; add(g, box(.85, .06, .28, .02), gold(), Math.sin(a) * (r - .5), .03, Math.cos(a) * (r - .5), 0, a / D); } };
const pillar = (g, x, z, h, c, r = 1) => { add(g, cyl(r, r, h, 10), brick(c), x, h / 2, z); add(g, box(r * 2.8, .8, r * 2.8, .1), slab(c), x, .4, z); add(g, box(r * 2.8, .8, r * 2.8, .1), slab(c), x, h - .4, z); add(g, cyl(r * 1.1, r * 1.1, .3, 10), gold(), x, h - 1.3, z); };
const skull = (g, x, y, z, s = 1, c = '#e8e2d2') => { const q = group(g, x, y, z); q.scale.setScalar(s); add(q, box(1, .9, .9, .2), c, 0, .55, 0); add(q, box(.7, .34, .6, .1), c, 0, .1, .1); for (const k of [-1, 1]) add(q, box(.24, .28, .1, .04), '#14101c', k * .24, .55, .44); };
const ringSpots = (r0, rows, a0, a1, step, y0 = 1, dy = 1.3, dr = 2.4) => { const o = []; for (let j = 0; j < rows; j++) { const r = r0 + j * dr, n = Math.floor((a1 - a0) * D * r / step); for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * D; o.push([Math.sin(a) * r, y0 + j * dy, Math.cos(a) * r, a / D + 180]); } } return o; };
const mingle = (seed, n, r0, r1, a0 = 100, a1 = 260) => { const r = rng(seed), o = []; let g = 0; while (o.length < n && g++ < 900) { const a = (a0 + r() * (a1 - a0)) * D, q = r0 + r() * (r1 - r0), x = Math.sin(a) * q, z = Math.cos(a) * q; if (o.every((p) => Math.hypot(p[0] - x, p[2] - z) > 2.9)) o.push([x, 0, z, a / D + 180]); } return o; };
// ---- the places
export const PLACES = {
  castle: { mood: 'day', crowd: 'town', ambience: 'town', build: (g) => { ground(g, mat('#63b23c', { tex: 'grass' })); ground(g, slab('#cfc7ba'), 22, .03); ground(g, mat('#b8ac9c', { tex: 'tiles' }), 11, .05); dais(g, 4.6); castle(g); mountains(g, '#9fb4cf'); for (const s of [-1, 1]) { house(g, s * 25, -14, -s * 38, '#f0e2c4', s > 0 ? '#5a2aa8' : '#a8402f'); house(g, s * 31, -1, -s * 68, '#e6d6b8', '#2b4f9a', 8); house(g, s * 32, 16, -s * 92, '#efd9b0', '#8a3a2a'); for (let i = 0; i < 2; i++) { const x = s * (9 + i * 6), z = -13 - i * 3; add(g, cyl(.14, .14, 9.4, 8), gold(), x - 1.7, 4.7, z); banner(g, x, 6, z, 3, 6, [['#2d6cdf', '#c22638'], ['#c22638', '#5a2aa8']][i][s > 0 ? 1 : 0]); } tree(g, s * 20, -24, 1.2); tree(g, s * 40, -24, 1.5); lamp(g, s * 12.5, 5); for (let i = 0; i < 6; i++) add(g, box(.5, .5, .5, .1), ['#ff5fae', '#ffd23b', '#ff4b3b'][i % 3], s * (13 + i * .8), .4, -8 + (i % 2)); } }, spots: () => mingle(3, 26, 9, 15) },
  hall: { mood: 'gold', crowd: 'academy', ambience: 'hall', lights: [['#ffc890', 0, 13, 2, 50], ['#59e6ff', 0, 3, -10, 30]], build: (g) => { ground(g, slab('#d8c9ac'), 34); dais(g, 7, '#e7d8b8', 3); add(g, box(6, .08, 30, .01), '#8f1226', 0, .06, 16); for (const s of [-1, 1]) add(g, box(.3, .1, 30, .01), gold(), s * 3, .08, 16); const wall = brick('#cdbb9c'); for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU, x = Math.sin(a) * 31, z = Math.cos(a) * 31; add(g, box(10.2, 26, 1.4, .05), wall, x, 13, z, 0, a / D); if (i % 2) { pillar(g, Math.sin(a) * 29, Math.cos(a) * 29, 26, '#e2d5b8', 1.1); } else if (i !== 10) { const w = group(g, Math.sin(a) * 30.1, 16, Math.cos(a) * 30.1); w.rotation.y = a / D * D + Math.PI; add(w, box(4.4, 8, .3, .1), gold(), 0, 0, 0); add(w, box(3.8, 7.4, .4, .05), glass(i + 2, ['#3b6bff', '#a03bff', '#1fa8c9'][i % 3], ['#ff3b5c', '#6a2ae0', '#ff5fd0'][i % 3], ['#ffd23b', '#ff4bd0', '#ff3b3b'][i % 3]), 0, 0, .06); } torch(g, Math.sin(a + .16) * 29.6, 7.6, Math.cos(a + .16) * 29.6, i % 2 ? '#ffb03a' : '#4fe8ff'); } archDoor(g, 0, 0, -29.6, 6.4, 8.6); add(g, new THREE.RingGeometry(20, 34, 48), mat('#1d2c66', { double: true }), 0, 26, 0, 90); add(g, tor(20, .6, 48), gold(), 0, 26, 0, 90); for (const [x, z] of [[-10, -9], [10, -9]]) { add(g, tor(2.6, .14, 30), gold(), x, 16, z, 90); add(g, cyl(.06, .06, 10, 6), gold(), x, 21, z); for (let i = 0; i < 8; i++) add(g, cone(.18, .7, 5), neon('#ffd05a', 2.2), x + Math.sin(i * .785) * 2.6, 16.5, z + Math.cos(i * .785) * 2.6); } for (let j = 0; j < 4; j++) for (const [a0, a1] of [[108, 168], [192, 252]]) { const n = 10; for (let i = 0; i < n; i++) { const a = (a0 + (a1 - a0) * (i + .5) / n) * D, r = 16.4 + j * 2.6; add(g, box(r * (a1 - a0) * D / n + .3, 1.2 + j * 1.3, 2.7, .05), wood('#6b3a22'), Math.sin(a) * r, (1.2 + j * 1.3) / 2, Math.cos(a) * r, 0, a / D); } } }, spots: () => [...ringSpots(16.4, 4, 109, 167, 2.35, 1.2, 1.3, 2.6), ...ringSpots(16.4, 4, 193, 251, 2.35, 1.2, 1.3, 2.6)] },
  arena: { mood: 'sunset', crowd: 'town', ambience: 'crowd', build: (g) => { ground(g, slab('#b8a4a0'), 60); const w = brick('#a89aa4'), t = slab('#9a8c98'); for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; add(g, box(4.2, 4, 1.4, .05), w, Math.sin(a) * 25, 2, Math.cos(a) * 25, 0, a / D); for (let j = 0; j < 5; j++) { const r = 27 + j * 2.6; add(g, box(TAU * r / 40 + .2, 4 + j * 1.5, 2.7, .03), t, Math.sin(a) * r, (4 + j * 1.5) / 2, Math.cos(a) * r, 0, a / D); } add(g, box(4.6, 17, 1.6, .05), w, Math.sin(a) * 41, 8.5, Math.cos(a) * 41, 0, a / D); add(g, box(3.4, 1.6, 1.7, .05), w, Math.sin(a) * 41, 17.6, Math.cos(a) * 41, 0, a / D); add(g, box(2.6, 5, 1.7, .05), '#1a1420', Math.sin(a) * 40.6, 12.6, Math.cos(a) * 40.6, 0, a / D); if (i % 4 === 0) banner(g, Math.sin(a) * 24.1, 2.6, Math.cos(a) * 24.1, 2, 2.6, i % 8 ? '#c22638' : '#2d6cdf', a / D + 180, 'sword'); if (i % 4 === 2) torch(g, Math.sin(a) * 24, 4.4, Math.cos(a) * 24); } for (let i = 0; i < 44; i++) { const a = i / 44 * TAU; add(g, box(1.7, .05, .34, .01), gold(), Math.sin(a) * 13, .04, Math.cos(a) * 13, 0, a / D); } const q = group(g, 0, 0, -27); add(q, box(14, 7, 6, .1), slab('#e6ddd0'), 0, 3.5, 0); for (const s of [-1, 1]) for (const k of [2.2, 6.2]) pillar(q, s * k, 2, 14, '#efe6d6', .5); add(q, box(15, 1, 7, .1), gold(), 0, 14.4, 0); add(q, cone(9, 4, 4), roof('#e8a21e'), 0, 16.8, 0, 0, 45).scale.z = .6; add(q, box(2.6, 5, .6, .1), '#c22638', 0, 9.6, -1); mountains(g, '#8a5a8f', -140); }, spots: () => [...ringSpots(27, 5, 100, 162, 2.6, 4, 1.5, 2.6), ...ringSpots(27, 5, 198, 260, 2.6, 4, 1.5, 2.6)] },
  crypt: { mood: 'purple', crowd: 'undead', ambience: 'cave', lights: [['#b14bff', 0, 7, -13, 90], ['#7a4aff', -11, 5, -4, 40]], build: (g) => { ground(g, slab('#6a6080'), 60); const w = brick('#5b5274'); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; add(g, box(11, 24, 2, .1), w, Math.sin(a) * 30, 12, Math.cos(a) * 30, 0, a / D); if (i % 2) pillar(g, Math.sin(a) * 19, Math.cos(a) * 19, 20, '#5f567c', 1.2); } for (let i = 0; i < 9; i++) { const a = (100 + i * 20) * D; for (let k = 0; k < 5; k++) add(g, box(.5, 2, .5, .14), '#e8e2f2', Math.sin(a) * (15 - k * k * .2), 1 + k * 1.7, Math.cos(a) * (15 - k * k * .2), (k * 9) * Math.cos(a), 0, -(k * 9) * Math.sin(a)); } const r = rng(12); for (let i = 0; i < 26; i++) { const a = r() * TAU, q = 10 + r() * 14; skull(g, Math.sin(a) * q, 0, Math.cos(a) * q, .8 + r() * .7); } for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + .3; const x = Math.sin(a) * 23, z = Math.cos(a) * 23; add(g, box(2.2, 3, .6, .2), slab('#8078a0'), x, 1.5, z, 0, a / D + 180, 5); torch(g, x * .9, 1, z * .9, '#c34bff'); } const q = group(g, 0, 0, -26); archDoor(q, 0, 0, 0, 7, 9); skull(q, 0, 14, 1, 3.4, '#f0e8ff'); }, spots: () => ringSpots(16, 2, 115, 245, 3.4, 0, 0, 3.4) },
  graveyard: { mood: 'night', crowd: 'undead', ambience: 'night', lights: [['#a03bff', 0, 5, -14, 100]], build: (g) => { ground(g, mat('#3f5a4a', { tex: 'grass' })); add(g, box(6, .1, 60, .01), slab('#7a7490'), 0, .04, 4); const r = rng(6); for (let i = 0; i < 40; i++) { const s = i % 2 ? 1 : -1, x = s * (6 + r() * 22), z = -26 + r() * 40; add(g, box(1.8, 2.6 + r(), .5, .2), slab('#8a8698'), x, 1.3, z, 0, r() * 20 - 10, r() * 10 - 5); if (r() > .5) skull(g, x + 1.4, 0, z + 1); } const q = group(g, 0, 0, -26); add(q, box(20, 12, 8, .1), brick('#7d7694'), 0, 6, 0); archDoor(q, 0, 0, 4.4, 6, 7); skull(q, 0, 12.4, 3, 3, '#f0e8ff'); for (const s of [-1, 1]) { pillar(q, s * 6, 5, 12, '#8a84a4', .8); torch(g, s * 5, 2, -17, '#c34bff'); } for (const [x, z] of [[-22, -16], [24, -22], [-28, 4], [27, 2]]) { const t = group(g, x, 0, z); for (let i = 0; i < 7; i++) add(t, box(.8 - i * .08, 4, .8 - i * .08, .1), '#2a2230', Math.sin(i * 2) * i * .5, 2 + i * 1.5, Math.cos(i * 2) * i * .4, Math.cos(i * 2) * 24, 0, -Math.sin(i * 2) * 30); } mountains(g, '#2a2a55', -130); }, spots: () => mingle(5, 14, 9, 17) },
  prison: { mood: 'red', crowd: 'royal', ambience: 'cave', lights: [['#ff4a34', 0, 9, -9, 60]], build: (g) => { ground(g, slab('#6a4a4a'), 40); const w = brick('#5a3c40'); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; add(g, box(10, 22, 2, .1), w, Math.sin(a) * 20, 11, Math.cos(a) * 20, 0, a / D); for (let k = 0; k < 3; k++) { const q = group(g, Math.sin(a) * 18.8, 5 + k * 5, Math.cos(a) * 18.8); q.rotation.y = a + Math.PI; const n = neon('#ff2a3c', 1.8); n.name = 'accent'; add(q, box(.24, 2.4, .1, .01), n, (k - 1) * 1.6, 0, 0); add(q, box(1.4, .24, .1, .01), n, (k - 1) * 1.6 + .5, .8 - k * .5, 0); } } archDoor(g, 0, 0, -17.6, 7, 9); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) add(g, tor(.34, .1, 12), '#3a3540', s * 7, 21 - i * .72, -8, 0, i % 2 ? 90 : 0); for (let i = 0; i < 7; i++) add(g, cyl(.2, .2, 9, 8), '#2f2a34', -9 + i * .0 - 4.5, 4.5, -10 + i * 1.6); }, spots: () => ringSpots(12, 1, 120, 240, 3, 0, 0, 3) },
  throne: { mood: 'gold', crowd: 'royal', ambience: 'hall', lights: [['#ffdca8', 0, 13, 2, 45]], build: (g) => { ground(g, mat('#c9b48c', { tex: 'tiles' }), 40); add(g, box(6, .1, 44, .01), '#a01c2c', 0, .05, 6); for (const s of [-1, 1]) { add(g, box(.3, .12, 44, .01), gold(), s * 3, .06, 6); add(g, box(2, 22, 60, .1), brick('#e8d29c'), s * 19, 11, 0); for (let i = 0; i < 5; i++) { pillar(g, s * 13, -16 + i * 9, 20, '#f3e6c4', 1); banner(g, s * 17.7, 11, -12 + i * 9, 3, 9, i % 2 ? '#5a2aa8' : '#c22638', -s * 90); torch(g, s * 11.8, 5, -16 + i * 9); } } add(g, box(40, 24, 2, .1), brick('#ecd9a8'), 0, 12, -24); for (let i = 0; i < 3; i++) add(g, box(14 - i * 2.4, .6, 7 - i * 1.2, .06), slab('#f3ecdc'), 0, .3 + i * .6, -18 - i * .5); const q = group(g, 0, 1.8, -19.5); add(q, box(3.4, .8, 2.6, .1), gold(), 0, 1.6, .4); add(q, box(3.8, 8, .8, .14), gold(), 0, 4, -.9); add(q, box(2.8, 5.6, .3, .1), '#c22638', 0, 4.4, -.4); for (const s of [-1, 1]) { add(q, box(.7, 2.8, 2.6, .1), gold(), s * 1.8, 1.4, .3); add(q, cone(.5, 1.6, 4), gold(), s * 1.6, 8.6, -.9, 0, 45); } add(q, gem(.8), neon('#ff3b5c', 1.3), 0, 8.6, -.8); banner(g, 0, 15, -22.7, 6, 9, '#c22638'); add(g, box(40, 1, 60, .1), wood('#7a4a26'), 0, 23, 0); }, spots: () => { const o = []; for (const s of [-1, 1]) for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++) o.push([s * (7 + j * 2.4), 0, -14 + i * 3, -s * 90]); return o; } },
  street: { mood: 'day', crowd: 'town', ambience: 'town', build: (g) => { ground(g, mat('#62b03e', { tex: 'grass' })); add(g, box(200, .1, 12, .01), mat('#565a66', { rough: .95 }), 0, -.02, 0); for (let i = -16; i <= 16; i++) add(g, box(3, .06, .4, .01), '#f4d04a', i * 6, .06, 0); for (const s of [-1, 1]) add(g, box(200, .3, 5, .03), slab('#cfcac0'), 0, .05, s * 8.4); const cs = ['#e8735a', '#5aa9e0', '#f2c14a', '#7ac074', '#c58ae0', '#f0e2c4'], rs = ['#7a3a4a', '#34507a', '#8a4a2a', '#2f6a5a']; for (let i = -4; i <= 4; i++) { house(g, i * 12, -18, 0, cs[(i + 8) % 6], rs[(i + 8) % 4], 7 + ((i + 4) % 3), 9); if (i % 2) tree(g, i * 12 + 6, -13.5, .8); else lamp(g, i * 12 + 6, -10.4); house(g, i * 12, 26, 180, cs[(i + 10) % 6], rs[(i + 9) % 4]); } for (const [x, c] of [[-15, '#e23b3b'], [18, '#2fb8a8']]) { const q = group(g, x, 0, -3.4); add(q, box(7, 1.5, 3, .3), c, 0, 1.3, 0); add(q, box(3.8, 1.3, 2.7, .3), '#24303c', -.3, 2.6, 0); add(q, box(3.6, .2, 2.7, .08), c, -.3, 3.3, 0); for (const a of [-2.1, 2.1]) for (const b of [-1.4, 1.4]) add(q, cyl(.72, .72, .4, 14), '#1c1c22', a, .72, b, 90); } mountains(g, '#a8bdd6', -160); }, spots: () => mingle(8, 18, 8, 15) },
  school: { mood: 'day', crowd: 'school', ambience: 'room', lights: [['#fff0d0', 0, 10, 4, 60]], build: (g) => { ground(g, wood('#d9a566'), 40); const w = mat('#f5e4c0'); add(g, box(34, 15, 1, .05), w, 0, 7.5, -17); for (const s of [-1, 1]) { add(g, box(1, 15, 50, .05), w, s * 16, 7.5, 6); for (let i = 0; i < 4; i++) { if (s > 0) { add(g, box(.4, 6, 5, .08), '#ffffff', 15.4, 8, -10 + i * 8); add(g, box(.5, 5.2, 4.2, .02), neon('#a9e0ff', 1), 15.4, 8, -10 + i * 8); } else { add(g, box(.3, 4, 5, .06), ['#ff8f6b', '#6bc7ff', '#ffd76b', '#a0e08a'][i], -15.3, 8, -10 + i * 8); add(g, box(.4, 2.4, 3.2, .04), '#ffffff', -15.3, 8, -10 + i * 8); } } } add(g, box(34, 1, .8, .05), '#c98850', 0, .5, -16.4); add(g, box(18, 7.4, .5, .1), wood('#a8673a'), 0, 8, -16.3); add(g, box(17, 6.4, .6, .05), mat('#2c6150', { rough: .95 }), 0, 8, -16.25); for (let i = 0; i < 3; i++) add(g, box(8 - i * 1.6, .16, .1, .02), neon('#ffffff', .9), -2.5 + i * .3, 9.6 - i * 1.2, -15.9); add(g, box(7, 2.8, 2.4, .1), wood('#8a4f2a'), 0, 1.4, -11.4); add(g, cyl(1.3, 1.3, .3, 20), '#ffffff', 11.5, 11.4, -16.3, 90); add(g, box(.12, .9, .1, .01), '#1c1b25', 11.5, 11.7, -16); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { if (j < 2 && (i === 1 || i === 2)) continue; const x = -10.5 + i * 7, z = -5 + j * 6; add(g, box(3.4, .3, 2.2, .06), wood('#f0c27a'), x, 2.5, z); for (const a of [-1.4, 1.4]) add(g, box(.2, 2.4, 1.8, .04), '#8f9bab', x, 1.2, z).position.x += a; } add(g, box(34, .6, 50, .05), '#fbf6ea', 0, 15.2, 6); for (const x of [-7, 7]) add(g, box(5, .2, 1.6, .05), neon('#ffffff', 1.3), x, 14.8, -4); }, spots: () => { const o = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { if (i === 1 || i === 2) continue; o.push([-10.5 + i * 7, 0, -7.4 + j * 6, i < 2 ? 60 : -60]); } for (const x of [-7, -4.6, 4.6, 7]) o.push([x, 0, -8.4, 0]); return o; } },
  forest: { mood: 'day', crowd: 'town', ambience: 'forest', build: (g) => { ground(g, mat('#4f9a3c', { tex: 'grass' })); ground(g, mat('#a88a5c', { tex: 'grass' }), 8, .03); const r = rng(15); for (let i = 0; i < 70; i++) { const a = (70 + r() * 220) * D, q = 14 + r() * 42; (r() > .45 ? tree : pine)(g, Math.sin(a) * q, Math.cos(a) * q, .9 + r() * .8, r() > .5 ? '#3f9a3a' : '#2f8248'); } for (let i = 0; i < 26; i++) { const a = r() * TAU, q = 9 + r() * 12; add(g, box(1 + r() * 1.6, .8 + r(), 1 + r() * 1.4, .2), slab('#9a9a94'), Math.sin(a) * q, .4, Math.cos(a) * q, 0, r() * 90); add(g, box(.3, .3, .3, .08), ['#ff6b8a', '#ffd23b', '#c08aff'][i % 3], Math.cos(a) * q, .5, Math.sin(a) * q); } for (const s of [-1, 1]) { pillar(g, s * 5, -13, 8, '#c8c4b4', .9); } add(g, box(13, 1.4, 2, .1), slab('#c8c4b4'), 0, 8.4, -13); mountains(g, '#8fb0c0', -150); }, spots: () => mingle(4, 12, 9, 13) },
  snow: { mood: 'snowday', crowd: 'school', ambience: 'wind', build: (g) => { ground(g, mat('#eef5ff', { tex: 'grass' })); const r = rng(31); for (let i = 0; i < 46; i++) { const a = (75 + r() * 210) * D, q = 17 + r() * 40; pine(g, Math.sin(a) * q, Math.cos(a) * q, 1 + r() * .8, i % 3 ? '#dfeefc' : '#4f8a78'); } house(g, -17, -14, 34, '#c8704a', '#f4f9ff'); house(g, 18, -16, -34, '#5a86b8', '#f4f9ff'); for (const s of [-1, 1]) lamp(g, s * 8, -8); for (let i = 0; i < 12; i++) add(g, sph(1.6 + r() * 2), mat('#f6faff'), (r() - .5) * 50, -.6, -8 - r() * 16); mountains(g, '#c8d8ee', -140); }, spots: () => mingle(9, 14, 8, 13) },
  bedroom: { mood: 'evening', crowd: 'town', ambience: 'room', lights: [['#ffc27a', -6, 5, -6, 60], ['#ffe2c0', 4, 8, 9, 70]], build: (g) => { ground(g, wood('#b87f4e'), 30); const w = mat('#6f8fd0'); add(g, box(26, 13, 1, .05), w, 0, 6.5, -11); for (const s of [-1, 1]) add(g, box(1, 13, 34, .05), w, s * 13, 6.5, 4); add(g, box(6, .1, 6, .05), '#e8a0b8', 0, .06, 0); const q = group(g, 7.5, 0, -6); add(q, box(6, 1.6, 8, .1), wood('#7a4a26'), 0, .8, 0); add(q, box(5.6, 1, 7.6, .3), '#ffffff', 0, 1.9, 0); add(q, box(5.8, .8, 5, .3), '#e04a5c', 0, 2.3, 1.3); add(q, box(3, .7, 1.6, .25), '#ffffff', 0, 2.7, -2.8); add(q, box(6, 4.6, .6, .1), wood('#7a4a26'), 0, 2.3, -4); add(g, box(5, 5, .4, .08), '#ffffff', -3, 7.4, -10.4); add(g, box(4.3, 4.3, .5, .02), neon('#33408f', 1), -3, 7.4, -10.4); add(g, sph(.6), neon('#fff6d0', 1.8), -2, 8.4, -10.2); add(g, box(4, 2.8, 2.4, .1), wood('#8a5a34'), -9, 1.4, -8.6); add(g, cyl(.5, .8, .8, 10), neon('#ffd890', 1.8), -9, 4, -8.6); add(g, cyl(.1, .1, .9, 6), gold(), -9, 3.2, -8.6); for (let i = 0; i < 9; i++) add(g, box(.5, 1.6, 1, .05), ['#e2534a', '#4a9ae2', '#f2c14a', '#6bc06b'][i % 4], -11 + i * .56, 8.4, -10); add(g, box(5.6, .24, 1.4, .04), wood('#8a5a34'), -8.8, 7.5, -10); add(g, box(26, .6, 34, .05), '#f6f0e4', 0, 13, 4); }, spots: () => [] },
  shop: { mood: 'gold', crowd: 'town', ambience: 'town', lights: [['#ffe0b8', 0, 10, 2, 40]], build: (g) => { ground(g, mat('#e2c79a', { tex: 'tiles' }), 34); add(g, box(32, 14, 1, .05), mat('#c8463a'), 0, 7, -14); for (const s of [-1, 1]) add(g, box(1, 14, 40, .05), mat('#e8d6b0'), s * 15.5, 7, 4); add(g, box(16, 3.4, 2.4, .14), wood('#8a4f2a'), 0, 1.7, -7); add(g, box(16.6, .4, 3, .1), '#fff3d8', 0, 3.6, -7); for (let i = 0; i < 4; i++) { add(g, box(3.6, 3, .3, .06), '#23212c', -6 + i * 4, 10.4, -13.4); add(g, box(3.2, 2.6, .36, .02), neon(['#ffce6b', '#ff8f6b', '#8fe08a', '#7fd0ff'][i], .85), -6 + i * 4, 10.4, -13.4); } for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { add(g, cyl(1.9, 1.9, .3, 16), wood('#c98850'), s * 10.5, 2.7, -3 + i * 7); add(g, cyl(.3, .3, 2.6, 8), '#4a4650', s * 10.5, 1.3, -3 + i * 7); } for (let i = 0; i < 4; i++) { add(g, cyl(.05, .05, 3, 5), '#23212c', -7.5 + i * 5, 12.5, -3); add(g, cone(.9, .8, 8), '#e23b3b', -7.5 + i * 5, 10.8, -3); add(g, sph(.34), neon('#ffe6a8', 2), -7.5 + i * 5, 10.3, -3); } add(g, box(32, .6, 40, .05), '#f3e8d0', 0, 14.2, 4); }, spots: () => [[-6.5, 0, -3.6, 170], [-4, 0, -4, 190], [6, 0, -3.8, 185], [8.5, 0, -1.2, 230], [-8, 0, -.6, 130], [-3, 0, -10, 0], [3.2, 0, -10, 0]] },
  temple: { mood: 'day', crowd: 'royal', ambience: 'wind', build: (g) => { ground(g, slab('#e6e0d2'), 26); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + .22; pillar(g, Math.sin(a) * 22, Math.cos(a) * 22, 14, '#f3ecdc', 1.2); } add(g, tor(22, 1.2, 60), slab('#f3ecdc'), 0, 14.6, 0, 90); const q = group(g, 0, 0, -14); for (let i = 0; i < 6; i++) { add(q, cyl(2.8 - i * .32, 3.1 - i * .32, 4.2, 4), mat('#23313c'), 0, 2.1 + i * 4.2, 0, 0, 45); add(q, box(3.2 - i * .4, .16, .1, .01), neon('#3fffe0', 1.8), 0, 2 + i * 4.2, 2.2 - i * .22); add(q, box(.2, 2, .1, .01), neon('#3fffe0', 1.8), (i % 2 ? .6 : -.6), 2.6 + i * 4.2, 2.2 - i * .22); } add(q, cone(1.2, 4, 4), neon('#3fffe0', 1.4), 0, 27, 0, 0, 45); add(g, cyl(26, 8, 24, 12), slab('#b8a890'), 0, -12.1, 0); }, spots: () => mingle(11, 16, 9, 16) },
  volcano: { mood: 'red', crowd: 'undead', ambience: 'fire', lights: [['#ff5a1e', 0, 5, -10, 160]], build: (g) => { ground(g, slab('#4a3634'), 14, .02); ground(g, neon('#ff4a10', 1.2), 150, -.8); const r = rng(17); for (let i = 0; i < 40; i++) { const a = (70 + r() * 220) * D, q = 17 + r() * 40, h = 4 + r() * 18; add(g, cone(3 + r() * 4, h, 5), slab('#3f2e30'), Math.sin(a) * q, h / 2 - 1, Math.cos(a) * q, 0, r() * 90); } add(g, cyl(8, 46, 52, 9), slab('#4a3436'), 0, 25, -90); add(g, cyl(7, 7, 2, 9), neon('#ff6a1e', 2.4), 0, 51, -90); for (let i = 0; i < 5; i++) add(g, box(2, 44, 1, .2), neon('#ff5a1e', 1.8), -14 + i * 7, 26, -66, -36, 0, (i - 2) * 9); }, spots: () => mingle(2, 12, 8, 12) },
  world: { mood: 'space', ambience: 'wind', build: (g) => { const q = (g.userData.spin = group(g, 0, 5, -14)), r = rng(77); const N = 11; for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) for (let k = -N; k <= N; k++) { const d = Math.hypot(i, j, k); if (d > N || d < N - 1.15) continue; const n = Math.sin(i * .5 + 2) + Math.cos(j * .6) + Math.sin(k * .45 + i * .2) + (r() - .5) * .5, land = n > .05, ice = Math.abs(j) > N * .86; const s = land || ice ? 1.12 : 1; add(q, box(s, s, s, 0), ice ? '#f4f9ff' : land ? (n > 1.5 ? '#c9a95c' : '#5aa83a') : (n < -.8 ? '#1b5fb8' : '#2a7fd0'), i, j, k); } bake(q); add(g, box(3, 3, 3, .4), neon('#f4f6ff', .9), 9, 17, -18, 20, 30, 10); }, spots: () => [] },
  void: { mood: 'dark', crowd: 'town', ambience: 'cave', build: (g) => { ground(g, slab('#3a3f55'), 60); const r = rng(3); for (let i = 0; i < 26; i++) { const a = (80 + r() * 200) * D, q = 18 + r() * 24, h = 6 + r() * 20; add(g, box(3 + r() * 3, h, 3 + r() * 3, .1), slab('#343a52'), Math.sin(a) * q, h / 2, Math.cos(a) * q, 0, r() * 60); } }, spots: () => mingle(6, 14, 9, 15) },
};
export const PLACE_NAMES = Object.keys(PLACES);
// ---- moods: one strong light idea each
export const MOODS = {
  day: { top: '#1e86ee', bot: '#a8e0ff', cloud: '#ffffff', amt: 1, sun: ['#fff0d2', 3.1, [-26, 42, 30]], hemi: ['#d2e8ff', '#c8b890', 1.35], rim: ['#9fd0ff', .7], fog: ['#b4dcfa', 90, 330], tint: '#ffffff', sat: 1.28, amb: 'motes' },
  gold: { top: '#ff9a1e', bot: '#ffd98a', cloud: '#fff0c8', amt: .7, sun: ['#ffe8c4', 2.2, [-14, 40, 26]], hemi: ['#f4e8e0', '#9a7a6a', 1.1], rim: ['#7fd8ff', .7], fog: ['#ffd9a0', 70, 260], tint: '#fffaf4', sat: 1.16, amb: 'motes' },
  sunset: { top: '#5a2ad0', bot: '#ff4fa0', cloud: '#ffb08a', amt: 1, sun: ['#ffb27a', 2.8, [-36, 24, 22]], hemi: ['#d8a0ff', '#a85a70', 1.2], rim: ['#ff7ad0', 1.1], fog: ['#e070b0', 70, 260], tint: '#fff2f4', sat: 1.3, amb: 'embers' },
  evening: { top: '#1c2466', bot: '#7a5ab0', cloud: '#a07ac8', amt: .6, stars: .7, sun: ['#ffc89a', 1.7, [-16, 26, 22]], hemi: ['#a8b0f0', '#7a5a50', 1.0], rim: ['#7f9aff', .8], fog: ['#5a4f8f', 60, 240], tint: '#fff4ec', sat: 1.2, amb: 'motes' },
  night: { top: '#080b2a', bot: '#2c2f80', cloud: '#3f3f8f', amt: .5, stars: 1, sun: ['#a9c0ff', 1.7, [-24, 38, 20]], hemi: ['#7f8fe8', '#3a3560', 1.05], rim: ['#b17aff', 1], fog: ['#24265f', 50, 230], tint: '#f2f2ff', sat: 1.25, amb: 'fireflies' },
  purple: { top: '#12062a', bot: '#5a1fa0', cloud: '#8a3be0', amt: .8, stars: .5, sun: ['#e0ccff', 1.7, [-20, 36, 24]], hemi: ['#a894e8', '#3f2f62', 1.05], rim: ['#ff5ae0', 1.3], fog: ['#3a1a70', 40, 170], tint: '#f8f2ff', sat: 1.18, amb: 'embersP' },
  red: { top: '#2a0308', bot: '#e02a1a', cloud: '#5a0c10', amt: 1, swirl: .4, sun: ['#ffc8b0', 2.1, [-20, 34, 24]], hemi: ['#e8a8a8', '#5a2c38', 1.0], rim: ['#ff3a2a', 1.8], fog: ['#7a141a', 50, 230], tint: '#fff2ee', sat: 1.16, amb: 'embers' },
  storm: { top: '#141a2a', bot: '#5a6a86', cloud: '#2a3246', amt: 1, swirl: .5, sun: ['#c8d8ff', 1.6, [-20, 40, 20]], hemi: ['#9fb0d0', '#4a4a5a', 1.0], rim: ['#8fd0ff', 1], fog: ['#4a5670', 40, 180], tint: '#eef4ff', sat: 1.1, amb: 'rain' },
  snowday: { top: '#5aa8ea', bot: '#d8efff', cloud: '#ffffff', amt: 1, sun: ['#fff4e0', 2.5, [-26, 34, 26]], hemi: ['#e0f0ff', '#b8c8e0', 1.25], rim: ['#ffd0a0', .6], fog: ['#d4e8fa', 50, 220], tint: '#fbfdff', sat: 1.22, amb: 'snow' },
  green: { top: '#04241c', bot: '#1fae7a', cloud: '#2fe0a0', amt: .7, stars: .4, sun: ['#b8ffd8', 1.7, [-20, 36, 22]], hemi: ['#8affc8', '#1f4a3a', 1.05], rim: ['#5affb0', 1.2], fog: ['#126048', 40, 190], tint: '#efffF6', sat: 1.25, amb: 'fireflies' },
  dark: { top: '#05060f', bot: '#1c2240', cloud: '#20284a', amt: .5, stars: .5, sun: ['#cfdcff', 2.1, [-16, 34, 26]], hemi: ['#8a9ad0', '#20223a', .75], rim: ['#5aa0ff', 1.6], fog: ['#0e1226', 30, 130], tint: '#f4f7ff', sat: 1.2, amb: 'motes' },
  space: { top: '#02030c', bot: '#0b1030', cloud: '#2a2a70', amt: .3, stars: 1.3, sun: ['#fff2dc', 3.2, [-30, 20, 30]], hemi: ['#7f9ae0', '#10142a', .7], rim: ['#5aa0ff', 1.6], fog: ['#02030c', 300, 900], tint: '#ffffff', sat: 1.25, amb: 'none' },
};
export const MOOD_NAMES = Object.keys(MOODS);
const built = new Map();
export function getPlace(name, scene) { if (!PLACES[name]) name = 'castle'; if (!built.has(name)) { const P = PLACES[name], g = group(scene); P.build(g); if (name !== 'world') bake(g); const spots = P.spots(); built.set(name, { root: g, P, spots, crowd: spots.length ? makeCrowd(spots, P.crowd, 7) : null }); const b = built.get(name); if (b.crowd) g.add(b.crowd.root); g.visible = false; } return built.get(name); }
export const allBuilt = () => [...built.values()];
````

### FILE: engine/fx.js

````javascript
// fx.js - effects in the world. make(scene, spec) -> { group, update(a, dur, ctx) }. a = seconds since the effect began. All deterministic.
import { THREE, D, TAU, add, back, bake, box, clamp, cone, cyl, easeOut, gem, ghost, group, hash, lerp, mat, neon, noise1, paint, rng, smooth, sph, tor } from './core.js';
const runeTex = (seed) => paint(1024, 1024, (g, n) => { const r = rng(seed), c = n / 2; g.strokeStyle = g.fillStyle = '#fff'; const ring = (q, w) => { g.lineWidth = w; g.beginPath(); g.arc(c, c, q * c, 0, TAU); g.stroke(); }; ring(.97, 10); ring(.79, 7); ring(.52, 6); ring(.36, 5); const glyph = (q, m, s) => { for (let i = 0; i < m; i++) { g.save(); g.translate(c, c); g.rotate(i / m * TAU); g.translate(0, -q * c); g.lineWidth = s * .17; g.lineCap = 'square'; g.beginPath(); const k = Math.floor(r() * 5), h = s / 2; if (k === 0) { g.moveTo(-h, -h); g.lineTo(h, -h); g.moveTo(0, -h); g.lineTo(0, h); } if (k === 1) { g.rect(-h * .8, -h * .6, h * 1.6, h * 1.2); } if (k === 2) { g.moveTo(-h, -h); g.lineTo(-h, h); g.moveTo(h, -h); g.lineTo(h, h); g.moveTo(-h, 0); g.lineTo(h, 0); } if (k === 3) { g.moveTo(-h, h); g.lineTo(0, -h); g.lineTo(h, h); g.moveTo(0, 0); g.lineTo(0, h); } if (k === 4) { g.moveTo(-h, -h * .5); g.lineTo(h, -h * .5); g.moveTo(-h, h * .6); g.lineTo(h, h * .6); g.moveTo(-h * .2, -h); g.lineTo(-h * .2, h); } g.stroke(); g.restore(); } }; glyph(.88, 22, 62); glyph(.655, 14, 72); g.lineWidth = 6; for (const o of [0, Math.PI]) { g.beginPath(); for (let i = 0; i <= 3; i++) { const a = o + i / 3 * TAU; g[i ? 'lineTo' : 'moveTo'](c + Math.sin(a) * .5 * c, c + Math.cos(a) * .5 * c); } g.stroke(); } });
const softTex = () => paint(128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, '#fff'); q.addColorStop(.35, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
let SOFT; const spr = (c, k = 1, op = 1, addB = true) => { SOFT = SOFT || softTex(); return new THREE.SpriteMaterial({ map: SOFT, color: new THREE.Color(c).multiplyScalar(k), transparent: true, opacity: op, depthWrite: false, blending: addB ? THREE.AdditiveBlending : THREE.NormalBlending }); };
// swarm: n cubes moved by a function
function swarm(g, n, m, size, fn, geo) { const o = new THREE.InstancedMesh(geo || box(1, 1, 1, .08), m, n); o.frustumCulled = false; o.castShadow = !m.isMeshBasicMaterial; g.add(o); const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3(); return (a, x) => { for (let i = 0; i < n; i++) { const [px, py, pz, s, rx = 0, ry = 0, sy = 1] = fn(i, a, x); M.compose(V.set(px, py, pz), Q.setFromEuler(E.set(rx, ry, 0)), S.set(Math.max(s, 1e-4) * size, Math.max(s, 1e-4) * size * sy, Math.max(s, 1e-4) * size)); o.setMatrixAt(i, M); } o.instanceMatrix.needsUpdate = true; }; }
const jag = (pts, w, m, g) => { for (let i = 1; i < pts.length; i++) { const a = new THREE.Vector3(...pts[i - 1]), b = new THREE.Vector3(...pts[i]), o = add(g, box(1, 1, 1, 0), m); o.position.copy(a).lerp(b, .5); o.scale.set(w * (1 - i / pts.length * .6), w * (1 - i / pts.length * .6), a.distanceTo(b) * 1.04); o.lookAt(b); } };
export const FX = {
  runes: (g, c, o) => { const s = (o.size || 9), m = new THREE.MeshBasicMaterial({ map: runeTex(hash(o.seed || 1)), color: new THREE.Color(c).multiplyScalar(1.9), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }); const q = add(g, new THREE.PlaneGeometry(s * 2, s * 2), m, 0, .12, 0, -90); return (a) => { q.rotation.z = a * .22; q.scale.setScalar(back(a / .5) + .001); m.opacity = clamp(a / .3) * (.85 + .15 * Math.sin(a * 5)); }; },
  pillar: (g, c, o) => { const r = o.size || 2.4, L = [1, .72, .4].map((k, i) => { const m = ghost(c, .5 + i * .2, .14); add(g, cyl(r * k, r * k * 1.08, 60, 24, true), m, 0, 30, 0); return m; }), up = swarm(g, 60, neon(c, 1.8), .2, (i, a) => { const q = rng(i * 7 + 1), an = q() * TAU, rr = q() * r, k = (q() + a * (.4 + q() * .5)) % 1; return [Math.sin(an) * rr, k * 18, Math.cos(an) * rr, (1 - k) * 1.2, a * 3, a * 2]; }); return (a, d) => { const k = back(a / .25) * smooth(d, d - .3, a); g.scale.set(k + .001, 1, k + .001); L.forEach((m, i) => { m.opacity = .15 + .05 * Math.sin(a * 13 + i * 2); }); up(a); }; },
  aura: (g, c, o) => { const s = o.size || 1, u = swarm(g, 46, neon(c, 1.7), .19, (i, a) => { const q = rng(i * 11 + 3), an = q() * TAU + a * .8, k = (q() + a * (.7 + q() * .7)) % 1, r = (1.2 + q() * .7 - k * .5) * s; return [Math.sin(an) * r, k * 6.2 * s, Math.cos(an) * r, (1 - k) * (.6 + q()) * s, a * 4, i, 1.9]; }), h = new THREE.Sprite(spr(c, .5, .4)); h.position.y = 2.8 * s; h.scale.set(7 * s, 9 * s, 1); g.add(h); return (a) => { u(a); h.material.opacity = .28 * clamp(a / .3) + .06 * Math.sin(a * 17); }; },
  explosion: (g, c, o) => { const s = o.size || 1, chunk = (col, n, sd, z) => swarm(g, n, col, z, (i, a) => { const q = rng(i * 13 + sd), an = q() * TAU, v = (6 + q() * 15) * s, vy = (7 + q() * 15) * s, x = v * a * Math.exp(-a * .5), y = Math.max(.15, 1 * s + vy * a - 15 * a * a); const zz = Math.cos(an) * x; return [Math.sin(an) * x, y, zz > 0 ? zz * .3 : zz, (.5 + q()) * s * (1 - smooth(1.4, 2.4, a)), a * 6 * q(), a * 7 * q()]; }); const A = chunk(neon(c, 2.2), 50, 1, .5), B = chunk(mat('#4a4450'), 46, 5, .8), f = new THREE.Sprite(spr(c, 2.6)), w = new THREE.Sprite(spr('#ffffff', 3)); f.position.y = w.position.y = 2 * s; g.add(f, w); const sm = swarm(g, 26, mat('#6a6470', { rough: 1 }), 2, (i, a) => { const q = rng(i * 5 + 9), an = q() * TAU, k = easeOut(a / 1.2); const zz = Math.cos(an) * k * 5 * s * (.4 + q()); return [Math.sin(an) * k * 5 * s * (.4 + q()), 1 + k * 4 * s * q(), zz > 0 ? zz * .25 : zz, s * (.25 + q() * .5) * Math.sin(Math.PI * clamp(a / 1.6)), q() * 3, q() * 3 + a]; }); const ring = add(g, new THREE.RingGeometry(.86, 1, 60), ghost(c, 2, .9), 0, .3, 0, -90); return (a) => { A(a); B(a); sm(a); const k = easeOut(a / .5); f.scale.setScalar(20 * s * k + .01); f.material.opacity = 1 - smooth(.1, .7, a); w.scale.setScalar(9 * s * k + .01); w.material.opacity = 1 - smooth(.02, .24, a); ring.scale.setScalar(18 * s * easeOut(a / .7) + .01); ring.material.opacity = .9 * (1 - clamp(a / .7)); }; },
  shockwave: (g, c, o) => { const R = [0, .14, .28].map((d) => { const m = ghost(c, 1.8, .8), r = add(g, new THREE.RingGeometry(.9, 1, 64), m, 0, .25, 0, -90); return { m, r, d }; }); return (a) => R.forEach(({ m, r, d }) => { const k = clamp((a - d) / .8); r.scale.setScalar((o.size || 16) * easeOut(k) + .01); m.opacity = .85 * (1 - k); r.visible = k > 0; }); },
  fire: (g, c, o) => { const w = o.size || 4, mk = (col, n, sd, z, h) => swarm(g, n, neon(col, 1.9), z, (i, a) => { const q = rng(i * 17 + sd), x = (q() - .5) * w * 2, k = (q() + a * (.9 + q() * .8)) % 1; return [x + Math.sin(a * 5 + i) * .2, k * h * (.6 + q() * .7), (q() - .5) * w * .5, Math.sin(Math.PI * Math.min(1, k * 1.15 + .12)) * (1.2 - k * .6), a * 2 + i, i, 1.7]; }, cone(.6, 1.5, 4)); const A = mk('#ff3a10', 50, 1, 1.5, 5), B = mk('#ff8a1a', 46, 2, 1.1, 4), C = mk('#ffe06a', 26, 3, .8, 2.6); return (a) => { A(a); B(a); C(a); g.scale.y = back(a / .3) + .001; }; },
  portal: (g, c, o) => { const s = o.size || 7; const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { t: { value: 0 }, c: { value: new THREE.Color(c) } }, vertexShader: 'varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 u; uniform float t; uniform vec3 c; void main(){ float r=length(u), a=atan(u.y,u.x); if(r>1.) discard; float s=sin(a*3.+log(r+.05)*7.-t*5.)*.5+.5; float b=sin(a*5.-log(r+.05)*9.+t*3.)*.5+.5; vec3 x=mix(c*.12,c*1.7,smoothstep(.25,.85,s*.7+b*.3)); x+=vec3(1.3)*smoothstep(.24,.0,r)+c*2.*smoothstep(.86,1.,r); gl_FragColor=vec4(x,smoothstep(1.,.97,r)); }' }); add(g, new THREE.CircleGeometry(s, 64), m, 0, 0, 0); const R = add(g, tor(s * 1.02, s * .05, 64), neon(c, 1.6)), T = group(g); for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; add(T, box(s * .13, s * .1, .3, .02), i % 2 ? neon(c, 1.8) : mat('#3a3344'), Math.sin(a) * s * 1.16, Math.cos(a) * s * 1.16, 0, 0, 0, -a / D); } const cl = swarm(g, 60, mat(o.cloud || '#3a0c14', { rough: 1 }), s * .34, (i, a) => { const q = rng(i * 3 + 1), an = q() * TAU + a * .25, r = s * (1.25 + q() * .7); return [Math.sin(an) * r, Math.cos(an) * r, -1.5 - q() * 3, .7 + q(), q() * 6, q() * 6 + a * .3]; }); g.position.y += o.y ?? 24; g.rotation.x = (o.tilt ?? 18) * D; return (a) => { m.uniforms.t.value = a; R.scale.setScalar(1 + .02 * Math.sin(a * 9)); T.rotation.z = -a * .5; cl(a); g.scale.setScalar(back(a / .7) + .001); }; },
  lightning: (g, c, o) => { const B = [0, 1, 2, 3].map((k) => { const q = group(g), r = rng(k * 31 + hash(o.seed || 3)), p = []; const ox = (r() - .5) * 14, oz = (r() - .5) * 6 - 2; for (let i = 0; i <= 9; i++) p.push([ox * (i / 9) + (r() - .5) * 3 * (i && i < 9), i * 4.4, oz + (r() - .5) * 2]); jag(p, .5, neon(c, 3), q); const f = group(q); const s = p[4]; jag([s, [s[0] + 3, s[1] - 3, s[2]], [s[0] + 4, s[1] - 7, s[2] + 1]], .26, neon(c, 2.4), f); return q; }); const gl = new THREE.Sprite(spr(c, 1.6)); gl.scale.setScalar(13); g.add(gl); return (a) => { const n = Math.floor(a / .3), on = a % .3 < .13; B.forEach((b, i) => { b.visible = on && n % 4 === i; }); gl.material.opacity = on ? .8 : .1; }; },
  shield: (g, c, o) => { const s = o.size || 4, gm = new THREE.IcosahedronGeometry(s, 2), m = ghost(c, .5, .16); add(g, new THREE.SphereGeometry(s * .99, 30, 20, 0, TAU, 0, Math.PI / 2), m); const e = group(g), pv = new THREE.EdgesGeometry(gm).attributes.position, nm = neon(c, 1.5); for (let i = 0; i < pv.count; i += 2) { const A = new THREE.Vector3().fromBufferAttribute(pv, i), B = new THREE.Vector3().fromBufferAttribute(pv, i + 1); if (A.y < -.1 || B.y < -.1) continue; const l = add(e, box(1, 1, 1, 0), nm); l.position.copy(A).lerp(B, .5); l.scale.set(.055, .055, A.distanceTo(B)); l.lookAt(B); } bake(e); const base = add(g, tor(s, .1, 60), neon(c, 2), 0, .1, 0, 90); return (a) => { g.scale.setScalar(back(a / .35) + .001); e.rotation.y = a * .25; m.opacity = .1 + .03 * Math.sin(a * 8); base.scale.setScalar(1 + .02 * Math.sin(a * 9)); }; },
  cracks: (g, c, o) => { const r = rng(hash(o.seed || 9)), L = []; for (let i = 0; i < 9; i++) { const an = i / 9 * TAU + r() * .4, p = [[0, .1, 0]]; let x = 0, z = 0, a = an; for (let k = 0; k < 7; k++) { a += (r() - .5) * .9; const l = 1.3 + r() * 1.6; x += Math.sin(a) * l; z += Math.cos(a) * l; p.push([x, .1, z]); } const q = group(g); jag(p, .46, neon(c, 1.9), q); L.push(q); } const rk = swarm(g, 26, mat('#8a8088'), .8, (i, a) => { const q = rng(i * 7 + 4), an = q() * TAU, d = 2 + q() * 9, up = Math.max(0, 9 * q() * a - 10 * a * a); return [Math.sin(an) * d, .2 + up, Math.cos(an) * d, .4 + q(), a * 3 * (up > 0), i]; }); return (a) => { const k = easeOut(a / .5); L.forEach((q) => q.children.forEach((s, i) => { s.visible = i / 7 < k; })); rk(a); }; },
  confetti: (g, c, o) => { const cs = ['#ff4b5c', '#ffd23b', '#4bd0ff', '#7ae05a', '#c86bff'].map((x, j) => swarm(g, 40, neon(x, 1), .34, (i, a) => { const q = rng(i * 9 + j * 101), t = a - q() * .3, vy = 12 + q() * 9, x = (q() - .5) * 22; return [x + Math.sin(t * 3 + i) * .8, Math.max(.05, t < 0 ? -5 : 2 + vy * t * Math.exp(-t * .8) - 2.6 * t * t), (q() - .5) * 14 - 2, .8, t * 7 + i, t * 5, .25]; })); return (a) => cs.forEach((f) => f(a)); },
  smoke: (g, c, o) => { const s = o.size || 1, u = swarm(g, 34, mat(c || '#8a8690', { rough: 1 }), 1.7 * s, (i, a) => { const q = rng(i * 19 + 2), an = q() * TAU, k = (q() * .5 + a * .5) % 1; return [Math.sin(an) * (1 + k * 4) * s, k * 5 * s, Math.cos(an) * (1 + k * 4) * s, Math.sin(Math.PI * k) * (.6 + q() * .7), q() * 4, q() * 4 + a]; }); return (a) => u(a); },
  sparkle: (g, c, o) => { const s = o.size || 3, u = swarm(g, 40, neon(c, 2.4), .24, (i, a) => { const q = rng(i * 23 + 5), k = (q() + a * .7) % 1; return [(q() - .5) * 2 * s, q() * 2 * s + k * 1.2, (q() - .5) * 2 * s, Math.sin(Math.PI * k) ** 3 * (.6 + q()), a * 3, a * 4]; }, gem(.6)); return (a) => u(a); },
  crystals: (g, c, o) => { const L = []; const r = rng(8); for (let i = 0; i < 12; i++) { const a = r() * TAU, d = 1 + r() * (o.size || 5), h = 2 + r() * 4; const q = add(g, cone(.7, h, 5), mat(c, { glow: .9, rough: .2 }), Math.sin(a) * d, 0, Math.cos(a) * d, r() * 40 - 20, 0, r() * 40 - 20); L.push({ q, h, d: r() * .3 }); } return (a) => L.forEach(({ q, h, d }) => { const k = back((a - d) / .3); q.scale.setScalar(k + .001); q.position.y = h / 2 * k - .3; }); },
  meteors: (g, c, o) => { const u = swarm(g, 14, mat('#5a4a4a'), 1.9, (i, a) => { const q = rng(i * 29 + 1), T = 1.5, k = (q() + a / T) % 1; return [(q() - .5) * 44 + (1 - k) * 12, (1 - k) * 42, -10 - q() * 26, .6 + q(), a * 4, a * 3]; }), v = swarm(g, 14, neon(c, 2), 1.2, (i, a) => { const q = rng(i * 29 + 1), k = (q() + a / 1.5) % 1; const x = (q() - .5) * 44 + (1 - k) * 12; return [x + .9, (1 - k) * 42 + 3, -10 - q() * 26, 1.1, 0, 0, 3.4]; }); return (a) => { u(a); v(a); }; },
  beam: (g, c, o) => { const f = o.from || [0, 4, 0], t = o.to_at || [0, 3, -10], A = new THREE.Vector3(...f), B = new THREE.Vector3(...t), L = A.distanceTo(B), q = group(g, ...f); q.lookAt(B); const m1 = add(q, box(1, 1, 1, 0), neon('#ffffff', 2)), m2 = add(q, box(1, 1, 1, 0), ghost(c, 2, .6)), s = new THREE.Sprite(spr(c, 2.5)); s.position.copy(B); g.add(s); return (a, d) => { const l = L * clamp(a / .14), w = (.3 + .08 * Math.sin(a * 60)) * smooth(d, d - .2, a); for (const [m, k] of [[m1, 1], [m2, 2.6]]) { m.scale.set(w * k + .001, w * k + .001, l + .01); m.position.z = l / 2; } s.scale.setScalar(a > .12 ? 6 + Math.sin(a * 50) : .01); }; },
  hearts: (g, c, o) => { const sh = new THREE.Shape(); for (let i = 0; i <= 30; i++) { const a = i / 30 * TAU, x = .06 * 16 * Math.sin(a) ** 3, y = .06 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); i ? sh.lineTo(x, y) : sh.moveTo(x, y); } const u = swarm(g, 12, neon('#ff4b7a', 1.3), .7, (i, a) => { const q = rng(i * 3 + 7), k = (q() + a * .5) % 1; return [(q() - .5) * 5 + Math.sin(a * 3 + i) * .4, 3 + k * 6, (q() - .5) * 3, Math.sin(Math.PI * k), 0, 0]; }, new THREE.ExtrudeGeometry(sh, { depth: .3, bevelEnabled: false })); return (a) => u(a); },
  coins: (g, c, o) => { const u = swarm(g, 60, mat('#ffc62e', { rough: .25, metal: .5, glow: .25 }), .8, (i, a) => { const q = rng(i * 37 + 3), t = a - q() * .8, x = (q() - .5) * 12; return [x, Math.max(.1 + (i % 5) * .1, 16 - 13 * Math.max(0, t) ** 2), (q() - .5) * 7, .8, 1.57, t * 6 * (16 - 13 * t * t > .5)]; }, cyl(.6, .6, .16, 12)); return (a) => u(a); },
  egg: (g, c, o) => { const s = o.size || 1.2, e = group(g), m = mat(c, { rough: .35, glow: .25 }); add(e, sph(s, 24, 18), m, 0, s * 1.2, 0).scale.y = 1.28; const r = rng(4); for (let i = 0; i < 14; i++) { const a = r() * TAU, b = r() * 2 - 1, q = Math.sqrt(1 - b * b); add(e, box(.34 * s, .34 * s, .1, .03), neon('#ffffff', .9), Math.sin(a) * q * s, s * 1.2 + b * s * 1.28, Math.cos(a) * q * s).lookAt(new THREE.Vector3(Math.sin(a) * q * 9, s * 1.2 + b * 9, Math.cos(a) * q * 9)); } add(g, cyl(s * .9, s * 1.1, .4, 16), mat('#f2b01e', { rough: .3, metal: .5 }), 0, .2, 0); const gl = new THREE.Sprite(spr(c, 1, .5)); gl.position.y = s * 1.3; gl.scale.setScalar(s * 5); g.add(gl); return (a) => { e.rotation.z = (o.shake ? 9 : 1.5) * Math.sin(a * (o.shake ? 26 : 3)) * D; gl.material.opacity = .35 + .15 * Math.sin(a * 5); }; },
  sign: (g, c, o) => { const t = String(o.text || 'SIGN').toUpperCase(), L = t.split('|'); const m = new THREE.MeshStandardMaterial({ roughness: .8, map: paint(1024, 640, (q) => { q.fillStyle = '#f7e6bd'; q.fillRect(0, 0, 1024, 640); q.fillStyle = '#3a2010'; q.textAlign = 'center'; q.textBaseline = 'middle'; let s = 230; const f = () => { q.font = `700 ${s}px Fredoka`; }; f(); while (s > 40 && (Math.max(...L.map((x) => q.measureText(x).width)) > 920 || s * L.length > 540)) { s -= 6; f(); } L.forEach((x, i) => q.fillText(x, 512, 330 + (i - (L.length - 1) / 2) * s * 1.05)); }) }); for (const s of [-1, 1]) add(g, box(.4, 6, .4, .05), '#6b3f22', s * 2.6, 3, -.2); add(g, box(6.8, 4.3, .36, .1), '#6b3f22', 0, 5.4, 0); const p = add(g, new THREE.PlaneGeometry(6.2, 3.8), m, 0, 5.4, .2); p.castShadow = false; return (a) => { g.scale.setScalar(.7 + .3 * back(a / .3)); }; },
  chest: (g, c, o) => { const w = mat('#8a4a22', { tex: 'wood' }), gd = mat('#f2b01e', { rough: .3, metal: .5 }); add(g, box(3, 1.6, 2, .1), w, 0, .8, 0); const l = group(g, 0, 1.6, -1); add(l, box(3, .9, 2, .2), w, 0, .4, 1); for (const x of [-1.2, 0, 1.2]) { add(g, box(.26, 1.66, 2.06, .04), gd, x, .8, 0); add(l, box(.26, .96, 2.06, .04), gd, x, .4, 1); } const s = new THREE.Sprite(spr('#ffe06a', 1.8)); s.position.y = 2.2; g.add(s); return (a) => { const k = back((a - .3) / .4); l.rotation.x = -100 * k * D; s.scale.setScalar(7 * clamp(k) + .01); }; },
};
export const FX_NAMES = [...Object.keys(FX), 'flash', 'shake', 'alert', 'glitch', 'slowzoom'];
export function makeFx(scene, spec) { const g = group(scene), q = group(g), f = FX[spec.type]; if (!f) return null; const u = f(q, spec.color || '#59e6ff', spec); g.visible = false; return { g, u, spec }; }
// ---- air: things that float in every shot
export function makeAir(scene) {
  const S = {}, def = { motes: ['#fff6d8', 1.1, 40, .1, .3], embers: ['#ff8a3a', 2, 60, .15, 1.6], embersP: ['#c86bff', 2, 60, .15, 1.2], fireflies: ['#d8ff7a', 2, 34, .15, .5], snow: ['#ffffff', 1, 220, .24, -4], rain: ['#b8d8ff', .9, 260, .09, -34] };
  for (const k in def) { const [c, i, n, s, v] = def[k], g = group(scene), f = swarm(g, n, neon(c, i), s, (j, t) => { const q = rng(j * 41 + 11), H = 24; let y = (q() * H + t * v * (.6 + q() * .8)) % H; if (y < 0) y += H; return [(q() - .5) * 44 + Math.sin(t * .8 + j) * (k === 'rain' ? 0 : 1.2), y, -32 + q() * 37, k === 'rain' ? 1 : .5 + .5 * Math.abs(Math.sin(t * 2 + j)), t + j, j, k === 'rain' ? 14 : 1]; }); g.visible = false; S[k] = { g, f }; }
  return (kind, t) => { for (const k in S) { S[k].g.visible = k === kind; if (k === kind) S[k].f(t); } };
}
````

### FILE: engine/overlay.js

````javascript
// overlay.js - everything flat: captions, game panels, stickers, end card.
import { W, H, TAU, back, clamp, easeOut, lerp, rng, smooth } from './core.js';
const rr = (g, x, y, w, h, c) => { g.beginPath(); g.moveTo(x + c, y); g.lineTo(x + w - c, y); g.lineTo(x + w, y + c); g.lineTo(x + w, y + h - c); g.lineTo(x + w - c, y + h); g.lineTo(x + c, y + h); g.lineTo(x, y + h - c); g.lineTo(x, y + c); g.closePath(); };
const clean = (w) => w.replace(/[“”"()\[\]]/g, '').replace(/[.,;:!?…]+$/g, '').replace(/^[-–—]+|[-–—]+$/g, '');
export function drawCaption(g, words, t, st) {
  const i = words.findIndex((w, k) => t >= w.s - .03 && t < (k + 1 < words.length ? Math.min(words[k + 1].s - .03, w.e + .35) : w.e + .35)); if (i < 0) return;
  const w = words[i], s = clean(w.w); if (!s) return; const a = t - (w.s - .03), k = .72 + .28 * back(clamp(a / .1)), txt = st.upper ? s.toUpperCase() : s.toLowerCase();
  let z = st.size; g.save(); g.font = `700 ${z}px Fredoka`; const m = g.measureText(txt).width; if (m > 900) z *= 900 / m; g.font = `700 ${z}px Fredoka`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, st.y * H); g.scale(k, k); g.lineJoin = 'round';
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowOffsetY = 7; g.shadowBlur = 8; g.strokeStyle = '#0c0a10'; g.lineWidth = z * .24; g.strokeText(txt, 0, 0); g.shadowColor = 'transparent'; g.fillStyle = w.hi ? st.highlight : '#ffffff'; g.fillText(txt, 0, 0); g.restore();
}
const COL = { cyan: '#54e4ff', red: '#ff4a5c', green: '#5dffa0', gold: '#ffc93b', purple: '#b56bff', white: '#ffffff', orange: '#ff9a3b', pink: '#ff7ac8' };
export function drawHud(g, h, a, d) {
  if (a < 0 || a > d) return; const c = COL[h.color] || h.color || COL.cyan, L = h.lines || [], k = back(clamp(a / .22)) * smooth(d, d - .14, a), fs = 60; g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
  const val = (s) => String(s).replace(/\{(-?[\d,.]+)>(-?[\d,.]+)\}/g, (_, x, y) => { const n = (q) => +q.replace(/,/g, ''); return Math.round(lerp(n(x), n(y), easeOut(clamp((a - .15) / Math.min(1.1, d * .6))))).toLocaleString('en-US'); });
  const T = (h.title || '').toUpperCase(), Q = L.map((x) => (typeof x === 'string' ? { t: x } : x)); g.font = `700 ${fs}px Rajdhani`; let w = Math.max(...Q.map((q) => g.measureText(val(q.t).toUpperCase()).width), 0); g.font = '600 42px Rajdhani'; w = Math.max(w, g.measureText(T).width) + 96; const sc = Math.min(1, 940 / w), hh = (T ? 74 : 20) + Q.length * 70 + 18;
  g.translate(W / 2, 285); g.scale(sc * (.5 + .5 * k), sc * Math.max(.001, k)); g.globalAlpha = clamp(k); g.shadowColor = c; g.shadowBlur = 26; rr(g, -w / 2, -hh / 2, w, hh, 18); g.fillStyle = 'rgba(12,14,28,.88)'; g.fill(); g.lineWidth = 4; g.strokeStyle = c; g.stroke(); g.shadowBlur = 0; g.lineWidth = 9; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { g.beginPath(); g.moveTo(x * (w / 2 + 6) - x * 46, y * (hh / 2 + 6)); g.lineTo(x * (w / 2 + 6) - x * 18, y * (hh / 2 + 6)); g.lineTo(x * (w / 2 + 6), y * (hh / 2 + 6) - y * 18); g.lineTo(x * (w / 2 + 6), y * (hh / 2 + 6) - y * 46); g.stroke(); }
  let y = -hh / 2 + 42; if (T) { g.font = '600 42px Rajdhani'; g.fillStyle = c; g.fillText(T, 0, y); g.globalAlpha *= .6; g.fillRect(-w / 2 + 36, y + 27, w - 72, 2); g.globalAlpha = clamp(k); y += 66; } g.font = `700 ${fs}px Rajdhani`; for (const q of Q) { g.fillStyle = COL[q.c] || q.c || '#fff'; g.fillText(val(q.t).toUpperCase(), 0, y + 4); y += 70; } g.restore();
}
export function drawSticker(g, s, a, d) {   // !, ???, ZZZ, lines, or any short text
  if (a < 0 || a > d) return; const k = back(clamp(a / .16)) * smooth(d, d - .1, a), x = (s.x ?? .5) * W, y = (s.y ?? .2) * H; g.save();
  if (s.text === 'lines') { const r = rng(Math.floor(a * 14)); g.translate(W / 2, H * .42); g.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 44; i++) { const an = i / 44 * TAU + r() * .1, q = 560 + r() * 260, w = .006 + r() * .012; g.beginPath(); g.moveTo(Math.cos(an) * q, Math.sin(an) * q * 1.35); g.lineTo(Math.cos(an - w) * 1500, Math.sin(an - w) * 1900); g.lineTo(Math.cos(an + w) * 1500, Math.sin(an + w) * 1900); g.fill(); } g.restore(); return; }
  g.translate(x, y); g.rotate((s.tilt ?? -7) * Math.PI / 180 + Math.sin(a * 18) * .03); g.scale(k, k); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; let z = s.size || (s.text.length < 4 ? 210 : 110); g.font = `700 ${z}px Fredoka`; const m = g.measureText(s.text).width; if (m > 860) { z *= 860 / m; g.font = `700 ${z}px Fredoka`; } g.lineWidth = z * .26; g.strokeStyle = '#120d18'; g.strokeText(s.text, 0, 0); g.fillStyle = COL[s.color] || s.color || COL.gold; g.fillText(s.text, 0, 0); g.restore();
}
export function drawEnd(g, e, a) {
  g.save(); g.globalAlpha = clamp(a / .08); g.fillStyle = '#050409'; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; const L = e.lines || ['FOLLOW', 'FOR', 'PART 2'], n = L.length; let y = H * .46 - (n - 1) * 80;
  L.forEach((s, i) => { const k = back(clamp((a - .06 - i * .09) / .22)), last = i === n - 1, small = s.length <= 3 && !last; let z = small ? 92 : last ? 176 : 150; g.font = `700 ${z}px Fredoka`; const m = g.measureText(s).width; if (m > 920) { z *= 920 / m; g.font = `700 ${z}px Fredoka`; } g.save(); g.translate(W / 2, y); g.scale(k, Math.max(k, .001)); g.shadowColor = last ? '#ffc93b' : '#fff'; g.shadowBlur = last ? 40 : 14; g.fillStyle = last ? '#ffcf3b' : '#fff'; g.fillText(s, 0, 0); g.restore(); y += small ? 130 : 165; });
  if (e.question) { g.globalAlpha = clamp((a - .5) / .2); g.font = '600 56px Fredoka'; g.fillStyle = '#cfc8e8'; const w = e.question.split(' '); let l = '', yy = y + 60; for (const q of w) { if (g.measureText(l + q).width > 860) { g.fillText(l.trim(), W / 2, yy); l = ''; yy += 70; } l += q + ' '; } g.fillText(l.trim(), W / 2, yy); } g.restore();
}
````

### FILE: stories/the_smallest_egg.txt

````text
# title: The Smallest Egg
# cast: Leo = hero, Nolan = rival, Kael = professor
# question: Which beast would hatch for you?

In this town, every kid gets a beast egg on their tenth birthday.
The bigger the egg, the stronger the beast.
Nolan's egg was taller than a door. A storm lion jumped out, and the whole hall cheered.
Then it was my turn. My egg was the size of a grape.
Everyone laughed. Even the lion.
[Nolan] "Maybe it's a chicken!"
I took it home and kept it warm every single night. Three hundred nights. Nothing happened.

Then, on the day of the tournament, the sky turned red.
A stone giant dropped from a portal and smashed the arena.
Nolan's lion attacked first. It lasted two seconds.
The giant raised its sword over the crowd. And in my pocket, something cracked.
The ground began to shake. The whole town started to rise.
Professor Kael went pale.
[Kael] "Leo. That was never an egg. It was a key."
Two red eyes opened behind the castle.
This town was never built on a hill. It was built on her back.
And she only listens to me.
````

### FILE: stories/the_smallest_egg.plan.json

````json
{
 "title": "The Smallest Egg",
 "cast": {
  "leo": {
   "role": "hero"
  },
  "mia": {
   "role": "girl"
  },
  "student": {
   "role": "student"
  },
  "nolan": {
   "role": "rival"
  },
  "kael": {
   "role": "professor"
  },
  "lion": {
   "role": "lion",
   "mane": "#7fd8ff",
   "body": "#5a78b8",
   "eye": "#9ff4ff"
  },
  "bear": {
   "role": "bear"
  },
  "giant": {
   "role": "golem",
   "size": 3
  },
  "dragon": {
   "role": "dragon"
  }
 },
 "music": "auto",
 "end": {
  "lines": [
   "FOLLOW",
   "FOR",
   "PART 2"
  ],
  "question": "Which beast would hatch for you?"
 },
 "shots": [
  {
   "say": "In this town, every kid gets a beast egg",
   "place": "castle",
   "mood": null,
   "actors": [
    {
     "id": "leo",
     "at": [
      0,
      1.6
     ],
     "action": "hold",
     "face_to": "camera",
     "expression": "happy"
    },
    {
     "id": "mia",
     "at": [
      -5,
      -1.5
     ],
     "action": "cheer",
     "face_to": "camera"
    },
    {
     "id": "student",
     "at": [
      5,
      -1.5
     ],
     "action": "cheer",
     "face_to": "camera"
    }
   ],
   "camera": {
    "shot": "player",
    "move": "dive",
    "angle": 0,
    "on": "leo"
   },
   "fx": [
    {
     "type": "runes",
     "at": "center",
     "t": 0,
     "color": "#ffe14a",
     "size": 7
    },
    {
     "type": "egg",
     "at": "left",
     "t": 0,
     "color": "#c22638",
     "size": 1.5
    },
    {
     "type": "egg",
     "at": "right",
     "t": 0,
     "color": "#2d6cdf",
     "size": 1.5
    },
    {
     "type": "sparkle",
     "at": "leo",
     "t": 0,
     "color": "#ffe07a",
     "size": 3
    }
   ],
   "why": "hook: face big by 1 s, eggs show the rule",
   "crowd": "cheer",
   "highlight": [
    "egg"
   ]
  },
  {
   "say": "on their tenth birthday.",
   "place": "castle",
   "mood": null,
   "actors": [
    {
     "id": "leo",
     "at": [
      0,
      1.6
     ],
     "action": "cheer",
     "face_to": "camera"
    }
   ],
   "camera": {
    "shot": "medium",
    "move": "push",
    "angle": -14
   },
   "fx": [
    {
     "type": "confetti",
     "at": "center",
     "t": 0
    }
   ],
   "why": "game panel explains the rule with sound off",
   "hud": {
    "title": "Tenth birthday",
    "lines": [
     "Beast egg received"
    ],
    "color": "cyan"
   },
   "crowd": "cheer",
   "transition": "flash"
  },
  {
   "say": "The bigger the egg,",
   "place": "castle",
   "mood": null,
   "actors": [
    {
     "id": "mia",
     "at": "left",
     "action": "shock",
     "face_to": "right"
    },
    {
     "id": "student",
     "at": [
      -5.4,
      -1
     ],
     "action": "shock",
     "face_to": "right"
    }
   ],
   "camera": {
    "shot": "wide",
    "move": "glide",
    "angle": 12,
    "on": [
     "mia",
     "right"
    ]
   },
   "fx": [
    {
     "type": "egg",
     "at": "right",
     "t": 0,
     "color": "#7a3bff",
     "size": 3
    }
   ],
   "why": "literal: a huge egg",
   "crowd": "shock"
  },
  {
   "say": "the stronger the beast.",
   "place": "castle",
   "mood": null,
   "actors": [
    {
     "id": "bear",
     "at": "back",
     "action": "roar",
     "face_to": "camera"
    },
    {
     "id": "mia",
     "at": [
      -5,
      3
     ],
     "action": "scared",
     "face_to": "bear"
    }
   ],
   "camera": {
    "shot": "wide",
    "move": "push",
    "angle": -10,
    "on": "bear"
   },
   "fx": [
    {
     "type": "cracks",
     "at": "back",
     "t": 0,
     "color": "#ffb03a"
    }
   ],
   "why": "pay off the rule at once",
   "crowd": "scared",
   "hud": {
    "title": "Beast level",
    "lines": [
     "{1>900}"
    ],
    "color": "gold"
   },
   "sticker": {
    "text": "lines",
    "dur": 0.5
   }
  },
  {
   "say": "Nolan's egg was taller than a door.",
   "place": "hall",
   "mood": null,
   "actors": [
    {
     "id": "nolan",
     "at": [
      2.6,
      3
     ],
     "action": "cross",
     "face_to": "camera"
    }
   ],
   "camera": {
    "shot": "wide",
    "move": "crane",
    "angle": 0,
    "on": [
     "nolan",
     "center"
    ]
   },
   "fx": [
    {
     "type": "egg",
     "at": [
      -1.5,
      -3
     ],
     "t": 0,
     "color": "#3f6bff",
     "size": 3.6
    },
    {
     "type": "runes",
     "at": "center",
     "t": 0,
     "color": "#3fe8ff",
     "size": 12
    }
   ],
   "why": "new place in a wide; scale gag",
   "crowd": "shock",
   "transition": "whip"
  },
  {
   "say": "A storm lion jumped out,",
   "place": "hall",
   "mood": null,
   "actors": [
    {
     "id": "lion",
     "at": "back",
     "action": "roar",
     "face_to": "camera"
    },
    {
     "id": "nolan",
     "at": [
      6,
      -3
     ],
     "action": "raise",
     "face_to": "camera"
    }
   ],
   "camera": {
    "shot": "low",
    "move": "push",
    "angle": 14,
    "on": "lion"
   },
   "fx": [
    {
     "type": "explosion",
     "at": "back",
     "t": 0,
     "color": "#59c8ff",
     "size": 1.3
    },
    {
     "type": "lightning",
     "at": "back",
     "t": 0.35,
     "color": "#9fe8ff"
    }
   ],
   "why": "reveal on the word",
   "crowd": "shock",
   "transition": "flash"
  },
  {
   "say": "and the whole hall cheered.",
   "place": "hall",
   "mood": null,
   "actors": [
    {
     "id": "nolan",
     "at": [
      0,
      2
     ],
     "action": "cheer",
     "face_to": "camera",
     "expression": "smug"
    },
    {
     "id": "lion",
     "at": [
      -6,
      -5
     ],
     "action": "idle",
     "face_to": "camera"
    }
   ],
   "camera": {
    "shot": "player",
    "move": "orbit",
    "angle": -18,
    "on": "nolan"
   },
   "fx": [
    {
     "type": "confetti",
     "at": "center",
     "t": 0
    }
   ],
   "why": "crowd reaction",
   "crowd": "cheer"
  },
  {
   "say": "Then it was my turn.",
   "place": "hall",
   "mood": null,
   "actors": [
    {
     "id": "leo",
     "at": [
      0,
      8
     ],
     "action": "walk",
     "face_to": "away",
     "to": [
      0,
      3.5
     ]
    },
    {
     "id": "kael",
     "at": [
      4,
      -1
     ],
     "action": "idle",
     "face_to": "leo"
    }
   ],
   "camera": {
    "shot": "player",
    "move": "push",
    "angle": 0,
    "on": "leo",
    "follow": true
   },
   "fx": [
    {
     "type": "runes",
     "at": "center",
     "t": 0,
     "color": "#3fe8ff",
     "size": 12
    }
   ],
   "why": "breath before the joke",
   "crowd": "idle"
  },
  {
   "say": "My egg was the size of a grape.",
   "place": "hall",
   "mood": null,
   "actors": [
    {
     "id": "leo",
     "at": [
      0,
      1
     ],
     "action": "hold",
     "face_to": "camera",
     "expression": "sad",
     "item": null
    }
   ],
   "camera": {
    "shot": "close",
    "move": "crash",
    "angle": 10
   },
   "fx": [
    {
     "type": "sparkle",
     "at": "leo",
     "t": 0,
     "color": "#8dff9a",
     "size": 1.4
    }
   ],
   "why": "deadpan close-up",
   "hud": {
    "title": "Leo",
    "lines": [
     {
      "t": "Egg size: grape",
      "c": "green"
     },
     {
      "t": "Beast level: 0",
      "c": "red"
     }
    ],
    "color": "red",
    "t": "@egg"
   },
   "crowd": "shock",
   "highlight": [
    "grape"
   ]
  },
  {
   "say": "Everyone laughed.",
   "place": "hall",
   "mood": null,
   "actors": [
    {
     "id": "leo",
     "at": [
      0,
      2
     ],
     "action": "sad",
     "face_to": "camera"
    }
   ],
   "camera": {
    "shot": "wide",
    "move": "pull",
    "angle": 0
   },
   "fx": [],
   "why": "tiny hero against a laughing room",
   "crowd": "laugh",
   "crowd_look": [
    0,
    2
   ]
  },
  {
   "say": "Even the lion.",
   "place": "hall",
   "mood": null,
   "actors": [
    {
     "id": "lion",
     "at": "center",
     "action": "cheer",
     "face_to": "camera"
    }
   ],
   "camera": {
    "shot": "medium",
    "move": "crash",
    "angle": 12,
    "on": "lion"
   },
   "fx": [],
   "why": "third beat absurd",
   "crowd": "laugh",
   "sticker": {
    "text": "HA HA!",
    "dur": 1.1,
    "y": 0.16
   }
  },
  {
   "say": "\"Maybe it's a chicken!\"",
   "place": "hall",
   "mood": null,
   "actors": [
    {
     "id": "nolan",
     "at": [
      1.4,
      2
     ],
     "action": "point",
     "face_to": "camera",
     "expression": "laugh"
    },
    {
     "id": "lion",
     "at": [
      -5,
      -5
     ],
     "action": "idle",
     "face_to": "camera"
    }
   ],
   "camera": {
    "shot": "medium",
    "move": "push",
    "angle": -12,
    "on": "nolan"
   },
   "fx": [],
   "why": "rival line",
   "crowd": "laugh",
   "sticker": {
    "text": "???",
    "dur": 0.7,
    "y": 0.15,
    "t": "@chicken"
   }
  },
  {
   "say": "I took it home and kept it warm",
   "place": "bedroom",
   "mood": null,
   "actors": [
    {
     "id": "leo",
     "at": [
      0,
      1
     ],
     "action": "hold",
     "face_to": "camera",
     "expression": "tired"
    }
   ],
   "camera": {
    "shot": "player",
    "move": "push",
    "angle": -18
   },
   "fx": [],
   "why": "quiet contrast",
   "transition": "zoom"
  },
  {
   "say": "every single night.",
   "place": "bedroom",
   "mood": "night",
   "actors": [
    {
     "id": "leo",
     "at": [
      0,
      1
     ],
     "action": "sit",
     "face_to": "camera",
     "y": 0.4,
     "expression": "smile"
    }
   ],
   "camera": {
    "shot": "medium",
    "move": "orbit",
    "angle": 16
   },
   "fx": [
    {
     "type": "hearts",
     "at": "leo",
     "t": 0,
     "color": "#ff4b7a"
    }
   ],
   "why": "warm beat: we root for him"
  },
  {
   "say": "Three hundred nights. Nothing happened.",
   "place": "bedroom",
   "mood": "night",
   "actors": [
    {
     "id": "leo",
     "at": [
      0,
      1
     ],
     "action": "think",
     "face_to": "camera",
     "then": "sad",
     "then_at": "@nothing"
    }
   ],
   "camera": {
    "shot": "full",
    "move": "glide",
    "angle": -10
   },
   "fx": [],
   "why": "counter shows time",
   "hud": {
    "title": "Nights passed",
    "lines": [
     "{1>300}"
    ],
    "color": "purple"
   },
   "sticker": {
    "text": "ZZZ",
    "t": "@nothing",
    "dur": 1,
    "x": 0.72,
    "y": 0.27,
    "color": "cyan"
   }
  },
  {
   "say": "Then, on the day of the tournament,",
   "place": "arena",
   "mood": null,
   "actors": [
    {
     "id": "nolan",
     "at": [
      -3,
      0
     ],
     "action": "raise",
     "face_to": "camera"
    },
    {
     "id": "leo",
     "at": [
      3.4,
      2
     ],
     "action": "idle",
     "face_to": "camera"
    },
    {
     "id": "lion",
     "at": [
      -7,
      -7
     ],
     "action": "idle",
     "face_to": "camera"
    }
   ],
   "camera": {
    "shot": "wide",
    "move": "dive",
    "angle": 0,
    "on": [
     "nolan",
     "leo"
    ]
   },
   "fx": [],
   "why": "big new place",
   "crowd": "cheer",
   "transition": "whip"
  },
  {
   "say": "the sky turned red.",
   "place": "arena",
   "mood": "red",
   "actors": [
    {
     "id": "leo",
     "at": [
      0,
      3
     ],
     "action": "shock",
     "face_to": "away"
    }
   ],
   "camera": {
    "shot": "hero",
    "move": "rise",
    "angle": 0,
    "on": "leo"
   },
   "fx": [
    {
     "type": "portal",
     "at": "far",
     "t": "@turned",
     "color": "#1fe0b8",
     "y": 27,
     "size": 8
    },
    {
     "type": "alert",
     "at": "center",
     "t": "@red"
    }
   ],
   "why": "mood flips on the word",
   "crowd": "scared",
   "transition": "glitch",
   "highlight": [
    "red"
   ]
  },
  {
   "say": "A stone giant dropped from a portal",
   "place": "arena",
   "mood": "red",
   "actors": [
    {
     "id": "giant",
     "at": "back",
     "action": "descend",
     "face_to": "camera"
    },
    {
     "id": "leo",
     "at": [
      1,
      9
     ],
     "action": "scared",
     "face_to": "giant"
    }
   ],
   "camera": {
    "shot": "wide",
    "move": "push",
    "angle": 0,
    "on": "giant"
   },
   "fx": [
    {
     "type": "portal",
     "at": "sky",
     "t": 0,
     "color": "#1fe0b8",
     "y": 30,
     "size": 9
    },
    {
     "type": "shake",
     "at": "center",
     "t": "@portal",
     "power": 1.4
    }
   ],
   "why": "descend from portal",
   "crowd": "scared",
   "hud": {
    "title": "Warning",
    "lines": [
     "Unknown giant"
    ],
    "color": "red",
    "t": "@dropped"
   }
  },
  {
   "say": "and smashed the arena.",
   "place": "arena",
   "mood": "red",
   "actors": [
    {
     "id": "giant",
     "at": "back",
     "action": "attack",
     "face_to": "camera"
    }
   ],
   "camera": {
    "shot": "low",
    "move": "push",
    "angle": -14,
    "on": "giant"
   },
   "fx": [
    {
     "type": "explosion",
     "at": "center",
     "t": "@smashed",
     "color": "#ff7a1e",
     "size": 1.4
    },
    {
     "type": "cracks",
     "at": "center",
     "t": "@smashed",
     "color": "#ff4a1e"
    }
   ],
   "why": "impact on smashed",
   "crowd": "run"
  },
  {
   "say": "Nolan's lion attacked first.",
   "place": "arena",
   "mood": "red",
   "actors": [
    {
     "id": "lion",
     "at": [
      -7,
      3
     ],
     "action": "run",
     "face_to": "giant",
     "to": [
      -1,
      -3
     ]
    },
    {
     "id": "giant",
     "at": "back",
     "action": "roar",
     "face_to": "camera"
    },
    {
     "id": "nolan",
     "at": [
      4,
      8
     ],
     "action": "point",
     "face_to": "giant"
    }
   ],
   "camera": {
    "shot": "wide",
    "move": "glide",
    "angle": 10,
    "on": "giant"
   },
   "fx": [
    {
     "type": "lightning",
     "at": "lion",
     "t": 0,
     "color": "#9fe8ff"
    }
   ],
   "why": "size contrast",
   "crowd": "scared"
  },
  {
   "say": "It lasted two seconds.",
   "place": "arena",
   "mood": "red",
   "actors": [
    {
     "id": "lion",
     "at": [
      -1,
      0
     ],
     "action": "fall",
     "face_to": "camera"
    },
    {
     "id": "nolan",
     "at": [
      3,
      3
     ],
     "action": "shock",
     "face_to": "lion"
    }
   ],
   "camera": {
    "shot": "player",
    "move": "push",
    "angle": -10,
    "on": [
     "lion",
     "nolan"
    ]
   },
   "fx": [
    {
     "type": "smoke",
     "at": "lion",
     "t": 0,
     "color": "#8a8690"
    }
   ],
   "why": "comic deflation",
   "sticker": {
    "text": "2 SECONDS",
    "t": "@two",
    "dur": 1.2,
    "y": 0.17,
    "color": "red"
   },
   "crowd": "shock"
  },
  {
   "say": "The giant raised its sword over the crowd.",
   "place": "arena",
   "mood": "red",
   "actors": [
    {
     "id": "giant",
     "at": "back",
     "action": "attack",
     "face_to": "camera"
    }
   ],
   "camera": {
    "shot": "low",
    "move": "orbit",
    "angle": 0,
    "on": "giant"
   },
   "fx": [
    {
     "type": "lightning",
     "at": "sky",
     "t": 0,
     "color": "#1fe0b8"
    }
   ],
   "why": "threat",
   "crowd": "scared",
   "transition": "cut"
  },
  {
   "say": "And in my pocket, something cracked.",
   "place": "arena",
   "mood": "red",
   "actors": [
    {
     "id": "leo",
     "at": [
      0,
      2
     ],
     "action": "hold",
     "face_to": "camera",
     "expression": "shock"
    }
   ],
   "camera": {
    "shot": "close",
    "move": "push",
    "angle": -10
   },
   "fx": [
    {
     "type": "aura",
     "at": "leo",
     "t": "@cracked",
     "color": "#5dffa0"
    },
    {
     "type": "flash",
     "at": "center",
     "t": "@cracked",
     "color": "#5dffa0",
     "power": 0.8
    }
   ],
   "why": "stillness then the crack",
   "crowd": "off",
   "highlight": [
    "cracked"
   ]
  },
  {
   "say": "The ground began to shake.",
   "place": "castle",
   "mood": "red",
   "actors": [
    {
     "id": "mia",
     "at": [
      -3,
      2
     ],
     "action": "scared",
     "face_to": "camera"
    },
    {
     "id": "student",
     "at": [
      3,
      1
     ],
     "action": "shock",
     "face_to": "camera"
    }
   ],
   "camera": {
    "shot": "player",
    "move": "push",
    "angle": 12,
    "on": [
     "mia",
     "student"
    ]
   },
   "fx": [
    {
     "type": "cracks",
     "at": "center",
     "t": 0,
     "color": "#5dffa0"
    },
    {
     "type": "shake",
     "at": "center",
     "t": 0,
     "power": 1,
     "hold": true
    }
   ],
   "why": "back to the first place, changed",
   "crowd": "scared",
   "transition": "whip"
  },
  {
   "say": "The whole town started to rise.",
   "place": "castle",
   "mood": "red",
   "actors": [
    {
     "id": "leo",
     "at": [
      0,
      6
     ],
     "action": "shock",
     "face_to": "away"
    }
   ],
   "camera": {
    "shot": "drone",
    "move": "rise",
    "angle": 0,
    "on": "center"
   },
   "fx": [
    {
     "type": "shake",
     "at": "center",
     "t": 0,
     "power": 0.7,
     "hold": true
    },
    {
     "type": "smoke",
     "at": "back",
     "t": 0,
     "color": "#a89a90",
     "size": 3
    }
   ],
   "why": "scale",
   "crowd": "run"
  },
  {
   "say": "Professor Kael went pale.",
   "place": "castle",
   "mood": "red",
   "actors": [
    {
     "id": "kael",
     "at": [
      0,
      2
     ],
     "action": "shock",
     "face_to": "camera",
     "expression": "scared"
    }
   ],
   "camera": {
    "shot": "medium",
    "move": "crash",
    "angle": -14
   },
   "fx": [],
   "why": "reaction first, thing later",
   "crowd": "run",
   "sticker": {
    "text": "!",
    "dur": 0.8,
    "x": 0.74,
    "y": 0.2,
    "color": "red"
   }
  },
  {
   "say": "\"Leo. That was never an egg.",
   "place": "castle",
   "mood": "red",
   "actors": [
    {
     "id": "kael",
     "at": [
      1.6,
      0
     ],
     "action": "talk",
     "face_to": "leo",
     "expression": "scared"
    },
    {
     "id": "leo",
     "at": [
      -1.8,
      2.6
     ],
     "action": "hold",
     "face_to": "kael"
    }
   ],
   "camera": {
    "over": "leo",
    "on": "kael",
    "side": "left"
   },
   "fx": [],
   "why": "over the shoulder",
   "crowd": "off"
  },
  {
   "say": "It was a key.\"",
   "place": "castle",
   "mood": "red",
   "actors": [
    {
     "id": "leo",
     "at": [
      0,
      2
     ],
     "action": "raise",
     "face_to": "camera",
     "expression": "shock"
    }
   ],
   "camera": {
    "shot": "hero",
    "move": "push",
    "angle": 12
   },
   "fx": [
    {
     "type": "pillar",
     "at": "leo",
     "t": "@key",
     "color": "#5dffa0"
    },
    {
     "type": "runes",
     "at": "leo",
     "t": 0,
     "color": "#5dffa0",
     "size": 8
    }
   ],
   "why": "the twist, part one",
   "crowd": "off",
   "hud": {
    "title": "Item identified",
    "lines": [
     "The key"
    ],
    "color": "green",
    "t": "@key"
   },
   "transition": "cut",
   "highlight": [
    "key"
   ]
  },
  {
   "say": "Two red eyes opened behind the castle.",
   "place": "castle",
   "mood": "red",
   "actors": [
    {
     "id": "dragon",
     "at": [
      0,
      -84
     ],
     "action": "rise",
     "face_to": "camera",
     "scale": 4.1
    },
    {
     "id": "leo",
     "at": [
      0,
      30
     ],
     "action": "shock",
     "face_to": "away"
    }
   ],
   "camera": {
    "pos": [
     2,
     5.5,
     50
    ],
    "pos_to": [
     1,
     5.5,
     46
    ],
    "look": [
     0,
     24,
     -46
    ],
    "look_to": [
     0,
     34,
     -46
    ],
    "fov": 62
   },
   "fx": [
    {
     "type": "shake",
     "at": "center",
     "t": 0,
     "power": 0.8,
     "hold": true
    }
   ],
   "why": "enormous thing behind a known place",
   "crowd": "scared"
  },
  {
   "say": "This town was never built on a hill.",
   "place": "world",
   "mood": null,
   "actors": [],
   "camera": {
    "shot": "wide",
    "move": "push",
    "angle": 0,
    "on": [
     0,
     5,
     -14
    ]
   },
   "fx": [],
   "why": "pull out: question the whole map",
   "transition": "zoom"
  },
  {
   "say": "It was built on her back.",
   "place": "castle",
   "mood": "red",
   "actors": [
    {
     "id": "dragon",
     "at": [
      0,
      -13
     ],
     "action": "roar",
     "face_to": "camera",
     "scale": 1.8
    },
    {
     "id": "leo",
     "at": [
      0,
      9
     ],
     "action": "idle",
     "face_to": "away"
    }
   ],
   "camera": {
    "shot": "wide",
    "move": "push",
    "angle": -8,
    "on": "dragon"
   },
   "fx": [
    {
     "type": "fire",
     "at": [
      -9,
      -4
     ],
     "t": 0,
     "color": "#ff7a1e",
     "size": 3
    },
    {
     "type": "fire",
     "at": [
      9,
      -4
     ],
     "t": 0,
     "color": "#ff7a1e",
     "size": 3
    }
   ],
   "why": "the full reveal",
   "crowd": "bow",
   "transition": "flash",
   "sound": {
    "name": "roar",
    "t": 0.2,
    "volume": 0.7
   },
   "highlight": [
    "back"
   ]
  },
  {
   "say": "And she only listens to me.",
   "place": "castle",
   "mood": "sunset",
   "actors": [
    {
     "id": "leo",
     "at": [
      1.5,
      5
     ],
     "action": "cross",
     "face_to": "camera",
     "expression": "determined"
    },
    {
     "id": "dragon",
     "at": [
      -5,
      -20
     ],
     "action": "bow",
     "face_to": 10,
     "scale": 1.0
    }
   ],
   "camera": {
    "shot": "full",
    "move": "push",
    "angle": 6,
    "on": "leo"
   },
   "fx": [
    {
     "type": "aura",
     "at": "leo",
     "t": 0,
     "color": "#5dffa0"
    }
   ],
   "why": "hero pose, number flips the joke",
   "crowd": "bow",
   "hud": {
    "title": "Leo",
    "lines": [
     {
      "t": "Beast level: {0>99999}",
      "c": "green"
     }
    ],
    "color": "green",
    "t": 0.2
   }
  }
 ]
}
````
