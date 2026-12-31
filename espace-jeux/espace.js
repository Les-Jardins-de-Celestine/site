/* Les jeux des Jardins de Célestine : le nouvel espace jeux. Aucun envoi de données, tout reste dans ce navigateur. */
(function () {
  'use strict';
  var D = window.JDC_BETA || { jeux: [], enquetes: [], familles: [], seances: [] };
  var CLE_SEANCE = 'jdc-beta-seance', CLE_CONFORT = 'jdc-beta-confort';
  var html = document.documentElement;

  /* ══ Les dates (13 décembre 2026) ══
     Chaque jeu de 2027 n'apparaît qu'à sa date de sortie, avec « Nouveau » pendant 4 semaines ;
     les « Nouveau » du catalogue actuel s'effacent après le 31 janvier ; les numéros de La Récré
     se montrent le mardi de leur envoi. Tout se fait ici, à l'ouverture de la page : rien à redéposer.
     Pour voir le site tel qu'il sera un autre jour (essais) : ?date=2027-03-01 dans l'adresse. */
  var AUJ = (function () {
    var m = /[?&]date=(\d{4})-(\d{2})-(\d{2})/.exec(location.search);
    return m ? new Date(+m[1], +m[2] - 1, +m[3], 12) : new Date();
  })();
  function jour(iso) { var p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function enLettres(d) { return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); }
  document.querySelectorAll('.carte[data-sortie], .carte[data-nouveau-jusque]').forEach(function (c) {
    var s = c.getAttribute('data-sortie'), j = c.getAttribute('data-nouveau-jusque'), b = c.querySelector('.nouveau');
    if (s && AUJ < jour(s)) { c.parentNode.removeChild(c); return; }
    /* un jeu de 2027 dont la date est passée ne se montre que si sa page est bien en ligne (déposée à l'avance) */
    if (s && window.fetch) {
      var lien = c.querySelector('a.carte-titre');
      c.classList.add('attente');
      var fini = function () { if (window.JDC_RENDRE) window.JDC_RENDRE(); };
      fetch(lien.getAttribute('href'), { method: 'HEAD' }).then(function (x) { if (x.ok) c.classList.remove('attente'); else c.parentNode.removeChild(c); fini(); })
        .catch(function () { if (c.parentNode) c.parentNode.removeChild(c); fini(); });
    }
    var fin = s ? new Date(jour(s).getTime() + 28 * 864e5) : new Date(jour(j).getTime() + 864e5);
    if (b) b.hidden = !(AUJ < fin);
  });

  function lire(cle, defaut) { try { var v = localStorage.getItem(cle); return v ? JSON.parse(v) : defaut; } catch (e) { return defaut; } }
  function ecrire(cle, val) { try { localStorage.setItem(cle, JSON.stringify(val)); } catch (e) { } }

  var parId = {};
  D.jeux.concat(D.enquetes).forEach(function (j) {
    parId[j.id] = { id: j.id, titre: j.titre, desc: j.desc, img: 'img/' + j.id + '.jpg', href: '../' + j.id + '.html' };
  });
  window.JDC_JEU = function (id) { return parId[id]; };

  /* ---------- Confort de lecture ---------- */
  var confort = lire(CLE_CONFORT, { taille: 0, contraste: false });
  function appliquerConfort() {
    html.classList.remove('t1', 't2', 't3');
    if (confort.taille > 0) html.classList.add('t' + confort.taille);
    html.classList.toggle('contraste', !!confort.contraste);
    var bc = document.querySelector('[data-confort="contraste"]');
    if (bc) bc.setAttribute('aria-pressed', confort.contraste ? 'true' : 'false');
  }
  appliquerConfort();
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-confort]');
    if (!b) return;
    var a = b.getAttribute('data-confort');
    if (a === 'plus') confort.taille = Math.min(3, confort.taille + 1);
    if (a === 'moins') confort.taille = Math.max(0, confort.taille - 1);
    if (a === 'contraste') confort.contraste = !confort.contraste;
    ecrire(CLE_CONFORT, confort); appliquerConfort();
  });

  /* ---------- Annonce (lecteur d'écran et message visible) ---------- */
  var zone = document.getElementById('annonce'), minuteur;
  function annoncer(txt) {
    if (!zone) return;
    zone.textContent = txt; zone.classList.add('vu');
    clearTimeout(minuteur); minuteur = setTimeout(function () { zone.classList.remove('vu'); }, 2600);
  }

  /* ---------- Ma séance ---------- */
  var seance = lire(CLE_SEANCE, []).filter(function (id) { return parId[id]; });
  function sauver() { ecrire(CLE_SEANCE, seance); majSeance(); }
  function liste(noms) {
    if (noms.length < 2) return noms.join('');
    return noms.slice(0, -1).join(', ') + ' et ' + noms[noms.length - 1];
  }
  function majSeance() {
    document.querySelectorAll('.plus[data-id]').forEach(function (b) {
      var id = b.getAttribute('data-id'), dedans = seance.indexOf(id) > -1, t = parId[id] ? parId[id].titre : '';
      b.setAttribute('aria-pressed', dedans ? 'true' : 'false');
      b.setAttribute('aria-label', (dedans ? 'Retirer ' + t + ' de ma séance' : 'Ajouter ' + t + ' à ma séance'));
    });
    var une = document.querySelector('[data-ajout-une]');
    if (une) {
      var d = seance.indexOf(une.getAttribute('data-ajout-une')) > -1;
      une.setAttribute('aria-pressed', d ? 'true' : 'false');
      une.querySelector('span').textContent = d ? 'Dans ma séance' : 'Ajouter à ma séance';
    }
    var barre = document.getElementById('barre');
    if (!barre) return;
    barre.hidden = seance.length === 0;
    var vig = barre.querySelector('.barre-vig'), noms = barre.querySelector('.barre-noms');
    vig.innerHTML = '';
    seance.slice(0, 5).forEach(function (id) {
      var i = document.createElement('img'); i.src = parId[id].img; i.alt = ''; vig.appendChild(i);
    });
    noms.textContent = seance.length + (seance.length > 1 ? ' jeux : ' : ' jeu : ') + liste(seance.map(function (id) { return parId[id].titre; }));
  }
  function basculer(id) {
    var i = seance.indexOf(id);
    if (i > -1) { seance.splice(i, 1); annoncer(parId[id].titre + ' est retiré de votre séance'); }
    else { seance.push(id); annoncer(parId[id].titre + ' est ajouté à votre séance'); }
    sauver();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.plus[data-id], [data-ajout-une]');
    if (b) { basculer(b.getAttribute('data-id') || b.getAttribute('data-ajout-une')); return; }
    var p = e.target.closest('[data-pret]');
    if (p) {
      var s = D.seances[+p.getAttribute('data-pret')];
      seance = s.ids.slice(); sauver();
      annoncer('Séance « ' + s.titre + ' » prête : ' + s.ids.length + ' jeux');
      return;
    }
    if (e.target.closest('[data-vider]')) { seance = []; sauver(); annoncer('Votre séance est vide'); }
  });
  window.addEventListener('storage', function (e) {
    if (e.key === CLE_SEANCE) { seance = lire(CLE_SEANCE, []); majSeance(); if (window.JDC_SCENE) window.JDC_SCENE(); }
  });

  /* ---------- Flèches des étagères ---------- */
  document.querySelectorAll('[data-etagere]').forEach(function (r) {
    var et = r.querySelector('.etagere'), g = r.querySelector('[data-sens="-1"]'), d = r.querySelector('[data-sens="1"]');
    if (!et || !g) return;
    function maj() { g.disabled = et.scrollLeft < 8; d.disabled = et.scrollLeft + et.clientWidth > et.scrollWidth - 8; }
    [g, d].forEach(function (b) { b.addEventListener('click', function () { et.scrollBy({ left: +b.getAttribute('data-sens') * et.clientWidth * 0.85 }); }); });
    et.addEventListener('scroll', maj, { passive: true }); window.addEventListener('resize', maj); maj();
  });

  /* ---------- Page Tous les jeux ---------- */
  var tous = document.getElementById('tous');
  if (tous) {
    var champ = document.getElementById('cherche'), filtre = 'toutes', vue = 'az';
    var params = new URLSearchParams(location.search);
    if (params.get('q')) champ.value = params.get('q');
    if (location.hash && location.hash.indexOf('#famille-') === 0) { filtre = location.hash.slice(9); vue = 'familles'; }
    function sansAccent(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
    function rendre() {
      var q = sansAccent(champ.value.trim());
      document.querySelectorAll('.filtres [data-filtre]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-filtre') === filtre ? 'true' : 'false'); });
      document.querySelectorAll('[data-vue]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-vue') === vue ? 'true' : 'false'); });
      var total = 0;
      tous.querySelectorAll('.bloc').forEach(function (bl) {
        var visibles = 0, estVue = bl.getAttribute('data-bloc-vue') === vue;
        bl.querySelectorAll('.carte').forEach(function (c) {
          var ok = estVue && !c.classList.contains('attente') && (filtre === 'toutes' || c.getAttribute('data-fam') === filtre) && (!q || sansAccent(c.getAttribute('data-texte')).indexOf(q) > -1);
          c.hidden = !ok; if (ok) visibles++;
        });
        bl.hidden = visibles === 0; if (estVue) total += visibles;
      });
      document.getElementById('rien').hidden = total > 0;
      document.getElementById('compte').textContent = total + (total > 1 ? ' jeux' : ' jeu');
    }
    window.JDC_RENDRE = rendre;
    champ.addEventListener('input', rendre);
    document.getElementById('form-cherche').addEventListener('submit', function (e) { e.preventDefault(); rendre(); });
    document.addEventListener('click', function (e) {
      var f = e.target.closest('[data-filtre]'); if (f) { filtre = f.getAttribute('data-filtre'); rendre(); }
      var v = e.target.closest('[data-vue]'); if (v) { vue = v.getAttribute('data-vue'); rendre(); }
    });
    rendre();
  }

  /* ---------- Page Séance en grand ---------- */
  var scene = document.getElementById('scene');
  if (scene) {
    var pos = 0;
    window.JDC_SCENE = function () {
      var vide = document.getElementById('vide'), plein = document.getElementById('plein');
      vide.hidden = seance.length > 0; plein.hidden = seance.length === 0;
      if (!seance.length) return;
      pos = Math.max(0, Math.min(pos, seance.length - 1));
      var j = parId[seance[pos]];
      document.getElementById('etape').textContent = 'Jeu ' + (pos + 1) + ' sur ' + seance.length;
      var im = document.getElementById('scene-img'); im.src = j.img.replace('img/', 'img/'); im.alt = '';
      document.getElementById('scene-titre').textContent = j.titre;
      document.getElementById('scene-desc').textContent = j.desc;
      document.getElementById('scene-lien').href = j.href;
      document.getElementById('prec').disabled = pos === 0;
      document.getElementById('suiv').disabled = pos === seance.length - 1;
      var suite = document.getElementById('suite'); suite.innerHTML = '';
      seance.forEach(function (id, k) {
        var b = document.createElement('button'); b.type = 'button';
        if (k === pos) b.setAttribute('aria-current', 'step');
        b.innerHTML = '<img alt="" src="' + parId[id].img + '"><span></span>';
        b.querySelector('span').textContent = (k + 1) + '. ' + parId[id].titre;
        b.addEventListener('click', function () { pos = k; window.JDC_SCENE(); });
        suite.appendChild(b);
      });
    };
    document.getElementById('prec').addEventListener('click', function () { pos--; window.JDC_SCENE(); });
    document.getElementById('suiv').addEventListener('click', function () { pos++; window.JDC_SCENE(); });
    document.getElementById('retirer').addEventListener('click', function () {
      var t = parId[seance[pos]].titre; seance.splice(pos, 1); sauver(); annoncer(t + ' est retiré de votre séance'); window.JDC_SCENE();
    });
    var pe = document.getElementById('plein-ecran');
    if (pe && document.documentElement.requestFullscreen) {
      pe.addEventListener('click', function () {
        if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(function () { });
      });
      document.addEventListener('fullscreenchange', function () { pe.querySelector('span').textContent = document.fullscreenElement ? 'Quitter le plein écran' : 'Plein écran'; });
    } else if (pe) { pe.hidden = true; }
    document.addEventListener('keydown', function (e) {
      if (e.target.closest('input, textarea')) return;
      if (e.key === 'ArrowRight' && pos < seance.length - 1) { pos++; window.JDC_SCENE(); }
      if (e.key === 'ArrowLeft' && pos > 0) { pos--; window.JDC_SCENE(); }
    });
    window.JDC_SCENE();
  }

  /* ══ La Récré : les numéros parus, juste sous le bouton d'inscription ══
     Un numéro n'apparaît qu'à sa date, et seulement si son PDF est bien en ligne. */
  var parus = document.getElementById('parus');
  if (parus) {
    var aucun = document.getElementById('aucun'), apres = document.getElementById('apres-telechargement');
    var tous = D.recre || [], nums = tous.filter(function (r) { return jour(r.date) <= AUJ; }).reverse(), reste = nums.length;
    function rien() {
      if (parus.querySelector('.numero:not([hidden])')) return;
      var proch = tous.filter(function (r) { return jour(r.date) > AUJ; })[0];
      aucun.textContent = proch ? (proch.n === 1 ? 'Le premier numéro paraît le mardi ' : 'Le prochain numéro paraît le mardi ') + enLettres(jour(proch.date)) + '.' : '';
      aucun.hidden = !proch;
    }
    if (!reste) rien();
    nums.forEach(function (r) {
      var el = document.createElement('div'); el.className = 'numero'; el.hidden = true;
      // Un bouton par numéro, « N° 1 du 5 janvier 2027 » : la phrase au-dessus dit déjà qu'il se télécharge (choix de Flo, 31 décembre 2026).
      // L'étiquette, invisible, dit « Télécharger… » à qui écoute la page avec un lecteur d'écran.
      var nom = 'N° ' + r.n + ' du ' + enLettres(jour(r.date));
      el.innerHTML = '<a class="btn btn-plein" download></a>';
      var a = el.querySelector('a'); a.href = r.pdf; a.textContent = nom;
      a.setAttribute('aria-label', 'Télécharger le n° ' + r.n + ' du ' + enLettres(jour(r.date)));
      a.addEventListener('click', function () { if (apres) apres.hidden = false; });
      parus.appendChild(el);
      fetch(r.pdf, { method: 'HEAD' }).then(function (x) { if (x.ok) el.hidden = false; }).catch(function () {})
        .then(function () { if (--reste === 0) rien(); });
    });
  }

  /* ══ Anciennes adresses (27 décembre 2026) ══
     Les menus du site mènent encore à « jeux.html#memoire », « #langage »… : on arrive ici avec la même ancre,
     on descend donc jusqu'au rayon de cette famille. */
  (function () {
    var h = location.hash.replace('#', '');
    if (!h || !/^[a-z]+$/.test(h) || document.getElementById(h)) return;
    var rayon = document.getElementById('famille-' + h);
    if (rayon) setTimeout(function () { rayon.scrollIntoView(); }, 80);
  })();

  majSeance();
})();
