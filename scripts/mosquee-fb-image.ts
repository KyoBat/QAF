/**
 * TahaLearn — visuel Facebook de la leçon de la semaine (mosquée Ar-Rayane)
 *
 * Génère un carré 1080×1080 par langue, plus le texte de la publication,
 * à partir de la MÊME source que la page : getWeeklyLesson(). Le visuel ne
 * peut donc pas désigner une autre leçon que celle affichée à la mosquée.
 *
 *   npm run fb:mosquee              # la semaine en cours
 *   npm run fb:mosquee -- --week 3  # une semaine à venir, pour préparer
 *
 * Rendu par Chromium en mode headless : c'est la seule façon d'obtenir une
 * mise en forme arabe correcte (liaisons, RTL), qu'un rasteriseur SVG ou
 * satori ne savent pas faire.
 *
 * Sorties dans public/images/mosquees/fb/ :
 *   semaine-{fr,ar,en}.png     le visuel
 *   semaine-{fr,ar,en}.txt     le texte de la publication
 */

import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { arRayaneMosquee } from '../src/lib/data/mosquees/ar-rayane'
import {
  formatHijriDate,
  formatWeekRange,
  getWeeklyLesson,
  type WeeklyLesson,
} from '../src/lib/data/mosquees/weekly'
import type { Locale } from '../src/locales'

const SIZE = 1080
/** En deçà, le titre ne se lit plus de loin : mieux vaut raccourcir la question. */
const MIN_TITLE_SIZE = 56
const LOCALES: Locale[] = ['fr', 'ar', 'en']
const SITE = 'https://www.tahalearn.com'
const PAGE_PATH = '/mosquees/ar-rayane-batna'
/** Le script est bundlé avant exécution : on s'ancre sur la racine du projet,
 *  pas sur l'emplacement du bundle. npm run place toujours le cwd ici. */
const ROOT = process.cwd()
const OUT_DIR = join(ROOT, 'public/images/mosquees/fb')
const WORK_DIR = join(ROOT, '.next/cache/fb-cards')

// ───────────────────────────────────────────────────────────────
// Textes
// ───────────────────────────────────────────────────────────────

const ui = {
  fr: {
    lessonOfWeek: 'La leçon de la semaine',
    thinkAbout: 'La question de la semaine',
    cta: 'Lire la leçon',
    free: 'Gratuit, sans inscription',
    scan: 'Scannez pour lire',
  },
  ar: {
    lessonOfWeek: 'درس الأسبوع',
    thinkAbout: 'سؤال الأسبوع',
    cta: 'اقرأ الدرس',
    free: 'مجّانًا وبلا تسجيل',
    scan: 'امسح الرمز للقراءة',
  },
  en: {
    lessonOfWeek: 'Lesson of the week',
    thinkAbout: 'Question of the week',
    cta: 'Read the lesson',
    free: 'Free, no sign-up',
    scan: 'Scan to read',
  },
} satisfies Record<Locale, Record<string, string>>

/** Seulement ce qui vaut chaque semaine : la leçon et le mois changent. */
const hashtags: Record<Locale, string> = {
  fr: '#TahaLearn #MosquéeArRayane #Batna',
  ar: '#طه_للتعلم #مسجد_الريان #باتنة',
  en: '#TahaLearn #ArRayaneMosque #Batna',
}

/**
 * Texte de la publication : le visuel porte l'accroche, la légende porte le
 * lien. Composé par blocs séparés d'une ligne vide — Facebook n'affiche que
 * les premières lignes avant « Voir plus », l'essentiel tient donc en tête.
 */
function caption(locale: Locale, lesson: WeeklyLesson, date: Date): string {
  const t = ui[locale]
  const url = `${SITE}/${locale}${PAGE_PATH}`
  const mosque = `${arRayaneMosquee.name[locale]} · ${arRayaneMosquee.city[locale]}`
  const arrow = locale === 'ar' ? '👈' : '👉'
  const colon = locale === 'fr' ? ' :' : ':'

  const blocks = [
    `📖 ${t.lessonOfWeek} — ${mosque}`,
    `${lesson.lessonTitle[locale]}\n${lesson.courseTitle[locale]} · ${lesson.lessonDuration}`,
    lesson.entry.question[locale],
    lesson.seasonalReason?.[locale],
    `${arrow} ${t.cta}${colon} ${url}`,
    `${formatWeekRange(locale, date)} · ${formatHijriDate(locale, date)}`,
    hashtags[locale],
  ]

  return blocks.filter(Boolean).join('\n\n')
}

// ───────────────────────────────────────────────────────────────
// Visuel
// ───────────────────────────────────────────────────────────────

/**
 * Échappe, et colle les eulogies (ﷺ, ﷻ) au mot qui précède : laissées libres,
 * elles passent seules à la ligne — une ligne de titre en plus, et le bas de
 * la carte se fait couper.
 */
const escape = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/ ([ﷺﷻ])/g, ' $1')

const qrDataUri = `data:image/svg+xml;base64,${readFileSync(
  join(ROOT, 'public/images/mosquees/ar-rayane-qr.svg')
).toString('base64')}`

/**
 * Taille de départ du titre, selon sa longueur. Un titre court peut encore
 * passer sur deux lignes et pousser le bas de la carte hors du cadre
 * (« Ne te mets pas en colère ») : le script de la page le réduit alors
 * jusqu'à ce que tout tienne.
 */
function titleSize(title: string): number {
  if (title.length > 34) return 66
  if (title.length > 22) return 78
  return 92
}

function card(locale: Locale, lesson: WeeklyLesson, date: Date): string {
  const rtl = locale === 'ar'
  const t = ui[locale]
  const latin = "'Noto Sans', 'DejaVu Sans', sans-serif"
  const arabic = "'Noto Naskh Arabic', 'Noto Sans Arabic', serif"

  return `<!doctype html>
<html lang="${locale}" dir="${rtl ? 'rtl' : 'ltr'}">
<meta charset="utf-8">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  /* En RTL, un élément débordant à gauche décale toute la page et la capture
     part alors du mauvais bord : tout est enfermé dans .frame, qui découpe. */
  html, body { width: ${SIZE}px; height: ${SIZE}px; overflow: hidden; }
  body {
    font-family: ${rtl ? arabic : latin};
    background: linear-gradient(135deg, #022c22 0%, #064e3b 55%, #065f46 100%);
    color: #fff;
    -webkit-font-smoothing: antialiased;
  }
  .glow { position: absolute; border-radius: 50%; }
  .g1 {
    top: -260px; inset-inline-end: -200px; width: 680px; height: 680px;
    background: radial-gradient(circle, rgba(16,185,129,.16) 0%, rgba(16,185,129,0) 70%);
  }
  .g2 {
    bottom: -320px; inset-inline-start: -200px; width: 700px; height: 700px;
    background: radial-gradient(circle, rgba(52,211,153,.11) 0%, rgba(16,185,129,0) 70%);
  }

  .frame {
    position: relative; height: 100%; overflow: hidden;
    display: flex; flex-direction: column; justify-content: space-between;
    padding: 64px 72px 58px;
  }

  .top { display: flex; align-items: center; justify-content: space-between; }
  .brand { display: flex; align-items: center; gap: 16px; }
  .brand svg { width: 52px; height: 52px; }
  .brand span { font-size: 30px; font-weight: 700; color: #34d399; letter-spacing: .5px; font-family: ${latin}; }
  .hijri { font-size: 24px; color: #6ee7b7; opacity: .85; }

  .chip {
    margin-top: 22px;
    display: inline-flex; align-self: flex-start; align-items: center; gap: 12px;
    background: rgba(16,185,129,.14); border: 1px solid rgba(16,185,129,.35);
    color: #a7f3d0; border-radius: 999px; padding: 10px 26px; font-size: 25px;
  }
  .dot { width: 10px; height: 10px; border-radius: 50%; background: #34d399; }

  .eyebrow {
    margin-top: 30px; font-size: 25px; font-weight: 700; color: #34d399;
    text-transform: ${rtl ? 'none' : 'uppercase'}; letter-spacing: ${rtl ? '0' : '2.5px'};
  }
  .range { margin-top: 8px; font-size: 24px; color: #a7f3d0; opacity: .7; }

  h1 {
    margin-top: 22px; font-size: ${titleSize(lesson.lessonTitle[locale])}px;
    font-weight: 800; line-height: 1.18; letter-spacing: -.5px;
  }
  .course {
    margin-top: 20px; padding-inline-start: 20px; border-inline-start: 4px solid #10b981;
    font-size: 27px; color: #d1fae5; opacity: .9; line-height: 1.4;
  }

  .question {
    margin-top: 32px; background: rgba(255,255,255,.055);
    border: 1px solid rgba(167,243,208,.18); border-radius: 22px; padding: 30px 34px;
  }
  .question .label {
    font-size: 21px; font-weight: 700; color: #34d399;
    text-transform: ${rtl ? 'none' : 'uppercase'}; letter-spacing: ${rtl ? '0' : '2px'};
    margin-bottom: 16px;
  }
  .question p { font-size: 30px; line-height: 1.5; color: #f0fdf4; }

  .bottom { display: flex; align-items: flex-end; justify-content: space-between; gap: 40px; }
  .cta { font-size: 30px; font-weight: 700; color: #fff; }
  .url { margin-top: 10px; font-size: 24px; color: #6ee7b7; font-family: ${latin}; direction: ltr; }
  .free { margin-top: 6px; font-size: 22px; color: #a7f3d0; opacity: .65; }
  .qr { text-align: center; flex-shrink: 0; }
  .qr img { width: 168px; height: 168px; border-radius: 14px; background: #fff; padding: 9px; display: block; }
  .qr span { display: block; margin-top: 10px; font-size: 18px; color: #a7f3d0; opacity: .7; }
</style>

<div class="frame">
  <div class="glow g1"></div>
  <div class="glow g2"></div>

  <div>
    <div class="top">
      <div class="brand">
        <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
          <rect width="32" height="32" rx="7" fill="#10b981"/>
          <g transform="translate(6, 8)">
            <path d="M 0 2 Q 0 0, 4 0 L 8 0 L 8 14 L 4 12 Q 0 10, 0 12 Z" fill="#fff" opacity=".95"/>
            <path d="M 12 2 Q 12 0, 16 0 L 20 0 L 20 12 Q 20 10, 16 12 L 12 14 Z" fill="#fff" opacity=".85"/>
            <rect x="9.5" y="0" width="1" height="14" fill="#fff" opacity=".6"/>
          </g>
        </svg>
        <span>TahaLearn</span>
      </div>
      <div class="hijri">${escape(formatHijriDate(locale, date))}</div>
    </div>
  </div>

  <div>
    <div class="chip">
      <span class="dot"></span>
      ${escape(arRayaneMosquee.name[locale])} · ${escape(arRayaneMosquee.city[locale])}
    </div>
    <div class="eyebrow">${escape(t.lessonOfWeek)}</div>
    <div class="range">${escape(formatWeekRange(locale, date))}</div>
    <h1>${escape(lesson.lessonTitle[locale])}</h1>
    <!-- La durée est en caractères latins : isolée, sinon « 50 min » se lit
         « min 50 » une fois plongée dans une phrase arabe. -->
    <div class="course">${escape(lesson.courseTitle[locale])} · <bdi dir="ltr">${escape(
      lesson.lessonDuration
    )}</bdi></div>

    <div class="question">
      <div class="label">${escape(t.thinkAbout)}</div>
      <p>${escape(lesson.entry.question[locale])}</p>
    </div>
  </div>

  <div class="bottom">
    <div>
      <div class="cta">${escape(t.cta)}</div>
      <div class="url">tahalearn.com${PAGE_PATH}</div>
      <div class="free">${escape(t.free)}</div>
    </div>
    <div class="qr">
      <img src="${qrDataUri}" alt="">
      <span>${escape(t.scan)}</span>
    </div>
  </div>
</div>
<script>
  // Réduit le titre tant que la carte déborde, une fois les polices chargées
  document.fonts.ready.then(() => {
    const frame = document.querySelector('.frame')
    const h1 = document.querySelector('h1')
    let size = parseFloat(getComputedStyle(h1).fontSize)
    while (frame.scrollHeight > frame.clientHeight && size > ${MIN_TITLE_SIZE}) {
      size -= 2
      h1.style.fontSize = size + 'px'
    }
  })
</script>
</html>`
}

// ───────────────────────────────────────────────────────────────
// Rendu
// ───────────────────────────────────────────────────────────────

/** Chromium headless : le seul moteur local qui compose correctement l'arabe. */
function findChromium(): string {
  const candidates = [
    process.env.CHROME_PATH,
    '/snap/bin/chromium',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome',
  ].filter(Boolean) as string[]

  for (const bin of candidates) {
    try {
      execFileSync(bin, ['--version'], { stdio: 'ignore' })
      return bin
    } catch {
      /* candidat suivant */
    }
  }

  throw new Error(
    'Chromium introuvable. Installer chromium, ou pointer CHROME_PATH vers un binaire Chrome.'
  )
}

function main() {
  const weekArg = process.argv.indexOf('--week')
  const weeksAhead = weekArg !== -1 ? Number(process.argv[weekArg + 1]) : 0
  const date = new Date(Date.now() + weeksAhead * 7 * 24 * 60 * 60 * 1000)

  const lesson = getWeeklyLesson(date)
  const chromium = findChromium()

  // Chromium sous snap ne lit pas /tmp (espace de noms privé) : on passe par
  // le dossier de cache du projet, qui est dans le home de l'utilisateur.
  mkdirSync(WORK_DIR, { recursive: true })
  mkdirSync(OUT_DIR, { recursive: true })

  console.log(`Leçon : ${lesson.entry.id} — ${lesson.lessonTitle.fr}`)
  console.log(`Semaine : ${formatWeekRange('fr', date)}\n`)

  for (const locale of LOCALES) {
    const htmlPath = join(WORK_DIR, `${locale}.html`)
    const pngPath = join(OUT_DIR, `semaine-${locale}.png`)
    const txtPath = join(OUT_DIR, `semaine-${locale}.txt`)

    writeFileSync(htmlPath, card(locale, lesson, date), 'utf-8')
    execFileSync(
      chromium,
      [
        '--headless',
        '--disable-gpu',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        '--virtual-time-budget=3000',
        `--window-size=${SIZE},${SIZE}`,
        `--screenshot=${pngPath}`,
        `file://${htmlPath}`,
      ],
      { stdio: 'ignore' }
    )

    writeFileSync(txtPath, caption(locale, lesson, date), 'utf-8')
    console.log(`  ${locale}  →  ${pngPath.replace(ROOT + '/', '')}`)
  }

  rmSync(WORK_DIR, { recursive: true, force: true })
}

main()
