/* Panneau d'apparence : taille du texte, largeur, thème clair/sombre. */
  // --- Panneau d'apparence ---
  var toggleBtn = document.getElementById('appearance-toggle');
  var panel = document.getElementById('appearance-panel');
  var closeBtn = document.getElementById('appearance-close');
  toggleBtn.addEventListener('click', function() { panel.classList.toggle('hidden'); });
  closeBtn.addEventListener('click', function() { panel.classList.add('hidden'); });
  document.addEventListener('click', function(e) {
    if (!panel.contains(e.target) && !toggleBtn.contains(e.target)) panel.classList.add('hidden');
  });

  function setActive(groupSelector, activeBtn) {
    document.querySelectorAll(groupSelector).forEach(function(b) { b.classList.remove('bg-primary', 'text-primary-foreground', 'border-primary'); });
    activeBtn.classList.add('bg-primary', 'text-primary-foreground', 'border-primary');
  }

  document.querySelectorAll('[data-scale]').forEach(function(btn) {
    if (btn.hasAttribute('data-default')) setActive('[data-scale]', btn);
    btn.addEventListener('click', function() {
      document.body.style.fontSize = 'calc(1rem * ' + btn.dataset.scale + ')';
      setActive('[data-scale]', btn);
    });
  });

  document.querySelectorAll('[data-width]').forEach(function(btn) {
    if (btn.hasAttribute('data-default')) setActive('[data-width]', btn);
    btn.addEventListener('click', function() {
      document.body.classList.toggle('layout-wide', btn.dataset.width === 'large');
      setActive('[data-width]', btn);
    });
  });

  document.querySelectorAll('[data-color]').forEach(function(btn) {
    if (btn.hasAttribute('data-default')) setActive('[data-color]', btn);
    btn.addEventListener('click', function() {
      document.body.classList.remove('theme-dark');
      if (btn.dataset.color === 'dark') document.body.classList.add('theme-dark');
      else if (btn.dataset.color === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches) document.body.classList.add('theme-dark');
      setActive('[data-color]', btn);
    });
  });
