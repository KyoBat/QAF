"""Suppressions identiques dans les trois langues d'une leçon, par position.

Les versions fr/en/ar étant alignées (mêmes titres, mêmes blocs), on désigne
une section par son numéro dans la liste des titres (## à ####, sans les titres
« Texte arabe » / « Traduction »), puis :
  Lesson(dir).show()                       liste numérotée des titres (fr)
  L.drop(i)                                supprime la section i et ses sous-sections
  L.rows(i, [k, ...])                      supprime les lignes de données k (0 = 1re) du tableau de la section i
  L.items(i, [k, ...])                     supprime les puces / items numérotés k de la section i
  L.details(i, {fr, en, ar})               remplace le contenu d'un <details> (réponse d'un cas pratique)
  L.sub(lang, old, new)                    remplacement exact (une seule occurrence) dans une langue
  L.save()                                 écrit les trois fichiers (contrôle : même nombre de titres)
"""
import re

FMT = re.compile(r'^#### (?:Texte|Traduction|Arabic|English Translation|Translation|النص العربي|French)', re.I)
HEAD = re.compile(r'^(#{2,4}) .*$', re.M)


class Lesson:
    def __init__(self, path):
        self.path = path.rstrip('/')
        self.t = {l: open(f"{self.path}/{l}.ts", encoding='utf-8').read() for l in ('fr', 'en', 'ar')}

    def heads(self, l):
        return [h for h in HEAD.finditer(self.t[l]) if not FMT.match(h.group(0))]

    def show(self, lang='fr'):
        for i, h in enumerate(self.heads(lang)):
            print(f"{i:3} {h.group(0)[:90]}")

    def idx(self, title, after=None):
        """Numéro du premier titre (fr) contenant title, après le titre after s'il est donné."""
        hs = [h.group(0) for h in self.heads('fr')]
        start = 0 if after is None else self.idx(after) + 1
        for i in range(start, len(hs)):
            if title in hs[i]:
                return i
        raise KeyError(title)

    def _span(self, l, i):
        hs = self.heads(l)
        h = hs[i]
        lvl = len(h.group(1))
        end = len(self.t[l].rstrip().rstrip('`;').rstrip())
        for g in hs[i + 1:]:
            if len(g.group(1)) <= lvl:
                end = g.start()
                break
        else:
            m = re.search(r'\n---\s*\n', self.t[l][h.end():])
        return h.start(), end

    def _body(self, l, i):
        """Du titre i au titre suivant, quel que soit son niveau."""
        hs = self.heads(l)
        a = hs[i].end()
        b = hs[i + 1].start() if i + 1 < len(hs) else len(self.t[l])
        return a, b

    def drop(self, i):
        n = {l: len(self.heads(l)) for l in self.t}
        assert len(set(n.values())) == 1, n
        for l in self.t:
            a, b = self._span(l, i)
            self.t[l] = self.t[l][:a] + self.t[l][b:]

    def rows(self, i, ks):
        for l in self.t:
            a, b = self._body(l, i)
            lines = self.t[l][a:b].split('\n')
            data = [j for j, x in enumerate(lines) if x.startswith('|') and not re.match(r'^\|[-| :]+\|$', x.strip())]
            data = data[1:]  # en-tête
            for k in ks:
                assert k < len(data), (l, i, k, len(data))
            for j in sorted((data[k] for k in ks), reverse=True):
                del lines[j]
            self.t[l] = self.t[l][:a] + '\n'.join(lines) + self.t[l][b:]

    def rowsub(self, i, k, new):
        """Remplace la ligne de données k du tableau de la section i ; new = {langue: ligne}."""
        for l in self.t:
            a, b = self._body(l, i)
            lines = self.t[l][a:b].split('\n')
            data = [j for j, x in enumerate(lines) if x.startswith('|') and not re.match(r'^\|[-| :]+\|$', x.strip())][1:]
            lines[data[k]] = new[l]
            self.t[l] = self.t[l][:a] + '\n'.join(lines) + self.t[l][b:]

    def answer(self, i, new):
        """Remplace le corps de la question i (jusqu'au séparateur ---) ; new = {langue: texte}."""
        for l in self.t:
            a, b = self._body(l, i)
            body = self.t[l][a:b]
            m = re.search(r'\n---', body)
            end = a + (m.start() if m else len(body))
            self.t[l] = self.t[l][:a] + '\n\n' + new[l].strip() + '\n' + self.t[l][end:]

    def details(self, i, new):
        """Remplace le contenu d'un <details> de la section i (après <summary>) ; new = {langue: texte}."""
        for l in self.t:
            a, b = self._body(l, i)
            body = self.t[l][a:b]
            m = re.search(r'(<summary>.*?</summary>\n)(.*?)(</details>)', body, re.S)
            assert m, (l, i)
            body = body[:m.start(2)] + '\n' + new[l].strip() + '\n\n' + body[m.end(2):]
            self.t[l] = self.t[l][:a] + body + self.t[l][b:]

    def faq(self, i, ks):
        """Supprime les questions ks (0 = 1re) d'une section de FAQ en paragraphes séparés par ---."""
        for l in self.t:
            a, b = self._body(l, i)
            blocks = self.t[l][a:b].split('\n---\n')
            for k in ks:
                assert k < len(blocks) - 1, (l, i, k, len(blocks))
            blocks = [x for j, x in enumerate(blocks) if j not in ks]
            self.t[l] = self.t[l][:a] + '\n---\n'.join(blocks) + self.t[l][b:]

    def items(self, i, ks):
        for l in self.t:
            a, b = self._body(l, i)
            lines = self.t[l][a:b].split('\n')
            it = [j for j, x in enumerate(lines) if re.match(r'^\s*(?:[-*]|\d+\.)\s', x)]
            for k in ks:
                assert k < len(it), (l, i, k, len(it))
            for j in sorted((it[k] for k in ks), reverse=True):
                del lines[j]
            self.t[l] = self.t[l][:a] + '\n'.join(lines) + self.t[l][b:]

    def sub(self, l, old, new):
        n = self.t[l].count(old)
        assert n == 1, (l, n, old[:70])
        self.t[l] = self.t[l].replace(old, new)

    def save(self):
        n = {l: len(self.heads(l)) for l in self.t}
        assert len(set(n.values())) == 1, n
        for l, s in self.t.items():
            s = re.sub(r'\n(---\n\n)+---\n', '\n---\n', s)          # séparateurs doublés
            s = re.sub(r'\n{3,}', '\n\n', s)
            assert s.count('`') == 2 and '${' not in s, l
            open(f"{self.path}/{l}.ts", 'w', encoding='utf-8').write(s)
        print('ok', self.path.split('/')[-1], n)
