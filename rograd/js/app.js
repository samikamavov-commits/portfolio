/* ============================================================
   ROGARD · ядро: вкладки, меню, таймер, reveal, модалка заявки
   ============================================================ */
(function () {
  'use strict';

  var doc = document;
  var TABS = ['city', 'barmng', 'presentation'];
  var panes = {
    city: doc.getElementById('pane-city'),
    barmng: doc.getElementById('pane-barmng'),
    presentation: doc.getElementById('pane-presentation')
  };
  var tabButtons = [].slice.call(doc.querySelectorAll('.tab[data-tab]'));

  /* ---------- вкладки разделов ---------- */
  function setTab(name, opts) {
    opts = opts || {};
    if (TABS.indexOf(name) === -1) name = 'city';
    TABS.forEach(function (key) {
      if (panes[key]) panes[key].classList.toggle('is-active', key === name);
    });
    tabButtons.forEach(function (btn) {
      var on = btn.getAttribute('data-tab') === name;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.setAttribute('tabindex', on ? '0' : '-1');
    });
    doc.querySelectorAll('.mobile-menu [data-tab]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-tab') === name);
    });
    doc.body.setAttribute('data-tab', name);
    if (opts.hash !== false && location.hash !== '#' + name) {
      try { history.replaceState(null, '', '#' + name); } catch (e) { /* file:// в старых браузерах */ }
    }
    closeMenu();
    if (opts.toTop) window.scrollTo({ top: 0, behavior: opts.instant ? 'auto' : 'smooth' });
  }

  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      setTab(btn.getAttribute('data-tab'), { toTop: true });
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var i = tabButtons.indexOf(btn);
      var next = tabButtons[(i + (e.key === 'ArrowRight' ? 1 : tabButtons.length - 1)) % tabButtons.length];
      next.focus();
      setTab(next.getAttribute('data-tab'), { toTop: true });
    });
  });

  doc.querySelectorAll('.mobile-menu [data-tab]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      setTab(btn.getAttribute('data-tab'), { toTop: true });
    });
  });

  /* переходы «Смотреть презентацию» и т.п. */
  doc.addEventListener('click', function (e) {
    var goto = e.target.closest ? e.target.closest('[data-goto]') : null;
    if (!goto) return;
    e.preventDefault();
    setTab(goto.getAttribute('data-goto'), { toTop: true });
  });

  /* стартовый раздел по hash */
  (function initTab() {
    var h = location.hash.replace('#', '');
    if (TABS.indexOf(h) !== -1) { setTab(h, { hash: false, instant: true }); return; }
    if (h) {
      var el = doc.getElementById(h);
      if (el) {
        var pane = el.closest('.tabpane');
        if (pane && pane.id) {
          var key = pane.id.replace('pane-', '');
          if (TABS.indexOf(key) !== -1) {
            setTab(key, { hash: false });
            setTimeout(function () { el.scrollIntoView(); }, 60);
            return;
          }
        }
      }
    }
    setTab('city', { hash: false, instant: true });
  })();

  /* ---------- мобильное меню ---------- */
  var burger = doc.getElementById('burger');
  var mobileMenu = doc.getElementById('mobileMenu');
  function closeMenu() {
    doc.body.classList.remove('menu-open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
  }
  if (burger) {
    burger.addEventListener('click', function () {
      var open = !doc.body.classList.contains('menu-open');
      doc.body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && doc.body.classList.contains('menu-open')) { closeMenu(); burger.focus(); }
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 1180) closeMenu(); });
  if (mobileMenu) {
    mobileMenu.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
  }

  /* ---------- хедер при скролле ---------- */
  var header = doc.getElementById('siteHeader');
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- появление блоков ---------- */
  var revealEls = [].slice.call(doc.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- обратный отсчёт до 03.02.2027 22:22 МСК ---------- */
  var target = new Date('2027-02-03T22:22:00+03:00').getTime();
  var cdEls = [].slice.call(doc.querySelectorAll('[data-cd]'));
  function pad(n, len) { n = String(Math.max(0, n)); while (n.length < len) n = '0' + n; return n; }
  function tick() {
    var left = Math.max(0, target - Date.now());
    var s = Math.floor(left / 1000);
    var map = { d: pad(Math.floor(s / 86400), 3), h: pad(Math.floor(s % 86400 / 3600), 2), m: pad(Math.floor(s % 3600 / 60), 2), s: pad(s % 60, 2) };
    cdEls.forEach(function (el) { el.textContent = map[el.getAttribute('data-cd')] || '00'; });
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- модалка заявки ---------- */
  var modal = doc.getElementById('modal');
  if (!modal) return;
  var panel = modal.querySelector('.modal__panel');
  var form = modal.querySelector('[data-form]');
  var view = modal.querySelector('[data-view]');
  var success = modal.querySelector('[data-success]');
  var errorBox = modal.querySelector('[data-error]');
  var lastFocus = null;
  var ROLES = ['Резидент', 'Партнёр', 'Инвестор', 'Смотрю'];

  function openModal(role) {
    lastFocus = doc.activeElement;
    form.reset();
    errorBox.classList.remove('show');
    success.classList.remove('show');
    view.style.display = '';
    var preset = 'Резидент';
    if (role) {
      if (ROLES.indexOf(role) !== -1) preset = role;
      else if (/инвест|франш|финмодел/i.test(role)) preset = 'Инвестор';
      else if (/партн|кросс|сотруд/i.test(role)) preset = 'Партнёр';
      else if (/диагност|борщ|продукт/i.test(role)) preset = 'Смотрю';
    }
    [].slice.call(form.querySelectorAll('input[name="role"]')).forEach(function (r) { r.checked = (r.value === preset); });
    var topic = form.querySelector('[data-topic]');
    if (topic) topic.value = role || '';
    var title = doc.getElementById('modalTitle');
    if (title) {
      title.textContent = preset === 'Партнёр' ? 'Стать партнёром'
        : preset === 'Инвестор' ? 'Запросить расчёт'
        : preset === 'Смотрю' ? 'Обсудить проект'
        : 'Стать резидентом';
    }
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    doc.documentElement.classList.add('no-scroll');
    doc.body.classList.add('no-scroll');
    setTimeout(function () {
      var first = form.querySelector('input[name=role]:checked');
      if (first) first.focus();
    }, 60);
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    doc.documentElement.classList.remove('no-scroll');
    doc.body.classList.remove('no-scroll');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* любые элементы с data-open открывают модалку (делегирование) */
  doc.addEventListener('click', function (e) {
    var opener = e.target.closest ? e.target.closest('[data-open]') : null;
    if (opener) { e.preventDefault(); openModal(opener.getAttribute('data-open')); return; }
    if (e.target.closest && e.target.closest('[data-close]') && modal.classList.contains('is-open')) { closeModal(); }
  });

  /* клавиатура: строки аудиторий, закрытие, фокус-трап */
  doc.addEventListener('keydown', function (e) {
    if (!modal.classList.contains('is-open')) {
      var row = e.target.closest ? e.target.closest('.audience-row[data-open]') : null;
      if (row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openModal(row.getAttribute('data-open')); }
      return;
    }
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key === 'Tab') {
      var items = [].slice.call(panel.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select, textarea')).filter(function (el) { return el.offsetParent !== null; });
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    view.style.display = 'none';
    success.classList.add('show');
    panel.scrollTop = 0;
    var again = success.querySelector('button');
    if (again) again.focus();
  });

  /* ---------- под-вкладки внутри разделов (data-subtabs) ---------- */
  doc.querySelectorAll('[data-subtabs]').forEach(function (box) {
    var btns = [].slice.call(box.querySelectorAll('[data-subtab]'));
    var panesSub = [].slice.call(box.querySelectorAll('[data-subpane]'));
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-subtab');
        btns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        panesSub.forEach(function (p) { p.classList.toggle('is-active', p.getAttribute('data-subpane') === key); });
      });
    });
  });
})();

;(() => {
  const note = document.querySelector('.demo-note')
  let timer
  document.addEventListener('click', event => {
    if (!event.target.closest('[data-demo-link]')) return
    event.preventDefault()
    note.hidden = false
    clearTimeout(timer)
    timer = setTimeout(() => { note.hidden = true }, 3000)
  }, true)
})()
