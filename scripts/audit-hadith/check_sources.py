#!/usr/bin/env python3
"""Vérifie les citations d'ouvrages hors corpus dans la bibliothèque Shamela locale.

1. Citations : dans chaque leçon arabe, une référence « livre، ج N ص N » (ou « ص N »,
   ou « مسند أحمد (N) ») renvoie à une page d'une édition listée dans LIVRES.md.
   Le texte arabe cité à côté (en gras, entre « » ou entre guillemets droits) doit
   se trouver à cette page dans la bibliothèque Shamela locale (shamela_local.py).
2. Langues : les tomes et pages cités doivent être les mêmes en arabe, en français
   (« t. N, p. N ») et en anglais (« vol. N, p. N »).

    python3 check_sources.py ../../src/lib/data/courses            # tous les cours
    python3 check_sources.py ../../src/lib/data/courses/hadith     # un cours
    options : --tout (affiche aussi les OK), --voir (montre le passage le plus proche),
              --json fichier

États d'une citation :
  OK           le texte est à la page citée (une citation peut déborder sur la suivante)
  DÉCALÉ       le texte est dans le même tome, à quelques pages
  AILLEURS     le texte est ailleurs dans le livre
  AUTRE LIVRE  le texte n'est pas dans ce livre, mais dans une autre édition ou un livre voisin
  PROCHE       à la page citée, mais retouché (part des mots retrouvés dans l'ordre)
  ABSENT       introuvable : citation à revoir
  LIVRE ?      référence dont le livre n'est pas reconnu
  PAGE ?       tome ou page qui n'existent pas dans l'édition
  CONNU        écart vérifié à la main, listé dans check_sources_connus.json (affiché avec --tout)
Une référence sans texte arabe cité à côté est une paraphrase : comptée, pas vérifiée.
"""
import bisect
import gzip
import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import shamela_local as S  # noqa: E402

CACHE = os.path.join(S.HERE, '.corpus', 'shamela-cache')
CONNUS_F = os.path.join(S.HERE, 'check_sources_connus.json')     # écarts vérifiés à la main

# ---------------------------------------------------------------- normalisation
FORMULES = ['صلي الله عليه وعلي اله وسلم', 'صلي الله عليه وسلم', 'رضي الله عنهما', 'رضي الله عنهم',
            'رضي الله عنها', 'رضي الله عنه', 'رحمهما الله', 'رحمهم الله', 'رحمه الله', 'عليهم السلام',
            'عليه السلام', 'سبحانه وتعالي', 'تبارك وتعالي', 'عز وجل', 'جل وعلا']
EXTRA = str.maketrans({'ی': 'ي', 'ک': 'ك', 'ە': 'ه'})


def clean(s):
    """Lettres arabes seules, sans voyelles, formules d'eulogie ni marques d'édition."""
    s = re.sub(r'<[^>]+>', ' ', s or '')
    s = re.sub(r'[﴾-﷿ﹰ-﻿]', ' ', s)          # ﷺ ﵀ ﵁ … (ligatures)
    s = S.norm(s).translate(EXTRA)
    s = re.sub(r'[^ء-ي]+', ' ', s)                       # chiffres, ponctuation, latin
    s = ' ' + re.sub(r'\s+', ' ', s).strip() + ' '
    for f in FORMULES:
        s = s.replace(' ' + f + ' ', ' ')
    s = s.replace(' ابن ', ' بن ').replace(' ابن ', ' بن ')       # « محمد ابن إسماعيل » = « محمد بن إسماعيل »
    s = re.sub(r'ماي(?=ه |تين |تان |ه$)', 'مي', s)                  # مائة = مئة
    return s.rstrip()                                              # une espace en tête, aucune en fin


def digits(s):
    return s.translate(str.maketrans('٠١٢٣٤٥٦٧٨٩', '0123456789'))


def arabic_digits(n):
    return str(n).translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩'))


# ---------------------------------------------------------------- livres
# (motif sur le texte normalisé de la référence, n° Shamela, nom court, autres éditions à essayer)
_LIVRES = [
    (r'قاعده جليله', 22649, "Qā'ida Jalīla", []),
    (r'شرح علل الترمذي', 9552, "Sharḥ 'Ilal at-Tirmidhī", []),
    (r'معالم السنن', 1442, "Ma'ālim as-Sunan", []),
    (r'شرح الاربعين', 11244, "Sharḥ al-Arba'īn (Ibn Daqīq al-'Īd)", []),
    (r'الواسطيه', 18098, 'al-Wāsiṭiyya', [7289]),
    (r'الابانه الكبري', 8206, 'al-Ibāna al-Kubrā', []),
    (r'الابانه', 911, 'al-Ibāna', [8178]),
    (r'مقالات الاسلاميين', 4137, 'Maqālāt al-Islāmiyyīn', [37614]),
    (r'الملل والنحل', 11812, 'al-Milal wa-n-Niḥal', []),
    (r'مجموع الفتاوي', 7289, "Majmū' al-Fatāwā", []),
    (r'تاج التراجم', 10925, 'Tāj at-Tarājim', []),
    (r'مجله المجمع', 8356, "Majallat al-Majma'", []),
    (r'معرفه انواع علوم الحديث|مقدمه ابن الصلاح|ابن الصلاح، المقدمه', 22870, 'Muqaddimat Ibn aṣ-Ṣalāḥ', []),
    (r'نزهه النظر', 1565, 'Nuzhat an-Naẓar', []),
    (r'نخبه الفكر|النخبه', 5940, 'Nukhbat al-Fikar', [1565]),
    (r'تقريب التهذيب', 8609, 'Taqrīb at-Tahdhīb', []),
    (r'ميزان الاعتدال|الميزان', 1692, "Mīzān al-I'tidāl", []),
    (r'المقاصد الحسنه', 1266, 'al-Maqāṣid al-Ḥasana', []),
    (r'فتح المغيث', 5963, 'Fatḥ al-Mughīth', []),
    (r'شرح صحيح مسلم|شرح مسلم', 1711, 'Sharḥ Muslim', []),
    (r'فتح الباري', 1673, 'Fatḥ al-Bārī', [137]),
    (r'جامع العلوم والحكم', 4268, "Jāmi' al-'Ulūm", []),
    (r'الاذكار', 1956, 'al-Adhkār', []),
    (r'سير اعلام النبلاء|السير', 10906, 'Siyar', [12397]),
    (r'تاريخ الاسلام', 12397, 'Tārīkh al-Islām', [10906]),
    (r'تاريخ بغداد', 736, 'Tārīkh Baghdād', []),
    (r'رفع الملام', 4118, "Raf' al-Malām", [7289]),
    (r'بدايه المجتهد', 21739, 'Bidāyat al-Mujtahid', []),
    (r'مسائل الامام احمد|مسائل احمد|مسائل ابي داود', 21487, "Masā'il Aḥmad", []),
    (r'جامع بيان العلم', 22367, "Jāmi' Bayān al-'Ilm", []),
    (r'مناقب الشافعي', 22797, "Manāqib ash-Shāfi'ī", []),
    (r'معرفه السنن والاثار', 2863, "Ma'rifat as-Sunan", []),
    (r'اختلاف الحديث', 1021, 'Ikhtilāf al-Ḥadīth', [9348, 1655]),
    (r'الورقات', 6297, 'al-Waraqāt', [21547]),
    (r'روضه الناظر', 12010, 'Rawḍat an-Nāẓir', []),
    (r'المستصفي', 5459, 'al-Mustaṣfā', []),
    (r'الموافقات', 11435, 'al-Muwāfaqāt', []),
    (r'الاعتصام', 21720, "al-I'tiṣām", []),
    (r'الفروق', 2215, 'al-Furūq', []),
    (r'الاشباه', 21719, 'al-Ashbāh (as-Suyūṭī)', [1666, 8634, 18192]),
    (r'زاد المعاد', 21713, "Zād al-Ma'ād", [197]),
    (r'سيره ابن هشام|ابن هشام', 23833, 'Sīrat Ibn Hishām', [7450]),
    (r'الاصابه', 9767, 'al-Iṣāba', []),
    (r'المستدرك', 2266, 'al-Mustadrak', []),
    (r'السنن الكبري', 8361, "as-Sunan al-Kubrā (an-Nasā'ī)", []),
    (r'مسند احمد|المسند', 25794, 'Musnad Aḥmad', []),
    (r'تفسير ابن كثير', 8473, 'Tafsīr Ibn Kathīr', []),
    (r'مدارج السالكين', 199, 'Madārij as-Sālikīn', [8370]),
    (r'شفاء العليل', 205, "Shifā' al-'Alīl", [12021]),
    (r'العبوديه', 22647, "al-'Ubūdiyya", [7289]),
    (r'الوابل الصيب', 18128, 'al-Wābil aṣ-Ṣayyib', [216]),
    (r'الجواهر المضيه|الحلو', 1163, 'al-Jawāhir al-Muḍiyya', [6725]),
    (r'مجموعه رسايل|نواقض الاسلام', 11381, "Majmū'at Rasā'il", []),
    (r'السلطانيه', 1681, 'Ṣaḥīḥ al-Bukhārī (as-Sulṭāniyya)', []),
    # fiqh malikite (cours de fiqh) ; « رسالة ابن أبي زيد » sans article : pas confondue avec ar-Risāla d'ash-Shāfi'ī
    (r'المدونه', 587, 'al-Mudawwana', []),
    (r'الاستذكار', 1722, "al-Istidhkār", []),
    (r'المنتقي', 6684, 'al-Muntaqā', []),
    (r'نسخه التتايي', 1430, 'ar-Risāla (Ibn Abī Zayd), recension d\'at-Tatā\'ī', []),
    (r'رساله ابن ابي زيد', 11373, 'ar-Risāla (Ibn Abī Zayd)', [1430]),
    (r'الكافي في فقه اهل المدينه', 7367, 'al-Kāfī', []),
    (r'التلقين', 7262, 'at-Talqīn', []),
    (r'المعونه علي مذهب', 9627, "al-Ma'ūna", []),
    (r'الذخيره', 1717, 'adh-Dhakhīra', []),
    (r'التلخيص الحبير', 1581, 'at-Talkhīṣ al-Ḥabīr', []),
    (r'(?<!ط )(?<!مؤسسه )الرساله', 8180, 'ar-Risāla', []),
    (r'ابن خلدون|المقدمه', 12320, 'Muqaddima (Ibn Khaldūn)', [22870]),
]
LIVRES = [(re.compile(S.norm(m)), i, n, alt) for m, i, n, alt in _LIVRES]
NOM = {i: n for _, i, n, _ in LIVRES}


def livre(contexte):
    """Le livre nommé le plus près de la fin du contexte (texte qui précède la page)."""
    t = S.norm(contexte)
    best = None
    for rx, i, n, alt in LIVRES:
        for m in rx.finditer(t):
            if best is None or m.end() > best[0]:
                best = (m.end(), i, alt)
    return (best[1], best[2]) if best else (None, [])


# ---------------------------------------------------------------- texte des livres
_textes = {}


class Livre:
    def __init__(self, bid):
        self.id = bid
        self.pages = S.pages(bid)                      # [(id, tome, page)]
        brut = self._charge()
        self.raw = [brut.get(i, '') for i, _, _ in self.pages]
        self.txt = [clean(t) for t in self.raw]
        self.off = []
        pos = 0
        for t in self.txt:
            self.off.append(pos)
            pos += len(t)
        self.all = ''.join(self.txt) + ' '

    def _charge(self):
        os.makedirs(CACHE, exist_ok=True)
        f = os.path.join(CACHE, f'{self.id}.json.gz')
        if os.path.exists(f):
            with gzip.open(f, 'rt', encoding='utf-8') as h:
                d = json.load(h)
            if d.get('n') == len(self.pages):
                return {int(k): v for k, v in d['pages'].items()}
        keys = [self.id] + self._sous_livres()
        pages = {}
        for line in S.run([f'dump {k}' for k in keys]):
            t = line.split('\t')
            if t[0] == 'PAGE' and len(t) >= 3:
                pid = int(t[1].split('-')[1])
                foot = t[4] if len(t) > 4 and t[4] != 'null' else ''
                body = t[2] if t[2] != 'null' else ''
                pages[pid] = (pages.get(pid, '') + ' ' + body + ' ' + foot).strip()
        with gzip.open(f, 'wt', encoding='utf-8') as h:
            json.dump({'n': len(self.pages), 'pages': pages}, h, ensure_ascii=False)
        return pages

    def _sous_livres(self):
        import sqlite3
        con = sqlite3.connect(f"file:{os.path.join(S.DB, 'master.db')}?mode=ro", uri=True)
        r = con.execute('select meta_data from book where book_id=?', (self.id,)).fetchone()
        try:
            return list(json.loads(r[0]).get('sub_books', [])) if r and r[0] else []
        except ValueError:
            return []

    def tomes(self):
        return {str(p) for _, p, _ in self.pages}

    def index(self, tome, page):
        """Indices des pages internes qui portent ce numéro imprimé, dans ce tome."""
        unique = self.tomes() <= {'None'}
        dans = [k for k, (_, p, n) in enumerate(self.pages)
                if unique or tome is None or str(p) == str(tome)]
        exact = [k for k in dans if self.pages[k][2] == page]
        if exact:
            return exact
        # une page Shamela peut couvrir plusieurs pages imprimées (492 puis 494) : celle qui contient p
        avant = [k for k in dans if self.pages[k][2] is not None and page - 3 <= self.pages[k][2] < page]
        return avant[-1:] if avant else []

    def page_de(self, offset):
        return max(0, bisect.bisect_right(self.off, offset) - 1)

    def etiquette(self, k):
        _, p, n = self.pages[k]
        return f'{p}/{n}' if p not in (None, 'None') else f'p. {n}'

    def numero(self, n):
        """Page où commence le hadith n° n (Musnad, Mustadrak : « ١٥٥٠٤ - »)."""
        rx = re.compile(r'(?:^|[^٠-٩0-9])(?:' + arabic_digits(n) + '|' + str(n) + r')\s*-\s')
        for k, t in enumerate(self.raw):
            if rx.search(t):
                return k
        return None


def texte(bid):
    if bid not in _textes:
        _textes[bid] = Livre(bid) if S.pages(bid) else None
    return _textes[bid]


# ---------------------------------------------------------------- recherche d'une citation
def fragments(q):
    """Morceaux continus d'une citation : coupés aux points de suspension, crochets et versets."""
    q = re.sub(r'﴿[^﴾]*﴾', ' … ', q)
    parts = re.split(r'…|\.\.\.|\[[^\]]*\]|\([^)]*\)', q)
    out = [clean(p).strip() for p in parts]
    return [p for p in out if len(p.split()) >= 3]


def trouve(texte_, frag, debut=0):
    """Position du morceau (mot entier), en tolérant un و ou un ف collé au premier mot."""
    m = re.compile(r' [وف]?' + re.escape(frag) + ' ').search(texte_, debut)
    return m.start() if m else -1


def couverture(frag, fenetre):
    """Part des trigrammes de mots de la citation présents dans la fenêtre."""
    w = frag.split()
    if len(w) < 3:
        return 0.0
    tri = {' '.join(w[i:i + 3]) for i in range(len(w) - 2)}
    return sum(1 for t in tri if ' ' + t + ' ' in fenetre) / len(tri)


def cherche(bid, alt, tome, p1, p2, frags, numero=None):
    """Renvoie (état, détail)."""
    L = texte(bid)
    if L is None:
        return 'LIVRE ?', f'n° {bid} absent de la bibliothèque'
    if numero is not None and (tome is None or not L.index(tome, p1)):
        k = L.numero(numero)
        if k is None:
            return 'PAGE ?', f'hadith n° {numero} introuvable'
        idx = [k, k + 3]                                    # un long hadith couvre plusieurs pages
    else:
        i1, i2 = L.index(tome, p1), L.index(tome, p2 if p2 else p1)
        if not i1 or not i2:
            longest = max(frags, key=len)
            for b in [bid] + alt:
                A = texte(b)
                f = trouve(A.all, longest) if A else -1
                if f >= 0:
                    return ('AILLEURS' if b == bid else 'AUTRE LIVRE'), (
                        f"t. {tome} p. {p1} n'existe pas ; trouvé n° {b} ({NOM.get(b, '?')}) {A.etiquette(A.page_de(f + 1))}")
            return 'PAGE ?', f"t. {tome} p. {p1} n'existe pas dans l'édition"
        idx = [i1[0], i2[-1]]
    lo, hi = max(0, idx[0] - 1), min(len(L.txt) - 1, idx[1] + 1)
    fen = ''.join(L.txt[lo:hi + 1]) + ' '
    base = L.off[lo]
    longest = max(frags, key=len)
    etats = []
    for fr in frags:
        pos = trouve(fen, fr)
        if pos >= 0:
            s, e = L.page_de(base + pos + 1), L.page_de(base + pos + len(fr))
            if s <= idx[1] and e >= idx[0]:
                etats.append(('OK', ''))
                continue
            etats.append(('DÉCALÉ', L.etiquette(s)))
            continue
        etats.append((None, ''))
    if all(e == 'OK' for e, _ in etats):
        return 'OK', ''
    if all(e in ('OK', 'DÉCALÉ') for e, _ in etats):
        return 'DÉCALÉ', 'trouvé ' + ', '.join(sorted({d for e, d in etats if d}))
    cov = sum(couverture(fr, fen) * len(fr) for fr in frags) / sum(len(fr) for fr in frags)
    if cov >= 0.8:
        return 'PROCHE', f'{round(cov * 100)} % des mots dans l’ordre' + voisin(longest, fen)
    # ailleurs dans le livre (le plus long morceau)
    found = [m.start() for m in re.finditer(' [وف]?' + re.escape(longest) + ' ', L.all)]
    if found:
        ks = sorted({L.page_de(f + 1) for f in found}, key=lambda k: abs(k - idx[0]))
        k = ks[0]
        same_tome = numero is None and str(L.pages[k][1]) == str(L.pages[idx[0]][1])
        etat = 'DÉCALÉ' if same_tome and abs(k - idx[0]) <= 15 else 'AILLEURS'
        return etat, 'trouvé ' + ', '.join(L.etiquette(x) for x in ks[:3])
    for a in alt:
        A = texte(a)
        if A is None:
            continue
        f = trouve(A.all, longest)
        if f >= 0:
            return 'AUTRE LIVRE', f"n° {a} ({NOM.get(a, '?')}) {A.etiquette(A.page_de(f + 1))}"
    if cov >= 0.5:
        return 'PROCHE', f'{round(cov * 100)} % des mots dans l’ordre' + voisin(longest, fen)
    return 'ABSENT', voisin(longest, fen)


VOIR = '--voir' in sys.argv


def voisin(frag, fenetre):
    """Avec --voir : le passage de la page citée qui ressemble le plus à la citation."""
    if not VOIR:
        return ''
    w = frag.split()
    best, pos = 0, -1
    for i in range(max(1, len(w) - 2)):
        j = fenetre.find(' ' + ' '.join(w[i:i + 3]) + ' ')
        if j >= 0:
            start = max(0, j - sum(len(x) + 1 for x in w[:i]))
            sc = couverture(frag, ' ' + fenetre[start:start + len(frag) + 40] + ' ')
            if sc > best:
                best, pos = sc, start
    if pos < 0:
        return '\n               page citée : rien de proche'
    return ('\n               cité  : ' + frag[:170]
            + '\n               livre : ' + fenetre[pos:pos + min(len(frag) + 40, 210)].strip())


# ---------------------------------------------------------------- lecture des leçons
PAGE = re.compile(r'(?:(?<=[\sو])|(?<![\u0621-\u064A]))(?:(?:ج|الجزء)\s*([0-9٠-٩]+)\s*[،,]?\s*)?(?:(?<=[\sو])|(?<![\u0621-\u064A]))(?:ص|الصفحة)\s*([0-9٠-٩]+)(?:\s*[-–]\s*([0-9٠-٩]+))?')
NUMREF = re.compile(r'(مسند أحمد|المسند|المستدرك(?: على الصحيحين)?)\s*\(\s*(?:رقم\s*)?([0-9٠-٩]{2,6})\s*\)')
AUTRE = re.compile(r'\((?=[^()]*(?:البخاري|مسلم|أبو داود|أبي داود|الترمذي|النسائي|ابن ماجه|الموطأ|متفق عليه|رواه|أخرجه))[^()]*\)|\[[^\[\]]*?:\s*[0-9٠-٩]+(?:\s*[-–]\s*[0-9٠-٩]+)?\]')
CITATION = re.compile(r'\*\*([^*\n]+?)\*\*|«([^»\n]+)»|"([^"\n]{12,})"')
COUPE = '([|؛'
MIN_MOTS = 5                                                # en deçà : un nom ou une étiquette
IGNORE = ('من أين هذه الأقوال',)


def mots(q):
    return re.findall(r'[ء-ي]{2,}', q)


def blocs(lines):
    """Lignes regroupées : une citation en exergue (« > ») forme un seul bloc avec sa source."""
    bloc, start = [], 0
    for n, line in enumerate(lines, 1):
        if line.startswith('>'):
            if not bloc:
                start = n
            bloc.append(line)
            continue
        if bloc:
            yield start, ' '.join(bloc)
            bloc = []
        yield n, line
    if bloc:
        yield start, ' '.join(bloc)


def references(line, defaut=None):
    """Références d'une ligne ; sans livre nommé près de la page, le dernier livre nommé dans la leçon."""
    refs = []
    prev = 0
    for m in PAGE.finditer(line):
        s = m.start()
        win = line[max(prev, s - 160):s]
        cut = max(win.rfind(c) for c in COUPE)
        ctx = win[cut + 1:] if cut >= 0 else win
        bid, alt = livre(ctx)
        if bid is None:                                     # « قال ابن رجب في … (ص 12) »
            wide = line[max(0, s - 300):s]
            cut = wide.rfind('|')
            bid, alt = livre(wide[cut + 1:] if cut >= 0 else wide)
        deduit = False
        if bid is None and not m.group(1) and refs and s - refs[-1]['end'] <= 8:
            bid, alt = refs[-1]['livre'], refs[-1]['alt']   # « ج 1 ص 566؛ وص 576 »
        if bid is None and not m.group(1):
            prev = m.end()
            continue                                        # « النساء 164، ص 75 » : sourate Ṣād, verset 75
        if bid is None and defaut is not None:
            bid, alt, deduit = defaut[0], defaut[1], True
        tome = digits(m.group(1)) if m.group(1) else None
        if tome is None and refs and s - refs[-1]['end'] <= 8 and refs[-1]['livre'] == bid:
            tome = refs[-1]['tome']                         # « ج 1 ص 566؛ وص 576 » : même tome
        p1 = int(digits(m.group(2)))
        p2 = int(digits(m.group(3))) if m.group(3) else None
        rn = re.search(r'رقم\s*([0-9٠-٩]{2,6})', ctx) if bid in (25794, 2266) else None
        refs.append(dict(pos=s, end=m.end(), livre=bid, alt=alt, tome=tome, p1=p1, p2=p2,
                         num=int(digits(rn.group(1))) if rn else None, page_et_num=bool(rn),
                         texte=(('≈ ' + str(NOM.get(bid)) + ' : ') if deduit else '') + (ctx.strip(' (،,') + ' ' + m.group(0)).strip()))
        k = m.end()
        while True:                                         # « ج 2 ص 139 و210 », « ص 192-193 و325 »
            c = re.match(r'\s*و\s*([0-9٠-٩]{1,4})(?:\s*[-–]\s*([0-9٠-٩]+))?(?![0-9٠-٩/])', line[k:])
            if not c:
                break
            refs.append(dict(refs[-1], pos=k, end=k + c.end(), p1=int(digits(c.group(1))),
                             p2=int(digits(c.group(2))) if c.group(2) else None,
                             texte=refs[-1]['texte'] + ' و' + digits(c.group(0).strip(' و'))))
            k += c.end()
        prev = k
    for m in NUMREF.finditer(line):
        if any(r['pos'] - 80 <= m.start() <= r['end'] for r in refs):
            continue
        bid, alt = livre(m.group(1))
        refs.append(dict(pos=m.start(), end=m.end(), livre=bid, alt=alt, tome=None, p1=None, p2=None,
                         num=int(digits(m.group(2))), texte=m.group(0)))
    return refs


def citations(line, refs):
    """[(citation, référence)] : chaque citation va à la référence qui la suit (ou la précède de près)."""
    if any(x in line for x in IGNORE):
        return []                                           # l'encadré des sources : des titres, pas des citations
    autres = [dict(pos=m.start(), end=m.end(), livre=None) for m in AUTRE.finditer(line)]
    toutes = sorted(refs + autres, key=lambda r: r['pos'])
    out = []
    for m in CITATION.finditer(line):
        q = next(g for g in m.groups() if g)
        intro = re.match(r'\s*(?:قال|وقال|يقول|ويقول|ذكر|وذكر)[^:]{0,80}:\s*', q)
        if intro and len(mots(q[intro.end():])) >= MIN_MOTS:
            q = q[intro.end():]                             # « قال ابن الصلاح … : » n'est pas cité
        if q.strip().startswith('﴿') or len(mots(q)) < MIN_MOTS or any(x in q for x in IGNORE):
            continue
        if PAGE.search(q) or NUMREF.search(q):
            continue                                        # une référence en gras, pas une citation
        if livre(q)[0] and len(mots(q)) <= 8:
            continue                                        # un titre de livre en gras
        avant = [r for r in toutes if r['end'] <= m.start()]
        apres = [r for r in toutes if r['pos'] >= m.end()]
        cible = None
        if avant and m.start() - avant[-1]['end'] <= 15 and re.fullmatch(r'[\s:،,.)\]]*', line[avant[-1]['end']:m.start()]):
            cible = avant[-1]
        elif apres:
            cible = apres[0]
        elif avant:
            cible = avant[-1]
        if cible is None:
            continue
        proche_avant = avant[-1] if avant and avant[-1] is not cible and m.start() - avant[-1]['end'] <= 80 else None
        chaine = [cible]
        i = toutes.index(cible)
        for r in toutes[i + 1:]:                            # références collées à la suite
            if r['pos'] - chaine[-1]['end'] > 40 or CITATION.search(line[chaine[-1]['end']:r['pos']]):
                break
            chaine.append(r)
        for r in reversed(toutes[:i]):                      # et juste avant
            if chaine[0]['pos'] - r['end'] > 40 or CITATION.search(line[r['end']:chaine[0]['pos']]):
                break
            chaine.insert(0, r)
        if proche_avant is not None and proche_avant not in chaine:
            chaine.append(proche_avant)                     # « (ج 1 ص 60) عن علي بن المديني أن … **…** »
        chaine = [r for r in chaine if r.get('livre')]
        frags = fragments(q)
        if chaine and frags:
            out.append((q, chaine, frags))
    return out


RANG = ['OK', 'DÉCALÉ', 'PROCHE', 'AILLEURS', 'AUTRE LIVRE', 'PAGE ?', 'ABSENT', 'LIVRE ?']


def meilleur(q, chaine, frags):
    """La référence de la chaîne qui rend le meilleur résultat."""
    best = None
    for r in chaine:
        etat, detail = cherche(r['livre'], r['alt'], r['tome'], r['p1'], r['p2'], frags, r['num'])
        if best is None or RANG.index(etat) < RANG.index(best[0]):
            best = (etat, detail, r)
        if etat == 'OK':
            break
    return best


TP_FR = re.compile(r'\bt\.\s*(\d+)\s*,?\s*p\.\s*(\d+)')
TP_EN = re.compile(r'\bvol\.\s*(\d+)\s*,?\s*pp?\.\s*(\d+)')
P_LAT = re.compile(r'\bpp?\.\s*(\d+)')


def pages_citees(path, lang):
    """Ensemble des (tome, page) cités dans un fichier de leçon."""
    t = open(path, encoding='utf-8').read()
    out = set()
    if lang == 'ar':
        for line in t.split('\n'):
            for r in references(line):                     # sans les versets de la sourate Ṣād
                if r['p1'] is not None:
                    out.add((r['tome'], r['p1']))
        return out
    rx = TP_FR if lang == 'fr' else TP_EN
    spans = []
    for m in rx.finditer(t):
        out.add((m.group(1), int(m.group(2))))
        spans.append((m.start(), m.end()))
        k = m.end()
        while True:                                         # « t. 2 p. 139 et 210 », « vol. 11 pp. 192-193 and 325 »
            c = re.match(r'(?:\s*[-–]\s*\d+)?\s*(?:et|and|,)\s*(\d{1,4})\b(?!\s*/)', t[k:])
            if not c:
                break
            out.add((m.group(1), int(c.group(1))))
            spans.append((k, k + c.end()))
            k += c.end()
    for m in P_LAT.finditer(t):
        if any(a <= m.start() < b for a, b in spans):
            continue
        out.add((None, int(m.group(1))))
        k = m.end()
        while True:                                         # « p. 745 et 750-752 », « p. 8 and 15 »
            c = re.match(r'(?:\s*[-–]\s*\d+)?\s*(?:et|and|,)\s*(\d{1,4})\b(?!\s*/)', t[k:])
            if not c:
                break
            out.add((None, int(c.group(1))))
            k += c.end()
    return out


# ---------------------------------------------------------------- programme
def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    tout = '--tout' in sys.argv
    jout = sys.argv[sys.argv.index('--json') + 1] if '--json' in sys.argv else None
    if jout in args:
        args.remove(jout)
    root = args[0] if args else os.path.join(S.HERE, '..', '..', 'src', 'lib', 'data', 'courses')
    fichiers = sorted(os.path.join(d, 'ar.ts') for d, _, fs in os.walk(root) if 'ar.ts' in fs)
    resultats, etats, paraphrases, par_livre = [], Counter(), Counter(), defaultdict(Counter)
    connus = {}
    if os.path.exists(CONNUS_F):
        for c in json.load(open(CONNUS_F, encoding='utf-8')):
            connus[(c['lecon'], c['debut'])] = c
    for f in fichiers:
        lecon = os.path.relpath(os.path.dirname(f), root)
        lignes = open(f, encoding='utf-8').read().split('\n')
        sortie = []
        dernier = None
        for n, line in blocs(lignes):
            refs = references(line, dernier)
            nomme = livre(line)
            if nomme[0]:
                dernier = nomme
            if not refs:
                continue
            cits = citations(line, refs)
            verifiees = {id(r) for _, ch, _ in cits for r in ch}
            for r in refs:
                if id(r) not in verifiees:
                    if r['livre'] is None:
                        etats['LIVRE ?'] += 1
                        sortie.append(('LIVRE ?', n, r['texte'], '', 'livre non reconnu'))
                    else:
                        paraphrases[NOM.get(r['livre'], r['livre'])] += 1
            for q, chaine, frags in cits:
                etat, detail, r = meilleur(q, chaine, frags)
                connu = connus.get((lecon, clean(q).strip()[:60]))
                if etat != 'OK' and connu and connu['etat'] == etat:
                    etat, detail = 'CONNU', connu['raison']
                etats[etat] += 1
                par_livre[NOM.get(r['livre'], r['livre'])][etat] += 1
                resultats.append(dict(lecon=lecon, ligne=n, etat=etat, livre=r['livre'], ref=r['texte'],
                                      citation=q, detail=detail))
                if etat not in ('OK', 'CONNU') or tout:
                    sortie.append((etat, n, r['texte'], q, detail))
        # comparaison des langues
        ar = pages_citees(f, 'ar')
        for lang in ('fr', 'en'):
            g = os.path.join(os.path.dirname(f), f'{lang}.ts')
            if not os.path.exists(g):
                continue
            autre = pages_citees(g, lang)
            manque, trop = ar - autre, autre - ar
            if manque:
                etats[f'PAGES ≠ {lang}'] += 1
                sortie.append((f'PAGES ≠ {lang}', 0, 'cité en arabe, pas en ' + lang,
                               '', ', '.join(f"{t + '/' if t else 'p. '}{p}" for t, p in sorted(manque, key=str))))
            if trop:
                etats[f'PAGES ≠ {lang}'] += 1
                sortie.append((f'PAGES ≠ {lang}', 0, f'cité en {lang}, pas en arabe',
                               '', ', '.join(f"{t + '/' if t else 'p. '}{p}" for t, p in sorted(trop, key=str))))
        if sortie:
            print(f'\n{lecon}')
            for etat, n, ref, q, detail in sortie:
                cit = f' « {q[:70]}{"…" if len(q) > 70 else ""} »' if q else ''
                print(f'  {etat:12s} l.{n:<4} {ref[:60]}{cit}' + (f' → {detail}' if detail else ''))
    print('\n=== Bilan')
    for k, v in sorted(etats.items(), key=lambda kv: (-kv[1], kv[0])):
        print(f'  {k:14s} {v}')
    print(f'  paraphrases  {sum(paraphrases.values())} (références sans texte arabe cité à côté)')
    print('\n=== Citations par livre')
    for nom, c in sorted(par_livre.items(), key=lambda kv: -sum(kv[1].values())):
        print(f'  {str(nom)[:32]:32s} ' + ', '.join(f'{k} {v}' for k, v in c.most_common()))
    if jout:
        with open(jout, 'w', encoding='utf-8') as h:
            json.dump(resultats, h, ensure_ascii=False, indent=1)
    graves = sum(v for k, v in etats.items() if k not in ('OK', 'CONNU'))
    sys.exit(1 if graves else 0)


if __name__ == '__main__':
    main()
