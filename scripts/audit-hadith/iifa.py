"""Résolutions de l'Académie internationale du fiqh islamique (OCI, Djeddah),
lues sur iifa-aifi.org.

Usage :
  python3 iifa.py index                 # construit .corpus/iifa-index.json (une fois)
  python3 iifa.py cherche "التأمين"     # numéros et titres qui contiennent le mot
  python3 iifa.py lit 9                 # texte de la résolution n° 9 (ex. « 9 (9/2) »)
  python3 iifa.py lit 9 "التأمين التجاري"   # seulement les phrases qui contiennent le texte

Règle (Fiqh des Transactions, décembre 2026) : un verdict contemporain n'est
gardé que s'il reprend une résolution dont le numéro et le texte ont été lus ici.
"""
import html
import json
import os
import re
import sys
import urllib.request

BASE = 'https://iifa-aifi.org/ar/'
LIST = BASE + '%d8%a7%d9%84%d9%82%d8%b1%d8%a7%d8%b1%d8%a7%d8%aa'
INDEX = os.path.join(os.path.dirname(os.path.abspath(__file__)), '.corpus', 'iifa-index.json')
CACHE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '.corpus', 'iifa')


def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=40) as r:
        return r.read().decode('utf-8', 'replace')


def text(page):
    page = re.sub(r'<script.*?</script>|<style.*?</style>', '', page, flags=re.S)
    page = html.unescape(re.sub(r'<[^>]+>', ' ', page))
    return re.sub(r'\s+', ' ', page)


def build():
    """Toutes les résolutions (catégorie 164 du site), texte compris, via l'API WordPress."""
    found = {}
    os.makedirs(CACHE, exist_ok=True)
    page = 1
    while True:
        url = f'{BASE}wp-json/wp/v2/posts?categories=164&per_page=100&page={page}&_fields=id,title,content'
        try:
            posts = json.loads(get(url))
        except Exception as e:  # fin de la pagination (400)
            break
        if not posts:
            break
        for p in posts:
            body = text(p['content']['rendered'])
            title = text(p['title']['rendered']).strip()
            m = re.search(r'قرار\s*رقم\s*:?\s*(\d+)\s*(\(\s*[\d\s/]+\))?', body) or re.search(r'رقم\s*:?\s*(\d+)', title)
            if not m:
                print('sans numéro :', p['id'], title)
                continue
            num = m.group(1)
            ref = (num + ' ' + re.sub(r'\s', '', m.group(2))) if m.lastindex and m.lastindex > 1 and m.group(2) else num
            found[num] = {'id': str(p['id']), 'ref': ref, 'title': title}
            open(os.path.join(CACHE, str(p['id']) + '.txt'), 'w', encoding='utf-8').write(body)
        print('page', page, len(found))
        page += 1
    json.dump(found, open(INDEX, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)


def strip(s):
    return re.sub(r'[\u064B-\u0652\u0640]', '', s)


def load():
    return json.load(open(INDEX, encoding='utf-8'))


def read(num):
    entry = load()[str(num)]
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, entry['id'] + '.txt')
    return entry, open(path, encoding='utf-8').read()


if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'index':
        build()
    elif cmd == 'cherche':
        for k, v in sorted(load().items(), key=lambda kv: int(kv[0])):
            if strip(sys.argv[2]) in strip(v['title']):
                print(f"{v['ref']:>14}  {v['title']}  ({BASE}{v['id']}.html)")
    elif cmd == 'lit':
        entry, t = read(sys.argv[2])
        print(entry['ref'], entry['title'], f"({BASE}{entry['id']}.html)")
        if len(sys.argv) > 3:
            for s in re.split(r'(?<=[.:؛])\s', t):
                if strip(sys.argv[3]) in strip(s):
                    print('  •', s.strip())
        else:
            print(t)
