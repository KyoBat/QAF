#!/usr/bin/env node

/**
 * TahaLearn — campagnes newsletter déposées directement dans Brevo
 *
 * Fabrique les e-mails des campagnes bimensuelles (gabarit.mjs + campagnes/<date>.json)
 * et les dépose dans Brevo, une campagne par langue : en brouillon (on relit,
 * on s'envoie un test depuis Brevo, puis on programme) ou déjà programmée.
 *
 * Usage :
 *   node scripts/newsletter/brevo-campagnes.mjs planning             # calendrier, campagnes rédigées
 *   node scripts/newsletter/brevo-campagnes.mjs apercu 2026-12-11    # HTML dans scripts/newsletter/apercu/ (ou « tout »)
 *   node scripts/newsletter/brevo-campagnes.mjs verifier             # clé, expéditeurs, segments, listes
 *   node scripts/newsletter/brevo-campagnes.mjs deposer 2026-12-11   # brouillons dans Brevo
 *
 * Options de « deposer » :
 *   --programmer   programme l'envoi à la date du planning (heure de Paris)
 *   --langue fr    une seule langue
 *   --essai        montre ce qui serait déposé, sans appeler Brevo
 *
 * Variables (.env.local) :
 *   BREVO_API_KEY                  clé API active (Brevo > SMTP & API > Clés API)
 *   BREVO_SENDER_EMAIL             adresse d'expéditeur validée dans Brevo
 *   BREVO_SENDER_NAME              nom affiché (défaut : TahaLearn)
 *   BREVO_SEGMENT_FR / _AR / _EN   segment de chaque langue (attribut LANGUE)
 *   BREVO_LIST_FR / _AR / _EN      à défaut de segment : toute la liste, moins les
 *                                  segments des autres langues (c'est ainsi que la
 *                                  version française touche aussi les inscrits sans LANGUE)
 *   Une langue sans segment ni liste n'est pas déposée.
 *
 * Re-déposer une campagne met à jour celle qui porte le même nom dans Brevo,
 * tant qu'elle n'est pas partie : on corrige le JSON et on relance.
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rendreCampagne, champsManquants, urlCours, LANGUES } from './gabarit.mjs';

const ICI = dirname(fileURLToPath(import.meta.url));
const RACINE = join(ICI, '..', '..');
const DOSSIER_CAMPAGNES = join(ICI, 'campagnes');
const DOSSIER_APERCU = join(ICI, 'apercu');
const API = 'https://api.brevo.com/v3';

// ---------------------------------------------------------------------------
// Environnement (.env.local, sans dépendance — même lecture que le script Facebook)
// ---------------------------------------------------------------------------
function chargerEnv() {
  const chemin = join(RACINE, '.env.local');
  if (!existsSync(chemin)) return;
  for (const ligne of readFileSync(chemin, 'utf-8').split('\n')) {
    const propre = ligne.trim();
    if (!propre || propre.startsWith('#')) continue;
    const egal = propre.indexOf('=');
    if (egal === -1) continue;
    const cle = propre.slice(0, egal).trim();
    const val = propre.slice(egal + 1).trim().replace(/^["']|["']$/g, '');
    if (!process.env[cle]) process.env[cle] = val;
  }
}

// ---------------------------------------------------------------------------
// Arguments
// ---------------------------------------------------------------------------
const args = process.argv.slice(2);
const commande = args[0];
const option = (nom) => args.includes(`--${nom}`);
const valeur = (nom) => {
  const i = args.indexOf(`--${nom}`);
  return i !== -1 ? args[i + 1] : null;
};
const positionnels = [];
for (let i = 1; i < args.length; i++) {
  if (args[i] === '--langue') { i++; continue; }
  if (!args[i].startsWith('--')) positionnels.push(args[i]);
}

// ---------------------------------------------------------------------------
// Planning et campagnes
// ---------------------------------------------------------------------------
const planning = JSON.parse(readFileSync(join(ICI, 'planning.json'), 'utf-8'));

function fichierCampagne(id) {
  return join(DOSSIER_CAMPAGNES, `${id}.json`);
}

function campagnesRedigees() {
  if (!existsSync(DOSSIER_CAMPAGNES)) return [];
  return readdirSync(DOSSIER_CAMPAGNES).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, '')).sort();
}

function chargerCampagne(id) {
  if (!id) throw new Error('Indiquez la campagne, par exemple : 2026-12-11');
  const creneau = planning.campagnes.find((c) => c.id === id);
  if (!creneau) throw new Error(`Pas de campagne « ${id} » dans planning.json.`);
  if (!existsSync(fichierCampagne(id))) throw new Error(`La campagne ${id} n'est pas encore rédigée (campagnes/${id}.json manquant).`);
  const contenu = JSON.parse(readFileSync(fichierCampagne(id), 'utf-8'));
  return { ...creneau, ...contenu, id, date: creneau.date };
}

function languesDe(campagne) {
  const demandee = valeur('langue');
  if (demandee && !LANGUES.includes(demandee)) throw new Error(`Langue inconnue « ${demandee} » (connues : ${LANGUES.join(', ')}).`);
  return (demandee ? [demandee] : LANGUES).filter((l) => campagne[l]);
}

function jourLisible(date) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('fr-FR', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/Paris',
  });
}

// Date d'envoi en heure de Paris, avec le bon décalage (hiver +01:00, été +02:00)
function dateParis(date, heure) {
  const midi = new Date(`${date}T12:00:00Z`);
  const nom = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Paris', timeZoneName: 'longOffset' })
    .formatToParts(midi)
    .find((p) => p.type === 'timeZoneName').value;
  const decalage = nom === 'GMT' ? '+00:00' : nom.slice(3);
  return `${date}T${heure}:00${decalage}`;
}

function numeroEnv(nom) {
  const n = parseInt(process.env[nom] || '', 10);
  return Number.isInteger(n) && n > 0 ? n : null;
}

// Segment de la langue si défini ; sinon une liste entière, moins les segments
// des autres langues (les inscrits sans LANGUE reçoivent ainsi cette version-là).
function cibleLangue(langue) {
  const segment = numeroEnv(`BREVO_SEGMENT_${langue.toUpperCase()}`);
  if (segment) return { segmentIds: [segment] };
  const liste = numeroEnv(`BREVO_LIST_${langue.toUpperCase()}`);
  if (!liste) return null;
  const autres = LANGUES.filter((l) => l !== langue).map((l) => numeroEnv(`BREVO_SEGMENT_${l.toUpperCase()}`)).filter(Boolean);
  return autres.length ? { listIds: [liste], exclusionSegmentIds: autres } : { listIds: [liste] };
}

function decrireCible(cible) {
  if (!cible) return '⚠️  ni segment ni liste configurés';
  if (cible.segmentIds) return `segment n°${cible.segmentIds[0]}`;
  const exclus = cible.exclusionSegmentIds?.length ? `, sauf segments n°${cible.exclusionSegmentIds.join(' et n°')}` : '';
  return `liste n°${cible.listIds[0]}${exclus}`;
}

function ecrireApercu(id, langue, html) {
  mkdirSync(DOSSIER_APERCU, { recursive: true });
  const chemin = join(DOSSIER_APERCU, `${id}-${langue}.html`);
  writeFileSync(chemin, html);
  return relative(RACINE, chemin);
}

// ---------------------------------------------------------------------------
// API Brevo
// ---------------------------------------------------------------------------
function exigerCle() {
  if (!process.env.BREVO_API_KEY) throw new Error('BREVO_API_KEY absente de .env.local.');
}

async function brevo(methode, chemin, corps) {
  const reponse = await fetch(API + chemin, {
    method: methode,
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': process.env.BREVO_API_KEY,
    },
    body: corps ? JSON.stringify(corps) : undefined,
  });
  const texte = await reponse.text();
  let donnees = {};
  try { donnees = texte ? JSON.parse(texte) : {}; } catch { donnees = { message: texte }; }
  if (!reponse.ok) {
    let message = `Brevo ${methode} ${chemin.split('?')[0]} → ${reponse.status} ${donnees.code || ''} : ${donnees.message || texte}`;
    if (reponse.status === 401) {
      message += '\n   La clé est refusée : dans Brevo > SMTP & API > Clés API, activez-la ou créez-en une, puis mettez-la dans .env.local.';
    }
    throw new Error(message);
  }
  return donnees;
}

async function campagnesBrevo() {
  const toutes = [];
  for (let offset = 0; offset < 1000; offset += 100) {
    const r = await brevo('GET', `/emailCampaigns?limit=100&offset=${offset}&sort=desc&excludeHtmlContent=true`);
    const lot = r.campaigns || [];
    toutes.push(...lot);
    if (lot.length < 100) break;
  }
  return toutes;
}

// ---------------------------------------------------------------------------
// Commandes
// ---------------------------------------------------------------------------
async function cmdPlanning() {
  const redigees = new Set(campagnesRedigees());
  console.log(`Planning (${planning.campagnes.length} campagnes, envoi ${planning.heure}, ${planning.fuseau})\n`);
  for (const c of planning.campagnes) {
    const etat = redigees.has(c.id) ? '✅' : '· ';
    console.log(`${etat} ${c.id}  ${jourLisible(c.date).padEnd(19)} ${c.cours.padEnd(28)} ${c.titre}`);
  }
  console.log('\n✅ = rédigée dans campagnes/<date>.json');
}

async function cmdApercu() {
  const ids = positionnels[0] === 'tout' ? campagnesRedigees() : [positionnels[0]];
  for (const id of ids) {
    const campagne = chargerCampagne(id);
    for (const langue of languesDe(campagne)) {
      console.log(`📄 ${ecrireApercu(id, langue, rendreCampagne(campagne, langue))}`);
    }
  }
}

async function cmdVerifier() {
  exigerCle();
  const compte = await brevo('GET', '/account');
  console.log(`✅ Clé API acceptée — compte ${compte.email}`);
  for (const offre of compte.plan || []) console.log(`   offre ${offre.type} : ${offre.credits ?? '?'} crédits (${offre.creditsType || ''})`);

  const { senders = [] } = await brevo('GET', '/senders');
  console.log('\nExpéditeurs :');
  for (const s of senders) console.log(`   ${s.active ? '✅' : '⛔'} ${s.name} <${s.email}>`);
  const expediteur = process.env.BREVO_SENDER_EMAIL;
  if (!expediteur) console.log('   ⚠️  BREVO_SENDER_EMAIL non défini dans .env.local');
  else if (!senders.some((s) => s.email === expediteur && s.active)) console.log(`   ⚠️  ${expediteur} n'est pas un expéditeur actif de ce compte`);

  const { attributes = [] } = await brevo('GET', '/contacts/attributes');
  const langue = attributes.find((a) => a.name === 'LANGUE');
  console.log(`\nAttribut LANGUE : ${langue ? `✅ présent (${langue.type || langue.category})` : '⚠️  absent — les segments par langue ne marcheront pas'}`);

  const { segments = [] } = await brevo('GET', '/contacts/segments?limit=50&offset=0');
  console.log('\nSegments :');
  for (const s of segments) console.log(`   n°${s.id}  ${s.segmentName}`);
  if (!segments.length) console.log('   (aucun)');

  const { lists = [] } = await brevo('GET', '/contacts/lists?limit=50&offset=0');
  console.log('\nListes :');
  for (const l of lists) console.log(`   n°${l.id}  ${l.name} — ${l.uniqueSubscribers ?? l.totalSubscribers ?? '?'} contacts`);

  console.log('\nCible de chaque langue :');
  for (const l of LANGUES) console.log(`   ${l} : ${decrireCible(cibleLangue(l))}`);
}

async function cmdDeposer() {
  const campagne = chargerCampagne(positionnels[0]);
  const essai = option('essai');
  const scheduledAt = option('programmer') ? dateParis(campagne.date, planning.heure) : null;
  if (scheduledAt && new Date(scheduledAt) <= new Date()) throw new Error(`La date d'envoi ${scheduledAt} est déjà passée.`);

  const sender = { name: process.env.BREVO_SENDER_NAME || 'TahaLearn', email: process.env.BREVO_SENDER_EMAIL };
  if (!essai) {
    exigerCle();
    if (!sender.email) throw new Error('BREVO_SENDER_EMAIL absent de .env.local (lancez « verifier » pour voir les expéditeurs).');
  }
  const existantes = essai ? [] : await campagnesBrevo();
  let echecs = 0;

  console.log(`${essai ? '🧪 Essai — rien n\'est envoyé à Brevo\n' : ''}Campagne ${campagne.id} (${jourLisible(campagne.date)}) — ${campagne.cours}`);
  console.log(scheduledAt ? `Envoi programmé : ${scheduledAt}\n` : 'Dépôt en brouillon (à programmer dans Brevo après relecture)\n');

  for (const langue of languesDe(campagne)) {
    const c = campagne[langue];
    const manques = champsManquants(campagne, langue);
    if (manques.length) { console.log(`⏭  ${langue} : incomplète (${manques.join(', ')}), ignorée.`); continue; }
    const cible = cibleLangue(langue);
    const html = rendreCampagne(campagne, langue);
    const nom = `${campagne.id} · ${langue.toUpperCase()} · ${campagne.cours}`;
    const corps = {
      name: nom,
      subject: c.objet,
      previewText: c.preheader,
      sender,
      htmlContent: html,
      recipients: cible,
      utmCampaign: `newsletter ${campagne.id.replace(/-/g, ' ')} ${langue}`,
      // pas de « tag » : refusé par l'offre gratuite de Brevo (405)
      ...(scheduledAt ? { scheduledAt } : {}),
    };

    if (essai) {
      console.log(`🧪 ${nom}`);
      console.log(`   objet  : ${c.objet}`);
      console.log(`   cible  : ${decrireCible(cible)}`);
      console.log(`   lien   : ${urlCours(langue, campagne.cours)}`);
      console.log(`   aperçu : ${ecrireApercu(campagne.id, langue, html)}\n`);
      continue;
    }
    if (!cible) {
      console.log(`⏭  ${nom} : ni BREVO_SEGMENT_${langue.toUpperCase()} ni BREVO_LIST_${langue.toUpperCase()}, langue ignorée.`);
      continue;
    }

    const existante = existantes.find((x) => x.name === nom);
    if (existante && !['draft', 'queued', 'suspended'].includes(existante.status)) {
      console.log(`⛔ ${nom} : déjà « ${existante.status} » dans Brevo, non modifiée.`);
      continue;
    }
    // Une langue en échec n'empêche pas de déposer les suivantes
    try {
      if (existante) {
        await brevo('PUT', `/emailCampaigns/${existante.id}`, corps);
        console.log(`♻️  ${nom} : mise à jour (campagne Brevo n°${existante.id}, ${decrireCible(cible)})`);
      } else {
        const cree = await brevo('POST', '/emailCampaigns', corps);
        console.log(`✅ ${nom} : déposée (campagne Brevo n°${cree.id}, ${decrireCible(cible)})`);
      }
    } catch (err) {
      echecs++;
      const vide = /no contacts associated/i.test(err.message);
      console.log(vide
        ? `⏭  ${nom} : ${decrireCible(cible)} sans aucun contact pour l'instant, non déposée (relancez quand il y aura des inscrits).`
        : `❌ ${nom} : ${err.message}`);
    }
  }
  if (essai) return;
  if (echecs) process.exitCode = 1;
  console.log(scheduledAt
    ? `\nProgrammée pour ${scheduledAt} : visible dans Brevo > Campagnes (statut « Programmée »).`
    : '\nÀ voir dans Brevo > Campagnes : relire, « Envoyer un test », puis programmer.');
}

function aide() {
  console.log(`Usage : node scripts/newsletter/brevo-campagnes.mjs <commande>

  planning                  calendrier des campagnes et celles déjà rédigées
  apercu <date|tout>        génère le HTML dans scripts/newsletter/apercu/
  verifier                  teste la clé et liste expéditeurs, segments, listes
  deposer <date>            dépose la campagne dans Brevo (brouillon, une par langue)
      --programmer          programme l'envoi à la date du planning
      --langue fr           une seule langue
      --essai               sans appeler Brevo`);
}

// ---------------------------------------------------------------------------
const COMMANDES = { planning: cmdPlanning, apercu: cmdApercu, verifier: cmdVerifier, deposer: cmdDeposer };

chargerEnv();
const lancer = COMMANDES[commande];
if (!lancer) {
  aide();
  process.exit(commande && commande !== 'aide' ? 1 : 0);
}
lancer().catch((err) => {
  console.error(`❌ ${err.message}`);
  process.exit(1);
});
