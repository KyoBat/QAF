"""Compare les références (hadith + Coran) des trois langues, leçon par leçon
et invocation par invocation. Usage : python3 align_refs.py <dossier lessons>"""
import collections, os, re, sys, unicodedata

def strip(s):
    s = ''.join(c for c in unicodedata.normalize('NFKD', s) if not unicodedata.combining(c))
    return s.replace('’', "'").replace('‘', "'").replace('ʿ', "'").replace('ʾ', "'")

BOOKS = [('bukhari', r"(?:al-|Al-)?Bukhari|البخاري"), ('muslim', r"(?<![A-Za-z])Muslim(?![A-Za-z])|مسلم(?![ا-ي])"),
         ('abudawud', r"Ab[ui]\s*Dawud|ابي داود|ابو داود"), ('tirmidhi', r"Tirmidhi|الترمذي"),
         ('nasai', r"Nasa'?i|النسايي|النسائي"), ('ibnmajah', r"Ibn\s*Maja[h]?|ابن ماجه|ابن ماجة"),
         ('malik', r"Muwatta|الموطا"), ('ahmad', r"Musnad|Ahmad(?![a-z])|احمد")]
SUR = {3: r"Aal 'Imran|Al-?\s?'?Imran|Al 'Imran|ال عمران", 7: r"Al-A'raf|الاعراف", 33: r"Al-Ahzab|الاحزاب",
       6: r"Al-An'am|الانعام", 21: r"Al-Anbiya'?|الانبياء", 2: r"[Aa]l-Baqara[h]?|البقرة", 113: r"Al-Falaq|الفلق",
       25: r"Al-Furqan|الفرقان", 112: r"Al-Ikhlas|الاخلاص", 76: r"Al-Insan|الانسان", 17: r"Al-Isra'?|الاسراء",
       60: r"Al-Mumtahana[h]?|الممتحنة", 114: r"An-Nas(?![a-z])|الناس", 16: r"An-Nahl|النحل", 4: r"An-Nisa'?|النساء",
       24: r"An-Nur|النور", 30: r"Ar-Rum|الروم", 26: r"Ash-Shu'ara'?|الشعراء", 9: r"At-Tawba[h]?|التوبة",
       39: r"Az-Zumar|الزمر", 37: r"As-Saffat|الصافات", 14: r"Ibrahim|ابراهيم", 50: r"Qaf|(?<![ا-ي])ق(?![ا-ي])",
       20: r"Ta-?[Hh]a|طه", 71: r"Nuh|نوح", 25.1: r"Al-Furqan", 23: r"Al-Mu'minun|المومنون", 59: r"Al-Hashr|الحشر",
       66: r"At-Tahrim|التحريم", 5: r"Al-Ma'ida(?:h)?|المايدة", 74: r"Al-Muddathir|المدثر", 8: r"Al-Anfal|الانفال", 49: r"Al-Hujurat|الحجرات", 65: r"At-Talaq|الطلاق", 46: r"Al-Ahqaf|الاحقاف", 28: r"Al-Qasas|القصص", 27: r"An-Naml|النمل", 87: r"Al-A'la|الاعلى", 53: r"An-Najm|النجم", 52: r"At-Tur|الطور", 51: r"Adh-Dhariyat|الذاريات", 54: r"Al-Qamar|القمر", 10: r"Yunus|يونس", 31: r"Luqman|لقمان", 29: r"Al-'?Ankabut|العنكبوت", 41: r"Fussilat|فصلت", 67: r"Al-Mulk|الملك", 57: r"Al-Hadid|الحديد", 42: r"Ash-Shura|الشورى", 19: r"Maryam|مريم", 98: r"Al-Bayyina[h]?|البينة", 15: r"Al-Hijr|الحجر", 43: r"Az-Zukhruf|الزخرف", 45: r"Al-Jathiya[h]?|الجاثية", 38: r"(?<![A-Za-z])Sad|(?<![ا-ي])ص(?![ا-ي])", 1: r"Al-Fatiha[h]?|الفاتحة", 13: r"Ar-Ra'd|الرعد", 11: r"(?<![A-Za-z])Hud|هود", 35: r"Fatir|فاطر", 32: r"As-Sajda[h]?|السجدة", 40: r"Ghafir|غافر", 18: r"Al-Kahf|الكهف", 108: r"Al-Kawthar|الكوثر", 72: r"Al-Jinn|الجن(?![ا-ي])", 12: r"Yusuf|يوسف", 22: r"Al-Hajj|الحج(?![ا-ي])", 58: r"Al-Muj[aâ]d[ai]la[h]?|المجادلة", 55: r"Ar-Rahman|الرحمن(?=\s*:)", 69: r"Al-Haqqa[h]?|الحاقة", 82: r"Al-Infitar|الانفطار", 34: r"Saba'?|سبا", 61: r"As-Saff|الصف", 97: r"Al-Qadr|القدر(?=\s*:)", 36: r"Ya-?Sin|يس(?![ا-ي])", 75: r"Al-Qiyama[h]?|القيامة(?=\s*:)", 99: r"Az-Zalzala[h]?|الزلزلة", 81: r"At-Takwir|التكوير", 64: r"At-Taghabun|التغابن", 105: r"Al-Fil|الفيل(?=\s*:)", 90: r"Al-Balad|البلد(?=\s*:)", 106: r"Quraysh(?=\s*:)|قريش(?=\s*:)", 93: r"Ad-Duha|الضحى(?=\s*:)", 68: r"Al-Qalam|القلم(?=\s*:)", 111: r"Al-Masad|المسد(?=\s*:)", 96: r"Al-'?Alaq|العلق(?=\s*:)", 109: r"Al-Kafirun|الكافرون(?=\s*:)"}
# Muwaṭṭa' cité en (livre, hadith) : « Al-Muwaṭṭa' 18, 5 », « الموطأ 18، 5 », « 19, 10 et 19, 13 »
MW_PAIR = r"\d{1,2}\s*[,،]\s*\d{1,3}"
tok = [rf"(?P<MW>(?:Muwatta'?|الموطا)\s*{MW_PAIR}(?:\s*(?:;|؛|et|and|و)\s*{MW_PAIR})*)"]
tok += [f"(?P<B_{k}>{a})" for k, a in BOOKS]
tok += [f"(?P<S_{str(n).replace('.', '_')}>(?:{a})(?=\\s*:))" for n, a in SUR.items()]
tok.append(r"(?P<SL>(?:Sourates?|Surahs?|سور)\s+\d[\d\s,،\-–]*(?:,?\s*versets?\s+\d+(?:\s*[-–]\s*\d+)?)?)")
tok.append(r"(?P<N>(?<![\d.×#])\d{1,5}(?:\s*[-–]\s*\d{1,3})?(?!\d|\.\d))")
TOK = re.compile('|'.join(tok))
GAP = re.compile(r"^[\s|*:,،;(\[\]]{0,25}$")
CHAIN = re.compile(r"^\s*[,،;]?\s*(?:et|and|و)?\s*$")

def refs_of_line(line):
    out, cur, last, prev = [], None, 0, False
    for m in TOK.finditer(line):
        g = m.lastgroup
        if g == 'MW':
            for bk, h in re.findall(r"(\d{1,2})\s*[,،]\s*(\d{1,3})", m.group(0)):
                out.append(f"malik {bk}.{h}")
            cur, prev = None, False
        elif g.startswith('B_'):
            cur, last, prev = ('H', g[2:]), m.end(), False
        elif g.startswith('S_'):
            cur, last, prev = ('Q', int(float(g[2:].replace('_', '.')))), m.end(), False
        elif g == 'SL':
            t = m.group(0)
            mv = re.search(r"versets?\s+(\d+(?:\s*[-–]\s*\d+)?)", t)
            nums = re.findall(r"\d+(?:\s*[-–]\s*\d+)?", t.split('verset')[0])
            if mv:
                out.append(f"Q{nums[0]}:{re.sub(r'[\s]', '', mv.group(1)).replace('–', '-')}")
            else:
                for x in nums:
                    if re.search('[-–]', x):
                        a, b = map(int, re.split(r'\s*[-–]\s*', x)); out += [f"Q{i}" for i in range(a, b + 1)]
                    else:
                        out.append(f"Q{int(x)}")
            cur, prev = None, False
        else:
            gap = line[last:m.start()]
            if cur and (GAP.match(gap) or (prev and CHAIN.match(gap))):
                v = re.sub(r'\s', '', m.group(0)).replace('–', '-')
                out.append(f"{cur[1]} {v}" if cur[0] == 'H' else f"Q{cur[1]}:{v}")
                last, prev = m.end(), True
            else:
                cur, prev = None, False
    return out

HEAD = re.compile(r'^(?:## |### (?=🤲|🔷|🙏)).*$', re.M)
INV = re.compile(r'^#{2,3} (?:🤲|🔷|🙏)')
def sections(text):
    starts, n = [(0, 'avant')], 0
    for h in HEAD.finditer(text):
        if INV.match(h.group(0)):
            n += 1; starts.append((h.start(), f'inv {n:02d}'))
        else:
            starts.append((h.start(), 'avant' if n == 0 else 'après'))
    for i, (st, k) in enumerate(starts):
        yield k, text[st:starts[i + 1][0] if i + 1 < len(starts) else len(text)]

def main():
  root = sys.argv[1]
  only = sys.argv[2:]
  for les in sorted(os.listdir(root)):
      if not os.path.isdir(f"{root}/{les}") or (only and not any(les.startswith(o) for o in only)): continue
      by = {}
      for l in ('fr', 'en', 'ar'):
          t = strip(open(f"{root}/{les}/{l}.ts", encoding='utf-8').read())
          by[l] = collections.defaultdict(collections.Counter)
          for k, body in sections(t):
              for line in body.split('\n'):
                  by[l][k].update(refs_of_line(line))
      keys = list(dict.fromkeys(k for l in by for k in by[l]))
      tot = {l: sum((c for c in by[l].values()), collections.Counter()) for l in by}
      ninv = {l: sum(k.startswith('inv') for k in by[l]) for l in by}
      lines = []
      if len(set(ninv.values())) > 1: lines.append(f"   nombre d'invocations : {ninv}")
      for k in keys:
          allk = sorted(set().union(*(by[l][k] for l in by)))
          for x in allk:
              has = [l for l in ('fr', 'en', 'ar') if by[l][k][x]]
              if len(has) < 3:
                  lines.append(f"   [{k}] {x:22} " + ' '.join(l if l in has else '--' for l in ('fr', 'en', 'ar'))
                               + ('' if len([l for l in by if tot[l][x]]) == 3 else '  (absent de la leçon)'))
      print(f"== {les} : {'aligné' if not lines else str(len(lines)) + ' écarts'}")
      for x in lines: print(x)


if __name__ == '__main__':
    main()
