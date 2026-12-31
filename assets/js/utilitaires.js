/* Utilitaires partagés : libellés, échappement HTML (anti-XSS), dates. */
  function fieldLabel(id) {
    return {
      'f-educmaster': 'Numéro Educmaster', 'f-nom': 'Nom', 'f-prenom': 'Prénom(s)',
      'f-naissance-date': 'Date de naissance', 'f-naissance-lieu': 'Lieu de naissance',
      'f-sexe': 'Sexe', 'f-diplome': 'Dernier diplôme obtenu', 'f-etablissement': 'Établissement de provenance',
      'f-telephone': 'Téléphone', 'f-email': 'Email', 'f-parent-nom': 'Parent / tuteur',
      'f-parent-telephone': 'Téléphone du parent', 'f-lycee': 'Lycée souhaité',
      'f-filiere1': 'Filière DTM (1er choix)', 'f-filiere2': 'Filière DTM (2ème choix)',
      'f-filiere3': 'Filière DTM (3ème choix)', 'f-message': 'Message'
    }[id] || id;
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function(c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function formatDateFr(iso) {
    if (!iso) return '';
    var p = iso.split('-');
    return p.length === 3 ? (p[2] + '/' + p[1] + '/' + p[0]) : iso;
  }
