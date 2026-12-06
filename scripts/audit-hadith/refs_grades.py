"""Relève les références d'Abū Dāwūd, at-Tirmidhī, an-Nasā'ī et Ibn Mājah
d'un dossier de leçons et donne leurs degrés (al-Albānī, al-Arna'ūṭ,
Zubayr ‘Alī Zay, Abū Ghudda…). Un seul « Daif » suffit : chaîne discutée.

Usage : python3 refs_grades.py <dossier lessons> [--tout]
Attention : at-Tirmidhī a des sous-numéros dans ce corpus (3604.02…) ;
un numéro du bloc 3604 doit être vérifié à la main.
"""
import re
import sys

from common import lesson_files, load

ALIASES = [
    ('abudawud', r'Ab[uūīi]\s*D[aā]w[uū]d|أبي داود|أبو داود|ابي داود|ابو داود'),
    ('tirmidhi', r'(?:(?:at|At|al)-?\s*)?Tirmidh[iī]|الترمذي'),
    ('nasai', r"(?:an-|An-)?Nas[aā][’'‘]?[iī]|النسائي"),
    ('ibnmajah', r'Ibn\s*M[aā]j[ae]h|ابن ماجه|ابن ماجة'),
]
NUM = r'[^0-9\n]{0,8}?(\d{2,5})'
WEAK = re.compile(r'da.?if|weak|munkar|mawdu|maudu|fabricat|shadh', re.I)

grades = {k: {h['hadithnumber']: h.get('grades') or [] for h in load('ara-' + k)} for k, _ in ALIASES}
found = {}
for les, lang, f in lesson_files(sys.argv[1]):
    txt = open(f, encoding='utf-8').read()
    for k, a in ALIASES:
        for m in re.finditer('(?:' + a + ')' + NUM, txt):
            found.setdefault((les, k, int(m.group(1))), set()).add(lang)
for (les, k, n), langs in sorted(found.items()):
    g = grades[k].get(n)
    if g is None:
        flag, gs = 'HORS CORPUS', ''
    else:
        gs = '; '.join(f"{x['name'].split()[-1]}: {x['grade']}" for x in g)
        flag = 'DISCUTÉ' if any(WEAK.search(x['grade']) for x in g) else ('sans degré' if not g else 'ok')
    if flag != 'ok' or '--tout' in sys.argv:
        print(f"{les:28} {k:9} {n:5} [{','.join(sorted(langs))}] {flag:11} {gs}")
