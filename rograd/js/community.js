/* ============================================================
   ROGARD · BAR MNG: выгода, статусы, пропуск, БОРЩ, сравнение,
   диагностика (16 вопросов), библиотека (16 книг), калькуляторы
   ============================================================ */
(function () {
  'use strict';
  var doc = document;

  /* ---------- 1. Тройная выгода: «Делаю подарки / Продаю пакет» ---------- */
  var bGift = doc.getElementById('benGift'), bSell = doc.getElementById('benSell');
  if (bGift && bSell) {
    var bContent = doc.getElementById('benContent'), bBadge = doc.getElementById('benBadge');
    var setBen = function (mode) {
      var gift = mode === 'gift';
      bGift.classList.toggle('is-active', gift); bSell.classList.toggle('is-active', !gift);
      bGift.setAttribute('aria-pressed', gift ? 'true' : 'false');
      bSell.setAttribute('aria-pressed', !gift ? 'true' : 'false');
      bBadge.textContent = gift ? 'Подарок на 36 000 ₽' : 'Чистый плюс +18 000 ₽ (×2)';
      bContent.innerHTML = gift
        ? '<strong>Сценарий А:</strong> Дарите статус и доступ близким, партнёрам или ключевым клиентам из Круга своих (ценность <strong>36 000 ₽</strong>) — укрепляете связи без лишних трат.'
        : '<strong>Сценарий Б:</strong> Реализуете пакет «Партнёр» на полгода за <strong>36 000 ₽</strong>: полностью возвращаете 18 000 ₽ за участие и выходите в <strong>+18 000 ₽ (×2)</strong>.';
    };
    bGift.addEventListener('click', function () { setBen('gift'); });
    bSell.addEventListener('click', function () { setBen('sell'); });
    setBen('gift');
  }

  /* ---------- 2. Пять уровней участия (маркетинг-план 5×60) ---------- */
  var roles = [
    {
      name: 'Резидент', sub: 'Гость Бара', pill: 'Ур. 1 · 1-я линия · 20%', price: '1 800 ₽ / квартал · 600 ₽ мес.',
      net: 'Линейный бонус: 1-я линия — 20%',
      opens: '1-я линия открыта с момента активации 1-го уровня',
      note: '',
      perks: ['Закрытый Telegram-канал barmng.ru и библиотека конспектов', 'Базовые эфиры и нетворкинг сообщества', 'Линейный бонус 20% с личных приглашений']
    },
    {
      name: 'Практик', sub: '', pill: 'Ур. 2 · линии 1–2 · 32%', price: '5 400 ₽ / квартал · 1 800 ₽ мес.',
      net: 'Линейный бонус: 20% + 12% = 32%',
      opens: '2-я линия: активный 2-й уровень + 3 личных приглашённых',
      note: '',
      perks: ['Всё из «Резидента» + книжные клубы и воркшопы по кросс-маркетингу', 'Разборы кейсов участников', 'Линейный бонус 12% со 2-й линии']
    },
    {
      name: 'Ментор / Капитан', sub: '', pill: 'Ур. 3 · линии 1–3 · 40%', price: '15 000 ₽ / квартал · 5 000 ₽ мес.',
      net: 'Линейный бонус: 20% + 12% + 8% = 40%',
      opens: '3-я линия: активный 3-й уровень + 5 личных приглашённых',
      note: '',
      perks: ['Всё из «Практика» + право вести малые группы (мастермайнды)', 'Доступ к базе партнёров и билеты на офлайн-встречи со скидкой', 'Линейный бонус 8% с 3-й линии']
    },
    {
      name: 'Партнёр экосистемы', sub: '', pill: 'Ур. 4 · линии 1–4 · хит', price: '36 000 ₽ / квартал · 12 000 ₽ мес.',
      net: 'Линейный бонус: 20% + 12% + 8% + 6% = 46%',
      opens: '4-я линия: активный 4-й уровень + групповой оборот от 300 000 ₽/квартал',
      note: 'Пакет «Партнёр» на полгода номиналом 36 000 ₽ входит в участие 03.02.2027 за 18 000 ₽',
      perks: ['Всё из «Ментора» + стратегические сессии', 'Интеграция своих проектов в партнёрскую сеть и участие в закрытых советах', 'Линейный бонус 6% с 4-й линии']
    },
    {
      name: 'Амбассадор / Советник', sub: '', pill: 'Ур. 5 · 5 линий · VIP', price: '90 000 ₽ / квартал · 30 000 ₽ мес.',
      net: 'Линейный бонус: 20% + 12% + 8% + 6% + 4% = 50% + 10% лидерский пул',
      opens: '5-я линия: активный 5-й уровень + групповой оборот от 1 000 000 ₽/квартал',
      note: '',
      perks: ['Всё из «Партнёра» + личное сопровождение', 'Статус в Попечительском совете, доля и опционы в венчурных запусках', 'VIP-доступ на события в Романово-Сити и линейный бонус 4% с 5-й линии']
    }
  ];
  var statusGrid = doc.getElementById('statusGrid'), statusDetail = doc.getElementById('statusDetail');
  if (statusGrid && statusDetail) {
    statusGrid.innerHTML = roles.map(function (r, i) {
      return '<button type="button" class="status-card" data-role="' + i + '" aria-pressed="false">' +
        '<span class="status-card__pct">' + r.pill + '</span>' +
        '<span class="status-card__name">' + r.name + '</span>' +
        '<span class="status-card__price">' + r.price + '</span></button>';
    }).join('');
    var statusCards = [].slice.call(statusGrid.querySelectorAll('.status-card'));
    var renderRole = function (idx) {
      statusCards.forEach(function (c, i) {
        var on = i === idx;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      var r = roles[idx];
      statusDetail.innerHTML =
        '<div><h3>' + r.name + (r.sub ? ' <span>· ' + r.sub + '</span>' : '') + '</h3>' +
        '<div class="status-detail__price">' + r.price + '</div>' +
        (r.note ? '<div class="status-detail__note">' + r.note + '</div>' : '') +
        '<ul>' + r.perks.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div>' +
        '<div class="status-detail__nav"><div class="status-detail__tags">' +
        '<span class="status-detail__tag">' + r.net + '</span>' +
        '<span class="status-detail__tag status-detail__tag--rule">' + r.opens + '</span></div>' +
        '<button type="button" class="btn btn--accent" data-open="Партнёр">Выбрать уровень</button>' +
        '<span class="status-detail__hint">Линейный бонус — 50% и лидерский пул — 10% оборота: в сеть уходит до 60%, в фонд клуба — не менее 40%.</span></div>';
    };
    statusGrid.addEventListener('click', function (e) {
      var card = e.target.closest('.status-card');
      if (card) renderRole(Number(card.getAttribute('data-role')));
    });
    renderRole(3);
  }

  /* ---------- 3. Генератор VIP-пропуска ---------- */
  var passName = doc.getElementById('passName'), passCompany = doc.getElementById('passCompany'), passRole = doc.getElementById('passRole');
  if (passName && passCompany && passRole) {
    var vipName = doc.getElementById('vipName'), vipCompany = doc.getElementById('vipCompany'), vipRole = doc.getElementById('vipRole'), vipNum = doc.getElementById('vipNum');
    var copyBtn = doc.getElementById('passCopy'), toast = doc.getElementById('passToast'), toastTimer = null;
    var updatePass = function () {
      var n = passName.value.trim() || 'Ваше Имя';
      var c = passCompany.value.trim() || 'Компания / Город';
      vipName.textContent = n; vipCompany.textContent = c; vipRole.textContent = passRole.value;
      var h = 1042;
      for (var i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) % 9000;
      vipNum.textContent = 'MNG-2027-' + String(1000 + h).slice(-4);
    };
    [passName, passCompany, passRole].forEach(function (el) {
      el.addEventListener('input', updatePass); el.addEventListener('change', updatePass);
    });
    updatePass();
    var showToast = function (msg) {
      toast.textContent = msg; toast.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 3200);
    };
    copyBtn.addEventListener('click', function () {
      var text = 'VIP-ПРОПУСК BarMNG (barmng.ru) | ' + vipNum.textContent + '\nИмя: ' + vipName.textContent +
        '\nКомпания/город: ' + vipCompany.textContent + '\nСтатус: ' + vipRole.textContent +
        '\nУчастие 18 000 ₽ · Пакет «Партнёр» 36 000 ₽ + розыгрыши включены (03.02.2027 · 22:22)';
      var done = function () { showToast('Данные VIP-пропуска скопированы — отправьте их в Telegram или Max.'); };
      var fallback = function () {
        var ta = doc.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        doc.body.appendChild(ta); ta.select();
        try { doc.execCommand('copy'); done(); } catch (e) { showToast('Не удалось скопировать автоматически. Выделите текст вручную.'); }
        doc.body.removeChild(ta);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    });
  }

  /* ---------- 4. Код культуры БОРЩ ---------- */
  var borsch = [
    { letter: 'Б', word: 'Будущее', desc: 'Организации, в которых решения принимает тот, кто ближе к задаче и клиенту, а не только собственник. Самоуправление, целостность и эволюционная цель.' },
    { letter: 'О', word: 'Основа', desc: 'Доверие и прозрачность как фундамент: открытые цифры, честная обратная связь, общие правила игры и меритократия идей.' },
    { letter: 'Р', word: 'России', desc: 'Сеть предпринимателей и семейных брендов по всей стране: от Липецка и Черноземья до 100 регионов и региональных мастер-франшиз.' },
    { letter: 'Щ', word: 'Щедрость', desc: 'Щедрость в полномочиях: делимся управлением, ответственностью и доходом. До 60% выплат уходит в партнёрскую сеть.' }
  ];
  var borschBox = doc.getElementById('borschBox');
  if (borschBox) {
    var letters = [].slice.call(borschBox.querySelectorAll('.borsch__letter'));
    var bDetail = doc.getElementById('borschDetail');
    var renderBorsch = function (idx) {
      letters.forEach(function (b, i) { var on = i === idx; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      var d = borsch[idx];
      bDetail.innerHTML = '<div class="borsch__word">' + d.word + '</div><div class="borsch__full">Будущее, основа России — щедрость</div><p class="borsch__desc">' + d.desc + '</p>';
    };
    letters.forEach(function (b) { b.addEventListener('click', function () { renderBorsch(Number(b.getAttribute('data-b'))); }); });
    renderBorsch(3);
  }

  /* ---------- 5. Сравнение «Вчера / Будущее» ---------- */
  var cmpData = {
    old: [
      { k: 'Решения', v: 'Сверху вниз', d: 'Ждут указаний от собственника и боятся ошибиться.' },
      { k: 'Ответственность', v: 'На собственнике', d: 'Сотрудники ждут указаний и боятся ошибок.' },
      { k: 'Роль собственника', v: 'Контролёр 24/7', d: 'Тушение пожаров и микроменеджмент.' },
      { k: 'Мотивация', v: 'Кнут и пряник', d: 'Работа от звонка до звонка ради оклада.' },
      { k: 'Масштабирование', v: 'Узкое горлышко', d: 'Рост упирается в личное время владельца.' }
    ],
    future: [
      { k: 'Решения', v: 'На уровне ролей', d: 'Решает тот, кто ближе к клиенту и задаче.' },
      { k: 'Ответственность', v: 'Разделена', d: 'Команда отвечает за результат вместе.' },
      { k: 'Роль собственника', v: 'Архитектор', d: 'Смыслы, стратегия, партнёрства и семья.' },
      { k: 'Мотивация', v: 'Автономия и смысл', d: 'Вовлечённость, рост мастерства и доверие.' },
      { k: 'Масштабирование', v: 'Живая система', d: 'Самостоятельные команды легко растут.' }
    ]
  };
  var cmpBox = doc.getElementById('cmp'), cmpGrid = doc.getElementById('cmpGrid');
  if (cmpBox && cmpGrid) {
    var cmpBtns = [].slice.call(cmpBox.querySelectorAll('[data-cmp]'));
    var renderCmp = function (future) {
      cmpBox.classList.toggle('is-future', future);
      cmpBtns.forEach(function (b) {
        var on = (b.getAttribute('data-cmp') === 'future') === future;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      cmpGrid.innerHTML = (future ? cmpData.future : cmpData.old).map(function (x) {
        return '<div class="cmp-card"><span>' + x.k + '</span><b>' + x.v + '</b><p>' + x.d + '</p></div>';
      }).join('');
    };
    cmpBtns.forEach(function (b) { b.addEventListener('click', function () { renderCmp(b.getAttribute('data-cmp') === 'future'); }); });
    renderCmp(true);
  }

  /* ---------- 6. 16 книг · 16 вопросов ---------- */
  var books16 = [
    { id: 1, author: 'Ф. Лалу', title: 'Открывая организации будущего', cat: 'Бирюза и самоуправление', facet: 'Полномочия', idea: 'Самоуправление, целостность и эволюционная цель компании.', q: 'Есть ли у вашей команды реальное право принимать решения в своей зоне без согласования сверху?' },
    { id: 2, author: 'Е. Щепин', title: 'ВкусВилл', cat: 'Бирюза и самоуправление', facet: 'Доверие', idea: 'Доверие, обещания и свобода действий на местах.', q: 'Могут ли сотрудники самостоятельно решить нестандартную проблему клиента без звонка руководителю?' },
    { id: 3, author: 'Р. Брэнсон', title: 'Теряя невинность', cat: 'Доверие и культура', facet: 'Доверие', idea: 'Человечность, смелость и право на осознанный эксперимент.', q: 'Есть ли у сотрудников право на эксперимент и ошибку без страха штрафа или наказания?' },
    { id: 4, author: 'Б. Шер', title: 'Отказываюсь выбирать!', cat: 'Партнёрство и смыслы', facet: 'Партнёрство', idea: 'Раскрытие многогранных талантов и живой энергии человека.', q: 'Позволяет ли ваша компания сотрудникам раскрывать разные таланты и менять роли внутри?' },
    { id: 5, author: 'Р. Семлер', title: 'Маверик', cat: 'Бирюза и самоуправление', facet: 'Полномочия', idea: 'Передача власти, правил и организации работы самим сотрудникам.', q: 'Влияют ли сотрудники на свой график, внутренние правила и выбор лидеров команд?' },
    { id: 6, author: 'Т. Шей', title: 'Доставляя счастье', cat: 'Доверие и культура', facet: 'Доверие', idea: 'Корпоративная культура и ценности как главный актив бизнеса.', q: 'Нанимаете ли вы и принимаете ли кадровые решения в первую очередь по совпадению ценностей?' },
    { id: 7, author: 'Э. Кэтмелл', title: 'Корпорация гениев', cat: 'Системность и продукт', facet: 'Прозрачность', idea: 'Честная обратная связь и защита смелых идей от бюрократии.', q: 'Принято ли в команде открыто и без страха обсуждать слабые места продукта и процессов?' },
    { id: 8, author: 'К. Фрайберг', title: 'Nuts!', cat: 'Доверие и культура', facet: 'Партнёрство', idea: 'Любовь к людям, юмор и искренняя забота о команде и клиентах.', q: 'Чувствуют ли сотрудники, что их вклад ценят и оплачивают достойно, а не по остаточному принципу?' },
    { id: 9, author: 'И. Адизес', title: 'Управление жизненным циклом корпорации', cat: 'Системность и продукт', facet: 'Полномочия', idea: 'Баланс ролей PAEI и взаимное доверие и уважение в команде.', q: 'Распределены ли управленческие роли между сильными людьми, а не замкнуты на одном собственнике?' },
    { id: 10, author: 'Р. Далио', title: 'Принципы', cat: 'Системность и продукт', facet: 'Прозрачность', idea: 'Радикальная открытость и меритократия идей.', q: 'Побеждает ли у вас лучшая аргументированная идея, даже если она противоречит мнению руководителя?' },
    { id: 11, author: 'С. Кови', title: 'Скорость доверия', cat: 'Доверие и культура', facet: 'Доверие', idea: 'Высокое доверие кратно ускоряет бизнес и снижает издержки.', q: 'Сокращаете ли вы лишний контроль и отчётность там, где команда уже доказала свою зрелость?' },
    { id: 12, author: 'Д. Пинк', title: 'Драйв', cat: 'Бирюза и самоуправление', facet: 'Полномочия', idea: 'Автономия, мастерство и цель вместо устаревшего кнута и пряника.', q: 'Строится ли мотивация на автономии и росте мастерства, а не на штрафах и микроконтроле?' },
    { id: 13, author: 'П. Ленсиони', title: 'Пять пороков команды', cat: 'Партнёрство и смыслы', facet: 'Партнёрство', idea: 'Фундамент доверия, открытых споров и разделённой ответственности.', q: 'Готовы ли члены команды открыто признавать ошибки и брать общую ответственность за результат?' },
    { id: 14, author: 'Д. Коллинз', title: 'От хорошего к великому', cat: 'Системность и продукт', facet: 'Партнёрство', idea: 'Сначала «кто», потом «что» — сильные и самостоятельные люди у руля.', q: 'Окружаете ли вы себя сильными лидерами, которым можно смело отдать целые направления?' },
    { id: 15, author: 'Саймон Синек', title: 'Начни с «Почему»', cat: 'Партнёрство и смыслы', facet: 'Прозрачность', idea: 'Бизнес со смыслом как главная точка притяжения талантов.', q: 'Понимает ли каждый сотрудник, «почему» существует ваш бизнес и какую пользу он несёт миру?' },
    { id: 16, author: 'Ф. Овчинников / М. Котин', title: 'И ботаники делают бизнес', cat: 'Бирюза и самоуправление', facet: 'Прозрачность', idea: 'Радикальная открытость цифр и честное партнёрство.', q: 'Открыты ли ключевые финансовые и операционные показатели компании для вашей команды?' }
  ];
  var qScale = [
    '1 — Жёсткий контроль и ручное управление',
    '2 — Почти всё решает собственник',
    '3 — 50/50: пробуем передавать, но откатываемся',
    '4 — Высокое доверие и самостоятельность',
    '5 — Зрелая щедрость в полномочиях и партнёрстве'
  ];

  var diag = doc.getElementById('diag');
  if (diag) {
    var diagTabs = [].slice.call(diag.querySelectorAll('[data-diag]'));
    var diagViews = { quiz: doc.getElementById('diagQuiz'), lib: doc.getElementById('diagLib') };
    var setDiag = function (key) {
      diagTabs.forEach(function (t) { var on = t.getAttribute('data-diag') === key; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); });
      Object.keys(diagViews).forEach(function (k) { diagViews[k].classList.toggle('is-active', k === key); });
    };
    diagTabs.forEach(function (t) { t.addEventListener('click', function () { setDiag(t.getAttribute('data-diag')); }); });

    var qIdx = 0, qAns = new Array(16).fill(null);
    var quizActive = doc.getElementById('quizActive'), quizResult = doc.getElementById('quizResult');
    var qProg = doc.getElementById('qProgress'), qFacet = doc.getElementById('qFacet'), qBar = doc.getElementById('qBar');
    var qNum = doc.getElementById('qNum'), qSrc = doc.getElementById('qSrc'), qText = doc.getElementById('qText'), qOpts = doc.getElementById('qOpts');
    var qPrev = doc.getElementById('qPrev'), qNext = doc.getElementById('qNext');

    var renderQ = function () {
      var b = books16[qIdx];
      qProg.textContent = 'Вопрос ' + (qIdx + 1) + ' из 16';
      qFacet.textContent = 'Грань: ' + b.facet;
      qBar.style.width = (((qIdx + 1) / 16) * 100) + '%';
      qNum.textContent = String(b.id).padStart(2, '0');
      qSrc.textContent = b.author + ' — «' + b.title + '»';
      qText.textContent = b.q;
      qOpts.innerHTML = qScale.map(function (t, i) {
        var v = i + 1, sel = qAns[qIdx] === v;
        return '<button type="button" class="qopt' + (sel ? ' is-selected' : '') + '" data-qv="' + v + '" aria-pressed="' + (sel ? 'true' : 'false') + '"><i>' + v + '</i><span>' + t + '</span></button>';
      }).join('');
      qPrev.disabled = qIdx === 0;
      qNext.disabled = qAns[qIdx] === null;
      qNext.textContent = qIdx === 15 ? 'Узнать результат' : 'Далее';
    };
    qOpts.addEventListener('click', function (e) {
      var btn = e.target.closest('.qopt');
      if (!btn) return;
      qAns[qIdx] = Number(btn.getAttribute('data-qv'));
      renderQ();
    });

    var showRes = function () {
      var sum = qAns.reduce(function (a, v) { return a + (v || 1); }, 0);
      var pct = Math.round((sum / 80) * 100);
      var prof, desc;
      if (pct >= 80) { prof = 'Организация будущего'; desc = 'Зрелая культура доверия и самоуправления! Время усиливаться через «Круг своих».'; }
      else if (pct >= 60) { prof = 'Живая система'; desc = 'Сильный фундамент доверия уже есть — точечная настройка прозрачности даст кратный рост.'; }
      else if (pct >= 40) { prof = 'Переход к доверию'; desc = 'Вы видите ценность самостоятельной команды, но старые привычки контроля ещё сдерживают скорость.'; }
      else { prof = 'Ручной контроль'; desc = 'Большинство решений замкнуто на вас. Переход к щедрости в полномочиях освободит время и снимет выгорание.'; }

      doc.getElementById('resPct').textContent = pct + '%';
      doc.getElementById('resScore').textContent = sum + ' из 80';
      doc.getElementById('resRing').style.setProperty('--pct', pct);
      doc.getElementById('resProfile').textContent = prof;
      doc.getElementById('resDesc').textContent = desc;

      var facets = ['Полномочия', 'Доверие', 'Прозрачность', 'Партнёрство'];
      doc.getElementById('resFacets').innerHTML = facets.map(function (fn) {
        var idxs = [];
        books16.forEach(function (b, i) { if (b.facet === fn) idxs.push(i); });
        var fSum = idxs.reduce(function (a, i) { return a + (qAns[i] || 1); }, 0);
        var fPct = Math.round((fSum / (idxs.length * 5)) * 100);
        return '<div class="facet"><div class="facet__top"><span style="color:inherit">' + fn + '</span><span>' + fPct + '%</span></div><div class="facet__bar"><i style="width:' + fPct + '%"></i></div></div>';
      }).join('');

      var weak = books16.map(function (b, i) { return { b: b, s: qAns[i] || 1 }; })
        .sort(function (a, b) { return a.s - b.s; }).slice(0, 3);
      doc.getElementById('resBooks').innerHTML = weak.map(function (w) {
        return '<article><b>' + String(w.b.id).padStart(2, '0') + '</b><div><h4>' + w.b.author + ' — «' + w.b.title + '»</h4><p>' + w.b.idea + '</p></div></article>';
      }).join('');

      quizActive.style.display = 'none';
      quizResult.classList.add('is-visible');
    };

    qPrev.addEventListener('click', function () { if (qIdx > 0) { qIdx--; renderQ(); } });
    qNext.addEventListener('click', function () { if (qAns[qIdx] === null) return; if (qIdx < 15) { qIdx++; renderQ(); } else showRes(); });
    doc.getElementById('qDemo').addEventListener('click', function () { qAns = [4, 3, 4, 3, 2, 4, 3, 3, 2, 3, 4, 3, 4, 4, 5, 2]; showRes(); });
    doc.getElementById('rRestart').addEventListener('click', function () {
      qIdx = 0; qAns = new Array(16).fill(null);
      quizResult.classList.remove('is-visible'); quizActive.style.display = '';
      renderQ();
    });
    renderQ();

    /* библиотека */
    var libGrid = doc.getElementById('libGrid');
    var libBtns = [].slice.call(diag.querySelectorAll('.lib__filters button'));
    var renderLib = function (cat) {
      var list = cat === 'all' ? books16 : books16.filter(function (b) { return b.cat === cat; });
      libGrid.innerHTML = list.map(function (b) {
        return '<article class="book"><div class="book__top"><span class="book__no">' + String(b.id).padStart(2, '0') + '</span><span class="book__cat">' + b.cat + '</span></div>' +
          '<div class="book__author">' + b.author + '</div><h4>«' + b.title + '»</h4><p>' + b.idea + '</p><div class="book__q">«' + b.q + '»</div></article>';
      }).join('');
    };
    libBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        libBtns.forEach(function (b) { b.classList.toggle('chip--active', b === btn); });
        renderLib(btn.getAttribute('data-f'));
      });
    });
    renderLib('all');
  }

  /* ---------- 7. Калькулятор 5-линейной сети и фонда клуба ---------- */
  var cStatus = doc.getElementById('cStatus');
  if (cStatus) {
    var lineRates = [0.20, 0.12, 0.08, 0.06, 0.04];
    var cTicket = doc.getElementById('cTicket');
    var cLs = [1, 2, 3, 4, 5].map(function (n) { return doc.getElementById('cL' + n); });
    var cLvs = [1, 2, 3, 4, 5].map(function (n) { return doc.getElementById('cL' + n + 'v'); });
    var outPs = [1, 2, 3, 4, 5].map(function (n) { return doc.getElementById('outP' + n); });
    var fmt = function (n) { return Math.round(n).toLocaleString('ru-RU') + ' ₽'; };
    var recalcNet = function () {
      var openLines = Number(cStatus.value);
      var t = Number(cTicket.value);
      var counts = cLs.map(function (el) { return Number(el.value); });
      var turnover = 0, linear = 0;
      counts.forEach(function (c, i) {
        cLvs[i].textContent = c.toLocaleString('ru-RU') + ' чел.';
        var amount = c * t;
        turnover += amount;
        if (i < openLines) {
          var bonus = amount * lineRates[i];
          linear += bonus;
          outPs[i].textContent = fmt(bonus);
          outPs[i].classList.remove('is-closed');
        } else {
          outPs[i].textContent = 'не открыта';
          outPs[i].classList.add('is-closed');
        }
      });
      var linearCapped = Math.min(turnover * 0.5, linear);
      var pool = turnover * 0.10;
      var network = Math.min(turnover * 0.6, linearCapped + pool);
      var fund = Math.max(0, turnover - network);
      var linearPct = turnover > 0 ? Math.round((linearCapped / turnover) * 100) : 0;
      var poolPct = turnover > 0 ? Math.round((Math.max(0, network - linearCapped) / turnover) * 100) : 0;
      var netPct = turnover > 0 ? Math.round((network / turnover) * 100) : 0;
      doc.getElementById('outTurn').textContent = fmt(turnover);
      doc.getElementById('outPay').textContent = fmt(linearCapped);
      doc.getElementById('outPool').textContent = fmt(pool);
      doc.getElementById('outNet').textContent = netPct + '%';
      doc.getElementById('outNetBreak').textContent = 'бонус ' + linearPct + '% + пул ' + poolPct + '%';
      doc.getElementById('outFund').textContent = fmt(fund);
      doc.getElementById('outFundPct').textContent = (100 - netPct) + '%';
      doc.getElementById('barNet').style.width = netPct + '%';
      doc.getElementById('barFund').style.width = (100 - netPct) + '%';
    };
    [cStatus, cTicket].concat(cLs).forEach(function (el) {
      el.addEventListener('input', recalcNet); el.addEventListener('change', recalcNet);
    });
    var cExample = doc.getElementById('cExample');
    if (cExample) {
      cExample.addEventListener('click', function () {
        cStatus.value = '5';
        cTicket.value = '5400';
        [3, 9, 27, 81, 243].forEach(function (v, i) { cLs[i].value = v; });
        recalcNet();
      });
    }
    recalcNet();
  }

  /* ---------- 8. Калькулятор мастер-франшизы ---------- */
  var popRange = doc.getElementById('popRange');
  if (popRange) {
    var popBtns = [].slice.call(doc.querySelectorAll('.calc__presets button'));
    var recalcFr = function () {
      var pop = Number(popRange.value);
      doc.getElementById('popVal').textContent = pop.toLocaleString('ru-RU') + ' жит.';
      doc.getElementById('frFee').textContent = fmt(pop);
      doc.getElementById('frRes').textContent = '~' + Math.round(pop * 0.0005).toLocaleString('ru-RU') + ' чел.';
      popBtns.forEach(function (b) { b.classList.toggle('is-active', Number(b.getAttribute('data-pop')) === pop); });
    };
    popRange.addEventListener('input', recalcFr);
    popBtns.forEach(function (b) {
      b.addEventListener('click', function () { popRange.value = b.getAttribute('data-pop'); recalcFr(); });
    });
    recalcFr();
  }
})();
