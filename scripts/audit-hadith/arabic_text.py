"""Cherche chaque texte arabe cité entre « » ou ﴿ ﴾ dans les recueils et
le Coran. Affiche les segments introuvables : citation reformulée,
résumée ou hors corpus (à vérifier à la main).

Usage : python3 arabic_text.py <dossier lessons>
Faux positifs connus : graphies (السموات / السماوات), « و{قل » entre
accolades dans le corpus, notes entre parenthèses, paroles de savants.
"""
import re
import sys

from common import BOOKS, lesson_files, load, norm, quran_surahs

corpus = [norm(h['text']) for b in BOOKS for h in load('ara-' + b)]
corpus += [norm(' '.join(a['text'] for a in s['ayahs'])) for s in quran_surahs()]
BIG = ' | '.join(corpus)
QUOTE = re.compile(r'[«﴿]\s*([^»﴾﴿«]*[ء-ي][^»﴾﴿«]{6,}?)\s*[»﴾]')
seen = set()
for les, lang, f in lesson_files(sys.argv[1]):
    for m in QUOTE.finditer(open(f, encoding='utf-8').read()):
        raw = m.group(1)
        if ('؟' in raw and 'ﷺ' not in raw) or re.search('[A-Za-z]', raw):
            continue
        t = norm(raw)
        if len(t.split()) < 3 or (les, t) in seen or t in BIG:
            continue
        seen.add((les, t))
        segs = [x for x in re.split(r'[،,؛.:•…*\n؟]', raw) if len(norm(x).split()) >= 3]
        miss = [norm(x) for x in segs if norm(x) not in BIG] if segs else [t]
        if miss:
            print(f"{les} {lang}: {raw.strip()[:90]}\n      ABSENT : {' / '.join(x[:60] for x in miss)}")
