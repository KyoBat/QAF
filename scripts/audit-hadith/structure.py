"""Structure d'un cours : sections (invocations ou titres ##) de chaque
leçon dans les trois langues, avec les références de leurs tableaux.

Usage : python3 structure.py <dossier lessons> [--sections]
Par défaut, seules les sections 🤲 / 🙏 / 🔷 (invocations) sont comptées ;
--sections compte tous les titres ## (cours qui ne sont pas des invocations).
"""
import os
import re
import sys

from common import lesson_files

PAT = r'^## [^\n]*' if '--sections' in sys.argv else r'^(?:##|###) (?:🤲|🙏|🔷)[^\n]*'
HEAD = re.compile(PAT, re.M)
REF = re.compile(r'^\|\s*\*\*([^*|]+)\*\*\s*\|\s*([0-9][0-9/ ,،]*)\s*\|', re.M)
by_lesson = {}
for les, lang, f in lesson_files(sys.argv[1]):
    s = open(f, encoding='utf-8').read()
    hs = list(HEAD.finditer(s))
    items = []
    for i, h in enumerate(hs):
        end = hs[i + 1].start() if i + 1 < len(hs) else len(s)
        refs = [f"{m.group(1).strip()[:14]} {m.group(2).strip()}" for m in REF.finditer(s, h.end(), end)]
        items.append(f"{h.group(0)[:60]} [{'; '.join(refs[:3])}]")
    by_lesson.setdefault(les, {})[lang] = items
for les, langs in by_lesson.items():
    counts = '  '.join(f"{l}:{len(v)}" for l, v in langs.items())
    print(f"{les:30} {counts}")
    if '--detail' in sys.argv:
        for l, v in langs.items():
            print('  ', l)
            for it in v:
                print('     ', it)
