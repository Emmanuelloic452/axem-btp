/**
 * Verificateur de forme des fichiers de secteurs/.
 *
 * Pourquoi ce fichier existe
 * --------------------------
 * `node --check` ne voit que la syntaxe. Il a laisse passer un vrai defaut :
 * les trois scenarios d'une verticale n'avaient pas le champ `doneTxt`, et
 * cliquer sur « Valider avant envoi » affichait « undefined ». Le fichier
 * etait pourtant parfaitement valide.
 *
 * Ce script compare donc la FORME de chaque fichier de secteurs/ a celle du
 * secteur de reference, celui qui vit dans index.html. Un champ qui manque
 * quelque part fait echouer le controle.
 *
 * Usage :  node verification_secteurs.js
 * Sortie :  code 0 si toutes les formes concordent, 1 sinon.
 */

'use strict';
const fs = require('fs');
const path = require('path');

const PAGE = process.argv[2] || 'index.html';
const DOSSIER = process.argv[3] || 'secteurs';

/* ------------------------------------------------- lecture des objets */

function extraireObjet(source, origine) {
  const debut = source.indexOf('const SECTEUR');
  if (debut === -1) throw new Error(`aucun objet SECTEUR dans ${origine}`);
  const ouvre = source.indexOf('{', debut);
  let profondeur = 0, i = ouvre, chaine = null;
  while (i < source.length) {
    const c = source[i];
    if (chaine) {
      if (c === '\\') { i += 2; continue; }
      if (c === chaine) chaine = null;
    } else if (c === '"' || c === "'" || c === '`') {
      chaine = c;
    } else if (c === '{') {
      profondeur++;
    } else if (c === '}') {
      profondeur--;
      if (profondeur === 0) break;
    }
    i++;
  }
  const litteral = source.slice(ouvre, i + 1);
  // Nos propres fichiers, pas une entree exterieure.
  return new Function(`return (${litteral});`)();
}

/* ------------------------------------------------- comparaison de forme */

function forme(valeur) {
  if (Array.isArray(valeur)) return valeur.length ? ['[]', forme(valeur[0])] : ['[]', null];
  if (valeur && typeof valeur === 'object') {
    const o = {};
    for (const cle of Object.keys(valeur).sort()) o[cle] = forme(valeur[cle]);
    return o;
  }
  return typeof valeur;
}

const ecarts = [];

/* Certains objets sont des dictionnaires a cles libres : les scenarios
   s'appellent devis/cctp/cr dans le BTP et facture/question/bilan ailleurs.
   Ce n'est pas un ecart. On y compare la forme des valeurs, pas les cles. */
const CLES_LIBRES = ['SECTEUR.scenarios'];

function comparer(attendue, obtenue, chemin) {
  if (CLES_LIBRES.includes(chemin)) {
    const refs = Object.values(attendue);
    const vals = Object.values(obtenue || {});
    if (!vals.length) {
      ecarts.push(`${chemin} : aucune entrée`);
      return;
    }
    const modele = refs[0];
    for (const [cle, val] of Object.entries(obtenue)) comparer(modele, val, `${chemin}.${cle}`);
    return;
  }
  if (Array.isArray(attendue) && attendue[0] === '[]') {
    if (!Array.isArray(obtenue) || obtenue[0] !== '[]') {
      ecarts.push(`${chemin} : une liste était attendue`);
      return;
    }
    if (attendue[1] && obtenue[1]) comparer(attendue[1], obtenue[1], `${chemin}[]`);
    return;
  }
  if (typeof attendue === 'object' && attendue !== null) {
    if (typeof obtenue !== 'object' || obtenue === null || Array.isArray(obtenue)) {
      ecarts.push(`${chemin} : un objet était attendu`);
      return;
    }
    for (const cle of Object.keys(attendue)) {
      if (!(cle in obtenue)) {
        ecarts.push(`${chemin}.${cle} : champ manquant`);
        continue;
      }
      comparer(attendue[cle], obtenue[cle], `${chemin}.${cle}`);
    }
    for (const cle of Object.keys(obtenue)) {
      if (!(cle in attendue)) ecarts.push(`${chemin}.${cle} : champ inattendu`);
    }
    return;
  }
  if (attendue !== obtenue) ecarts.push(`${chemin} : ${attendue} attendu, ${obtenue} trouvé`);
}

/* ------------------------------------------------- execution */

const reference = extraireObjet(fs.readFileSync(PAGE, 'utf8'), PAGE);
const formeRef = forme(reference);
console.log(`\nRéférence : « ${reference.nom} », lue dans ${PAGE}`);
console.log('='.repeat(72));

const fichiers = fs.readdirSync(DOSSIER).filter((f) => f.endsWith('.js')).sort();
if (!fichiers.length) {
  console.log(`Aucun fichier à contrôler dans ${DOSSIER}/.`);
  process.exit(0);
}

for (const fichier of fichiers) {
  const chemin = path.join(DOSSIER, fichier);
  const avant = ecarts.length;
  let secteur;
  try {
    secteur = extraireObjet(fs.readFileSync(chemin, 'utf8'), chemin);
  } catch (e) {
    ecarts.push(`${fichier} : illisible (${e.message})`);
    console.log(`  ÉCHEC  ${fichier} — illisible`);
    continue;
  }
  comparer(formeRef, forme(secteur), 'SECTEUR');
  const nouveaux = ecarts.slice(avant);
  if (nouveaux.length) {
    console.log(`  ÉCHEC  ${fichier} — « ${secteur.nom} »`);
    for (const e of nouveaux) console.log(`           ${e}`);
  } else {
    console.log(`  OK     ${fichier} — « ${secteur.nom} »`);
  }
}

console.log('='.repeat(72));
if (ecarts.length) {
  console.log(`${ecarts.length} écart(s) de forme. Une verticale incomplète casse la page en silence.`);
  process.exit(1);
}
console.log('Toutes les verticales ont la même forme que la référence.');
