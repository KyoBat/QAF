"""Verset en arabe (quran-simple), traduction Hamidullah et Saheeh International.
Usage : python3 ayah.py 2:255 7:205 ...   (cache dans .corpus/ayahs/)"""
import json, os, sys, urllib.request
from common import CORPUS
C = os.path.join(CORPUS, 'ayahs'); os.makedirs(C, exist_ok=True)
for ref in sys.argv[1:]:
    p = os.path.join(C, ref.replace(':', '_') + '.json')
    if not os.path.exists(p):
        urllib.request.urlretrieve(f'https://api.alquran.cloud/v1/ayah/{ref}/editions/quran-simple,fr.hamidullah,en.sahih', p)
    print(f'== {ref}')
    for e in json.load(open(p))['data']: print(f"  [{e['edition']['identifier']}] {e['text']}")
