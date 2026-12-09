"""Outils communs : normalisation de l'arabe et chargement du corpus.

Corpus : fawazahmed0/hadith-api (jsDelivr) et le Coran quran-simple-clean
(api.alquran.cloud), téléchargés par fetch_corpus.py dans .corpus/.
"""
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
CORPUS = os.environ.get('HADITH_CORPUS', os.path.join(HERE, '.corpus'))

BOOKS = ['bukhari', 'muslim', 'abudawud', 'tirmidhi', 'nasai', 'ibnmajah', 'malik']


def norm(s):
    """Arabe sans voyelles, alifs unifiés, hamzas sur support retirées."""
    s = s.replace('صلى الله عليه وسلم', ' ')
    s = re.sub('[ً-ٰٟـۖ-ۭ]', '', s)
    for a, b in [('أ', 'ا'), ('إ', 'ا'), ('آ', 'ا'), ('ٱ', 'ا'), ('ى', 'ي'), ('ة', 'ه'),
                 ('ؤ', ''), ('ئ', ''), ('ء', '')]:
        s = s.replace(a, b)
    s = re.sub('[^ء-ي ]', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def load(edition):
    """Hadiths d'une édition, par ex. 'ara-muslim'."""
    path = os.path.join(CORPUS, edition + '.json')
    if not os.path.exists(path):
        raise SystemExit(f'Corpus absent : lancez d\'abord fetch_corpus.py ({path})')
    with open(path, encoding='utf-8') as f:
        hadiths = json.load(f)['hadiths']
    for h in hadiths:
        for (ed, num), (avant, apres) in ERRATA.items():
            if ed == edition and h.get('hadithnumber') == num:
                h['text'] = h['text'].replace(avant, apres)
    return hadiths


# Caractères abîmés dans la copie du corpus (« \ufffd »), rétablis d'après les autres versions du hadith.
ERRATA = {
    ('ara-bukhari', 4913): ('تَظَاهَرَتَ\ufffd\ufffd', 'تَظَاهَرَتَا'),  # comme al-Bukhārī 4914
}


def muslim_numbers():
    """Numérotation de ‘Abd al-Bāqī pour Muslim (champ arabicnumber de eng-muslim)."""
    return {h['hadithnumber']: h.get('arabicnumber') for h in load('eng-muslim')}


def quran_surahs():
    with open(os.path.join(CORPUS, 'quran.json'), encoding='utf-8') as f:
        return json.load(f)['data']['surahs']


def lesson_files(lessons_dir):
    """Fichiers fr/en/ar de chaque leçon d'un dossier de cours."""
    out = []
    for d in sorted(os.listdir(lessons_dir)):
        p = os.path.join(lessons_dir, d)
        if os.path.isdir(p):
            for lang in ('fr', 'en', 'ar'):
                f = os.path.join(p, lang + '.ts')
                if os.path.exists(f):
                    out.append((d, lang, f))
    return out
