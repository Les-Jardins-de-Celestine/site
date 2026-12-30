/* ════════════════════════════════════════════════════════════
   LES JARDINS DE CÉLESTINE · Carnet de bord partagé
   Mémoire commune à tous les jeux : parcours, niveaux, variété.
   À inclure dans chaque jeu :  <script src="jdc-parcours.js"></script>
   ════════════════════════════════════════════════════════════ */
(function (global) {
  'use strict';

  var CLE = 'jdc_parcours_v1';
  var MAX_SESSIONS = 300;          // on garde les 300 dernières parties
  var CIBLE_BASSE = 0.60;          // en dessous : on redescend d'un cran
  var CIBLE_HAUTE = 0.85;          // au dessus : on monte d'un cran

  /* ── Catalogue : ce que travaille chaque jeu et son exigence ──
     exigence : 1 = accessible, 2 = intermédiaire, 3 = soutenu     */
  var CATALOGUE = {
    cherchetrouve: { nom: 'Cherche et Trouve', fonction: 'attention',  exigence: 1, niveaux: 3 },
    motsmanquants: { nom: 'Les Mots Manquants', fonction: 'langage',   exigence: 2, niveaux: 3 },
    association:   { nom: 'À qui appartient ?', fonction: 'memoire',   exigence: 2, niveaux: 3 },
    saisons:       { nom: 'Au fil des Saisons', fonction: 'temps',     exigence: 2, niveaux: 3 },
    danslordre:    { nom: "Dans l'Ordre",       fonction: 'logique',   exigence: 2, niveaux: 3 },
    memoire:       { nom: 'Mémoire des Grands', fonction: 'memoire',   exigence: 2, niveaux: 3 },
    memory:        { nom: 'Memory',             fonction: 'memoire',   exigence: 1, niveaux: 3 },
    paires:        { nom: 'Jeu des Paires',     fonction: 'memoire',   exigence: 1, niveaux: 3 },
    loto:          { nom: 'Loto des Images',    fonction: 'memoire',   exigence: 1, niveaux: 3 },
    motsmeles:     { nom: 'Mots Mêlés',         fonction: 'langage',   exigence: 2, niveaux: 4 },
    associations:  { nom: 'Associations',       fonction: 'langage',   exigence: 1, niveaux: 3 },
    calcul:        { nom: 'Calcul Mental',      fonction: 'calcul',    exigence: 2, niveaux: 3 },
    sudoku:        { nom: 'Sudoku',             fonction: 'calcul',    exigence: 3, niveaux: 3 },
    intrus:        { nom: "Trouver l'Intrus",   fonction: 'attention', exigence: 1, niveaux: 3 },
    formes:        { nom: 'Jeu des Formes',     fonction: 'attention', exigence: 1, niveaux: 3 },
    labyrinthe:    { nom: 'Labyrinthe',         fonction: 'attention', exigence: 2, niveaux: 3 },
    puzzle:        { nom: 'Puzzle',             fonction: 'attention', exigence: 2, niveaux: 3 },
    heure:         { nom: "Jeu de l'Heure",     fonction: 'temps',     exigence: 2, niveaux: 3 },
    changeregle:   { nom: 'Change de Règle',    fonction: 'executif',  exigence: 1, niveaux: 3 },
    oeilmot:       { nom: "L'Œil et le Mot",    fonction: 'executif',  exigence: 3, niveaux: 3 },
    enquete:       { nom: "L'Enquête",          fonction: 'logique',   exigence: 2, niveaux: 3 },
    enquete_vase:  { nom: 'Le vase brisé',      fonction: 'logique',   exigence: 2, niveaux: 3 },
    enquete_tarte: { nom: 'La part de tarte',   fonction: 'logique',   exigence: 2, niveaux: 3 },
    enquete_carotte: { nom: 'Qui a pris la carotte ?', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_chat: { nom: 'Le chat sur la table', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_pot: { nom: 'Le pot renversé', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_menuisier: { nom: "Le menuisier s'est absenté", fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_visiteur: { nom: 'Le visiteur du potager', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_grain: { nom: 'Le grain des poules', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_barriere: { nom: 'La barrière ouverte', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_creme: { nom: 'La crème fouettée', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_farine: { nom: 'La farine renversée', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_ciseaux: { nom: 'Les grands ciseaux', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_bobine: { nom: 'La machine qui ne coud plus', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_drap: { nom: 'Le drap sali', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_chaussette: { nom: 'La chaussette disparue', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_nez: { nom: 'Le nez du bonhomme de neige', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_mangeoire: { nom: 'La mangeoire des oiseaux', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_poisson: { nom: 'Le poisson du seau', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_barque: { nom: "La barque qui s'en va", fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_pommes: { nom: 'Les pommes grignotées', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_fuite: { nom: "L'eau du grenier", fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_chateau: { nom: 'Le château de sable', fonction: 'logique', exigence: 2, niveaux: 3 },
    enquete_sandwich: { nom: 'Le sandwich envolé', fonction: 'logique', exigence: 2, niveaux: 3 },
    journee:       { nom: 'Le moment de la journée', fonction: 'temps', exigence: 1, niveaux: 3 },
    combien:       { nom: 'Combien y en a-t-il ?', fonction: 'calcul', exigence: 1, niveaux: 3 },
    apres:         { nom: "Qu'est-ce qui vient après ?", fonction: 'logique', exigence: 1, niveaux: 3 },
    grandeliste:   { nom: 'La grande liste',    fonction: 'langage', exigence: 1, niveaux: 1 },
    range:         { nom: 'Où est-ce rangé ?',  fonction: 'attention', exigence: 1, niveaux: 3 },
    monnaie:       { nom: 'Rendre la Monnaie', fonction: 'calcul', exigence: 1, niveaux: 3 },
    tables:        { nom: 'Les Tables', fonction: 'calcul', exigence: 2, niveaux: 3 },
    double:        { nom: 'Le double et la moitié', fonction: 'calcul', exigence: 2, niveaux: 3 },
    geographie:    { nom: 'La Géographie', fonction: 'temps', exigence: 2, niveaux: 3 },
    devinettes:    { nom: 'Ça vous revient ?', fonction: 'langage', exigence: 1, niveaux: 3 },
    racontezmoi:   { nom: 'Racontez-moi', fonction: 'langage', exigence: 1, niveaux: 3 },
    filannee:      { nom: "Le Fil de l'Année", fonction: 'temps', exigence: 1, niveaux: 1 },
    objets:        { nom: "Les Objets d'Autrefois", fonction: 'langage', exigence: 1, niveaux: 1 },
    racontemoi:    { nom: "Ça me revient", fonction: 'langage', exigence: 1, niveaux: 1 },
    lettrejour:    { nom: "La Lettre du Jour", fonction: 'langage', exigence: 1, niveaux: 1 },
    panier:        { nom: "Le bon panier", fonction: 'logique', exigence: 1, niveaux: 1 },
    /* Les enquêtes à concertation se jouent à plusieurs. Un seul identifiant
       pour toutes : ce qui les distingue est la variante (potager, goûter…). */
    enquete_groupe: { nom: 'Les enquêtes à plusieurs', fonction: 'logique', exigence: 2, niveaux: 1 }
  };

  var FONCTIONS = {
    memoire:   'La mémoire',
    langage:   'Les mots et le langage',
    calcul:    'Les nombres et le calcul',
    attention: "L'attention et l'observation",
    temps:     'Se repérer dans le temps et dans l\'espace',
    executif:  'La souplesse et le contrôle',
    logique:   'La logique et la déduction'
  };

  /* ── Lecture / écriture ── */
  function lire() {
    try {
      var d = JSON.parse(localStorage.getItem(CLE));
      if (!d || typeof d !== 'object') throw 0;
      if (!Array.isArray(d.sessions)) d.sessions = [];
      if (!d.vus || typeof d.vus !== 'object') d.vus = {};
      return d;
    } catch (e) {
      return { sessions: [], vus: {} };
    }
  }

  function ecrire(d) {
    try {
      if (d.sessions.length > MAX_SESSIONS) {
        d.sessions = d.sessions.slice(-MAX_SESSIONS);
      }
      localStorage.setItem(CLE, JSON.stringify(d));
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ── Mesure d'usage, anonyme ──
     Pour savoir, dans deux ou trois mois, quels jeux et quelles rubriques
     du catalogue sont les plus joués (et, dans « Qui a fait quoi ? », quel
     thème est choisi). À chaque partie enregistrée, un signal part vers
     Google Analytics (déjà présent sur le site) :
        jeu_<identifiant>     avec rubrique, niveau, variante
        rubrique_<rubrique>   avec jeu
     Rien d'autre : ni résultat, ni durée, ni nombre d'erreurs, ni nom.
     Sans Google Analytics (bloqueur, hors ligne), le jeu ne voit aucune
     différence. Pour que tes propres parties ne comptent pas, ouvre une
     fois n'importe quelle page du site avec  ?sans-mesure=1  (et
     ?sans-mesure=0  pour rétablir).

     La table RUBRIQUE_DE est ENGENDRÉE par fiches/rubriques_mesure.py
     d'après jeux.html : ne pas la modifier à la main.                    */
  /* RUBRIQUES:DEBUT */
  var RUBRIQUE_DE = {
    /* jeux de 2027 (ajoutés à la main le 13 décembre 2026, avant leur carte au catalogue) */
    ticketcloche: 'attention', annonces: 'attention', histoire: 'langage', plan: 'reperes', carnetvie: 'souvenirs',
    balance: 'nombres', semaine: 'reperes', horaire: 'reperes', bricolage: 'quotidien', volumes: 'nombres',
    expressions: 'langage', menu: 'quotidien', prix: 'nombres', onenparle: 'souvenirs',
    apres: 'reperes',
    association: 'memoire',
    associations: 'langage',
    calcul: 'nombres',
    changeregle: 'attention',
    cherchetrouve: 'attention',
    combien: 'nombres',
    commission: 'memoire',
    comptes: 'nombres',
    danslordre: 'logique',
    double: 'nombres',
    enquete: 'logique',
    enquete_a_deux: 'logique',
    enquete_groupe: 'logique',
    enquete_vase: 'logique',
    enquete_barque: 'logique',
    enquete_barriere: 'logique',
    enquete_bobine: 'logique',
    enquete_carotte: 'logique',
    enquete_chat: 'logique',
    enquete_chateau: 'logique',
    enquete_chaussette: 'logique',
    enquete_ciseaux: 'logique',
    enquete_creme: 'logique',
    enquete_drap: 'logique',
    enquete_farine: 'logique',
    enquete_fuite: 'logique',
    enquete_grain: 'logique',
    enquete_mangeoire: 'logique',
    enquete_menuisier: 'logique',
    enquete_nez: 'logique',
    enquete_poisson: 'logique',
    enquete_pommes: 'logique',
    enquete_pot: 'logique',
    enquete_sandwich: 'logique',
    enquete_visiteur: 'logique',
    filannee: 'reperes',
    formes: 'attention',
    geographie: 'reperes',
    gestes: 'quotidien',
    grandeliste: 'souvenirs',
    heure: 'reperes',
    intrus: 'attention',
    journee: 'reperes',
    labyrinthe: 'attention',
    lettre: 'souvenirs',
    lettres: 'langage',
    loto: 'memoire',
    memoire: 'memoire',
    memory: 'memoire',
    monnaie: 'nombres',
    mot_de_trop: 'logique',
    motenmot: 'langage',
    motsmanquants: 'langage',
    motsmeles: 'langage',
    nomimage: 'langage',
    oeilmot: 'attention',
    paires: 'memoire',
    panier: 'logique',
    proverbes: 'langage',
    puzzle: 'attention',
    quelson: 'attention',
    quifaitquoi: 'memoire',
    racontemoi: 'souvenirs',
    range: 'attention',
    saisons: 'reperes',
    sons: 'souvenirs',
    sudoku: 'logique',
    suitesons: 'memoire',
    syllabes: 'langage',
    tables: 'nombres',
    ticket: 'nombres',
    touty: 'quotidien'
  };
  /* RUBRIQUES:FIN */

  function sansMesure() {
    var m = /[?&]sans-mesure=([01])(&|#|$)/.exec(global.location.search || '');
    var cle = 'jdc-sans-mesure';
    try {
      if (m && m[1] === '1') localStorage.setItem(cle, '1');
      if (m && m[1] === '0') localStorage.removeItem(cle);
      if (m) return m[1] === '1';
      return localStorage.getItem(cle) === '1';
    } catch (e) {
      return !!(m && m[1] === '1');
    }
  }

  /* Envoie un évènement. Retourne true s'il est parti (utile aux essais). */
  function mesure(nom, params) {
    try {
      if (typeof global.gtag !== 'function' || sansMesure()) return false;
      var n = String(nom).toLowerCase().replace(/[^a-z0-9_]/g, '_').slice(0, 40);
      var p = {};
      Object.keys(params || {}).forEach(function (k) {
        var v = params[k];
        if (v !== null && v !== undefined && v !== '') p[k] = String(v).slice(0, 60);
      });
      global.gtag('event', n, p);
      return true;
    } catch (e) {
      return false;
    }
  }

  function mesurerPartie(jeu, niveau, variante) {
    var rub = RUBRIQUE_DE[jeu] || 'autre';
    mesure('jeu_' + jeu, { rubrique: rub, niveau: niveau, variante: variante });
    mesure('rubrique_' + rub, { jeu: jeu });
  }


  /* ── Sous le « Bravo » : l'inscription (6 novembre 2026) ──
     Choix de Flo pour fidéliser : à la fin d'une partie, une ligne discrète
     « Un cahier de jeux gratuit pour réfléchir en vous amusant, dans votre boîte e-mail : je m'inscris ».
     Elle se pose une seule fois dans l'écran de fin, celui qui porte « Bravo ! »
     (ou, à défaut, le 🎉), après chaque partie enregistrée. Rien ne part ailleurs :
     c'est un simple lien vers la page d'inscription Brevo.
     19 novembre 2026 : le lien mène au formulaire de La Récré (liste Brevo
     « La Récré », à part de la Gazette), choix de Flo.                          */
  var RECRE = 'https://9d562907.sibforms.com/serve/MUIFAJxaVp9SV-hY2WqXg7XzF3mnb_jInpoyGCCeokhhPm9hPZRK3S4wCp9Ma8UQ7ybpAxBKCzk53p4lbHrGZkU_GuxA81OML6H4AF0TqjN1xicDdYc2NICaX23fXaHGjzFLf24i_PpULtyaVmowMQ8LhpjnudFv2oZfUsLVqbgXp-LzkRj6lvUf8gjXkkXAzwMsrMohtGoqpAJwpA==';
  var INSCRIPTION = RECRE;

  /* ── Le bandeau de La Récré (19 novembre 2026) ──
     Demande de Flo : une ligne au-dessus de tous les jeux, avec une croix,
     texte de Flo (19 novembre) : « Bientôt : La Récré des Jardins, un cahier
     de jeux gratuit pour réfléchir en vous amusant, dans votre boîte e-mail. »
     pour recueillir des inscriptions avant la première Récré de janvier 2027.
     · Il se pose en haut de la page. Si, sur cet écran, il pousserait le bouton
       de départ hors de la vue, il se range juste sous les boutons de départ
       (règle de Flo : le bouton principal visible sans défiler sur téléphone).
     · Il s'efface pendant la partie et revient avec l'écran de départ.
     · La croix le range pour une semaine sur cet appareil, puis il revient
       (demande de Flo du 19 novembre : « il réapparaît une fois par semaine,
       même si on l'efface »). La clé garde l'heure de la fermeture.
       Pour le faire revenir tout de suite avec un autre texte : changer la clé.
     6 décembre 2026 : demande de Flo, « en janvier, le site fait peau neuve »,
     sur toutes les pages, dans le même bandeau que La Récré (texte choisi :
     « En janvier, le site fait peau neuve : plus beau, et plus simple pour
     retrouver vos jeux. »). Nouvelle clé pour qu'il revienne chez ceux qui
     l'avaient fermé. Les pages qui ne sont pas des jeux (accueil, projet…)
     chargent aussi ce fichier : le bandeau y reste toujours en haut. */
  /* la clé change le 1er janvier : ceux qui ont rangé le bandeau en décembre le revoient une fois, avec la nouvelle ligne */
  var CLE_BANDEAU = new Date() >= new Date(2027, 0, 1) ? 'jdc-bandeau-2027-01' : 'jdc-bandeau-peau-neuve-2027';
  var RE_DEPART = /^\s*(▶\s*)?(Commencer|Jouer|C[’']est parti|Démarrer|Lancer|On commence|On y va)/i;
  var PAGES_LIBRES = { jeux: 1, carnet: 1 };   /* pas d'écran de départ : toujours en haut */
  /* les jeux dont l'adresse ne commence pas par « jeu_ » */
  var JEUX_SANS_PREFIXE = { 'ca-vous-revient': 1, geographie: 1, 'objets-autrefois': 1, 'racontez-moi': 1 };
  function nomPage() {
    var p = String(global.location.pathname || '').split('/').pop().replace(/\.html$/, '');
    return p || 'accueil';
  }
  /* Une page sans écran de départ : le catalogue, le carnet, et toutes les pages
     qui ne sont pas des jeux. Le bandeau y reste en haut, sans suivre de bouton. */
  function pageLibre() {
    var n = nomPage();
    if (PAGES_LIBRES[n]) return true;
    return !(/^jeu_/.test(n) || JEUX_SANS_PREFIXE[n]);
  }
  var UNE_SEMAINE = 7 * 24 * 3600 * 1000;
  function bandeauRange() {
    try {
      var t = parseInt(localStorage.getItem(CLE_BANDEAU), 10), maintenant = Date.now();
      return !isNaN(t) && t <= maintenant && maintenant - t < UNE_SEMAINE;
    } catch (e) { return false; }
  }
  function rangerBandeau() {
    try { localStorage.setItem(CLE_BANDEAU, String(Date.now())); } catch (e) {}
  }
  /* Le bouton qui lance le jeu : « Commencer »… ou, à défaut, le premier bouton
     de la page (les niveaux ou les thèmes qui lancent la partie d'un geste). */
  function boutonDeDepart(strict) {
    var tous = document.querySelectorAll('button,[role="button"],input[type="button"]');
    var premier = null;
    for (var i = 0; i < tous.length; i++) {
      var el = tous[i];
      if (el.closest('#jdc-bandeau-recre,header,nav,.jdc-retour,#feuille') || !visible(el)) continue;
      if (RE_DEPART.test(el.innerText || el.value || '')) return el;
      if (!premier) premier = el;
    }
    return strict ? null : premier;
  }
  function basDe(el) {
    return el.getBoundingClientRect().bottom + (global.pageYOffset || 0);
  }
  function decalage(d) {
    var cs = getComputedStyle(d);
    return d.getBoundingClientRect().height + (parseFloat(cs.marginTop) || 0) + (parseFloat(cs.marginBottom) || 0);
  }
  function mettreDessous(d, cible) {
    var ecran = cible.closest('section.ecran,.ecran,#accueil,#startScreen,#intro,main') || document.body;
    var bloc = cible;
    while (bloc.parentNode && bloc.parentNode !== ecran && bloc.parentNode !== document.body) bloc = bloc.parentNode;
    d.style.marginTop = d.style.marginLeft = d.style.marginRight = '';
    d.className = 'dessous';
    bloc.parentNode.insertBefore(d, bloc.nextSibling);
  }
  /* En haut, il ne doit pas faire sortir le bouton de départ de l'écran. */
  function verifierPlace(d) {
    if (d.className === 'dessous' || pageLibre()) return;
    var c = d._cible;
    if (!c || !document.contains(c) || !visible(c)) return;
    var bas = basDe(c), h = global.innerHeight;
    if (bas > h && bas - decalage(d) <= h) mettreDessous(d, c);
  }
  /* Pendant la partie, l'écran de départ disparaît : le bandeau aussi. */
  function suivreEcran(d) {
    if (pageLibre() || !d._cible) return;
    function voir() {
      if (!d.parentNode) return;
      var c = d._cible;
      if (!c || !document.contains(c)) c = d._cible = boutonDeDepart(true);
      d.style.display = (c && visible(c)) ? '' : 'none';
    }
    document.addEventListener('click', function (e) {
      if (d.contains(e.target)) return;
      [150, 700].forEach(function (ms) { setTimeout(function () { try { voir(); } catch (er) {} }, ms); });
    }, true);
  }
  function poserBandeauRecre() {
    var b = document.body;
    if (!b || document.getElementById('jdc-bandeau-recre')) return false;
    if (nomPage() === 'apercu-reperes' || bandeauRange()) return false;
    try { if (global.self !== global.top) return false; } catch (e) { return false; }

    if (!document.getElementById('jdc-bandeau-style')) {
      var st = document.createElement('style');
      st.id = 'jdc-bandeau-style';
      st.textContent =
        '#jdc-bandeau-recre{box-sizing:border-box;display:flex;align-items:center;gap:4px;' +
        'align-self:stretch;flex:none;width:auto;max-width:none;margin:0 0 8px;padding:6px 2px 6px 14px;' +
        'background:#2d6a4f;color:#fff;font-family:inherit;font-size:.94rem;line-height:1.4;' +
        'text-align:left;position:relative;z-index:5;user-select:text;-webkit-user-select:text}' +
        '#jdc-bandeau-recre.dessous{margin:18px 0 6px;border-radius:12px}' +
        '#jdc-bandeau-recre p{flex:1 1 auto;min-width:0;margin:0;padding:0;color:inherit;font:inherit;' +
        'font-weight:400;font-style:normal;text-align:left;letter-spacing:normal;text-transform:none;opacity:1}' +
        '#jdc-bandeau-recre strong{font-weight:700;color:inherit}' +
        '#jdc-bandeau-recre .jdc-peau-neuve{display:block;margin:0 0 2px}' +
        '#jdc-bandeau-recre a{display:inline-block;margin:3px 0 1px;padding:4px 14px;border-radius:999px;' +
        'background:#f7f3ea;color:#2d6a4f;font-weight:700;text-decoration:none;white-space:nowrap;line-height:1.4}' +
        '#jdc-bandeau-recre a:focus-visible,#jdc-bandeau-recre button:focus-visible{outline:3px solid #c8922a;outline-offset:2px}' +
        '#jdc-bandeau-recre button{flex:none;width:44px;height:44px;min-height:0;margin:0;padding:0;border:0;' +
        'border-radius:50%;background:transparent;color:#fff;font:inherit;font-size:1.25rem;line-height:1;' +
        'box-shadow:none;cursor:pointer}' +
        '@media (min-width:760px){#jdc-bandeau-recre:not(.dessous) p{text-align:center}}' +
        '@media print{#jdc-bandeau-recre{display:none!important}}';
      (document.head || b).appendChild(st);
    }

    var d = document.createElement('div');
    d.id = 'jdc-bandeau-recre';
    d.setAttribute('role', 'region');
    d.setAttribute('aria-label', 'Nouvelles des Jardins');
    var p = document.createElement('p');
    /* Le bandeau suit le calendrier tout seul (13 décembre 2026) : rien à redéposer.
       Jusqu'au 31 décembre : « En janvier, le site fait peau neuve » ; du 1er au 31 janvier :
       « Nouveau : l'espace jeux fait peau neuve » ; ensuite, la ligne disparaît.
       La Récré : « Bientôt » jusqu'au 4 janvier, puis « Tous les quinze jours » dès le 5 janvier,
       jour du n° 1. (La date est celle de l'appareil de la personne.) */
    var auj = new Date();
    function des(a, m, j) { return auj >= new Date(a, m - 1, j); }
    if (!des(2027, 2, 1)) {
      var pn = document.createElement('span');
      pn.className = 'jdc-peau-neuve';
      var pns = document.createElement('strong');
      pns.textContent = des(2027, 1, 1) ? 'Nouveau' : 'En janvier, le site fait peau neuve';
      pn.appendChild(pns);
      pn.appendChild(document.createTextNode(des(2027, 1, 1) ? '\u00A0: l’espace jeux fait peau neuve, plus simple pour retrouver vos jeux.'
                                                              : '\u00A0: plus beau, et plus simple pour retrouver vos jeux.'));
      p.appendChild(pn);
    }
    /* 2e ligne : La Récré */
    p.appendChild(document.createTextNode(des(2027, 1, 5) ? 'Tous les quinze jours\u00A0: ' : 'Bientôt aussi\u00A0: '));
    var s = document.createElement('strong');
    s.textContent = 'La Récré des Jardins';
    p.appendChild(s);
    p.appendChild(document.createTextNode(', un cahier de jeux gratuit pour réfléchir en vous amusant, dans votre boîte e-mail. '));
    var a = document.createElement('a');
    a.href = RECRE; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.textContent = 'Je m’inscris';
    a.addEventListener('click', function () {
      mesure('recre_bandeau_clic', { page: nomPage() });
    });
    p.appendChild(a);
    var x = document.createElement('button');
    x.type = 'button';
    x.setAttribute('aria-label', 'Fermer ce bandeau');
    x.textContent = '✕';
    x.addEventListener('click', function () {
      rangerBandeau();
      mesure('recre_bandeau_ferme', { page: nomPage() });
      if (d.parentNode) d.parentNode.removeChild(d);
    });
    d.appendChild(p);
    d.appendChild(x);

    d._cible = pageLibre() ? null : boutonDeDepart(false);
    var bas0 = d._cible ? basDe(d._cible) : 0;

    /* collé aux bords même quand la page a une marge intérieure */
    try {
      var cs = getComputedStyle(b);
      d.style.marginTop = '-' + (parseFloat(cs.paddingTop) || 0) + 'px';
      d.style.marginLeft = '-' + (parseFloat(cs.paddingLeft) || 0) + 'px';
      d.style.marginRight = '-' + (parseFloat(cs.paddingRight) || 0) + 'px';
    } catch (e) {}
    b.insertBefore(d, b.firstChild);

    if (d._cible && bas0 <= global.innerHeight && basDe(d._cible) > global.innerHeight) mettreDessous(d, d._cible);
    /* les polices arrivent parfois après : on revérifie une fois */
    var revoir = function () { try { verifierPlace(d); } catch (e) {} };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(revoir);
    global.addEventListener('load', revoir);
    suivreEcran(d);
    return true;
  }
  function lancerBandeau() { try { poserBandeauRecre(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lancerBandeau);
  else lancerBandeau();
  function visible(el) {
    if (!(el.offsetWidth || el.offsetHeight || el.getClientRects().length)) return false;
    var s = getComputedStyle(el);
    return s.visibility !== 'hidden' && s.opacity !== '0';
  }
  function ecranDeFin() {
    var tous = document.body ? document.body.getElementsByTagName('*') : [];
    var bravo = null, fete = null;
    for (var i = 0; i < tous.length; i++) {
      var el = tous[i];
      if (el.children.length || el.closest('#feuille')) continue;
      var t = (el.textContent || '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
      if (!bravo && /^(🎉 ?)?Bravo ?!$/.test(t) && visible(el)) bravo = el;
      else if (!fete && t === '🎉' && visible(el)) fete = el;
    }
    var el = bravo || fete;
    return el ? el.parentNode : null;
  }
  /* ── L'écran de fin, le même habit partout (27 décembre 2026) ──
     Décision de Flo : le motif de base est « cadre doré, Bravo ! brun, 🎉 au-dessus », avec « Bravo ! »
     à 25 px et le 🎉 à 50 px. Le contenu des fins était déjà commun (trame du 16 septembre 2026) ; l'habillage,
     lui, changeait d'un jeu à l'autre : trois modèles relevés le 27 décembre sur les 87 écrans de fin
     (68 à cadre doré, 16 en vert sans cadre, 3 en brun sans cadre), avec un « Bravo ! » de 16 à 29 px.
     Ce fichier pose donc le même habit sur l'écran de fin de chaque jeu, sans toucher aux pages :
     · le cadre : fond crème, liseré doré, coins arrondis (ajouté là où il n'y en avait pas) ;
     · le 🎉 seul sur sa ligne, au-dessus, à 50 px (sorti du titre quand il y était collé, ajouté s'il manquait) ;
     · « Bravo ! » en brun, à 25 px, dans la police des jeux.
     · les boutons, sur le modèle de Memory choisi par Flo le 27 décembre : toujours dans l'ordre
       « rejouer » (ou le bouton propre au jeu : Un autre mot, Refaire l'enquête, Nouvelle grille…),
       puis « Revenir au début », puis « Imprimer cette partie » ; le premier en doré plein, les autres en contour.
       Chaque bouton garde son nom et ce qu'il fait ; il change seulement de place parmi les boutons et d'habit.
     Posé dès l'ouverture de la page sur l'écran de fin encore caché, pour qu'il apparaisse déjà habillé,
     puis revu à chaque fin de partie (certains jeux réécrivent leur titre). */
  var RE_BRAVO = /^(🎉 ?)?Bravo ?!$/;
  function texteDe(el) { return (el.textContent || '').replace(/\u00A0/g, ' ').replace(/\s+/g, ' ').trim(); }
  function styleFin() {
    if (document.getElementById('jdc-fin-style')) return;
    var st = document.createElement('style');
    st.id = 'jdc-fin-style';
    st.textContent =
      '.jdc-fin{background:#F7F3EA!important;border:2px solid #c8922a!important;border-radius:16px!important;' +
        'text-align:center!important;box-sizing:border-box!important}' +
      '.jdc-fin.jdc-fin-nu{padding:26px 20px 22px!important;margin:18px auto!important;max-width:34rem!important;' +
        'width:auto!important;height:auto!important;min-height:0!important;box-shadow:0 4px 18px rgba(28,18,8,.13)!important}' +
      '.jdc-fin .jdc-fin-fete{display:block!important;font-size:50px!important;line-height:1.1!important;' +
        'margin:0 0 6px!important;padding:0!important;text-align:center!important}' +
      '.jdc-fin .jdc-fin-titre{font-family:"Atkinson Hyperlegible","Nunito",sans-serif!important;font-size:25px!important;' +
        'font-weight:700!important;line-height:1.2!important;color:#5c3d1e!important;margin:4px 0 8px!important;' +
        'letter-spacing:normal!important;text-transform:none!important;text-align:center!important}' +
      '.jdc-fin .jdc-b1,.jdc-fin .jdc-b2{box-sizing:border-box!important;width:auto!important;max-width:100%!important;' +
        'min-width:0!important;margin:5px!important;line-height:1.25!important;white-space:normal!important;' +
        'text-transform:none!important;text-decoration:none!important;background-image:none!important;cursor:pointer;' +
        'vertical-align:middle!important;float:none!important}' +
      '.jdc-fin .jdc-b1{background-color:#c9963a!important;color:#fff!important;border:0!important;border-radius:8px!important;' +
        'padding:14px 28px!important;font-family:"Atkinson Hyperlegible","Nunito",sans-serif!important;font-size:16px!important;' +
        'font-weight:400!important;letter-spacing:.8px!important;box-shadow:0 4px 12px rgba(201,150,58,.35)!important}' +
      '.jdc-fin .jdc-b2{background-color:transparent!important;color:#6b4c2a!important;border:1px solid rgba(201,150,58,.5)!important;' +
        'border-radius:6px!important;padding:10px 18px!important;font-family:"Nunito","Atkinson Hyperlegible",sans-serif!important;' +
        'font-size:13.6px!important;font-weight:400!important;letter-spacing:normal!important;box-shadow:none!important}' +
      '.jdc-fin .jdc-b1.jdc-bloc,.jdc-fin .jdc-b2.jdc-bloc{margin:6px auto!important}' +
      '.jdc-fin .jdc-b1:hover,.jdc-fin .jdc-b1:focus-visible{background-color:#b8862f!important}' +
      '.jdc-fin .jdc-b2:hover,.jdc-fin .jdc-b2:focus-visible{background-color:rgba(201,150,58,.12)!important}' +
      '.jdc-fin .jdc-fin-rang{flex-direction:row!important;flex-wrap:wrap!important;justify-content:center!important;' +
        'align-items:stretch!important;gap:0!important;text-align:center!important}';
    (document.head || document.documentElement).appendChild(st);
  }
  /* les boutons de l'écran de fin : même ordre, même habit */
  function genreBouton(b) {
    var t = texteDe(b);
    if (/Imprimer/i.test(t)) return 2;
    if (/Revenir au début|Retour/i.test(t)) return 1;
    return 0;
  }
  function habillerBoutons(boite) {
    var tous = boite.querySelectorAll('button, a'), bs = [], i;
    for (i = 0; i < tous.length; i++) {
      if (tous[i].closest('.jdc-aussi') || tous[i].closest('.jdc-recre')) continue;
      bs.push(tous[i]);
    }
    if (!bs.length) return;
    /* l'ordre voulu, sans changer l'ordre à l'intérieur d'un même genre */
    var voulu = bs.map(function (b, k) { return { b: b, g: genreBouton(b), k: k }; })
      .sort(function (x, y) { return (x.g - y.g) || (x.k - y.k); });
    var dejaBon = voulu.every(function (x, k) { return x.b === bs[k]; });
    if (!dejaBon) {
      /* chaque bouton prend la place d'un autre bouton : rien d'autre ne bouge dans la page */
      var marques = bs.map(function (b) { var m = document.createComment('jdc'); b.parentNode.insertBefore(m, b); return m; });
      voulu.forEach(function (x, k) { marques[k].parentNode.insertBefore(x.b, marques[k]); });
      marques.forEach(function (m) { m.parentNode.removeChild(m); });
    }
    voulu.forEach(function (x, k) {
      x.b.classList.remove('jdc-b1', 'jdc-b2');
      x.b.classList.add(k === 0 ? 'jdc-b1' : 'jdc-b2');
      try {
        var d = global.getComputedStyle(x.b).display;
        if (d === 'block' || d === 'flex' || d === 'grid') x.b.classList.add('jdc-bloc');
      } catch (e) {}
      /* une rangée qui ne contient que des boutons : en ligne, centrée, comme sur Memory */
      var par = x.b.parentNode;
      if (par && par !== boite && par.classList && !par.classList.contains('jdc-fin-rang')) {
        var pur = true;
        for (var c = 0; c < par.children.length; c++) { if (!/^(BUTTON|A)$/.test(par.children[c].tagName)) { pur = false; break; } }
        if (pur) par.classList.add('jdc-fin-rang');
      }
    });
  }
  function habiller(titre, boite) {
    if (!boite || boite === document.body || boite === document.documentElement) return;
    styleFin();
    if (!boite.classList.contains('jdc-fin')) {
      var c = global.getComputedStyle ? global.getComputedStyle(boite) : null;
      var nu = !!c && (parseFloat(c.borderTopWidth) || 0) < 1;      /* pas de cadre à l'origine */
      boite.classList.add('jdc-fin');
      if (nu) boite.classList.add('jdc-fin-nu');
    }
    var fete = null, dedans = boite.getElementsByTagName('*');
    for (var i = 0; i < dedans.length; i++) {
      if (!dedans[i].children.length && texteDe(dedans[i]) === '🎉' && !dedans[i].closest('.jdc-aussi')) { fete = dedans[i]; break; }
    }
    if (titre) {
      if (/^🎉/.test(texteDe(titre))) titre.textContent = 'Bravo\u00A0!';
      titre.classList.add('jdc-fin-titre');
      if (!fete) {
        /* un autre émoji posé juste au-dessus du titre (une étoile, par exemple) devient le 🎉 de la trame */
        var avant = titre.previousElementSibling;
        if (avant && !avant.children.length && /^[^0-9A-Za-zÀ-ÿ\s]{1,4}$/.test(texteDe(avant))) {
          avant.textContent = '🎉';
          fete = avant;
        } else {
          fete = document.createElement('div');
          fete.textContent = '🎉';
          fete.setAttribute('aria-hidden', 'true');
          titre.parentNode.insertBefore(fete, titre);
        }
      }
    }
    if (fete) fete.classList.add('jdc-fin-fete');
    try { habillerBoutons(boite); } catch (e) {}
  }
  function titreDe(boite) {
    var dedans = boite.getElementsByTagName('*');
    for (var i = 0; i < dedans.length; i++) {
      if (!dedans[i].children.length && dedans[i].parentNode === boite && RE_BRAVO.test(texteDe(dedans[i]))) return dedans[i];
    }
    return null;
  }
  /* à l'ouverture de la page : tous les « Bravo ! » déjà écrits, même cachés */
  function habillerLesFins() {
    try {
      var tous = document.body ? document.body.getElementsByTagName('*') : [], trouves = [];
      for (var i = 0; i < tous.length; i++) {
        var el = tous[i];
        if (el.children.length || (el.closest && el.closest('#feuille'))) continue;
        if (RE_BRAVO.test(texteDe(el))) trouves.push(el);
      }
      trouves.forEach(function (el) { habiller(el, el.parentNode); });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', habillerLesFins);
  else habillerLesFins();

  function poserInscription() {
    var boite = ecranDeFin();
    if (!boite) return false;
    try { habiller(titreDe(boite), boite); } catch (e) {}
    if (boite.querySelector('.jdc-recre')) { try { poserSuggestions(boite); } catch (e) {} return true; }
    var p = document.createElement('p');
    p.className = 'jdc-recre';
    p.style.cssText = 'display:block;margin:16px auto 2px;max-width:30em;font-size:.92rem;line-height:1.45;' +
      'text-align:center;opacity:.85;white-space:normal;font-weight:400;font-style:normal;' +
      'letter-spacing:normal;text-transform:none';
    p.appendChild(document.createTextNode('Un cahier de jeux gratuit pour réfléchir en vous amusant, dans votre boîte e-mail\u00A0: '));
    var a = document.createElement('a');
    a.href = INSCRIPTION; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.textContent = 'je m’inscris';
    a.style.cssText = 'color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:3px';
    p.appendChild(a);
    boite.appendChild(p);
    try { poserSuggestions(boite); } catch (e) {}
    return true;
  }

  /* ── Sous le « Bravo » : « Vous avez aimé ? Essayez aussi… » (27 décembre 2026) ──
     Validé par Flo le 16 décembre 2026 : sous « Bravo », 2 ou 3 jeux de la même famille avec leur image,
     comme les « produits associés » des sites marchands. La moitié des visiteurs venus de Google arrivent
     directement sur un jeu : c'est leur porte vers un deuxième.
     · Le catalogue (titres, familles, images, dates de sortie) est celui du nouvel espace jeux,
       espace-jeux/jeux-espace.js, chargé seulement à la fin d'une partie. S'il n'est pas en ligne,
       rien ne s'affiche et le jeu ne voit aucune différence.
     · D'abord la même famille, et d'abord des jeux pas encore ouverts sur cet appareil (liste gardée
       dans ce navigateur, rien ne part ailleurs). Jamais un jeu pas encore sorti, jamais un jeu sans image
       (dans le catalogue, « sansImage » : à retirer quand l'image du jeu est déposée dans espace-jeux/img/).
     · Posé une fois par partie, juste au-dessus de la ligne de La Récré. Absent à l'impression.
     · GA4 : essayez_aussi_clic (page d'où l'on part, jeu choisi). */
  var CLE_PAGES = 'jdc-pages-vues';
  var partieNo = 0, dernierJeu = null, catalogueEspace = null, enAttente = [];
  function pageIci() {
    var m = /([^\/]+?)(\.html)?\/?$/.exec(location.pathname);
    try { return m ? decodeURIComponent(m[1]) : ''; } catch (e) { return m ? m[1] : ''; }
  }
  function pagesVues() {
    try { var l = JSON.parse(localStorage.getItem(CLE_PAGES)); return Array.isArray(l) ? l : []; } catch (e) { return []; }
  }
  (function () {
    try {
      var ici = pageIci(), l = pagesVues(), i = l.indexOf(ici);
      if (!ici) return;
      if (i !== -1) l.splice(i, 1);
      l.push(ici);
      localStorage.setItem(CLE_PAGES, JSON.stringify(l.slice(-150)));
    } catch (e) {}
  })();
  function avecCatalogue(suite) {
    if (catalogueEspace) { suite(catalogueEspace); return; }
    enAttente.push(suite);
    if (enAttente.length > 1) return;
    var fini = function () {
      var d = global.JDC_BETA;
      catalogueEspace = (d && Array.isArray(d.jeux)) ? d : { jeux: [], enquetes: [] };
      enAttente.splice(0).forEach(function (f) { try { f(catalogueEspace); } catch (e) {} });
    };
    if (global.JDC_BETA) { fini(); return; }
    var s = document.createElement('script');
    s.src = '/espace-jeux/jeux-espace.js'; s.async = true; s.onload = fini; s.onerror = fini;
    (document.head || document.documentElement).appendChild(s);
  }
  function melanger(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  /* la liste des jeux à proposer, dans l'ordre de préférence */
  function candidats(cat, jeu) {
    var ici = pageIci(), auj = new Date(), vues = pagesVues();
    function sorti(j) { if (!j.sortie) return true; var p = j.sortie.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]) <= auj; }
    function neufsDabord(l) {
      return melanger(l.filter(function (j) { return vues.indexOf(j.id) === -1; }))
        .concat(melanger(l.filter(function (j) { return vues.indexOf(j.id) !== -1; })));
    }
    var moi = null;
    cat.jeux.forEach(function (j) { if (j.id === ici) moi = j; });
    var enquete = /^jeu_enquete/.test(ici);
    var fam = moi ? moi.fam : (enquete ? 'logique' : (RUBRIQUE_DE[jeu] || ''));
    var jeux = cat.jeux.filter(function (j) { return j.id !== ici && sorti(j) && !j.sansImage; });
    var memeFamille = jeux.filter(function (j) { return j.fam === fam; });
    var lesAutres = jeux.filter(function (j) { return j.fam !== fam; });
    var liste = [];
    if (enquete) liste = neufsDabord((cat.enquetes || []).filter(function (j) { return j.id !== ici; }));
    return liste.concat(neufsDabord(memeFamille), neufsDabord(lesAutres));
  }
  /* un jeu n'est proposé que si son image se charge, et, pour un jeu de 2027, si sa page est bien en ligne */
  function verifier(j, oui, non) {
    var img = new Image();
    img.onload = function () {
      if (!j.sortie) { oui(); return; }
      if (!global.fetch) { non(); return; }
      global.fetch('/' + j.id + '.html', { method: 'HEAD' }).then(function (x) { if (x.ok) oui(); else non(); }).catch(non);
    };
    img.onerror = non;
    img.src = '/espace-jeux/img/' + j.id + '.jpg';
  }
  function poserSuggestions(boite) {
    var deja = boite.querySelector('.jdc-aussi');
    if (deja && deja.getAttribute('data-partie') === String(partieNo)) return;
    if (deja) deja.parentNode.removeChild(deja);
    if (!document.getElementById('jdc-aussi-style')) {
      var st = document.createElement('style');
      st.id = 'jdc-aussi-style';
      st.textContent = '.jdc-aussi a:hover,.jdc-aussi a:focus-visible{border-color:#1F6B68!important;box-shadow:0 3px 12px rgba(58,42,18,.18)}' +
        '@media print{.jdc-aussi{display:none!important}}';
      (document.head || document.documentElement).appendChild(st);
    }
    var bloc = document.createElement('div');
    bloc.className = 'jdc-aussi';
    bloc.setAttribute('data-partie', partieNo);
    bloc.style.cssText = 'display:none;margin:22px auto 4px;width:100%;max-width:34em;box-sizing:border-box;text-align:center;' +
      'white-space:normal;font-weight:400;font-style:normal;letter-spacing:normal;text-transform:none';
    var ligne = boite.querySelector('.jdc-recre');
    if (ligne && ligne.parentNode === boite) boite.insertBefore(bloc, ligne); else boite.appendChild(bloc);
    var jeu = dernierJeu;
    avecCatalogue(function (cat) {
      var liste = candidats(cat, jeu), choisis = [], k = 0, essais = 0;
      function suite() {
        if (choisis.length === 3 || k >= liste.length || essais >= 14) { montrer(); return; }
        var j = liste[k++]; essais++;
        verifier(j, function () { choisis.push(j); suite(); }, suite);
      }
      function montrer() {
        if (choisis.length < 2 || !bloc.parentNode) return;
        var t = document.createElement('p');
        t.style.cssText = 'margin:0 0 10px;font-size:1rem;font-weight:700;line-height:1.3;color:inherit';
        t.textContent = 'Vous avez aimé\u00A0? Essayez aussi…';
        bloc.appendChild(t);
        var rang = document.createElement('div');
        rang.style.cssText = 'display:flex;gap:10px;justify-content:center;align-items:stretch';
        /* sur un écran de fin étroit, deux jeux plutôt que trois, pour que les titres restent lisibles */
        bloc.style.display = 'block';
        var nb = (bloc.clientWidth && bloc.clientWidth < 372) ? 2 : 3;
        choisis.slice(0, nb).forEach(function (j) {
          var a = document.createElement('a');
          a.href = '/' + j.id + '.html';
          a.style.cssText = 'flex:1 1 0;min-width:0;max-width:11.5em;display:flex;flex-direction:column;text-decoration:none;' +
            'background:#fffaf2;color:#3a2a12;border:1px solid rgba(107,76,42,.32);border-radius:12px;overflow:hidden';
          var im = document.createElement('img');
          im.src = '/espace-jeux/img/' + j.id + '.jpg'; im.alt = ''; im.width = 640; im.height = 360;
          im.style.cssText = 'display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover';
          var n = document.createElement('span');
          n.style.cssText = 'display:block;padding:8px 6px 10px;font-size:.9rem;font-weight:700;line-height:1.25;' +
            'overflow-wrap:break-word;-webkit-hyphens:manual;hyphens:manual';
          n.textContent = j.titre;
          a.appendChild(im); a.appendChild(n);
          a.addEventListener('click', function () { mesure('essayez_aussi_clic', { depuis: pageIci(), vers: j.id }); });
          rang.appendChild(a);
        });
        bloc.appendChild(rang);
      }
      suite();
    });
  }
  function apresPartie() {
    partieNo++;
    try { var deja = ecranDeFin(); if (deja) habiller(titreDe(deja), deja); else habillerLesFins(); } catch (e) {}
    [150, 700, 1800, 3500].forEach(function (ms) {
      setTimeout(function () { try { poserInscription(); } catch (e) {} }, ms);
    });
  }

  /* ── Enregistrer une partie terminée ──
     jeu     : identifiant du catalogue (ex. 'cherchetrouve')
     niveau  : 1, 2, 3…
     reussi  : true si la partie est allée au bout
     options : { duree: secondes, erreurs: n, variante: 'jardin' }        */
  function enregistrer(jeu, niveau, reussi, options) {
    options = options || {};
    var d = lire();
    d.sessions.push({
      j: jeu,
      n: niveau || 1,
      r: !!reussi,
      d: options.duree || 0,
      e: options.erreurs || 0,
      v: options.variante || null,
      t: Date.now()
    });
    ecrire(d);
    mesurerPartie(jeu, niveau || 1,
                  options.variante || options.theme || options.mode);
    dernierJeu = jeu;
    apresPartie();
  }

  /* ── Mémoriser un contenu déjà vu (fable, scène, histoire…) ──
     Sert à ne pas reproposer le même contenu deux fois de suite.        */
  function marquerVu(jeu, idContenu) {
    var d = lire();
    if (!d.vus[jeu]) d.vus[jeu] = [];
    var l = d.vus[jeu];
    var i = l.indexOf(idContenu);
    if (i !== -1) l.splice(i, 1);
    l.push(idContenu);                      // le plus récent en dernier
    if (l.length > 40) d.vus[jeu] = l.slice(-40);
    ecrire(d);
  }

  /* ── Choisir un contenu peu vu récemment ──
     liste : tableau d'identifiants disponibles
     Retourne celui vu le moins récemment (jamais vu en priorité).       */
  function contenuSuivant(jeu, liste) {
    if (!liste || !liste.length) return null;
    var d = lire();
    var vus = d.vus[jeu] || [];
    var jamais = liste.filter(function (id) { return vus.indexOf(id) === -1; });
    var pool = jamais.length ? jamais : liste.slice();
    // parmi le pool, celui vu le plus anciennement
    pool.sort(function (a, b) { return vus.indexOf(a) - vus.indexOf(b); });
    // un peu de hasard parmi les 3 premiers pour éviter la routine
    var top = pool.slice(0, Math.min(3, pool.length));
    return top[Math.floor(Math.random() * top.length)];
  }

  /* ── Statistiques d'un jeu ── */
  function bilanJeu(jeu, niveau) {
    var d = lire();
    var s = d.sessions.filter(function (x) {
      return x.j === jeu && (niveau == null || x.n === niveau);
    });
    if (!s.length) return { parties: 0, reussite: null, derniereDate: null, dernierNiveau: null };
    var ok = s.filter(function (x) { return x.r; }).length;
    return {
      parties: s.length,
      reussite: ok / s.length,
      derniereDate: s[s.length - 1].t,
      dernierNiveau: s[s.length - 1].n
    };
  }

  /* ── Niveau conseillé pour un jeu ──
     Règle : on vise 60–85 % de réussite sur les 5 dernières parties.
     Jamais de saut brutal : on monte ou descend d'un cran maximum.      */
  function niveauConseille(jeu) {
    var info = CATALOGUE[jeu] || { niveaux: 3 };
    var d = lire();
    var s = d.sessions.filter(function (x) { return x.j === jeu; }).slice(-5);
    if (!s.length) return 1;                       // première fois : on démarre doux

    var dernier = s[s.length - 1].n || 1;
    var memeNiveau = s.filter(function (x) { return x.n === dernier; });
    if (memeNiveau.length < 2) return dernier;     // pas assez de recul : on reste

    var ok = memeNiveau.filter(function (x) { return x.r; }).length / memeNiveau.length;
    if (ok >= CIBLE_HAUTE && dernier < info.niveaux) return dernier + 1;
    if (ok <= CIBLE_BASSE && dernier > 1) return dernier - 1;
    return dernier;
  }

  /* ── Suggestions pour la page catalogue ──
     Retourne : reprise (dernier jeu), jamaisEssayes, fonctionDelaissee  */
  function suggestions() {
    var d = lire();
    var res = { reprise: null, jamaisEssayes: [], fonctionDelaissee: null, totalParties: d.sessions.length };
    if (!d.sessions.length) {
      res.jamaisEssayes = Object.keys(CATALOGUE);
      return res;
    }
    var derniere = d.sessions[d.sessions.length - 1];
    res.reprise = {
      jeu: derniere.j,
      nom: (CATALOGUE[derniere.j] || {}).nom || derniere.j,
      niveau: niveauConseille(derniere.j),
      variante: derniere.v
    };
    var joues = {};
    d.sessions.forEach(function (x) { joues[x.j] = true; });
    res.jamaisEssayes = Object.keys(CATALOGUE).filter(function (k) { return !joues[k]; });

    // fonction cognitive la moins travaillée (parmi celles disponibles)
    var parFonction = {};
    Object.keys(FONCTIONS).forEach(function (f) { parFonction[f] = 0; });
    d.sessions.forEach(function (x) {
      var c = CATALOGUE[x.j];
      if (c && parFonction[c.fonction] !== undefined) parFonction[c.fonction]++;
    });
    var mini = null;
    Object.keys(parFonction).forEach(function (f) {
      if (mini === null || parFonction[f] < parFonction[mini]) mini = f;
    });
    if (mini !== null) res.fonctionDelaissee = { cle: mini, nom: FONCTIONS[mini] };
    return res;
  }

  /* ── Effacer (pour le panneau admin) ── */
  function reset() {
    try { localStorage.removeItem(CLE); return true; } catch (e) { return false; }
  }

  /* ── Export brut (pour un futur partage avec un professionnel) ── */
  function exporter() {
    var d = lire();
    return JSON.stringify({
      exporteLe: new Date().toISOString(),
      totalParties: d.sessions.length,
      sessions: d.sessions
    }, null, 2);
  }

  global.JDC = {
    CATALOGUE: CATALOGUE,
    FONCTIONS: FONCTIONS,
    enregistrer: enregistrer,
    mesure: mesure,
    RUBRIQUE_DE: RUBRIQUE_DE,
    marquerVu: marquerVu,
    contenuSuivant: contenuSuivant,
    bilanJeu: bilanJeu,
    niveauConseille: niveauConseille,
    suggestions: suggestions,
    lire: lire,
    reset: reset,
    exporter: exporter,
    poserInscription: poserInscription,
    poserBandeauRecre: poserBandeauRecre
  };
})(window);
