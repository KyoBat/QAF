"""Vérifie que chaque texte arabe cité (entre « » ou ﴿ ﴾) dans fr/en figure
aussi, normalisé, dans la version arabe de la même leçon.
Usage : python3 align_arabic.py <dossier lessons>"""
import os, re, sys
from common import norm
QUOTE = re.compile(r'[«﴿]\s*([^»﴾﴿«]*[ء-ي][^»﴾﴿«]*?)\s*[»﴾]')
root = sys.argv[1]
for les in sorted(os.listdir(root)):
    p = os.path.join(root, les)
    if not os.path.isdir(p): continue
    ar = norm(open(f"{p}/ar.ts", encoding='utf-8').read())
    miss = []
    for l in ('fr', 'en'):
        for m in QUOTE.finditer(open(f"{p}/{l}.ts", encoding='utf-8').read()):
            raw = m.group(1)
            if re.search('[A-Za-zÀ-ɏ]', raw): continue
            t = norm(raw)
            if len(t.split()) >= 2 and t not in ar:
                miss.append(f"   {l}: {raw[:90]}")
    print(f"== {les} : {'ok' if not miss else str(len(miss)) + ' textes absents de l’arabe'}")
    for x in dict.fromkeys(miss): print(x)
