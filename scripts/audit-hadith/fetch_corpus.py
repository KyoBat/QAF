"""Télécharge le corpus de référence dans .corpus/ (une fois)."""
import os
import urllib.request

from common import BOOKS, CORPUS

HADITH = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/{}.min.json'
QURAN = 'https://api.alquran.cloud/v1/quran/quran-simple-clean'

os.makedirs(CORPUS, exist_ok=True)
editions = [f'ara-{b}' for b in BOOKS] + ['eng-muslim', 'eng-bukhari', 'fra-bukhari', 'fra-muslim']
for ed in editions:
    path = os.path.join(CORPUS, ed + '.json')
    if not os.path.exists(path):
        print('téléchargement', ed)
        urllib.request.urlretrieve(HADITH.format(ed), path)
path = os.path.join(CORPUS, 'quran.json')
if not os.path.exists(path):
    print('téléchargement du Coran')
    urllib.request.urlretrieve(QURAN, path)
print('corpus prêt :', CORPUS)
