/* Formulaire : état, filières dépendantes du lycée, établissements mémorisés, aucune donnée personnelle persistée. */
  // --- Formulaire de pré-inscription ---
  var form = document.getElementById('preinscription-form');
  var confirmation = document.getElementById('confirmation');
  var lastRecap = null;

  // Filtrage dynamique : les filières proposées dépendent du lycée choisi
  var lyceeSelect = document.getElementById('f-lycee');
  var filiereSelects = ['f-filiere1', 'f-filiere2', 'f-filiere3'].map(function(id) { return document.getElementById(id); });

  function refreshFilieres() {
    var metiers = LYCEE_METIERS[lyceeSelect.value] || [];
    var enabled = metiers.length > 0;
    filiereSelects.forEach(function(sel, idx) {
      var previous = sel.value;
      sel.innerHTML = '';
      sel.disabled = !enabled;
      var placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = enabled ? 'Choisir un métier' : "Sélectionnez d'abord un lycée";
      sel.appendChild(placeholder);
      metiers.forEach(function(m) {
        var opt = document.createElement('option');
        opt.value = m; opt.textContent = m;
        if (m === previous) opt.selected = true;
        sel.appendChild(opt);
      });
    });
  }
  lyceeSelect.addEventListener('change', refreshFilieres);


  // Établissement de provenance : chaque saisie est mémorisée et reproposée la prochaine fois
  var ETAB_KEY = 'mesrsft_etablissements';
  function loadEtablissements() {
    try { return JSON.parse(localStorage.getItem(ETAB_KEY) || '[]'); } catch (e) { return []; }
  }
  function saveEtablissement(nom) {
    nom = String(nom || '').trim().slice(0, 120);
    if (!nom) return;
    try {
      var list = loadEtablissements().filter(function(n) { return typeof n === 'string'; }).slice(-29);
      if (list.indexOf(nom) === -1) {
        list.push(nom);
        localStorage.setItem(ETAB_KEY, JSON.stringify(list));
      }
    } catch (e) { /* stockage indisponible : on continue sans bloquer */ }
  }
  function renderEtablissementsList() {
    var dl = document.getElementById('dl-etablissements');
    dl.textContent = '';
    loadEtablissements().forEach(function(nom) {
      if (typeof nom !== 'string') return;
      var opt = document.createElement('option');
      opt.value = nom;
      dl.appendChild(opt);
    });
  }
  renderEtablissementsList();

  // --- Données personnelles : jamais persistées dans le navigateur ---
  // (ancienne clé supprimée pour ne pas laisser de données d'un candidat sur un poste partagé)
  var STORAGE_KEY = 'mesrsft_form_data';
  try { localStorage.removeItem(STORAGE_KEY); } catch(e) {}
  function saveFormData() { /* volontairement vide : aucune donnée personnelle conservée */ }
