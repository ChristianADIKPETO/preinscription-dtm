/* Téléphones : indicatifs pays, longueurs, formatage automatique. */
  // Données pays : indicatif, drapeau, longueur du numéro
  var COUNTRIES = {
    '229': { name: 'Bénin', digits: 10, placeholder: '01 00 00 00 00' },
    '228': { name: 'Togo', digits: 8, placeholder: '90 12 34 56' },
    '227': { name: 'Niger', digits: 8, placeholder: '90 12 34 56' },
    '234': { name: 'Nigeria', digits: 10, placeholder: '0801 234 5678' },
    '226': { name: 'Burkina Faso', digits: 8, placeholder: '70 12 34 56' },
    '225': { name: "Côte d'Ivoire", digits: 10, placeholder: '01 23 45 67 89' },
    '233': { name: 'Ghana', digits: 10, placeholder: '024 123 4567' },
    '221': { name: 'Sénégal', digits: 9, placeholder: '77 123 45 67' },
    '223': { name: 'Mali', digits: 8, placeholder: '70 12 34 56' },
    '33':  { name: 'France', digits: 9, placeholder: '06 12 34 56 78' }
  };

  function updatePhoneConfig(selectId, inputId) {
    var sel = document.getElementById(selectId);
    var inp = document.getElementById(inputId);
    if (!sel || !inp) return;
    var c = COUNTRIES[sel.value] || { digits: 10, placeholder: '' };
    inp.maxLength = c.digits + Math.floor(c.digits / 2);
    inp.placeholder = c.placeholder;
    inp.value = '';
  }

  // Formatage automatique des numéros de téléphone (groupes de 2 chiffres)
  function setupPhoneFormatter(inputId, selectId) {
    var el = document.getElementById(inputId);
    var sel = document.getElementById(selectId);
    if (!el || !sel) return;
    function format() {
      var c = COUNTRIES[sel.value] || { digits: 10 };
      var d = this.value.replace(/\D/g, '').substring(0, c.digits);
      this.value = d.replace(/(\d{2})(?=\d)/g, '$1 ').trim();
    }
    el.addEventListener('input', format);
    sel.addEventListener('change', function() { updatePhoneConfig(selectId, inputId); });
    updatePhoneConfig(selectId, inputId);
  }
  setupPhoneFormatter('f-telephone', 'f-telephone-pays');
  setupPhoneFormatter('f-parent-telephone', 'f-parent-telephone-pays');

  function fullPhone(numberId, countryId) {
    var num = document.getElementById(numberId).value.trim();
    var dial = document.getElementById(countryId).value;
    return num ? '(+' + dial + ') ' + num : '';
  }
