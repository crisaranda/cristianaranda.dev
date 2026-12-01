(function () {
  'use strict';
  var d = document, root = d.documentElement;

  /* Tema claro u oscuro: recuerda la elección. Sin elección, sigue al sistema (lo hace el CSS). */
  function temaActual() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  var boton = d.querySelector('.theme-btn');
  if (boton) boton.addEventListener('click', function () {
    var siguiente = temaActual() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', siguiente);
    try { localStorage.setItem('site-theme', siguiente); } catch (e) {}
  });

  /* Barra de estado: la hora en México y lo que tardó en llegar el primer byte de esta página. */
  var hora = d.getElementById('hora');
  if (hora && window.Intl) {
    try {
      var reloj = new Intl.DateTimeFormat('en-GB', { timeZone: hora.getAttribute('data-zona'), hour: '2-digit', minute: '2-digit', hour12: false });
      var marcar = function () { hora.textContent = reloj.format(new Date()); };
      marcar();
      setInterval(marcar, 20000);
    } catch (e) {}
  }
  var ttfb = d.getElementById('ttfb');
  if (ttfb && window.performance && performance.getEntriesByType) {
    var medir = function () {
      var nav = performance.getEntriesByType('navigation')[0];
      if (!nav || !nav.responseStart) return;
      var ms = nav.responseStart - nav.requestStart;
      if (ms < 0) return;
      ttfb.textContent = ms < 1 ? '<1ms' : Math.round(ms) + 'ms';
    };
    if (d.readyState === 'complete') medir();
    else window.addEventListener('load', medir);
  }

  /* Copiar un bloque de código. En «console» copia solo los comandos. */
  d.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.code-copy') : null;
    if (!b) return;
    var caja = b.closest('.code'), codigo = caja.querySelector('pre code');
    var texto = codigo.innerText;
    if (caja.getAttribute('data-lang') === 'console') {
      texto = texto.split('\n').filter(function (l) { return /^\$ /.test(l); })
        .map(function (l) { return l.slice(2); }).join('\n');
    }
    var listo = function () {
      var etiqueta = b.querySelector('span'), antes = etiqueta.textContent;
      b.classList.add('is-done'); etiqueta.textContent = b.getAttribute('data-listo');
      setTimeout(function () { b.classList.remove('is-done'); etiqueta.textContent = antes; }, 1600);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(texto).then(listo);
  });

  /* Índice lateral: marca la sección que se está leyendo. */
  var enlaces = d.querySelectorAll('.toc a');
  if (enlaces.length && 'IntersectionObserver' in window) {
    var porId = {};
    Array.prototype.forEach.call(enlaces, function (a) { porId[decodeURIComponent(a.hash.slice(1))] = a; });
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        Array.prototype.forEach.call(enlaces, function (a) { a.classList.remove('is-on'); });
        var a = porId[en.target.id]; if (a) a.classList.add('is-on');
      });
    }, { rootMargin: '-90px 0px -70% 0px' });
    Object.keys(porId).forEach(function (id) { var h = d.getElementById(id); if (h) obs.observe(h); });
  }
})();
