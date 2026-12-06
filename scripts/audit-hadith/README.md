# Audit d'authenticité des cours

Scripts utilisés pour la revue des invocations (ADIA, décembre 2026).
Corpus : [fawazahmed0/hadith-api](https://github.com/fawazahmed0/hadith-api)
(six recueils + Muwaṭṭa', degrés d'al-Albānī, al-Arna'ūṭ, Zubayr ‘Alī Zay,
Abū Ghudda) et le Coran (api.alquran.cloud).

```bash
cd scripts/audit-hadith
python3 fetch_corpus.py                          # une fois (≈ 60 Mo, dans .corpus/)
python3 refs_grades.py ../../src/lib/data/courses/siyam/lessons
python3 arabic_text.py ../../src/lib/data/courses/siyam/lessons
python3 structure.py   ../../src/lib/data/courses/siyam/lessons --sections
python3 find.py "إنما الأعمال بالنيات" bukhari muslim
```

Règle appliquée : une chaîne discutée (un seul vérificateur la juge faible,
rapporteur non nommé ou seulement « maqbūl », combinaison critiquée) est
retirée, même si al-Albānī la juge bonne. Une citation hors corpus doit être
vérifiée à la main avant d'être gardée. Numérotation de Muslim : ‘Abd al-Bāqī.
