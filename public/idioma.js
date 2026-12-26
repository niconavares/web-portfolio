// Se ejecuta antes de pintar: fija el idioma elegido y avisa al CSS de que hay JavaScript.
(function () {
  var html = document.documentElement;
  html.classList.add('js');
  try {
    var saved = localStorage.getItem('lang');
    // Inglés solo para quien navega en inglés y no lee español: mucha gente de aquí tiene el ordenador en inglés
    var reads = [].concat(navigator.languages || navigator.language || 'es').join(',').toLowerCase();
    var lang = saved === 'en' || saved === 'es' ? saved : /^en/.test(reads) && !/(^|,)es/.test(reads) ? 'en' : 'es';
    html.setAttribute('data-lang', lang);
    html.setAttribute('lang', lang);
  } catch (e) {}
})();
