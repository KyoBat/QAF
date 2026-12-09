"""Lance tous les contrôles d'authenticité et d'alignement sur tout le site, en parallèle,
et échoue s'il apparaît un constat qui n'est pas dans verifier_connus.txt.

Usage :
  python3 verifier.py            # contrôle complet (≈ 1 à 2 min) ; code 1 si constat nouveau
  python3 verifier.py --maj      # après examen à la main : les constats actuels deviennent la référence

Contrôles : align_blocks, align_refs, align_arabic, arabic_text, check_numbers, refs_grades,
check_verses (fr, en) sur chaque cours ; check_sources (bibliothèque Shamela locale) et musnad
sur tout le site ; check_quiz sur chaque quiz et chaque examen ; aucun caractère abîmé (« \ufffd ») dans les données.
Les constats déjà examinés (faux positifs connus, hadiths faibles cités pour expliquer leur
retrait…) sont dans verifier_connus.txt : seul un constat nouveau fait échouer le contrôle.
"""
import os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.normpath(os.path.join(HERE, '..', '..', 'src', 'lib', 'data'))
COURS = os.path.join(DATA, 'courses')
CONNUS = os.path.join(HERE, 'verifier_connus.txt')

# Lignes qui disent « rien à signaler ».
PROPRE = [re.compile(p) for p in (
    r': 0 écarts$', r': aligné$', r': ok$', r'^écarts : 0$', r'^--- versets',
    r'^\d+ questions, 0 remarque', r'^Bilan : ACCEPTÉ \d+ — ',
)]


def taches():
    t = []
    for c in sorted(os.listdir(COURS)):
        d = os.path.join(COURS, c, 'lessons')
        if not os.path.isdir(d):
            continue
        for s in ('align_blocks', 'align_refs', 'align_arabic', 'arabic_text', 'check_numbers', 'refs_grades'):
            t.append((f'{s} {c}', [f'{s}.py', d]))
        for lang in ('fr', 'en'):
            t.append((f'check_verses {lang} {c}', ['check_verses.py', d, lang]))
    t.append(('check_sources', ['check_sources.py', COURS]))
    t.append(('musnad', ['musnad.py']))
    for racine in ('quizzes', 'exams'):
        for dp, _, fs in os.walk(os.path.join(DATA, racine)):
            for f in sorted(fs):
                if f.endswith('.ts') and f not in ('index.ts', 'types.ts', 'categories.ts'):
                    p = os.path.join(dp, f)
                    t.append((f'check_quiz {os.path.relpath(p, DATA)}', ['check_quiz.py', p]))
    return t


def lance(tache):
    nom, args = tache
    r = subprocess.run([sys.executable] + args, cwd=HERE, capture_output=True, text=True)
    return nom, r.returncode, r.stdout, r.stderr


def constats(nom, code, out, err):
    """Lignes à examiner, sans numéros de ligne ni compteurs qui bougent à chaque modification."""
    if code not in (0, 1) or 'Traceback' in err:
        return [f'{nom} | ÉCHEC DU SCRIPT : {err.strip().splitlines()[-1] if err.strip() else code}']
    lignes = out.splitlines()
    if nom == 'check_sources':
        lignes = lignes[:next((i for i, l in enumerate(lignes) if l.startswith('=== Bilan')), len(lignes))]
    res = []
    for l in lignes:
        l = re.sub(r'\s+', ' ', l).strip()
        if not l or any(p.search(l) for p in PROPRE):
            continue
        if nom.startswith('check_numbers'):
            m = re.match(r'== (.+?) : (\d+) erreur', l)
            if m:
                if m.group(2) == '0':
                    continue
                l = f'== {m.group(1)} : {m.group(2)} erreur(s)'
        if nom == 'musnad' and l.startswith('Bilan'):
            l = re.sub(r' — .*', '', l)
        l = re.sub(r'\bl\.\s*\d+\s*', '', l)
        res.append(f'{nom} | {l}')
    return res


def main():
    maj = '--maj' in sys.argv
    ts = taches()
    with ThreadPoolExecutor(max_workers=os.cpu_count() or 4) as ex:
        resultats = list(ex.map(lance, ts))
    actuels = {c for r in resultats for c in constats(*r)}
    for dp, _, fs in os.walk(DATA):
        for fn in fs:
            if fn.endswith('.ts'):
                p = os.path.join(dp, fn)
                for i, l in enumerate(open(p, encoding='utf-8'), 1):
                    if '\ufffd' in l:
                        actuels.add(f'caractères | {os.path.relpath(p, DATA)} : caractère abîmé « \ufffd »')
    actuels = sorted(actuels)
    if maj:
        with open(CONNUS, 'w', encoding='utf-8') as h:
            h.write('\n'.join(actuels) + '\n')
        print(f'{len(actuels)} constats enregistrés comme connus dans {os.path.basename(CONNUS)}.')
        return 0
    connus = set()
    if os.path.exists(CONNUS):
        connus = {l.rstrip('\n') for l in open(CONNUS, encoding='utf-8') if l.strip()}
    nouveaux = [c for c in actuels if c not in connus]
    disparus = sorted(connus - set(actuels))
    print(f'{len(ts)} contrôles, {len(actuels)} constats, dont {len(nouveaux)} nouveaux.')
    if disparus:
        print(f'{len(disparus)} constats connus ont disparu (corrigés ?) : lancez --maj pour les ôter de la liste.')
    if nouveaux:
        print('\nConstats nouveaux :')
        for c in nouveaux:
            print('  ' + c)
        print('\nCorrigez-les, ou, après vérification à la main, lancez : python3 scripts/audit-hadith/verifier.py --maj')
        return 1
    print('Aucun constat nouveau.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
