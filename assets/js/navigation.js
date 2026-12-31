/* Navigation interne par ancres (#/...) : une seule page, plusieurs vues. */
  // --- Routage interne (hash) : une seule page HTML, plusieurs "vues" ---
  function currentRoute() {
    var h = location.hash.replace('#', '');
    return h || '/';
  }
  function showRoute() {
    var route = currentRoute();
    var pages = document.querySelectorAll('.page');
    var found = false;
    pages.forEach(function(p) {
      if (p.dataset.page === route) { p.classList.add('active'); found = true; }
      else p.classList.remove('active');
    });
    if (!found) {
      document.querySelector('.page[data-page="/"]').classList.add('active');
      route = '/';
    }
    document.querySelectorAll('.nav-link').forEach(function(a) {
      a.classList.toggle('active', a.dataset.route === route);
    });
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', showRoute);
  window.addEventListener('DOMContentLoaded', showRoute);
  showRoute();
