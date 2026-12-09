"""Vérifie que chaque citation coranique (﴿…﴾ ou « … » suivie d'une référence) est
un extrait exact de la traduction Hamidullah des versets cités.
Usage : python3 check_verses.py <dossier lessons> <lang:fr|en>"""
import json, os, re, sys, unicodedata, subprocess
AUDIT='/home/karim/ZadAcademy/rabbi-zidni-ilma/scripts/audit-hadith'
C=os.path.join(AUDIT,'.corpus','ayahs')
FR={'At-Tur':52,'Adh-Dhariyat':51,'Al-Qamar':54,'An-Naml':27,"Al-Anbiya'":21,'Al-Jathiyah':45,'Sad':38,'Maryam':19,'Al-Ikhlas':112,'Al-Fatihah':1,'Al-Bayyinah':98,'Nuh':71,'As-Sajdah':32,'Al-Kawthar':108,'Al-Haqqah':69,'Al-Qadr':97,'Ya-Sin':36,'At-Takwir':81,'As-Saffat':37,'Al-Qiyamah':75,'Al-Infitar':82,'Al-Jinn':72,'Fatir':35,'Hud':11,'Al-Bayyina':98,'An-Najm':53,'Al-Hashr':59,'Ta-Ha':20,'Ar-Rum':30,"An-Nisa'":4,'An-Nur':24,"Al-Ma'idah":5,'Al-Hujurat':49,'Al-Baqarah':2,"Al 'Imran":3,
    "Al-Isra'":17,"Al-Mu'minun":23,'At-Talaq':65,'Al-Ahzab':33,'Al-Mumtahanah':60,'At-Tahrim':66,'Al-Furqan':25,"Al-An'am":6,'Al-Kahf':18,'Al-Hadid':57,'At-Tawbah':9,'Az-Zumar':39,'Yunus':10,'Al-Ankabut':29,'Ar-Ra\'d':13,'Fussilat':41,'Qaf':50,'Al-Mulk':67,'Al-Asr':103,'Al-Imran':3,'Al-A\'raf':7,'Ibrahim':14,'An-Nahl':16,'Al-Anfal':8,'Yusuf':12,'Luqman':31,'Muhammad':47,'Ash-Shura':42,'Al-Hajj':22,'Al-Insan':76,'At-Taghabun':64,'Ghafir':40,'Al-Hijr':15,'Al-Qasas':28,'Al-Fath':48,'Al-Mujadilah':58,'As-Saff':61,"Al-Jumu'ah":62,'Hud':11,"Al-A'la":87,"Saba'":34,'Ash-Shams':91,'Ash-Sharh':94,'Al-Hashr':59,'Al-Baqarah':2,'Az-Zalzalah':99,'Al-Ma\'arij':70,'Fatir':35,'Al-Mu\'minun':23,'Ar-Rahman':55,'Al-Waqi\'ah':56,'Al-Ahqaf':46,'Ash-Shu\'ara\'':26,'Az-Zukhruf':43,'Al-Isra':17}
EN={'At-Tur':52,'Adh-Dhariyat':51,'Al-Qamar':54,'An-Naml':27,"Al-Anbiya'":21,'Al-Jathiyah':45,'Sad':38,'Maryam':19,'Al-Ikhlas':112,'Al-Fatihah':1,'Al-Bayyinah':98,'Nuh':71,'As-Sajdah':32,'Al-Kawthar':108,'Al-Haqqah':69,'Al-Qadr':97,'Ya-Sin':36,'At-Takwir':81,'As-Saffat':37,'Al-Qiyamah':75,'Al-Infitar':82,'Al-Jinn':72,'Fatir':35,'Hud':11,'Al-Bayyina':98,'An-Najm':53,'Al-Hashr':59,'Ta-Ha':20,'Ar-Rum':30,'An-Nisa':4,'An-Nur':24,"Al-Ma'idah":5,'Al-Hujurat':49,'Al-Baqarah':2,"Al 'Imran":3,
    "Al-Isra'":17,"Al-Mu'minun":23,'At-Talaq':65,'Al-Ahzab':33,'Al-Mumtahanah':60,'At-Tahrim':66,'Al-Furqan':25,"Al-An'am":6,'Al-Kahf':18,'Al-Hadid':57,'At-Tawbah':9,'Az-Zumar':39,'Yunus':10,'Al-Ankabut':29,'Ar-Ra\'d':13,'Fussilat':41,'Qaf':50,'Al-Mulk':67,'Al-Asr':103,'Al-Imran':3,'Al-A\'raf':7,'Ibrahim':14,'An-Nahl':16,'Al-Anfal':8,'Yusuf':12,'Luqman':31,'Muhammad':47,'Ash-Shura':42,'Al-Hajj':22,'Al-Insan':76,'At-Taghabun':64,'Ghafir':40,'Al-Hijr':15,'Al-Qasas':28,'Al-Fath':48,'Al-Mujadilah':58,'As-Saff':61,"Al-Jumu'ah":62,'Hud':11,"Al-A'la":87,"Saba'":34,'Ash-Shams':91,'Ash-Sharh':94,'Al-Hashr':59,'Al-Baqarah':2,'Az-Zalzalah':99,'Al-Ma\'arij':70,'Fatir':35,'Al-Mu\'minun':23,'Ar-Rahman':55,'Al-Waqi\'ah':56,'Al-Ahqaf':46,'Ash-Shu\'ara\'':26,'Az-Zukhruf':43,'Al-Isra':17}

EXTRA={'An-Nisa':4,"Al-'Imran":3,'As-Sajda':32,'Al-Muddathir':74,"Al-Jumu'a":62,"Al-Jumu'ah":62,'Al-Baqara':2,'Taha':20,"Ash-Shu'ara":26,'Al-Mumtahana':60,'At-Tawba':9,'An-Nasr':110,"Al-Anbiya":21,'Al-Mujadala':58,'Al-Mujadalah':58,"Al-Ma'ida":5,'Al-Maida':5,"Al-Ma'un":107,'Al-Muzzammil':73,'Al-Hujurat':49,'Ad-Duha':93,'Al-Alaq':96,"Al-'Alaq":96,'Al-Falaq':113,'An-Nas':114,'Al-Kafirun':109,'Al-Fajr':89,'Al-Layl':92,'Al-Mutaffifin':83,'Al-Munafiqun':63,'Ad-Dukhan':44,'Saba':34,'At-Tin':95,'Quraysh':106,'Al-Masad':111,'An-Naba':78,"An-Naba'":78,'Al-Ghashiyah':88,'Al-Balad':90,'Al-Buruj':85,'Al-Muddaththir':74,'Abasa':80,"Al-Waqi'a":56,'Al-Mulk':67,'Al-Hijr':15,"Al-A'la":87,'Al-Insan':76,'Al-Muminun':23,"Al-Mu'minoun":23,'Al-Ahzab':33,'Al-Nur':24,'Al-Isra':17,'Ibrahim':14,'Nuh':71,'Al-Hashr':59,'Al-Qalam':68,'Al-Mursalat':77,'Al-Kahf':18,'Al-Fil':105,"Al-'Ankabut":29,"An-Nisa'":4,"Aal 'Imran":3}
for _k,_v in EXTRA.items(): FR.setdefault(_k,_v); EN.setdefault(_k,_v)
lang=sys.argv[2]; ED='fr.hamidullah' if lang=='fr' else 'en.sahih'
def strip(s): return ''.join(c for c in unicodedata.normalize('NFKD',s) if not unicodedata.combining(c)).replace('’',"'").replace('‘',"'").replace('ʿ',"'").replace('ʾ',"'")
def letters(s): return re.sub(r'[^a-z0-9]','',strip(s).lower())
def verse(s,a):
    p=os.path.join(C,f'{s}_{a}.json')
    if not os.path.exists(p): subprocess.run(['python3','ayah.py',f'{s}:{a}'],cwd=AUDIT,capture_output=True)
    for e in json.load(open(p))['data']:
        # La copie de Hamidullah du corpus a perdu le « Ṣ » de « Ṣadaqâts » (At-Tawba 60) : « ?adaqâts ».
        if e['edition']['identifier']==ED: return e['text'].replace('?adaq','Sadaq')
NAMES=FR if lang=='fr' else EN
nm='|'.join(re.escape(k) for k in sorted(NAMES,key=len,reverse=True))
REF=re.compile(rf"({nm})\s*:\s*(\d+)(?:\s*[-–]\s*(\d+))?((?:\s*,\s*\d+)*)")
bad=0
for les in sorted(os.listdir(sys.argv[1])):
    f=os.path.join(sys.argv[1],les,lang+'.ts')
    if not os.path.exists(f): continue
    t=strip(open(f,encoding='utf-8').read())
    cited=set()
    for m in REF.finditer(t):
        s=NAMES[m.group(1)]; a=int(m.group(2)); b=int(m.group(3) or a)
        for x in range(a,b+1): cited.add((s,x))
        for x in re.findall(r'\d+',m.group(4) or ''): cited.add((s,int(x)))
    pool={k:letters(verse(*k) or '') for k in cited}
    allv=''.join(pool[k] for k in sorted(pool))
    quotes=[q for q in re.findall(r'﴿([^﴾]*)﴾',t)]
    for m in re.finditer(r'«([^»]{8,}?)»[\s*>—\-]*[\(\[]\s*(?:Sourate\s+|Surah\s+)?('+nm+r')\s*:',t): quotes.append(m.group(1))
    for q in quotes:
        for part in re.split(r'…|\.\.\.',q):
            L=letters(part)
            if len(L)<12: continue
            if L not in allv:
                bad+=1; print(f'{les}: NON TROUVÉ « {part.strip()[:110]} »')
print('écarts :',bad)
