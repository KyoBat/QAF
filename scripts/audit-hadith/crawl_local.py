"""Parcourt toutes les pages prérendues d'une version construite en local et relève les anomalies
d'affichage (code HTTP, langue et sens d'écriture, Markdown non rendu, « undefined », caractère
abîmé…), les liens internes cassés et les leçons nettement plus courtes dans une langue.

Usage (à la racine du dépôt) :
  npx next build && npx next start -p 3917 &
  python3 scripts/audit-hadith/crawl_local.py http://localhost:3917 .
Les favicon, robots.txt et sitemap.xml sont ignorés (ce ne sont pas des pages).
"""
import html, json, os, re, sys, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
from collections import defaultdict

BASE = sys.argv[1].rstrip('/')
_m = json.load(open(os.path.join(sys.argv[2], '.next', 'prerender-manifest.json')))
urls = sorted(k for k in _m['routes'] if k[1:3] in ('fr', 'ar', 'en'))
known = set(urls)

def get(u):
    try:
        with urllib.request.urlopen(BASE + u, timeout=60) as r:
            return r.status, r.read().decode('utf-8', 'replace')
    except urllib.error.HTTPError as e:
        return e.code, ''
    except Exception as e:
        return -1, str(e)

def visible(h):
    h = re.sub(r'<script\b.*?</script>|<style\b.*?</style>|<noscript\b.*?</noscript>', ' ', h, flags=re.S)
    h = re.sub(r'<br\s*/?>|</(p|div|li|h\d|tr|td|th|pre|blockquote)>', '\n', h)
    t = html.unescape(re.sub(r'<[^>]+>', ' ', h))
    return re.sub(r'[ \t]+', ' ', t)

BAD = [
    ('undefined', re.compile(r'\bundefined\b')), ('[object Object]', re.compile(r'\[object Object\]')),
    ('NaN', re.compile(r'\bNaN\b')), ('caractère �', re.compile('�')),
    ('markdown **', re.compile(r'\*\*\S')), ('titre markdown', re.compile(r'(^|\n)\s*#{2,4} \S')),
    ('tableau markdown', re.compile(r'\|\s*-{3,}')), ('gabarit ${', re.compile(r'\$\{')),
    ('balise claude', re.compile(r'<\?claude')), ('TODO', re.compile(r'\bTODO\b|\bFIXME\b')),
]

def check(u):
    st, h = get(u)
    out = []
    if st != 200:
        return u, [f'HTTP {st}'], set(), 0
    lang = u.split('/')[1] if u.count('/') >= 1 and u.split('/')[1] in ('fr', 'ar', 'en') else None
    m = re.search(r'<html[^>]*\blang="([^"]+)"', h)
    if lang and (not m or m.group(1) != lang):
        out.append(f'lang={m.group(1) if m else "absent"} (attendu {lang})')
    if lang == 'ar' and not re.search(r'<html[^>]*\bdir="rtl"', h):
        out.append('dir=rtl absent')
    t = re.search(r'<title>(.*?)</title>', h, re.S)
    if not t or not t.group(1).strip():
        out.append('titre vide')
    txt = visible(h)
    for nom, rx in BAD:
        mm = rx.search(txt)
        if mm:
            out.append(f'{nom} : «{txt[max(0, mm.start()-50):mm.end()+50].strip()}»'.replace('\n', ' '))
    if '/lessons/' in u and not re.search(r'<h1\b', h):
        out.append('pas de h1')
    links = set(re.findall(r'href="(/(?:fr|ar|en)(?:/[^"#?]*)?)"', h))
    return u, out, links, len(txt)

with ThreadPoolExecutor(8) as ex:
    res = list(ex.map(check, urls))

anom = {u: o for u, o, _, _ in res if o}
taille = {u: n for u, _, _, n in res}
liens = defaultdict(set)
for u, _, ls, _ in res:
    for l in ls:
        l = l.rstrip('/') or l
        if l not in known:
            liens[l].add(u)
with ThreadPoolExecutor(8) as ex:
    st = dict(zip(liens, ex.map(lambda l: get(l)[0], liens)))
casses = {l: sorted(src)[:3] for l, s in st.items() if s != 200 for src in [liens[l]]}

# Leçons beaucoup plus courtes dans une langue que dans les autres
trios = defaultdict(dict)
for u, n in taille.items():
    if '/lessons/' in u:
        trios[u[3:]][u[1:3]] = n
courtes = []
for k, d in trios.items():
    if len(d) == 3:
        mx = max(d.values())
        for lg, n in d.items():
            if n < 0.5 * mx:
                courtes.append((k, lg, n, mx))

print(f'{len(urls)} pages, {len(anom)} avec anomalie, {len(liens)} liens internes hors liste dont {len(casses)} cassés, {len(courtes)} leçons courtes')
for u, o in sorted(anom.items()):
    print(u)
    for x in o:
        print('   ', x[:300])
print('\nLiens cassés :')
for l, s in sorted(casses.items()):
    print(f'  {l} (HTTP {st[l]}) depuis {s}')
print('\nLeçons nettement plus courtes dans une langue :')
for k, lg, n, mx in sorted(courtes):
    print(f'  {lg} {k} : {n} caractères contre {mx}')
