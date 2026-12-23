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
def mark_caption_phrases(words, maximum=4):
    """Mark phrase starts within a shot without crossing spoken lines or pauses."""
    start = 0
    for end, word in enumerate(words, start=1):
        following = words[end] if end < len(words) else None
        boundary = (
            following is None
            or word.get('line') != following.get('line')
            or following['s'] - word['e'] > .25
            or re.search(r'[,;:.!?…]["”’]*$', word['w'])
        )
        if boundary:
            length = end - start
            groups = (length + maximum - 1) // maximum
            width, remainder = divmod(length, groups)
            for group in range(groups):
                size = width + (group < remainder)
                for offset, member in enumerate(words[start:start + size]):
                    member['phrase_size'] = size
                    member['phrase_offset'] = offset
                start += size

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
        end = fr(words[b]['s']) if b < len(words) else fr(words[-1]['e'] + .35); end = max(end, t0 + 4 / FPS); ws = words[a:b]
        def sec(v):
            if isinstance(v, str) and v.startswith('@'):
                m = re.match(r'@([^+\-]+)([+\-][\d.]+)?$', v); q = next((x for x in ws if norm(x['w']) == norm(m[1])), None) or next((x for x in ws if norm(m[1]) in norm(x['w'])), None) if m else None
                if q is None: err.append(f'shot {k + 1}: the word in "{v}" is not spoken in this shot'); return 0
                return round(max(0, q['s'] - t0 + float(m[2] or 0)), 3)
            return {x: sec(y) for x, y in v.items()} if isinstance(v, dict) else [sec(y) for y in v] if isinstance(v, list) else v
        shots.append({**sec({x: y for x, y in s.items() if x not in ('say', 'why', 'highlight', 'hud', 'box')}), 'start': round(t0, 4), 'end': round(end, 4), 'text': s['say']})
        for word in ws: word['shot'] = k
        if plan.get('caption', {}).get('mode') == 'phrase':
            mark_caption_phrases(ws, 3 if plan.get('look') == 'town_cinematic' else 4)
            if plan.get('look') == 'town_cinematic' and not s.get('highlight'):
                for j, word in enumerate(ws):
                    if word['phrase_offset'] == 0:
                        phrase = ws[j:j+word['phrase_size']]
                        max(phrase, key=lambda member: len(norm(member['w'])))['hi'] = True
        for h in s.get('highlight', []):
            for x in ws:
                if norm(x['w']) == norm(h): x['hi'] = True
        t0 = end
    if err: sys.exit('plan.json has problems:\n - ' + '\n - '.join(err))
    e = plan.get('end')
    if e: shots.append({'black': True, 'start': round(t0, 4), 'end': round(t0 + (2.6 if e.get('question') else 1.7), 4), 'end_card': e}); t0 = shots[-1]['end']
    return {'title': plan.get('title', ''), 'look': plan.get('look', 'legacy'), 'fps': FPS, 'duration': round(t0, 4), 'cast': plan['cast'], 'caption': {**BASE, **plan.get('caption', {})}, 'music': plan.get('music', 'auto'), 'shots': shots, 'words': words}
