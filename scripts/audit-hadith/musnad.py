#!/usr/bin/env python3
"""Contrôle des hadiths cités du Musnad d'Aḥmad (éd. ar-Risāla, Shamela n° 25794).

Pour chaque « Musnad Aḥmad N », « Aḥmad, n° N », « أحمد، رقم N »… des données
(leçons fr/ar/en, quiz, examens) :
- le jugement d'al-Arna'ūṭ et de son équipe, lu dans la note du hadith N ;
- le texte : un passage arabe cité au même endroit (5 mots au moins) doit se
  trouver dans le hadith N (sinon : « texte ? », à lire).

États : ACCEPTÉ (ṣaḥīḥ, ḥasan, y compris li-ghayrihi), RÉSERVE (jugement
partiel : « دون قوله », « إلا قوله »…), FAIBLE, ? (note non reconnue).

    python3 musnad.py              # références à revoir
    python3 musnad.py --tout       # toutes, avec la note d'al-Arna'ūṭ
    python3 musnad.py 1655 2397    # lire des hadiths du Musnad

Le Musnad est lu dans la bibliothèque Shamela locale (shamela_local.py) ;
le texte et les notes sont gardés dans .corpus/shamela-cache/25794-notes.json.gz.
"""
import glob
import gzip
import json
import os
import re
import sys

import shamela_local as S
from align_refs import strip
from common import norm

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
CACHE = os.path.join(HERE, '.corpus', 'shamela-cache', '25794-notes.json.gz')
MUSNAD = 25794
AR_DIG = str.maketrans('٠١٢٣٤٥٦٧٨٩', '0123456789')


# ---------------------------------------------------------------- le Musnad
def charge():
    """[(id interne, corps, notes)] dans l'ordre du livre."""
    ps = S.pages(MUSNAD)
    if os.path.exists(CACHE):
        with gzip.open(CACHE, 'rt', encoding='utf-8') as h:
            d = json.load(h)
        if d.get('n') == len(ps):
            return d['pages']
    corps = {}
    for line in S.run([f'dump {MUSNAD}']):
        t = line.split('\t')
        if t[0] == 'PAGE' and len(t) >= 3:
            pid = int(t[1].split('-')[1])
            body = t[2] if t[2] != 'null' else ''
            foot = t[4] if len(t) > 4 and t[4] != 'null' else ''
            corps[pid] = (body, foot)
    pages = [(i, *corps.get(i, ('', ''))) for i, _, _ in ps]
    os.makedirs(os.path.dirname(CACHE), exist_ok=True)
    with gzip.open(CACHE, 'wt', encoding='utf-8') as h:
        json.dump({'n': len(ps), 'pages': pages}, h, ensure_ascii=False)
    return pages


NOTE = re.compile(r'(?:^|\s)\(([٠-٩]{1,2})\)\s*')
NUM = re.compile(r'(?:^|(?<=[\s.)»"\]]))([٠-٩]{1,5}) - ')
MARQUE = re.compile(r'\(([٠-٩]{1,2})\)')


def notes_de(foot):
    """{k: texte} des notes d'une page ; texte avant la première note = suite de la page précédente."""
    out, suite = {}, ''
    ms = list(NOTE.finditer(foot))
    attendu = 1
    coupes = []
    for m in ms:
        k = int(m.group(1).translate(AR_DIG))
        if k == attendu:
            coupes.append((k, m))
            attendu += 1
    if coupes:
        suite = foot[:coupes[0][1].start()].strip()
    else:
        suite = foot.strip()
    for j, (k, m) in enumerate(coupes):
        fin = coupes[j + 1][1].start() if j + 1 < len(coupes) else len(foot)
        out[k] = foot[m.end():fin].strip()
    return out, suite


class Musnad:
    def __init__(self):
        pages = charge()
        lab = {i: (t, n) for i, t, n in S.pages(MUSNAD)}
        self.lab = [lab[i] for i, _, _ in pages]          # (tome, page imprimée) de chaque page
        self.notes = []
        for j, (_, body, foot) in enumerate(pages):
            nt, suite = notes_de(foot)
            if suite.startswith('='):
                # note commencée à la page d'avant
                for q in range(j - 1, -1, -1):
                    if self.notes[q]:
                        last = max(self.notes[q])
                        self.notes[q][last] += ' ' + suite.lstrip('= ')
                        break
            self.notes.append(nt)
        # flux du texte : (page, début dans le flux)
        self.flux, self.debut = '', []
        for j, (_, body, _) in enumerate(pages):
            self.debut.append(len(self.flux))
            self.flux += body + ' '
        # débuts des hadiths, en exigeant des numéros croissants
        self.pos, prec = {}, 0
        for m in NUM.finditer(self.flux):
            n = int(m.group(1).translate(AR_DIG))
            if prec < n <= prec + 30 or (prec == 0 and n < 30):
                self.pos[n] = m.start(1)
                prec = n
        self.ordre = sorted(self.pos.items(), key=lambda x: x[1])
        self.suivant = {n: (self.ordre[i + 1][1] if i + 1 < len(self.ordre) else len(self.flux))
                        for i, (n, _) in enumerate(self.ordre)}

    def page(self, off):
        import bisect
        return bisect.bisect_right(self.debut, off) - 1

    def hadith(self, n):
        """(texte, [notes du hadith]) ou (None, [])."""
        if n not in self.pos:
            return None, []
        a, b = self.pos[n], self.suivant[n]
        txt = self.flux[a:b]
        notes = []
        for m in MARQUE.finditer(txt):
            p = self.page(a + m.start())
            k = int(m.group(1).translate(AR_DIG))
            t = self.notes[p].get(k)
            if t:
                notes.append(t)
        return txt, notes

    def pages_de(self, n):
        """(tome, première page, page de la note de jugement) du hadith n."""
        a, b = self.pos[n], self.suivant[n]
        debut, fin = self.page(a), self.page(a)
        for m in MARQUE.finditer(self.flux[a:b]):
            p = self.page(a + m.start())
            if JUGE.match(self.notes[p].get(int(m.group(1).translate(AR_DIG)), '')):
                fin = p
        return self.lab[debut][0], self.lab[debut][1], self.lab[fin][1]


JUGE = re.compile(r'^(?:و?هذا )?(?:إسناده|إسناد|سنده|حديث|صحيح|حسن|قوي|ضعيف|موضوع|منكر|باطل|رجاله|أثر)(?![ء-ي])')


def jugement(notes):
    """La note qui porte le jugement : la dernière qui commence par un mot de jugement."""
    js = [t for t in notes if JUGE.match(t)]
    return js[-1] if js else (notes[-1] if notes else '')


def etat(j):
    tete = re.split(r'[.]', j, 1)[0]
    if re.search(r'\bدون\b|إلا قوله|إلا لفظ|سوى قوله|دون لفظ|دون قصة|دون زيادة', tete):
        return 'RÉSERVE'
    if re.match(r'^(?:حديث )?(?:صحيح|حسن|قوي)(?![ء-ي])|^(?:إسناده|سنده) (?:صحيح|حسن|قوي|جيد)(?![ء-ي])', tete):
        return 'ACCEPTÉ'
    if re.search(r'(?<![ء-ي])(?:ضعيف|منكر|موضوع|باطل|تالف|لا يصح|واه)(?![ء-ي])', tete):
        return 'FAIBLE'
    return '?'


# ---------------------------------------------------------------- les données
REFS = [
    # Musnad Aḥmad N, Musnad Ahmad (N), مسند أحمد (N), مسند أحمد** — رقم N
    re.compile(r'(?:Musnad\s+Ahmad|مسند\s+احمد)\**\s*(?:\((?:[^)\d]{0,60})\))?\s*[,،(]?\s*(?:—\s*)?(?:n°|no\.|رقم)?\s*([0-9٠-٩]{2,6})'),
    # Aḥmad*, n° N ; أحمد، رقم N ; أحمد** (ط الرسالة…) — رقم N
    re.compile(r'(?:Ahmad|احمد)\**\s*(?:\((?:[^)\d]{0,60})\))?\s*[,،]?\s*(?:—\s*)?(?:n°|no\.|رقم)\s*([0-9٠-٩]{2,6})'),
    # Aḥmad N, Aḥmad (N) : nombre > 300 seulement (âges, années des imams)
    re.compile(r'(?<!Musnad )(?<!مسند )(?:Ahmad|احمد)\**\s*[(,،]?\s*([0-9٠-٩]{3,6})(?!\s*(?:ans|سنة|years|H\b|هـ))'),
]
# « مسائل الإمام أحمد، رقم N », « Masā'il al-Imām Aḥmad — n° N » : un autre livre
AUTRE_LIVRE = re.compile(r"(?:مسا[ئي]ل(?: الامام)?|Masa\\?'il(?: al-Imam)?)\**\s*$")
# encadré « D'où viennent ces paroles ? » : il nomme aussi les hadiths retirés et pourquoi
ENCADRE = ('من أين هذه الأقوال', "D'ou viennent ces paroles", 'Where do these words come from')
SUITE = re.compile(r'^\s*(?:[,،;؛]|et|and|و)\s*(?:n°|no\.|رقم)?\s*([0-9٠-٩]{2,6})')


def fichiers():
    base = os.path.join(ROOT, 'src', 'lib', 'data')
    out = []
    for f in sorted(glob.glob(os.path.join(base, 'courses', '*', 'lessons', '*', '*.ts'))):
        if os.path.basename(f) in ('fr.ts', 'ar.ts', 'en.ts'):
            out.append(f)
    for d in ('quizzes', 'exams', 'mosquees'):
        out += sorted(glob.glob(os.path.join(base, d, '**', '*.ts'), recursive=True))
    return out


def references():
    """{N: [(fichier, n° de ligne, ligne, texte qui suit le numéro)]}"""
    out = {}
    for f in fichiers():
        lines = open(f, encoding='utf-8').read().split('\n')
        for i, line in enumerate(lines, 1):
            s = strip(line)
            if any(strip(e) in s for e in ENCADRE):
                continue
            vus = set()
            for rx in REFS:
                for m in rx.finditer(s):
                    n = int(m.group(1).translate(AR_DIG))
                    if rx is REFS[2] and n <= 300:
                        continue
                    if AUTRE_LIVRE.search(s[:m.start()]):
                        continue
                    nums = [n]
                    reste = s[m.end():]
                    while True:
                        k = SUITE.match(reste)
                        if not k:
                            break
                        nums.append(int(k.group(1).translate(AR_DIG)))
                        reste = reste[k.end():]
                    for x in nums:
                        if x not in vus:
                            vus.add(x)
                            out.setdefault(x, []).append((f, i, line, s[m.end():m.end() + 90]))
    return out


# tome et page cités juste après le numéro : « ج 3 ص 193 », « t. 3, p. 193 », « vol. 3, p. 193 »
TOMEPAGE = re.compile(r'(?:ج|t\.|vol\.)\s*(\d+)\s*[,،]?\s*(?:ص|p\.)\s*(\d+)')
QUOTE = re.compile(r'«\s*([^»«]*[ء-ي][^»«]*?)\s*»|\*\*([^*\n]*[ء-ي][^*\n]*)\*\*|"([^"\n]*[ء-ي][^"\n]*)"')


def segments(raw):
    segs = [norm(x) for x in re.split(r'[،,؛.:•…*\n؟()\[\]!]', raw)]
    return [s for s in segs if len(s.split()) >= 4]


def texte_cite(f, i):
    """Passages arabes cités à la ligne i et dans les 8 lignes qui précèdent (citation en exergue)."""
    lines = open(f, encoding='utf-8').read().split('\n')
    zone = lines[max(0, i - 9):i]
    out = []
    for line in zone:
        if re.match(r"\s*(?:fr|ar|en): '", line):   # quiz, examen : la ligne entière
            out += segments(line)
        for m in QUOTE.finditer(line):
            raw = next(g for g in m.groups() if g)
            out += segments(raw)
    return out


def court(f):
    return os.path.relpath(f, os.path.join(ROOT, 'src', 'lib', 'data'))


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    M = Musnad()
    if args:
        for a in args:
            txt, notes = M.hadith(int(a))
            print(f'== Aḥmad {a}')
            print(txt or 'introuvable')
            for t in notes:
                print('   note :', t[:600])
        return
    tout = '--tout' in sys.argv
    refs = references()
    bilan = {}
    for n in sorted(refs):
        txt, notes = M.hadith(n)
        if txt is None:
            e, j = 'INTROUVABLE', ''
        else:
            j = jugement(notes)
            e = etat(j)
        corps = norm(txt or '').replace(' ', '')
        textes, pages_ko = [], []
        if txt is not None:
            tome, p1, p2 = M.pages_de(n)
            for f, i, _, apres in refs[n]:
                c = TOMEPAGE.search(apres)
                if c and (c.group(1) != str(tome) or not p1 <= int(c.group(2)) <= p2):
                    pages_ko.append(f'{court(f)}:{i} cite {c.group(0)} ; le hadith est en t. {tome} p. {p1}-{p2}')
        for f, i, _, _ in refs[n]:
            segs = texte_cite(f, i)
            if not segs:
                textes.append('—')
            elif any(s.replace(' ', '') in corps for s in segs):
                textes.append('ok')
            else:
                textes.append('?')
        etat_txt = '?' if '?' in textes and 'ok' not in textes else ('ok' if 'ok' in textes else '—')
        bilan[e] = bilan.get(e, 0) + 1
        if pages_ko:
            bilan['PAGE ≠'] = bilan.get('PAGE ≠', 0) + 1
        a_voir = e != 'ACCEPTÉ' or etat_txt == '?' or pages_ko
        if a_voir or tout:
            print(f'== Aḥmad {n} : {e} ; texte cité {etat_txt}')
            print('   al-Arna\'ūṭ :', j[:400])
            if txt is not None:
                print('   pages      : t. %s p. %s-%s' % M.pages_de(n))
            for x in pages_ko:
                print('   PAGE ≠    :', x)
            for (f, i, line, _), t in zip(refs[n], textes):
                print(f'   {court(f)}:{i} [{t}] {line.strip()[:160]}')
            if etat_txt == '?' and txt:
                print('   Musnad    :', txt[:300])
    print('\nBilan :', ', '.join(f'{k} {v}' for k, v in sorted(bilan.items())),
          f'— {len(refs)} hadiths, {sum(len(v) for v in refs.values())} références')
    sys.exit(0 if set(bilan) <= {'ACCEPTÉ'} else 1)


if __name__ == '__main__':
    main()
