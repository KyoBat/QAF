"""Contrôle d'un quiz (ou d'un examen) écrit dans src/lib/data/quizzes.

Question par question :
- lessonId : la leçon existe dans le dossier de leçons donné ;
- références : mêmes références (hadiths, versets, Muwaṭṭa') en fr, ar et en ;
- textes arabes entre « » : présents dans le corpus, et dans un des numéros cités
  (ERREUR s'ils sont dans un autre numéro que ceux de la question) ;
- versets ﴿ ﴾ : présents dans le Coran ;
- degrés : les références des Sunan jugées faibles (refs_grades) ;
- versets traduits en fr/en : texte exact de Hamidullah / Saheeh International
  (citation « » ou "" suivie de « (Sourate n) » ou « [Sourate : n] »).

Usage : python3 check_quiz.py <quiz.ts> <dossier lessons> [<autre dossier lessons>…]
"""
import os
import re
import shutil
import subprocess
import sys
import tempfile

from align_refs import refs_of_line, strip
from check_numbers import BOOKS, NAMES, TEXT, segments, where, MUW, CITES_MUW
from common import norm, quran_surahs

HERE = os.path.dirname(os.path.abspath(__file__))
QURAN = ' | '.join(norm(' '.join(a['text'] for a in s['ayahs'])) for s in quran_surahs())
QUOTE = re.compile(r'«\s*([^»«]*[ء-ي][^»«]*?)\s*»')
AYA = re.compile(r'﴿\s*([^﴾]*)\s*﴾')


def unesc(s):
    return s.replace("\\'", "'").replace('\\n', '\n').replace('\\\\', '\\')


def blocks(txt):
    parts = re.split(r"\n  \{\n    id: '", txt)
    out = []
    for p in parts[1:]:
        qid = p.split("'", 1)[0]
        body = p.split('\n  },', 1)[0]
        out.append((qid, body))
    return out


def fields(body, lang):
    """Toutes les valeurs d'une langue (question, options, explication)."""
    vals = re.findall(rf"\b{lang}: '((?:[^'\\]|\\.)*)'", body)
    return '\n'.join(unesc(v) for v in vals)


def lesson_ids(dirs):
    ids = set()
    for d in dirs:
        for les in os.listdir(d):
            p = os.path.join(d, les)
            if not os.path.isdir(p):
                continue
            ids.add(les)
            for f in ('fr.ts', 'index.ts'):
                fp = os.path.join(p, f)
                if os.path.exists(fp):
                    m = re.search(r"\bid: *'([^']+)'", open(fp, encoding='utf-8').read())
                    if m:
                        ids.add(m.group(1))
    return ids


def refset(text):
    out = set()
    for line in strip(text).split('\n'):
        for r in refs_of_line(line):
            out.add(r)
    return out


def main():
    path, dirs = sys.argv[1], sys.argv[2:]
    txt = open(path, encoding='utf-8').read()
    ids = lesson_ids(dirs) if dirs else None
    n_err = 0
    qs = blocks(txt)
    for qid, body in qs:
        msgs = []
        m = re.search(r"lessonId: '([^']+)'", body)
        if ids is not None and m and m.group(1) not in ids:
            msgs.append(f'lessonId inconnu : {m.group(1)}')
        fr, ar, en = fields(body, 'fr'), fields(body, 'ar'), fields(body, 'en')
        rf, ra, re_ = refset(fr), refset(ar), refset(en)
        if not (rf == ra == re_):
            msgs.append(f'références différentes : fr {sorted(rf)} / ar {sorted(ra)} / en {sorted(re_)}')
        refs = set()
        for r in ra:
            b, _, n = r.partition(' ')
            if b in BOOKS:
                for x in re.split(r'[-,]', n):
                    if x.isdigit():
                        refs.add((b, int(x)))
        for mq in QUOTE.finditer(ar):
            raw = mq.group(1)
            segs = sorted(segments(raw), key=lambda x: -len(x.split()))
            if not segs:
                continue
            found = False
            for seg in segs:
                hits = where(seg)
                flat = seg.replace(' ', '')
                if hits & refs:
                    found = True
                    break
                if hits and CITES_MUW.search(ar) and flat in MUW:
                    found = True  # texte du Muwaṭṭa', cité comme tel (comme check_numbers)
                    break
                if hits and len(seg.split()) >= 5:
                    msgs.append(f"ERREUR « {raw[:50]}… » est dans {', '.join(f'{NAMES[b]} {n}' for b, n in sorted(hits)[:4])}")
                    found = True
                    break
                if flat in MUW or seg in QURAN:
                    found = True
                    break
            if not found:
                msgs.append(f'ABSENT du corpus (ou sans numéro) : « {raw[:70]} »')
        for ma in AYA.finditer(ar):
            for part in re.split(r'…|\.\.\.', ma.group(1)):
                t = norm(part)
                if len(t.split()) >= 2 and t not in QURAN:
                    msgs.append(f'VERSET introuvable : ﴿{part.strip()[:60]}﴾')
        if msgs:
            n_err += len(msgs)
            print(qid)
            for x in msgs:
                print('   ', x)
    # degrés et versets fr/en : copie temporaire au format des leçons
    tmp = tempfile.mkdtemp()
    try:
        d = os.path.join(tmp, 'quiz')
        os.makedirs(d)
        for lang in ('fr', 'ar', 'en'):
            vals = [fields(b, lang) for _, b in qs]
            body = '\n'.join(vals)
            if lang != 'ar':
                # (Al-Baqarah 144) / (Al-Baqarah : 144) -> [Al-Baqarah : 144]
                body = re.sub(r"[(\[]\s*((?:[A-Z][\w'’-]*\s?)+?)\s*:?\s*(\d+(?:\s*[-–]\s*\d+)?)\s*[)\]]",
                              lambda m: f'[{m.group(1).strip()} : {m.group(2)}]', body)
                body = re.sub(r'"([^"\n]{8,}?)"', r'«\1»', body)
            open(os.path.join(d, lang + '.ts'), 'w', encoding='utf-8').write(body)
        g = subprocess.run(['python3', 'refs_grades.py', tmp], cwd=HERE, capture_output=True, text=True)
        print('--- degrés (refs_grades) ---')
        print(g.stdout.strip()[-3000:] or '(rien)')
        for lang in ('fr', 'en'):
            v = subprocess.run(['python3', 'check_verses.py', tmp, lang], cwd=HERE, capture_output=True, text=True)
            print(f'--- versets {lang} ---')
            print(v.stdout.strip()[-3000:] + v.stderr.strip()[-500:])
    finally:
        shutil.rmtree(tmp)
    print(f'{len(qs)} questions, {n_err} remarque(s)')


if __name__ == '__main__':
    main()
