/**
 * TahaLearn — gabarit HTML des campagnes newsletter (Brevo)
 *
 * Même mise en page que les campagnes envoyées jusqu'ici : bandeau sombre
 * avec verset, titre en deux temps, cinq questions, bloc de partage, appel
 * final. D'une campagne à l'autre ne changent que les textes
 * (campagnes/<date>.json) et la palette (une par famille de cours).
 */

export const SITE = 'https://www.tahalearn.com';

/*
 * Palettes. Le fond crème, le fond blanc du partage et les boutons
 * WhatsApp / Facebook ne changent jamais.
 *   fondHero, fondQuestions, fondCarte : les trois fonds sombres
 *   accent    : filet, bordures, étiquettes sur fond sombre
 *   clair     : badge, intitulés des questions, 2e ligne du titre
 *   pale, tresPale, fort : verset, titre, phrase en gras du sous-titre
 *   sousTitre, traduction, etiquettes : textes secondaires du bandeau
 *   bouton, texteBouton : boutons pleins (contraste suffisant pour du texte gras)
 *   surBlanc  : accent lisible sur fond blanc ; teinte : fond de l'encadré du lien
 */
export const PALETTES = {
  // Seerah — la palette des campagnes précédentes
  vert: {
    fondHero: '#0F172A', fondQuestions: '#111827', fondCarte: '#1F2937',
    accent: '#22C55E', clair: '#86EFAC', pale: '#BBF7D0', tresPale: '#F0FDF4', fort: '#DCFCE7',
    sousTitre: '#94A3B8', traduction: '#94A3B8', etiquettes: '#8A97AB',
    badgeFond: 'rgba(34,197,94,0.12)', bouton: '#16A34A', texteBouton: '#FFFFFF',
    surBlanc: '#15803D', teinte: '#F0FDF4',
  },
  // Fiqh (prière, zakat, famille, transactions…)
  canard: {
    fondHero: '#0A1F22', fondQuestions: '#0F272B', fondCarte: '#17363B',
    accent: '#14B8A6', clair: '#5EEAD4', pale: '#99F6E4', tresPale: '#F0FDFA', fort: '#CCFBF1',
    sousTitre: '#A3BDC0', traduction: '#A3BDC0', etiquettes: '#86A1A4',
    badgeFond: 'rgba(20,184,166,0.12)', bouton: '#0D9488', texteBouton: '#FFFFFF',
    surBlanc: '#0F766E', teinte: '#F0FDFA',
  },
  // Aqeedah
  indigo: {
    fondHero: '#14123A', fondQuestions: '#1B1847', fondCarte: '#29255F',
    accent: '#818CF8', clair: '#A5B4FC', pale: '#C7D2FE', tresPale: '#EEF2FF', fort: '#E0E7FF',
    sousTitre: '#B1AFD9', traduction: '#B1AFD9', etiquettes: '#9592C2',
    badgeFond: 'rgba(129,140,248,0.14)', bouton: '#4F46E5', texteBouton: '#FFFFFF',
    surBlanc: '#4338CA', teinte: '#EEF2FF',
  },
  // Invocations et hadiths
  bordeaux: {
    fondHero: '#2A0E1A', fondQuestions: '#331221', fondCarte: '#47192E',
    accent: '#F43F5E', clair: '#FDA4AF', pale: '#FECDD3', tresPale: '#FFF1F2', fort: '#FFE4E6',
    sousTitre: '#CDB0BC', traduction: '#CDB0BC', etiquettes: '#AE8D9A',
    badgeFond: 'rgba(244,63,94,0.12)', bouton: '#BE123C', texteBouton: '#FFFFFF',
    surBlanc: '#BE123C', teinte: '#FFF1F2',
  },
  // Histoire (Compagnons, héroïnes, imams)
  terre: {
    fondHero: '#1F1410', fondQuestions: '#261912', fondCarte: '#3A271C',
    accent: '#F97316', clair: '#FDBA74', pale: '#FED7AA', tresPale: '#FFF7ED', fort: '#FFEDD5',
    sousTitre: '#CBB8AA', traduction: '#CBB8AA', etiquettes: '#A89384',
    badgeFond: 'rgba(249,115,22,0.12)', bouton: '#C2410C', texteBouton: '#FFFFFF',
    surBlanc: '#C2410C', teinte: '#FFF7ED',
  },
  // Saison de Ramadan : nuit et or
  ramadan: {
    fondHero: '#0B1026', fondQuestions: '#10183A', fondCarte: '#1A2550',
    accent: '#E0B04A', clair: '#F2D27A', pale: '#F7E3A8', tresPale: '#FFFBEB', fort: '#FEF3C7',
    sousTitre: '#AEB8D3', traduction: '#AEB8D3', etiquettes: '#8B96B5',
    badgeFond: 'rgba(224,176,74,0.14)', bouton: '#E0B04A', texteBouton: '#1A1206',
    surBlanc: '#8A6512', teinte: '#FFFBEB',
  },
  // Saison du Hajj : sable
  sable: {
    fondHero: '#2A1F14', fondQuestions: '#33261A', fondCarte: '#463424',
    accent: '#D6A461', clair: '#E9C894', pale: '#F3DDB5', tresPale: '#FFF8EC', fort: '#FBEBD0',
    sousTitre: '#D0BFA8', traduction: '#D0BFA8', etiquettes: '#AD987E',
    badgeFond: 'rgba(214,164,97,0.14)', bouton: '#D6A461', texteBouton: '#2A1D10',
    surBlanc: '#8A5F2A', teinte: '#FFF8EC',
  },
};

// Textes fixes du gabarit, par langue (une campagne peut en remplacer via "textes")
const TEXTES = {
  fr: {
    questions: 'Les vraies questions auxquelles ce cours répond',
    partageAccroche: 'Un geste simple. Une récompense immense.',
    partageTitre: ['Partagez ce cours', 'à ceux que vous aimez'],
    whatsapp: '💬 Partager sur WhatsApp',
    facebook: '📘 Partager sur Facebook',
    email: '✉️ Envoyer par email',
    hadithTraduction: 'Celui qui guide vers un bien reçoit une récompense équivalente.',
    signature: 'TahaLearn · Fait avec la foi',
    desabonnement: 'Se désabonner',
  },
  ar: {
    questions: 'الأسئلة الحقيقية التي تجيب عنها هذه الدورة',
    partageAccroche: 'عمل بسيط… وأجر عظيم',
    partageTitre: ['شارك هذه الدورة', 'مع من تحب'],
    whatsapp: '💬 شارك عبر واتساب',
    facebook: '📘 شارك عبر فيسبوك',
    email: '✉️ أرسل عبر البريد',
    hadithTraduction: '',
    signature: 'TahaLearn · صُنع بإيمان',
    desabonnement: 'إلغاء الاشتراك',
  },
  en: {
    questions: 'The real questions this course answers',
    partageAccroche: 'A simple gesture. An immense reward.',
    partageTitre: ['Share this course', 'with those you love'],
    whatsapp: '💬 Share on WhatsApp',
    facebook: '📘 Share on Facebook',
    email: '✉️ Send by email',
    hadithTraduction: 'Whoever guides someone to good will have a reward like the one who does it.',
    signature: 'TahaLearn · Made with faith',
    desabonnement: 'Unsubscribe',
  },
};

const HADITH_PARTAGE = 'من دل على خير فله مثل أجر فاعله';

export const LANGUES = Object.keys(TEXTES);

export function urlCours(langue, cours) {
  return `${SITE}/${langue}/courses/${cours}`;
}

function echapper(texte) {
  return String(texte ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Typographie française : espace insécable avant ? ! : ; » et après «,
// pour qu'un « ? » ne se retrouve jamais seul en début de ligne.
function insecablesFr(texte) {
  return String(texte ?? '')
    .replace(/ ([?!:;»])/g, ' $1')
    .replace(/« /g, '« ');
}

// Lien partagé par un lecteur : marqué à part pour mesurer ce que rapportent les partages.
// Les liens directs, eux, reçoivent les UTM de Brevo (suivi Google Analytics du compte).
function lienPartage(url, source, id) {
  const lien = new URL(url);
  lien.searchParams.set('utm_source', source);
  lien.searchParams.set('utm_medium', 'partage');
  lien.searchParams.set('utm_campaign', `newsletter-${id}`);
  return lien.toString();
}

/** Vérifie qu'une campagne a tous ses textes dans une langue ; renvoie la liste des manques. */
export function champsManquants(campagne, langue) {
  const c = campagne[langue];
  if (!c) return ['(langue absente)'];
  const textes = ['objet', 'preheader', 'badge', 'bouton', 'etiquettes', 'conclusion', 'boutonFinal'];
  const manques = textes.filter((cle) => typeof c[cle] !== 'string' || !c[cle].trim());
  for (const cle of ['titre', 'sousTitre']) {
    if (!Array.isArray(c[cle]) || c[cle].length !== 2 || c[cle].some((ligne) => !ligne)) manques.push(`${cle} (2 lignes)`);
  }
  if (!c.verset?.texte || !c.verset?.source) manques.push('verset');
  if (!Array.isArray(c.questions) || c.questions.length !== 5 || c.questions.some((q) => !q.q || !q.r)) manques.push('questions (5 × q + r)');
  for (const cle of ['intro', 'fort', 'whatsapp', 'emailObjet', 'emailCorps']) {
    if (!c.partage?.[cle]) manques.push(`partage.${cle}`);
  }
  // Encadré hadith facultatif : s'il est là, il doit être complet (texte arabe + source)
  if (c.hadith && (!c.hadith.intro || !c.hadith.texte || !c.hadith.source)) manques.push('hadith (intro, texte, source)');
  return manques;
}

export function rendreCampagne(campagne, langue) {
  const c = campagne[langue];
  if (!c) throw new Error(`La campagne ${campagne.id} n'a pas de texte en « ${langue} ».`);
  const manques = champsManquants(campagne, langue);
  if (manques.length) throw new Error(`Campagne ${campagne.id} (${langue}) incomplète : ${manques.join(', ')}`);
  const p = PALETTES[campagne.palette];
  if (!p) throw new Error(`Palette inconnue « ${campagne.palette} » (connues : ${Object.keys(PALETTES).join(', ')}).`);

  const t = { ...TEXTES[langue], ...c.textes };
  const e = langue === 'fr' ? (texte) => echapper(insecablesFr(texte)) : echapper;
  const rtl = langue === 'ar';
  // L'espacement des lettres casse la liaison des lettres arabes
  const espace = (px) => (rtl ? '0' : `${px}px`);
  const police = rtl ? 'Tahoma,Arial,sans-serif' : "'DM Sans',Arial,sans-serif";

  const url = urlCours(langue, campagne.cours);
  const urlAffichee = url.replace(/^https:\/\/www\./, '');
  // Les messages de partage suivent la même typographie que l'e-mail
  const brut = langue === 'fr' ? insecablesFr : String;
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${brut(c.partage.whatsapp)} ${lienPartage(url, 'whatsapp', campagne.id)}`)}`;
  const facebook = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(lienPartage(url, 'facebook', campagne.id))}`;
  const email = `mailto:?subject=${encodeURIComponent(brut(c.partage.emailObjet))}&body=${encodeURIComponent(`${brut(c.partage.emailCorps)} ${lienPartage(url, 'email', campagne.id)}`)}`;

  const questions = c.questions
    .map((q, i) => {
      const marge = i < c.questions.length - 1 ? 'margin-bottom:12px;' : '';
      return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="${marge}"><tr><td style="background:${p.fondCarte};padding:16px;border-radius:10px;color:#FFFFFF;line-height:1.6;">
❓ <strong style="color:${p.clair};">${e(q.q)}</strong><br>
${e(q.r)}
</td></tr></table>`;
    })
    .join('\n\n');

  // Encadré hadith (facultatif), entre le bandeau et les questions
  const h = c.hadith;
  const blocHadith = h ? `
<!-- HADITH -->
<tr>
<td style="background:${p.fondQuestions};padding:36px 40px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="background:${p.fondCarte};border-top:3px solid ${p.accent};border-radius:10px;padding:24px 22px;text-align:center;">
<p style="font-size:11px;color:${p.accent};font-weight:700;letter-spacing:${espace(2)};margin:0 0 14px;">
${e(h.intro)}
</p>
<p style="font-family:'Amiri',serif;font-size:${h.taille || 24}px;line-height:1.8;color:${p.pale};direction:rtl;margin:0 0 12px;">
${e(h.texte)}
</p>
${h.traduction ? `<p style="font-size:15px;line-height:1.6;color:#FFFFFF;font-style:italic;margin:0 0 10px;">
${e(h.traduction)}
</p>` : ''}
<p style="font-size:12px;color:${p.sousTitre};margin:0;">
${e(h.source)}
</p>
</td></tr></table>
</td>
</tr>
` : '';

  const tailleVerset = c.verset.taille || 30;
  // Les parenthèses ornées ﴿ ﴾ restent collées au texte du verset (jamais seules sur une ligne)
  const texteVerset = c.verset.texte.replace(/﴿\s+/g, '﴿ ').replace(/\s+﴾/g, ' ﴾');
  // La référence (après « — ») reste sur une seule ligne
  const [citation, ...reste] = c.verset.source.split(' — ');
  const sourceVerset = reste.length
    ? `${e(citation)} — <span style="white-space:nowrap;">${e(reste.join(' — '))}</span>`
    : e(c.verset.source);

  return `<!DOCTYPE html>
<html lang="${langue}" dir="${rtl ? 'rtl' : 'ltr'}" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${e(c.titre.join(' '))} — TahaLearn</title>
<link href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700&family=DM+Sans:wght@400;700&display=swap" rel="stylesheet">
</head>

<body style="margin:0;padding:0;background:#F5F1EB;font-family:${police};">

<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
<tr><td align="center" style="padding:24px 16px 40px;">

<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;" dir="${rtl ? 'rtl' : 'ltr'}">

<!-- LOGO -->
<tr>
<td align="center" style="padding-bottom:20px;">
<p style="margin:0;font-size:12px;font-weight:700;letter-spacing:4px;color:#7A6A55;text-transform:uppercase;" dir="ltr">
TahaLearn
</p>
</td>
</tr>

<!-- HERO -->
<tr>
<td style="background:${p.fondHero};border-radius:16px 16px 0 0;padding:48px 40px;text-align:center;">

<p style="margin:0 0 20px;display:inline-block;background:${p.badgeFond};border:1px solid ${p.accent};border-radius:20px;padding:6px 20px;font-size:12px;color:${p.clair};font-weight:700;letter-spacing:${espace(2)};">
${e(c.badge)}
</p>

<p style="font-family:'Amiri',serif;font-size:${tailleVerset}px;line-height:1.6;color:${p.pale};direction:rtl;margin:0 0 10px;">
${e(texteVerset)}
</p>

<p style="font-size:13px;color:${p.traduction};font-style:italic;margin:0 0 30px;">
${sourceVerset}
</p>

<h1 style="font-family:'Amiri',serif;font-size:38px;color:${p.tresPale};line-height:1.3;margin:0 0 16px;">
${e(c.titre[0])}<br>
<span style="color:${p.clair};">${e(c.titre[1])}</span>
</h1>

<p style="font-size:16px;color:${p.sousTitre};line-height:1.7;max-width:460px;margin:auto;">
${e(c.sousTitre[0])}<br>
<strong style="color:${p.fort};">${e(c.sousTitre[1])}</strong>
</p>

<a href="${e(url)}"
style="display:inline-block;margin-top:30px;background:${p.bouton};color:${p.texteBouton};padding:18px 44px;border-radius:8px;text-decoration:none;font-weight:700;">
${e(c.bouton)}
</a>

<p style="margin:20px 0 0;font-size:12px;color:${p.etiquettes};">
${e(c.etiquettes)}
</p>

</td>
</tr>
${blocHadith}
<!-- QUESTIONS -->
<tr>
<td style="background:${p.fondQuestions};padding:36px 40px;color:#FFFFFF;">

<p style="font-size:11px;color:${p.accent};font-weight:700;letter-spacing:${espace(3)};margin:0 0 20px;">
${e(t.questions)}
</p>

${questions}

</td>
</tr>

<!-- ACCENT -->
<tr><td style="height:3px;line-height:3px;font-size:0;background:${p.accent};">&nbsp;</td></tr>

<!-- PARTAGE -->
<tr>
<td style="background:#FFFFFF;padding:44px 40px;">

<p style="font-size:11px;font-weight:700;letter-spacing:${espace(3)};color:${p.surBlanc};margin:0 0 12px;">
${e(t.partageAccroche)}
</p>

<h2 style="font-family:'Amiri',serif;font-size:32px;line-height:1.3;color:#111827;margin:0 0 16px;">
${e(t.partageTitre[0])}<br>${e(t.partageTitre[1])}
</h2>

<p style="font-size:15px;line-height:1.6;color:#2A3050;">
${e(c.partage.intro)}
</p>

<p style="font-size:15px;line-height:1.6;color:#2A3050;">
<strong>${e(c.partage.fort)}</strong>
</p>

<div style="background:${p.teinte};border:2px dashed ${p.accent};border-radius:8px;padding:18px;text-align:center;margin:24px 0;color:#111827;" dir="ltr">
${e(urlAffichee)}
</div>

<a href="${e(whatsapp)}"
style="display:block;background:#25D366;color:#FFFFFF;padding:16px;border-radius:8px;text-align:center;font-weight:700;text-decoration:none;margin-bottom:12px;">
${e(t.whatsapp)}
</a>

<a href="${e(facebook)}"
style="display:block;background:#1877F2;color:#FFFFFF;padding:16px;border-radius:8px;text-align:center;font-weight:700;text-decoration:none;margin-bottom:12px;">
${e(t.facebook)}
</a>

<a href="${e(email)}"
style="display:block;background:#F5F1EB;border:2px solid #111827;color:#111827;padding:16px;border-radius:8px;text-align:center;font-weight:700;text-decoration:none;">
${e(t.email)}
</a>

<div style="border-top:1px solid #E8E8F8;margin-top:28px;padding-top:24px;text-align:center;">
<p style="font-family:'Amiri',serif;font-size:22px;color:${p.surBlanc};direction:rtl;margin:0 0 8px;">
${HADITH_PARTAGE}
</p>
${t.hadithTraduction ? `<p style="font-size:13px;color:#6A7090;font-style:italic;margin:0;">
${e(t.hadithTraduction)}
</p>` : ''}
</div>

</td>
</tr>

<!-- CTA BAS -->
<tr>
<td style="background:${p.bouton};padding:28px 40px;text-align:center;border-radius:0 0 16px 16px;">

<p style="color:${p.texteBouton};font-weight:700;margin:0 0 16px;">
${e(c.conclusion)}
</p>

<a href="${e(url)}"
style="display:inline-block;background:#FFFFFF;color:${p.surBlanc};padding:14px 36px;border-radius:8px;text-decoration:none;font-weight:700;">
${e(c.boutonFinal)}
</a>

</td>
</tr>

<!-- FOOTER -->
<tr>
<td style="padding:24px 40px;text-align:center;">
<p style="font-size:12px;font-weight:700;letter-spacing:${espace(3)};color:#7A6A55;margin:0 0 8px;">
${e(t.signature)}
</p>
<a href="{{ unsubscribe }}" style="font-size:11px;color:#7A6A55;text-decoration:underline;">
${e(t.desabonnement)}
</a>
</td>
</tr>

</table>

</td></tr>
</table>

</body>
</html>
`;
}
