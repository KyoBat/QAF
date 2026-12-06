"""Remplacements exacts (chaque ancien texte doit apparaître une seule fois).
Usage : from patch_text import apply ; apply(chemin, [(ancien, nouveau), ...])"""
def apply(path, edits):
    s = open(path, encoding='utf-8').read()
    for i, (old, new) in enumerate(edits):
        n = s.count(old)
        if n != 1:
            raise SystemExit(f"{path}: édition {i} trouvée {n} fois : {old[:70]!r}")
        s = s.replace(old, new)
    if '${' in s.split('export const content = `', 1)[-1]:
        raise SystemExit(f"{path}: ${{ dans le contenu")
    open(path, 'w', encoding='utf-8').write(s)
    print(f"ok {path} ({len(edits)} éditions)")
