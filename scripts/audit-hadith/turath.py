#!/usr/bin/env python3
"""Livres de la bibliothèque turath.io (mêmes numéros que shamela.ws).

Sert à vérifier une parole de savant, une définition ou un fait dans l'ouvrage
qui le rapporte, quand il n'est pas dans le corpus des recueils de hadith.

    python3 turath.py cherche "إن هذا العلم دين" [livre ...]
    python3 turath.py page LIVRE PAGE_ID      # texte entier d'une page
    python3 turath.py livres                  # alias connus

LIVRE : un alias (muslim, nukhba, nuzha, ibnsalah, mizan, siyar, …) ou un
numéro. Lien d'une page : https://shamela.ws/book/<livre>/<page_id>.
"""
import hashlib
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

API = 'https://api.turath.io'
CACHE = Path(__file__).with_name('.corpus') / 'turath'

# Alias -> numéro (vérifié par le titre que renvoie l'API).
LIVRES = {
    'muslim': 1727,       # صحيح مسلم، ت عبد الباقي (avec la Muqaddima)
    'bukhari': 1681,      # صحيح البخاري، ط السلطانية (titres de chapitres)
    'ibnsalah': 22870,    # مقدمة ابن الصلاح، ت عتر
    'nukhba': 5940,       # نخبة الفكر، ابن حجر
    'nuzha': 1565,        # نزهة النظر، ابن حجر، ت عتر
    'siyar': 10906,       # سير أعلام النبلاء، الذهبي، ط الرسالة
    'mizan': 1692,        # ميزان الاعتدال، الذهبي
    'maqasid': 1266,      # المقاصد الحسنة، السخاوي
    'mawduat': 882,       # الموضوعات، ابن الجوزي
    'jami': 4268,         # جامع العلوم والحكم، ابن رجب، ت الأرنؤوط
    'fath': 1673,         # فتح الباري، ابن حجر، ط السلفية
    'nawawi': 1711,       # شرح النووي على مسلم
    'adhkar': 1956,       # الأذكار للنووي، ت الأرنؤوط
    'ahmad': 25794,       # مسند أحمد، ط الرسالة (avec les jugements d'al-Arna'ūṭ)
    'tabarani': 1733,     # المعجم الكبير للطبراني
    'waraqat': 6297,      # الورقات، الجويني
    'risala': 8180,       # الرسالة، الشافعي، ت شاكر
    'manaqib': 22797,     # مناقب الشافعي، البيهقي
    'itisam': 21720,      # الاعتصام، الشاطبي، ت الهلالي
    'muwafaqat': 11435,   # الموافقات، الشاطبي
    'ashbah': 21719,      # الأشباه والنظائر، السيوطي
    'tarikhbaghdad': 736, # تاريخ بغداد، الخطيب، ت بشار
    'rawda': 12010,       # روضة الناظر، ابن قدامة، ت شعبان
    'mustasfa': 5459,     # المستصفى، الغزالي
    'khaldun': 12320,     # تاريخ ابن خلدون (المقدمة في الجزء الأول)
    'furuq': 2215,        # الفروق، القرافي
    'jamibayan': 22367,   # جامع بيان العلم وفضله، ابن عبد البر
    'masail': 21487,      # مسائل الإمام أحمد، رواية أبي داود
    'marifa': 2863,       # معرفة السنن والآثار، البيهقي
    'ikhtilaf': 1021,     # اختلاف الحديث، الشافعي
    'bidaya': 21739,      # بداية المجتهد ونهاية المقتصد، ابن رشد الحفيد
    'rafmalam': 4118,     # رفع الملام عن الأئمة الأعلام، ابن تيمية
}


def get(chemin, **params):
    params['ver'] = 3
    url = f"{API}/{chemin}?{urllib.parse.urlencode(params)}"
    CACHE.mkdir(parents=True, exist_ok=True)
    f = CACHE / (hashlib.md5(url.encode()).hexdigest() + '.json')
    if f.exists():
        return json.loads(f.read_text())
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    for essai in range(3):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                d = json.loads(r.read().decode())
            f.write_text(json.dumps(d, ensure_ascii=False))
            return d
        except Exception as e:  # réseau
            if essai == 2:
                raise
            time.sleep(2)


def livre(x):
    return int(LIVRES.get(x, x))


def sans_balises(t):
    return re.sub(r'<[^>]+>', '', t).replace('&quot;', '"')


def cherche(texte, livres):
    cibles = [livre(x) for x in livres] or [None]
    for b in cibles:
        params = {'q': texte}
        if b:
            params['book'] = b
        d = get('search', **params)
        print(f"== {texte}  ({'livre ' + str(b) if b else 'toute la bibliothèque'}) : {d.get('count')} résultats")
        for r in d['data'][:12]:
            m = json.loads(r['meta'])
            print(f"[{r['book_id']}] {m['book_name'][:70]} — {m.get('author_name', '')[:30]}"
                  f" | t.{m.get('vol')} p.{m.get('page')} | https://shamela.ws/book/{r['book_id']}/{m.get('page_id')}")
            print('   ', sans_balises(r['snip']).replace('\n', ' ')[:300])


def page(b, pid):
    d = get('page', book_id=livre(b), pg=int(pid))
    m = json.loads(d['meta'])
    print(f"{m['book_name']} — {m.get('author_name', '')} | t.{m.get('vol')} p.{m.get('page')}"
          f" | {' > '.join(m.get('headings') or [])}")
    print(f"https://shamela.ws/book/{livre(b)}/{pid}\n")
    print(d['text'])


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or a[0] not in ('cherche', 'page', 'livres'):
        print(__doc__)
    elif a[0] == 'cherche':
        cherche(a[1], a[2:])
    elif a[0] == 'page':
        page(a[1], a[2])
    else:
        for k, v in LIVRES.items():
            print(f"{k:10} {v}")
