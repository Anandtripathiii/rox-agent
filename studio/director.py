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
