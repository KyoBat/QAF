"""Vérifie que les numéros de hadith cités correspondent aux textes arabes cités.

Pour chaque section (invocation, ou partie avant / après les invocations) de la
version arabe de chaque leçon :
- ERREUR : un texte arabe cité (5 mots au moins ; espaces ignorés) est trouvé dans le corpus,
  mais dans aucun des numéros que la section cite, tous recueils confondus ;
- À VOIR : un numéro cité ne contient aucun des textes arabes de la section
  (souvent légitime : autre version du même hadith, référence d'appui).

Recueils : al-Bukhārī, Muslim (numérotation de ‘Abd al-Bāqī), Abū Dāwūd,
at-Tirmidhī, an-Nasā’ī, Ibn Mājah. Coran exclu (﴿ ﴾).

Usage : python3 check_numbers.py <dossier lessons> [préfixes de leçons] [--tout]
"""
import collections
import os
import re
import sys

from align_refs import refs_of_line, sections, strip
from common import load, muslim_numbers, norm

BOOKS = ['bukhari', 'muslim', 'abudawud', 'tirmidhi', 'nasai', 'ibnmajah']
NAMES = {'bukhari': 'al-Bukhārī', 'muslim': 'Muslim', 'abudawud': 'Abū Dāwūd',
         'tirmidhi': 'at-Tirmidhī', 'nasai': 'an-Nasā’ī', 'ibnmajah': 'Ibn Mājah'}
QUOTE = re.compile(r'«\s*([^»«]*[ء-ي][^»«]*?)\s*»')

# corpus : (livre, numéro entier) -> texte normalisé (sous-numéros fusionnés)
mnum = muslim_numbers()
TEXT = collections.defaultdict(str)
for b in BOOKS:
    for h in load('ara-' + b):
        n = mnum.get(h['hadithnumber']) if b == 'muslim' else h['hadithnumber']
        try:
            n = int(float(str(n).rstrip('abcdefgh')))
        except (TypeError, ValueError):
            continue
        TEXT[(b, n)] += '|' + norm(h['text']).replace(' ', '')


def segments(raw):
    """Segments d'au moins 4 mots, pour tolérer les coupures (…) et la ponctuation."""
    segs = [norm(x) for x in re.split(r'[،,؛.:•…*\n؟()\[\]]', raw)]
    return [s for s in segs if len(s.split()) >= 4]


# Variantes signalées par le recueil à part du texte principal (vérifiées à la main)
KNOWN = {
    # Muslim 592 : « وفي رواية ابن نمير: يا ذا الجلال والإكرام »
    ('muslim', 592): ['اللهم انت السلام ومنك السلام تباركت يا ذا الجلال والاكرام'],
}
for k, texts in KNOWN.items():
    for t in texts:
        TEXT[k] += '|' + norm(t).replace(' ', '')


# Muwaṭṭa' : numérotation (livre, hadith) ; on vérifie seulement que le texte s'y trouve
MUW = '|'.join(norm(h['text']).replace(' ', '') for h in load('ara-malik'))
CITES_MUW = re.compile(r"Muwa[ṭt]+a|الموطأ")


def where(seg):
    seg = seg.replace(' ', '')
    return {k for k, t in TEXT.items() if seg in t}


def check(path, show_all):
    txt = open(path, encoding='utf-8').read()
    errors, notes = [], []
    for key, body in sections(txt):
        refs = set()
        for line in strip(body).split('\n'):
            for r in refs_of_line(line):
                b, _, n = r.partition(' ')
                if b in BOOKS:
                    for x in re.split(r'[-,]', n):
                        if x.isdigit():
                            refs.add((b, int(x)))
        if not refs:
            continue
        matched = set()
        for m in QUOTE.finditer(body):
            raw = m.group(1)
            segs = sorted(segments(raw), key=lambda x: -len(x.split()))
            for seg in segs:
                hits = where(seg)
                if not hits:
                    continue
                matched |= hits & refs
                if not (hits & refs) and CITES_MUW.search(body) and seg.replace(' ', '') in MUW:
                    break  # texte du Muwaṭṭa', cité comme tel dans la section
                if not (hits & refs) and len(seg.split()) >= 5:
                    found = ', '.join(f"{NAMES[b]} {n}" for b, n in sorted(hits)[:5])
                    cited = ', '.join(f"{NAMES[b]} {n}" for b, n in sorted(refs))
                    errors.append(f"   [{key}] « {raw[:60]}… » se trouve dans {found} ; la section cite {cited}")
                break  # le segment le plus long trouvé suffit
        for r in sorted(refs - matched):
            notes.append(f"   [{key}] {NAMES[r[0]]} {r[1]} : aucun texte arabe de la section ne s’y trouve")
    return list(dict.fromkeys(errors)), notes


def main():
    root = sys.argv[1]
    only = [a for a in sys.argv[2:] if not a.startswith('--')]
    show_all = '--tout' in sys.argv
    for les in sorted(os.listdir(root)):
        if not os.path.isdir(os.path.join(root, les)) or (only and not any(les.startswith(o) for o in only)):
            continue
        errors, notes = check(os.path.join(root, les, 'ar.ts'), show_all)
        print(f"== {les} : {len(errors)} erreur(s), {len(notes)} à voir")
        for e in errors:
            print('ERREUR' + e)
        if show_all:
            for n in notes:
                print('à voir' + n)


if __name__ == '__main__':
    main()
