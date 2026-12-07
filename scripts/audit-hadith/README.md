# Audit d'authenticité des cours

Scripts utilisés pour la revue des invocations (ADIA, décembre 2026).
Corpus : [fawazahmed0/hadith-api](https://github.com/fawazahmed0/hadith-api)
(six recueils + Muwaṭṭa', degrés d'al-Albānī, al-Arna'ūṭ, Zubayr ‘Alī Zay,
Abū Ghudda) et le Coran (api.alquran.cloud).

```bash
cd scripts/audit-hadith
python3 fetch_corpus.py                 # une fois (≈ 60 Mo, dans .corpus/)
L=../../src/lib/data/courses/adia/lessons

# Authenticité
python3 refs_grades.py   $L             # degrés des références des Sunan
python3 arabic_text.py   $L             # chaque texte arabe cité existe-t-il dans le corpus ?
python3 check_numbers.py $L [--tout]    # le numéro cité contient-il le texte cité ?

# Alignement fr / en / ar
python3 align_blocks.py  $L [--court]   # mêmes sections et mêmes blocs
python3 align_refs.py    $L             # mêmes références, invocation par invocation
python3 align_arabic.py  $L             # l'arabe cité en fr/en figure dans l'ar

# Outils
python3 find.py "إنما الأعمال بالنيات" bukhari muslim   # chercher un texte
python3 ayah.py 2:255 7:205             # verset + Hamidullah + Saheeh International
python3 structure.py $L --sections      # inventaire des sections (ancien)

# Résolutions de l'Académie internationale du fiqh islamique (OCI)
python3 iifa.py index                   # une fois : les ~260 résolutions dans .corpus/
python3 iifa.py cherche "التأمين"       # numéro, titre et lien
python3 iifa.py lit 9 ["التأمين التجاري"]  # texte entier, ou les phrases qui contiennent le mot
```

`prune.py` : suppressions identiques dans les trois langues, par position (section, ligne
de tableau, puce, question).

`patch_text.py` : remplacements exacts (chaque ancien texte doit apparaître
une seule fois), pour les éditions par script.

Une leçon est « propre » quand les six contrôles ne laissent que des faux
positifs connus : graphies (السموات / السماوات), « و{قل » entre accolades dans
le corpus, maximes et paroles de savants vérifiées à la main.

Règle appliquée : une chaîne discutée (un seul vérificateur la juge faible,
rapporteur non nommé ou seulement « maqbūl », combinaison critiquée) est
retirée, même si al-Albānī la juge bonne. En cas de doute, ou pour toute
information sans source (hadith, parole de savant, règle de fiqh, conseil
présenté comme établi), on retire. Numérotation de Muslim : ‘Abd al-Bāqī.

Verdicts contemporains (banque, assurance, devises…) : gardés seulement s'ils
reprennent une résolution de l'Académie dont le numéro, la session et le texte
ont été lus avec `iifa.py`. Citer « résolution n° 9, 2ᵉ session (Djeddah, 1985) » :
le site écrit les numéros entre parenthèses dans un ordre qui varie.
