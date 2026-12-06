"""Cherche un texte arabe dans le corpus et affiche le passage, le numéro
(‘Abd al-Bāqī pour Muslim) et les degrés.

Usage : python3 find.py "نص عربي" [bukhari muslim ...]
"""
import sys

from common import BOOKS, load, muslim_numbers, norm

q = norm(sys.argv[1])
books = sys.argv[2:] or BOOKS
mnum = muslim_numbers() if 'muslim' in books else {}
for b in books:
    for h in load('ara-' + b):
        s = norm(h['text'])
        i = s.find(q)
        if i < 0:
            continue
        n = mnum.get(h['hadithnumber']) if b == 'muslim' else h['hadithnumber']
        t = h['text']
        j = int(i * len(t) / max(1, len(s)))
        print(f"[{b} {n}] …{t[max(0, j - 80):j + 260]}…")
        print('   degrés :', h.get('grades') or '—')
