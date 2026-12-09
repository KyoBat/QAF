"""Lecture seule de la bibliothèque Shamela locale (livres téléchargés par Karim).

Le texte des pages est dans l'index Lucene 10 de Shamela (database/store/page) ;
la correspondance page interne → tome/page imprimée est dans database/book/NNN/<id>.db.
Lucene 10 demande Java 21+ : on lance java/ShGet.java (compilé en Java 17, Lucene
chargé par réflexion) avec le Java 25 fourni par Shamela.

    python3 shamela_local.py compte 10906 1673         # pages sur le disque / dans l'index
    python3 shamela_local.py page 21713 3 460          # texte d'une page imprimée
    python3 shamela_local.py cherche 22649 "بجاه"      # pages qui contiennent le motif

Pièges : le texte contient des retours chariot (lire la sortie en binaire) ;
« part » vaut None pour les livres en un seul volume ; les numéros Shamela
sont ceux de shamela.ws / turath.io (liste des livres : LIVRES.md).
"""
import os
import re
import sqlite3
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SHAMELA = os.environ.get('SHAMELA_DIR', '/home/karim/ZadAcademy/livres/shamela-linux-1448.11/shamela')
DB = os.path.join(SHAMELA, 'database')
JAVA = os.path.join(SHAMELA, 'app/linux/64/jre/3/bin/java')
LUCENE = os.path.join(SHAMELA, 'app/lucene/3')
BUILD = os.path.join(HERE, '.corpus', 'shamela-java')
SRC = os.path.join(HERE, 'java', 'ShGet.java')

AR = str.maketrans({'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ى': 'ي', 'ة': 'ه', 'ؤ': 'و', 'ئ': 'ي'})


def norm(s):
    """Sans voyelles ni tatwīl, alifs et yā' unifiés (comme common.py)."""
    return re.sub(r'[ً-ٰٟـ]', '', s or '').translate(AR)


def _build():
    cls = os.path.join(BUILD, 'ShGet.class')
    if not os.path.exists(cls) or os.path.getmtime(cls) < os.path.getmtime(SRC):
        os.makedirs(BUILD, exist_ok=True)
        subprocess.run(['javac', '--release', '17', '-d', BUILD, SRC], check=True)


def run(lines):
    """Envoie des commandes « count <livre> » / « get <livre>-<id> » au lecteur Java."""
    _build()
    cmd = [JAVA, '--enable-native-access=ALL-UNNAMED', '-cp', f"{BUILD}:{LUCENE}/*",
           'ShGet', os.path.join(DB, 'store', 'page')]
    p = subprocess.run(cmd, input=('\n'.join(lines) + '\n').encode(), capture_output=True)
    return p.stdout.decode('utf-8').split('\n')


def pages(book):
    """[(id interne, tome, page imprimée)] ; [] si le livre n'est pas sur le disque."""
    f = os.path.join(DB, 'book', f"{int(book) % 1000:03d}", f"{book}.db")
    if not os.path.exists(f):
        return []
    con = sqlite3.connect(f"file:{f}?mode=ro", uri=True)
    return con.execute('select id, part, page from page order by id').fetchall()


def text(book):
    """(pages, {id interne: texte + notes})."""
    ps = pages(book)
    out = {}
    for line in run([f"get {book}-{i}" for i, _, _ in ps]):
        t = line.split('\t')
        if t[0] == 'PAGE' and len(t) > 2 and t[2] != 'ABSENT':
            out[int(t[1].split('-')[1])] = t[2] + (' ' + t[4] if len(t) > 4 else '')
    return ps, out


def label(part, page):
    return f"{part}/{page}" if part not in (None, 'None') else str(page)


def find(book, *motifs):
    """Pages (« tome/page ») qui contiennent tous les motifs, comparés sans voyelles."""
    ps, out = text(book)
    return [label(pt, pg) for i, pt, pg in ps
            if all(re.search(norm(m), norm(out.get(i, ''))) for m in motifs)]


def page(book, part, num):
    ps, out = text(book)
    return ' '.join(out.get(i, '') for i, pt, pg in ps
                    if pg == int(num) and (str(pt) == str(part) or part in (None, 'None', '-')))


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['compte']:
        n = {l.split('\t')[1]: l.split('\t')[2] for l in run([f"count {b}" for b in a[1:]]) if l.startswith('COUNT')}
        for b in a[1:]:
            print(b, 'pages sur le disque :', len(pages(b)), '| dans l\'index :', n.get(b, 0))
    elif a[:1] == ['page'] and len(a) == 4:
        print(page(a[1], a[2], a[3]))
    elif a[:1] == ['cherche'] and len(a) >= 3:
        print(', '.join(find(a[1], *a[2:])) or 'nulle part')
    else:
        print(__doc__)
