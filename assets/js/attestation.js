/* Attestation PDF : fenêtre d'impression A4 fidèle au canevas Word. */
  document.getElementById('c-download').addEventListener('click', function() {
    if (!lastRecap) return;
    var now = new Date();
    var jj = String(now.getDate()).padStart(2, '0');
    var mm = String(now.getMonth() + 1).padStart(2, '0');
    var aaaa = now.getFullYear();
    var hh = String(now.getHours()).padStart(2, '0');
    var min = String(now.getMinutes()).padStart(2, '0');

    var v = lastRecap.values;
    var fieldOrder = [
      'f-educmaster', 'f-nom', 'f-prenom', 'f-naissance-date', 'f-naissance-lieu',
      'f-sexe', 'f-diplome', 'f-etablissement', 'f-telephone', 'f-email',
      'f-parent-nom', 'f-parent-telephone', 'f-lycee', 'f-filiere1', 'f-filiere2',
      'f-filiere3', 'f-message'
    ];
    var infoHTML = '';
    fieldOrder.forEach(function(id) {
      if (!v[id]) return;
      infoHTML += '<div class="info-row"><span class="info-lbl">' + escapeHtml(fieldLabel(id)) + '</span><span class="info-val">' + escapeHtml(v[id]) + '</span></div>';
    });

    var emblemSrc = 'assets/img/armoiries-attestation.png';
    var w = window.open('', '_blank');
    if (!w) { alert('Le navigateur a bloqué la fenêtre d\'impression. Autorisez les fenêtres pop-up pour ce site, puis réessayez.'); return; }
    w.document.write(
      '<!DOCTYPE html><html lang="fr"><head><title>Attestation de pré-inscription DTM</title><meta charset="utf-8"/>' +
      '<meta http-equiv="Content-Security-Policy" content="default-src \'self\'; style-src \'self\'; img-src \'self\'; object-src \'none\'; base-uri \'none\'"/>' +
      '<link rel="stylesheet" href="assets/css/attestation.css"/>' +
      '</head><body>' +
      '<div class="hdr">' +
        '<img class="embleme" src="' + emblemSrc + '" alt="Armoiries de la République du Bénin"/>' +
        '<div><div class="repub">REPUBLIQUE DU BENIN</div>' +
        '<div class="tri"><div class="g"></div><div class="y"></div><div class="r"></div></div></div>' +
        '<div class="flag" role="img" aria-label="Drapeau du Bénin"><div class="fv"></div><div class="fr"><div class="fy"></div><div class="fred"></div></div></div>' +
      '</div>' +
      '<p class="ministry">MINISTÈRE DE L’ENSEIGNEMENT SUPÉRIEUR ET DE LA RECHERCHE SCIENTIFIQUE EN CHARGE DE LA FORMATION TECHNIQUE</p>' +
      '<p class="sep">************</p>' +
      '<p class="direction">DIRECTION DEPARTEMENTALE</p>' +
      '<p class="sep">************</p>' +
      '<p class="titre">Attestation de pré-inscription dans les lycées technique et professionnel pour l’obtention du DTM</p>' +
      '<div class="dossier"><span class="dossier-box">Numéro de dossier : ' + escapeHtml(lastRecap.ref) + '</span></div>' +
      '<div class="info-rect">' + infoHTML + '</div>' +
      '<p class="fait">Fait en ligne le ' + jj + ' / ' + mm + ' / ' + aaaa + ' à ' + hh + ':' + min + ' :</p>' +
      '<p class="mention">*Ce document confirme l’enregistrement du dossier auprès du ministère.</p>' +
      '<hr class="fline"/>' +
      '<p class="footer">01 BP 348 Cotonou, Bénin — Tél. (+229) 01 21 30 53 93<br/>enseignementsuperieur.gouv.bj<br/>L’établissement choisi vous recontactera pour la suite de la procédure d’admission.</p>' +
      '</body></html>'
    );
    w.document.close();
    w.focus();
    setTimeout(function() { w.print(); }, 400);
  });
