"""Apparie les sections (##, ###, ####) des trois langues ; signale les sections
présentes dans une seule langue et les écarts de blocs (tableau, liste, citation ;
paragraphes entre fr et en). Usage : python3 align_blocks.py <lessons> [préfixes] [--court]"""
import difflib, os, re, sys
root = sys.argv[1]
args = [a for a in sys.argv[2:] if not a.startswith('--')]
# Ligne de traduction en italique sous un texte arabe : absente de la version arabe.
TR = re.compile(r'^>\s*\*[«“"]')
FMT = re.compile(r'^#### (?:Texte|Traduction|Arabic|English Translation|Translation|النص العربي|French)', re.I)
def parts(s):
    s = s.split('export const content = `', 1)[-1]
    hs = [h for h in re.finditer(r'^#{2,4} .*$', s, re.M) if not FMT.match(h.group(0))]
    out = []
    for i, h in enumerate(hs):
        body = s[h.end():hs[i + 1].start() if i + 1 < len(hs) else len(s)]
        L = [l for l in body.split('\n') if l.strip() and l.strip() != '---' and not re.match(r'^\|[-| :]+\|$', l.strip())]
        inv = bool(re.match(r'^#{2,3} (?:🤲|🔷|🙏)', h.group(0)))
        c = dict(tab=sum(l.startswith('|') for l in L), lst=sum(bool(re.match(r'^\s*(?:[-*]|\d+\.)\s', l)) for l in L),
                 q=sum(l.startswith('>') and len(l.strip()) > 2 and not (inv and ('📖' in l or '🔢' in l)) and not TR.match(l) for l in L),
                 p=0 if inv else sum(not re.match(r'^\s*(?:[-*>|]|\d+\.)', l) for l in L))
        em = re.match(r'^#+ ([^A-Za-z؀-ۿÀ-ɏ«“"(]*)', h.group(0)).group(1).strip()
        out.append(((len(h.group(0).split(' ')[0]), {'📿': '📖'}.get(em, em)), h.group(0)[:64], c))
    return out
for les in sorted(os.listdir(root)):
    if not os.path.isdir(f"{root}/{les}") or (args and not any(les.startswith(o) for o in args)): continue
    P = {l: parts(open(f"{root}/{les}/{l}.ts", encoding='utf-8').read()) for l in ('fr', 'en', 'ar')}
    issues, maps = [], {}
    for b in ('en', 'ar'):
        sm = difflib.SequenceMatcher(a=[x[0] for x in P['fr']], b=[x[0] for x in P[b]], autojunk=False)
        m = {}
        for op, i1, i2, j1, j2 in sm.get_opcodes():
            if op == 'equal':
                m.update({i1 + k: j1 + k for k in range(i2 - i1)})
            else:
                issues += [f"  seul fr (vs {b}) : {x[1]}" for x in P['fr'][i1:i2]]
                issues += [f"  seul {b}          : {x[1]}" for x in P[b][j1:j2]]
        maps[b] = m
    noP = lambda c: {k: v for k, v in c.items() if k != 'p'}
    f = lambda c: '—' if c is None else ','.join(f"{k}{v}" for k, v in c.items() if v)
    for i, x in enumerate(P['fr']):
        ce = P['en'][maps['en'][i]][2] if i in maps['en'] else None
        ca = P['ar'][maps['ar'][i]][2] if i in maps['ar'] else None
        if (ce is not None and ce != x[2]) or (ca is not None and noP(ca) != noP(x[2])):
            issues.append(f"  écart blocs : {x[1][:50]:50} fr:{f(x[2])} | en:{f(ce)} | ar:{f(ca)}")
    print(f"== {les} : {len(issues)} écarts")
    if '--court' not in sys.argv:
        for i in issues: print(i)
