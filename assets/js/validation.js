/* Validation du formulaire, numéro de dossier DTM-AAAA-XXXXXX-C, confirmation. */
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      // --- Validation personnalisée ---
      var requiredIds = ['f-educmaster','f-nom','f-prenom','f-naissance-date','f-naissance-lieu','f-sexe','f-diplome','f-etablissement',
                 'f-telephone','f-email','f-parent-nom','f-parent-telephone','f-lycee','f-filiere1'];
      var globalErr = document.getElementById('form-global-error');
      if (globalErr) { globalErr.classList.add('hidden'); globalErr.innerHTML = ''; }
      document.querySelectorAll('.field-error').forEach(function(e) { e.classList.add('hidden'); e.textContent = ''; e.setAttribute('role', 'alert'); });
      form.querySelectorAll('[aria-invalid="true"]').forEach(function(e) { e.removeAttribute('aria-invalid'); });
      var errs = [];
      requiredIds.forEach(function(id) {
        var el = document.getElementById(id);
        if (!el || el.disabled) return;
        var val = (el.value || '').trim();
        var errDiv = document.querySelector('.field-error[data-for="' + id + '"]');
        if (!val) {
          errs.push({id: id});
          if (errDiv) { errDiv.textContent = 'Ce champ est obligatoire'; errDiv.classList.remove('hidden'); }
          return;
        }
        if (id === 'f-educmaster' && !/^\d{12}$/.test(val)) {
          errs.push({id: id});
          if (errDiv) { errDiv.textContent = 'Le numéro doit contenir exactement 12 chiffres'; errDiv.classList.remove('hidden'); }
        }
        if (id === 'f-email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
          errs.push({id: id});
          if (errDiv) { errDiv.textContent = 'Adresse email invalide'; errDiv.classList.remove('hidden'); }
        }
        if (id === 'f-naissance-date') {
          var yr = parseInt(val.substring(0, 4), 10);
          var dObj = new Date(val + 'T00:00:00');
          if (isNaN(dObj.getTime()) || val < '2006-01-01' || val > '2013-12-31') {
            errs.push({id: id});
            if (errDiv) { errDiv.textContent = "L'année de naissance doit être entre 2006 et 2013"; errDiv.classList.remove('hidden'); }
          }
        }
        if (id === 'f-telephone' || id === 'f-parent-telephone') {
          var countrySel = id === 'f-telephone' ? 'f-telephone-pays' : 'f-parent-telephone-pays';
          var cData = COUNTRIES[document.getElementById(countrySel).value];
          var digits = val.replace(/\D/g, '');
          if (cData && digits.length !== cData.digits) {
            errs.push({id: id});
            if (errDiv) { errDiv.textContent = 'Numéro invalide — ' + cData.digits + ' chiffres attendus pour ' + cData.name; errDiv.classList.remove('hidden'); }
          }
        }
      });
      var metiersChoisis = LYCEE_METIERS[document.getElementById('f-lycee').value];
      if (document.getElementById('f-lycee').value && !metiersChoisis) {
        errs.push({id: 'f-lycee'});
        var lErr = document.querySelector('.field-error[data-for="f-lycee"]');
        if (lErr) { lErr.textContent = 'Lycée invalide'; lErr.classList.remove('hidden'); }
      }
      var choix = ['f-filiere1','f-filiere2','f-filiere3'].map(function(id) { return document.getElementById(id).value; }).filter(Boolean);
      ['f-filiere1','f-filiere2','f-filiere3'].forEach(function(id) {
        var valF = document.getElementById(id).value;
        var errF = document.querySelector('.field-error[data-for="' + id + '"]');
        if (valF && metiersChoisis && metiersChoisis.indexOf(valF) === -1) {
          errs.push({id: id});
          if (errF) { errF.textContent = 'Filière non proposée dans ce lycée'; errF.classList.remove('hidden'); }
        } else if (valF && choix.indexOf(valF) !== choix.lastIndexOf(valF)) {
          errs.push({id: id});
          if (errF) { errF.textContent = 'Choisissez des filières différentes'; errF.classList.remove('hidden'); }
        }
      });
      if (errs.length > 0) {
        if (globalErr) { globalErr.innerHTML = '<strong>Veuillez corriger les erreurs.</strong>'; globalErr.classList.remove('hidden'); }
        errs.forEach(function(err) { var el2 = document.getElementById(err.id); if (el2) el2.setAttribute('aria-invalid', 'true'); });
        var firstEl = document.getElementById(errs[0].id);
        if (firstEl) firstEl.focus();
        return;
      }

      var ids = ['f-educmaster','f-nom','f-prenom','f-naissance-date','f-naissance-lieu','f-sexe','f-diplome','f-etablissement',
                 'f-telephone','f-email','f-parent-nom','f-parent-telephone','f-lycee','f-filiere1','f-filiere2','f-filiere3','f-message'];
      var values = {};
      ids.forEach(function(id) {
        var el = document.getElementById(id);
        values[id] = el ? el.value.trim().replace(/\s+/g, ' ') : '';
      });
      values['f-naissance-date'] = formatDateFr(values['f-naissance-date']);
      values['f-telephone'] = fullPhone('f-telephone', 'f-telephone-pays');
      values['f-parent-telephone'] = fullPhone('f-parent-telephone', 'f-parent-telephone-pays');

      saveEtablissement(document.getElementById('f-etablissement').value.trim());
      renderEtablissementsList();

      var alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      var rand = new Uint32Array(6);
      (window.crypto || {}).getRandomValues ? window.crypto.getRandomValues(rand) : rand.forEach(function(_, i) { rand[i] = Math.floor(Math.random() * 4294967296); });
      var code = Array.prototype.map.call(rand, function(n) { return alphabet[n % alphabet.length]; }).join('');
      var check = 0;
      code.split('').forEach(function(c, i) { check += alphabet.indexOf(c) * (i + 2); });
      var ref = 'DTM-' + new Date().getFullYear() + '-' + code + '-' + (check % 10);
      var now = new Date();
      var dateStr = now.toLocaleDateString('fr-FR') + ' à ' + now.toLocaleTimeString('fr-FR');

      var cpEl = document.getElementById('c-prenom');
      if (cpEl) cpEl.textContent = values['f-prenom'] || 'candidat(e)';
      document.getElementById('c-ref-pdf').textContent = ref;

      var now2 = new Date();
      var jj2 = String(now2.getDate()).padStart(2, '0');
      var mm2 = String(now2.getMonth() + 1).padStart(2, '0');
      var aaaa2 = now2.getFullYear();
      var hh2 = String(now2.getHours()).padStart(2, '0');
      var min2 = String(now2.getMinutes()).padStart(2, '0');
      document.getElementById('c-date-pdf').textContent = 'Fait en ligne le ' + jj2 + ' / ' + mm2 + ' / ' + aaaa2 + ' \u00e0 ' + hh2 + ':' + min2;

      var fieldOrderConfirm = ['f-educmaster','f-nom','f-prenom','f-naissance-date','f-naissance-lieu','f-sexe','f-diplome','f-etablissement',
               'f-telephone','f-email','f-parent-nom','f-parent-telephone','f-lycee','f-filiere1','f-filiere2','f-filiere3','f-message'];
      var rectRows = fieldOrderConfirm.filter(function(id) { return values[id]; }).map(function(id) {
        return '<div class="recap-row">' +
               '<span class="recap-lbl">' + fieldLabel(id) + '</span>' +
               '<span class="recap-val">' + escapeHtml(values[id]) + '</span></div>';
      }).join('');
      document.getElementById('c-details-rect').innerHTML = rectRows;

      saveFormData();
      lastRecap = { ref: ref, dateStr: dateStr, ids: ids, values: values };

      form.classList.add('hidden');
      confirmation.classList.remove('hidden');
      confirmation.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  document.getElementById('c-new').addEventListener('click', function() {
    form.reset();
    try { localStorage.removeItem(STORAGE_KEY); } catch(e) {}
    refreshFilieres();
    form.classList.remove('hidden');
    confirmation.classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
