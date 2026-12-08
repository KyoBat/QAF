"""Relecture d'un examen (src/lib/data/exams) : lit les questions, permet de les
remplacer une à une, puis réécrit les tableaux `const xxx: ExamQuestion[] = [...]`
sans toucher au reste du fichier (configuration, catégories, certificat).

Usage, dans un script de relecture :

    from exam_gen import Exam
    E = Exam('src/lib/data/exams/hajj/exam-hajj-final.ts')
    E.dump()                       # vue condensée (fr) pour relire
    E.set('hajj-def-001', q=(fr, ar, en), opts=[(fr, ar, en), ...], ans=2,
          exp=(fr, ar, en))        # id, catégorie, niveau et points gardés
    E.write(header="...")          # header : nouveau commentaire de tête (facultatif)
"""
import re

from quiz_gen import s, loc

TRIP = r"\{\s*fr: '((?:[^'\\]|\\.)*)',\s*ar: '((?:[^'\\]|\\.)*)',\s*en: '((?:[^'\\]|\\.)*)',?\s*\}"
OPT = r"text: \{ fr: '((?:[^'\\]|\\.)*)', ar: '((?:[^'\\]|\\.)*)', en: '((?:[^'\\]|\\.)*)' \}"
ARR = re.compile(r"(const \w+: ExamQuestion\[\] = \[)(.*?)(\n\];)", re.S)


def unesc(x):
    return x.replace("\\'", "'").replace('\\n', '\n').replace('\\\\', '\\')


def parse_block(b):
    def trip(key):
        m = re.search(key + r": " + TRIP, b)
        return tuple(unesc(v) for v in m.groups())
    d = dict(
        id=re.search(r"id: '([^']+)'", b).group(1),
        q=trip('question'),
        opts=[tuple(unesc(v) for v in m) for m in re.findall(OPT, b)],
        ans=int(re.search(r"correctAnswer: (\d+)", b).group(1)),
        exp=trip('explanation'),
        points=int(re.search(r"points: (\d+)", b).group(1)),
        difficulty=re.search(r"difficulty: '(\w+)'", b).group(1),
        category=re.search(r"category: '([^']+)'", b).group(1),
    )
    t = re.search(r"timeLimit: (\d+)", b)
    d['timeLimit'] = int(t.group(1)) if t else None
    return d


def block(d):
    out = ['  {', f"    id: {s(d['id'])},", f"    question: {loc(d['q'], 4)},", '    options: [']
    for i, (fr, ar, en) in enumerate(d['opts']):
        out.append(f"      {{ id: {s('abcdefgh'[i])}, text: {{ fr: {s(fr)}, ar: {s(ar)}, en: {s(en)} }} }},")
    out += ['    ],', f"    correctAnswer: {d['ans']},", f"    explanation: {loc(d['exp'], 4)},",
            f"    points: {d['points']},", f"    difficulty: {s(d['difficulty'])},",
            f"    category: {s(d['category'])},"]
    if d.get('timeLimit'):
        out.append(f"    timeLimit: {d['timeLimit']},")
    out.append('  },')
    return '\n'.join(out)


class Exam:
    def __init__(self, path):
        self.path = path
        self.src = open(path, encoding='utf-8').read()
        self.arrays = []      # (nom du tableau, [ids])
        self.Q = {}
        for m in ARR.finditer(self.src):
            ids = []
            for b in re.split(r"\n  \{\n", m.group(2))[1:]:
                d = parse_block(b)
                self.Q[d['id']] = d
                ids.append(d['id'])
            self.arrays.append((m.group(1), ids))
        self.changed = set()

    def dump(self, width=230, only=None):
        for _, ids in self.arrays:
            for i in ids:
                if only and not i.startswith(only):
                    continue
                d = self.Q[i]
                print(f"## {i} [{d['category']}/{d['difficulty']}/{d['points']}]")
                print('   Q:', d['q'][0][:width])
                print('   R:', d['opts'][d['ans']][0][:width])
                print('   E:', d['exp'][0][:width])

    def set(self, qid, **kw):
        assert qid in self.Q, qid
        d = self.Q[qid]
        d.update(kw)
        assert 0 <= d['ans'] < len(d['opts']), qid
        for o in d['opts']:
            assert len(o) == 3, (qid, o)
        self.changed.add(qid)

    def write(self, header=None):
        it = iter(self.arrays)

        def rep(m):
            name, ids = next(it)
            if not ids:
                return m.group(0)   # tableau qui regroupe les autres (…spread)
            return m.group(1) + '\n' + '\n'.join(block(self.Q[i]) for i in ids) + m.group(3)
        out = ARR.sub(rep, self.src)
        if header:
            out = re.sub(r"^/\*\*.*?\*/", '/**\n' + '\n'.join((' * ' + l).rstrip() for l in header.strip().split('\n')) + '\n */', out, count=1, flags=re.S)
        open(self.path, 'w', encoding='utf-8').write(out)
        n = sum(len(ids) for _, ids in self.arrays)
        print(f'{self.path} : {n} questions, {len(self.changed)} modifiées, {sum(d["points"] for d in self.Q.values())} points')
