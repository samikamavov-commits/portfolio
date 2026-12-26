/* ============================================================
   ROGARD · презентация: колода слайдов (кнопки, точки, клавиши, свайп)
   ============================================================ */
(function () {
  'use strict';
  var doc = document;
  var deck = doc.getElementById('deck');
  if (!deck) return;

  var slides = [].slice.call(deck.querySelectorAll('.slide'));
  var dotsWrap = doc.getElementById('deckDots');
  var prev = doc.getElementById('deckPrev');
  var next = doc.getElementById('deckNext');
  var count = doc.getElementById('deckCount');
  var pane = doc.getElementById('pane-presentation');
  var current = 0;

  if (dotsWrap) {
    dotsWrap.innerHTML = slides.map(function (s, i) {
      return '<button type="button" class="deck__dot" data-slide="' + i + '" aria-label="Слайд ' + (i + 1) + '"></button>';
    }).join('');
  }
  var dots = dotsWrap ? [].slice.call(dotsWrap.querySelectorAll('.deck__dot')) : [];

  function show(n) {
    if (n < 0) n = 0;
    if (n > slides.length - 1) n = slides.length - 1;
    current = n;
    slides.forEach(function (s, i) { s.classList.toggle('is-active', i === n); });
    dots.forEach(function (d, i) {
      var on = i === n;
      d.classList.toggle('is-active', on);
      d.setAttribute('aria-current', on ? 'true' : 'false');
    });
    if (prev) prev.disabled = n === 0;
    if (next) next.disabled = n === slides.length - 1;
    if (count) count.textContent = String(n + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
  }

  if (prev) prev.addEventListener('click', function () { show(current - 1); });
  if (next) next.addEventListener('click', function () { show(current + 1); });
  if (dotsWrap) {
    dotsWrap.addEventListener('click', function (e) {
      var d = e.target.closest('.deck__dot');
      if (d) show(Number(d.getAttribute('data-slide')));
    });
  }

  /* клавиши ← → работают, только когда открыт раздел «Презентация» */
  doc.addEventListener('keydown', function (e) {
    if (!pane || !pane.classList.contains('is-active')) return;
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
    if (doc.getElementById('modal').classList.contains('is-open')) return;
    if (e.key === 'ArrowLeft') { show(current - 1); }
    else if (e.key === 'ArrowRight') { show(current + 1); }
  });

  /* свайп на тач-устройствах */
  var x0 = null, y0 = null;
  deck.addEventListener('touchstart', function (e) {
    var t = e.changedTouches[0]; x0 = t.clientX; y0 = t.clientY;
  }, { passive: true });
  deck.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) show(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  show(0);
})();
