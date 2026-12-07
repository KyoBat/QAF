"""Remplace, dans un fichier de leçon, les marqueurs par le texte arabe exact du corpus.

  ⟦H bukhari 5066|من استطاع|وجاء⟧   passage du hadith, du premier mot au dernier (inclus)
  ⟦H muslim 1400|…|…⟧               Muslim : numérotation de ‘Abd al-Bāqī
  ⟦H abudawud 2083|فنكاحها باطل|=⟧  seulement les mots repères
  ⟦H malik 17,7|السنة التي|درهم⟧     Muwaṭṭa' : référence livre,numéro de ara-malik
  ⟦E 30:21|And of His|mercy⟧         passage de la traduction Saheeh International
  ⟦Q 30:21⟧                         verset entier (quran-simple, sans basmala)
  ⟦Q 30:21|ومن آياته|ورحمة⟧          passage d'un verset ; ⟦Q 4:22-23⟧ plusieurs versets

Les mots repères se comparent sans voyelles (normalisation de common.norm).
« صلى الله عليه وسلم » est rendu par ﷺ. Un marqueur introuvable arrête tout.
Usage : python3 fill.py <fichier> [--dry]
"""
import json
import os
import re
import sys
import urllib.request

from common import CORPUS, load, muslim_numbers

DIAC = re.compile('[ً-ٰٟـۖ-ۭ]')
MAP = {'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ى': 'ي', 'ة': 'ه'}
DROP = set('ؤئء')
_books = {}


def letters(s):
    """Lettres normalisées et, pour chacune, sa position dans s."""
    out, pos = [], []
    for i, c in enumerate(s):
        if DIAC.match(c) or c in DROP:
            continue
        c = MAP.get(c, c)
        if 'ء' <= c <= 'ي':
            out.append(c)
            pos.append(i)
    return ''.join(out), pos


def clean(t):
    t = t.replace('‏', '').replace('"', '').replace('{', '').replace('}', '').replace('صلى الله عليه وسلم', 'ﷺ')
    return re.sub(r'\s+', ' ', t).strip(' .‏،')


def excerpt(text, a, b):
    L, pos = letters(text)
    la, lb = letters(a)[0], letters(b)[0] if b else ''
    i = L.find(la)
    if i < 0:
        return None
    if b == '=':
        j = i + len(la) - 1
    elif not lb:
        j = len(L) - 1
    else:
        k = L.find(lb, i + len(la))
        if k < 0:
            return None
        j = k + len(lb) - 1
    end = pos[j] + 1
    while end < len(text) and (DIAC.match(text[end]) or text[end] in DROP):
        end += 1
    return clean(text[pos[i]:end])


def hadiths(book, num):
    if book == 'malik':  # référence « livre,numéro » de ara-malik, ex. 17,7
        return [h['text'] for h in load('ara-malik')
                if f"{h['reference']['book']},{h['reference']['hadith']}" == num]
    if book not in _books:
        hs = load('ara-' + book)
        mn = muslim_numbers() if book == 'muslim' else None
        idx = {}
        for h in hs:
            n = mn.get(h['hadithnumber']) if mn else h['hadithnumber']
            try:
                n = int(float(str(n).rstrip('abcdefgh')))
            except (TypeError, ValueError):
                continue
            idx.setdefault(n, []).append(h['text'])
        _books[book] = idx
    return _books[book].get(num, [])


def ayah(s, a, ed='quran-simple'):
    d = os.path.join(CORPUS, 'ayahs')
    os.makedirs(d, exist_ok=True)
    p = os.path.join(d, f'{s}_{a}.json')
    if not os.path.exists(p):
        urllib.request.urlretrieve(
            f'https://api.alquran.cloud/v1/ayah/{s}:{a}/editions/quran-simple,fr.hamidullah,en.sahih', p)
    t = [e for e in json.load(open(p))['data'] if e['edition']['identifier'] == ed][0]['text']
    if a == 1 and s not in (1, 9) and t.startswith('بِسْمِ'):
        t = t.split(' ', 4)[4]
    return t


def resolve(m):
    kind, rest = m.group(1), m.group(2)
    parts = rest.split('|')
    head = parts[0].strip()
    a = parts[1].strip() if len(parts) > 1 else ''
    b = parts[2].strip() if len(parts) > 2 else ''
    if kind == 'E':
        s, v = head.split(':')
        v1, _, v2 = v.partition('-')
        text = ' '.join(ayah(int(s), x, 'en.sahih') for x in range(int(v1), int(v2 or v1) + 1))
        if not a:
            return text
        i = text.find(a)
        j = text.find(b, i + len(a)) if b and b != '=' else -1
        if i < 0 or (b and b != '=' and j < 0):
            raise SystemExit(f'INTROUVABLE : {m.group(0)}')
        return text[i:(j + len(b)) if j >= 0 else (i + len(a) if b == '=' else len(text))]
    if kind == 'Q':
        s, v = head.split(':')
        v1, _, v2 = v.partition('-')
        text = ' '.join(ayah(int(s), x) for x in range(int(v1), int(v2 or v1) + 1))
        if not a:
            return text
        r = excerpt(text, a, b)
    else:
        book, num = head.split()
        r = None
        for t in hadiths(book, num if book == 'malik' else int(num)):
            r = excerpt(t, a, b)
            if r:
                break
    if not r:
        raise SystemExit(f'INTROUVABLE : {m.group(0)}')
    return r


MARK = re.compile(r'⟦([HQE]) ([^⟧]+)⟧')
if __name__ == '__main__':
    path = sys.argv[1]
    src = open(path, encoding='utf-8').read()
    out = MARK.sub(resolve, src)
    if '--dry' in sys.argv:
        print(out)
    else:
        open(path, 'w', encoding='utf-8').write(out)
        print(f'{path} : {len(MARK.findall(src))} marqueurs remplacés')
