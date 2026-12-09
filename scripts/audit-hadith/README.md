# Audit d'authenticité des cours

Scripts utilisés pour la revue des invocations (ADIA, décembre 2026).
Corpus : [fawazahmed0/hadith-api](https://github.com/fawazahmed0/hadith-api)
(six recueils + Muwaṭṭa', degrés d'al-Albānī, al-Arna'ūṭ, Zubayr ‘Alī Zay,
Abū Ghudda) et le Coran (api.alquran.cloud).

## Contrôle complet (avant chaque push)

```bash
python3 scripts/audit-hadith/verifier.py         # tous les contrôles, tout le site, en parallèle (≈ 1 min 30)
python3 scripts/audit-hadith/verifier.py --maj   # après examen à la main : les constats actuels deviennent la référence
git config core.hooksPath .githooks              # une fois par clone : active le contrôle avant chaque push
```

`verifier.py` lance align_blocks, align_refs, align_arabic, arabic_text, check_numbers,
refs_grades et check_verses (fr, en) sur chaque cours, check_sources et musnad sur tout le
site, check_quiz sur chaque quiz et chaque examen. Les constats déjà examinés sont dans
`verifier_connus.txt` (faux positifs connus, hadiths faibles nommés pour expliquer leur retrait,
versets que check_quiz ne lit pas en fr/en) : seul un constat nouveau fait échouer le contrôle.
Le déclencheur `.githooks/pre-push` le lance quand le push touche aux cours, quiz, examens ou
scripts d'audit, et bloque le push en cas de constat nouveau (`git push --no-verify` pour passer
outre). Il lui faut le corpus (`fetch_corpus.py`) et la bibliothèque Shamela locale.

Affichage : `crawl_local.py` parcourt toutes les pages d'une version construite en local
(`npx next build && npx next start -p 3917 &`, puis `python3 scripts/audit-hadith/crawl_local.py
http://localhost:3917 .`) et relève code HTTP, langue et sens d'écriture, Markdown non rendu
(gras collé à une lettre…), « undefined », caractère abîmé, liens internes cassés et leçons
nettement plus courtes dans une langue. Le site en ligne est derrière le contrôle anti-robot de
Vercel : on parcourt la version locale, construite depuis le même commit.

## Contrôles un par un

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

# Bibliothèque Shamela locale (livres listés dans LIVRES.md)
python3 shamela_local.py compte 10906 1673         # pages sur le disque / dans l'index
python3 shamela_local.py page 21713 3 460          # texte d'une page imprimée (tome, page)
python3 shamela_local.py cherche 22649 "بجاه"      # pages qui contiennent le motif
python3 check_sources.py ../../src/lib/data/courses   # citations hors corpus vérifiées à leur page (Siyar, Fatḥ…)
python3 check_sources.py <cours> --voir                # avec le passage le plus proche dans le livre
python3 musnad.py                                    # hadiths du Musnad cités : jugement d'al-Arna'ūṭ, texte, tome et page
python3 musnad.py 1655                               # lire un hadith du Musnad et ses notes

# Livres de référence hors corpus (turath.io = numéros de shamela.ws)
python3 turath.py cherche "إن هذا العلم دين" muslim   # dans un livre (alias ou numéro)
python3 turath.py page ibnsalah 96                   # texte entier d'une page
python3 turath.py livres                             # alias : muslim (avec la Muqaddima),
                                                     # bukhari (titres de chapitres), ibnsalah,
                                                     # nukhba, nuzha, siyar, mizan, maqasid, mawduat
                                                     # jami (Ibn Rajab), fath, nawawi (Sharh Muslim),
                                                     # adhkar, ahmad (avec al-Arna'ut), tabarani ;
                                                     # usul : waraqat, risala, rawda, mustasfa,
                                                     # itisam, muwafaqat, ashbah, furuq, khaldun,
                                                     # manaqib, tarikhbaghdad, jamibayan, masail,
                                                     # marifa, ikhtilaf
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

Paroles de savants, définitions et faits d'histoire (cours de Mustalah) : gardés
seulement s'ils ont été lus avec `turath.py` dans l'ouvrage cité (Muqaddima
d'Ibn as-Salah, Nukhbat al-Fikar et Nuzhat an-Nazar d'Ibn Hajar, introduction
du Sahih de Muslim, Siyar et Mizan d'adh-Dhahabi…). Le corpus ne contient pas
l'introduction de Muslim (numéros vides) : la citer « Muslim, introduction de
son Sahih, n° 5 », pas « Muslim 5 ».
