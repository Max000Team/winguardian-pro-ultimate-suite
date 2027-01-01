/* WinGuardian Pro Ultimate Suite V5.3.1 — интерактив сайта */
(function () {
  'use strict';

  // мобильное меню
  const burger = document.getElementById('burger');
  const nav = document.getElementById('topnav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  // появление блоков при прокрутке
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = (i % 6) * 45 + 'ms';
      io.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  // анимированные счётчики
  const counters = document.querySelectorAll('[data-count]');
  function animateCounter(el) {
    const target = Number(el.dataset.count) || 0;
    if (target === 0) { el.textContent = '0'; return; }
    const dur = 900;
    const t0 = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window && counters.length) {
    const cio = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) { animateCounter(entry.target); cio.unobserve(entry.target); }
      }
    }, { threshold: 0.5 });
    counters.forEach((el) => cio.observe(el));
  }

  // подсветка активного пункта меню при прокрутке
  const sections = ['features', 'modules', 'new', 'download', 'faq']
    .map((id) => document.getElementById(id)).filter(Boolean);
  const links = Array.from(document.querySelectorAll('.topnav a'));
  function spy() {
    let cur = '';
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= 140) cur = s.id;
    }
    links.forEach((a) => {
      const on = a.getAttribute('href') === '#' + cur;
      a.style.color = on ? 'var(--text)' : '';
      a.style.background = on ? 'rgba(255,255,255,0.06)' : '';
    });
  }
  window.addEventListener('scroll', spy, { passive: true });
  spy();

  // мягкое закрытие других вопросов FAQ при открытии нового
  const faqs = Array.from(document.querySelectorAll('details.faq'));
  faqs.forEach((d) => {
    d.addEventListener('toggle', () => {
      if (d.open) faqs.forEach((o) => { if (o !== d) o.open = false; });
    });
  });

  // Проверка доступности файлов для скачивания (только информационно, при локальном открытии)
  const portable = document.getElementById('dl-portable');
  const setup = document.getElementById('dl-setup');
  function checkLink(a) {
    if (!a) return;
    a.addEventListener('click', () => {
      // Ничего не блокируем: браузер сам покажет ошибку, если файла нет
    });
  }
  checkLink(portable);
  checkLink(setup);
})();

/* Новогодняя тема: гирлянда и падающий снег */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // гирлянда
  try {
    var garland = document.createElement('div');
    garland.className = 'ny-garland';
    garland.setAttribute('aria-hidden', 'true');
    var colors = ['#FBBF24', '#F87171', '#34D399', '#60A5FA', '#A78BFA', '#F472B6'];
    var n = Math.max(16, Math.round(window.innerWidth / 60));
    for (var i = 0; i < n; i++) {
      var b = document.createElement('i');
      var c = colors[i % colors.length];
      b.style.background = c;
      b.style.boxShadow = '0 0 10px 2px ' + c + ', 0 0 22px ' + c;
      b.style.animationDelay = (i * 0.14) + 's';
      garland.appendChild(b);
    }
    document.body.appendChild(garland);
  } catch (e) { /* ignore */ }

  // снег
  try {
    var cv = document.createElement('canvas');
    cv.id = 'ny-snow';
    cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    var ctx = cv.getContext('2d');
    var W = 0, H = 0, flakes = [];
    function resize() {
      W = cv.width = window.innerWidth;
      H = cv.height = window.innerHeight;
      var cnt = Math.max(35, Math.min(130, Math.round(W * H / 26000)));
      flakes = [];
      for (var k = 0; k < cnt; k++) {
        flakes.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.6, s: 0.35 + Math.random() * 1.05, d: Math.random() * Math.PI * 2, o: 0.35 + Math.random() * 0.5 });
      }
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#fff';
      for (var k = 0; k < flakes.length; k++) {
        var f = flakes[k];
        f.y += f.s;
        f.d += 0.01;
        f.x += Math.sin(f.d) * 0.6;
        if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
        ctx.globalAlpha = f.o;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    resize();
    window.addEventListener('resize', resize);
    if (reduce) { draw(); } else { (function loop() { draw(); window.requestAnimationFrame(loop); })(); }
  } catch (e) { /* ignore */ }
})();
/* Реальный счётчик скачиваний программы (внешний счётчик abacus) */
(function () {
  'use strict';
  var NS = 'winguardian-pro-ultimate-suite';
  var KEY = 'downloads';
  var GET = 'https://abacus.jasoncameron.dev/get/' + NS + '/' + KEY;
  var HIT = 'https://abacus.jasoncameron.dev/hit/' + NS + '/' + KEY;
  var numEl = document.getElementById('dl-count');
  if (!numEl) return;

  function paint(v) {
    var n = Number(v);
    if (isFinite(n)) numEl.textContent = n.toLocaleString('ru-RU');
  }

  function load() {
    return fetch(GET, { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) { if (j && typeof j.value !== 'undefined') paint(j.value); })
      .catch(function () { if (numEl.textContent === '—') numEl.textContent = 'нет данных'; });
  }

  // нажатие «Скачать»: увеличиваем настоящий счётчик и сразу показываем новое число
  function hit() {
    fetch(HIT, { cache: 'no-store', keepalive: true })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j && typeof j.value !== 'undefined') paint(j.value); else load(); })
      .catch(function () { setTimeout(load, 2000); });
  }

  ['dl-portable', 'dl-setup', 'dl-mac-arm64', 'dl-mac-x64'].forEach(function (id) {
    var a = document.getElementById(id);
    if (a) a.addEventListener('click', hit);
  });

  load();
  setInterval(load, 60000);
})();
/* Кто скачал: список скачавших в публичном JSON-хранилище (restful-api.dev) */
(function () {
  'use strict';
  var LIST_ID = 'ff808181a2289a8e01a2d0ee5bbb3aa7';
  var LIST_URL = 'https://api.restful-api.dev/objects/' + LIST_ID;
  var STORE_NAME = 'winguardian-downloaders';
  var CACHE_KEY = 'wg_dl_people_v1';
  var listEl = document.getElementById('dl-people-list');
  var nameEl = document.getElementById('dl-mark-name');
  var markEl = document.getElementById('dl-mark');
  var msgEl = document.getElementById('dl-mark-msg');
  if (!listEl) return;

  function sanitizeName(raw) {
    var s = String(raw == null ? '' : raw).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
    if (s.length > 32) s = s.slice(0, 32);
    return s;
  }

  function peopleOf(obj) {
    var d = obj && obj.data;
    var arr = d && Array.isArray(d.people) ? d.people : [];
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var it = arr[i];
      if (!it) continue;
      var nm = sanitizeName(it.name);
      if (!nm) continue;
      out.push({ name: nm, ts: Number(it.ts) || 0 });
    }
    return out;
  }

  function setEmpty(text) {
    listEl.textContent = '';
    var s = document.createElement('span');
    s.className = 'dl-people-empty';
    s.textContent = text;
    listEl.appendChild(s);
  }

  function paint(people, note) {
    listEl.textContent = '';
    if (!people.length) {
      setEmpty(note || 'пока никто не отметился');
      return;
    }
    people.slice(0, 12).forEach(function (p) {
      var chip = document.createElement('span');
      chip.className = 'dl-person';
      chip.textContent = p.name;
      listEl.appendChild(chip);
    });
    if (people.length > 12) {
      var more = document.createElement('span');
      more.className = 'dl-people-empty';
      more.textContent = '+ ещё ' + (people.length - 12);
      listEl.appendChild(more);
    }
    if (note) {
      var n = document.createElement('span');
      n.className = 'dl-people-empty';
      n.textContent = note;
      listEl.appendChild(n);
    }
  }

  function fetchT(url, opts, ms) {
    return new Promise(function (resolve, reject) {
      var ctl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
      var done = false;
      var tm = setTimeout(function () {
        if (done) return;
        done = true;
        if (ctl) { try { ctl.abort(); } catch (e) { /* ignore */ } }
        reject(new Error('timeout'));
      }, ms || 5000);
      var o = {};
      for (var k in (opts || {})) { if (Object.prototype.hasOwnProperty.call(opts, k)) o[k] = opts[k]; }
      if (ctl) o.signal = ctl.signal;
      fetch(url, o).then(function (r) {
        if (done) return;
        done = true;
        clearTimeout(tm);
        resolve(r);
      }, function (e) {
        if (done) return;
        done = true;
        clearTimeout(tm);
        reject(e);
      });
    });
  }

  function getList() {
    return fetchT(LIST_URL + '?t=' + Date.now(), { cache: 'no-store', headers: { Accept: 'application/json' } }, 4000)
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(peopleOf);
  }

  function putList(people) {
    return fetchT(LIST_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name: STORE_NAME, data: { people: people, v: 1 } })
    }, 5000).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  }

  // Хранилище иногда отвечает с задержкой — повторяем запрос несколько раз
  function retryGet(tries) {
    return getList().catch(function (e) {
      if (tries <= 1) throw e;
      return new Promise(function (r) { setTimeout(r, 300); }).then(function () { return retryGet(tries - 1); });
    });
  }

  function retryPut(people, tries) {
    return putList(people).catch(function (e) {
      if (tries <= 1) throw e;
      return new Promise(function (r) { setTimeout(r, 300); }).then(function () { return retryPut(people, tries - 1); });
    });
  }

  function saveCache(people) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(people)); } catch (e) { /* ignore */ }
  }

  function readCache() {
    try {
      var j = JSON.parse(localStorage.getItem(CACHE_KEY) || '[]');
      return Array.isArray(j) ? j : [];
    } catch (e) { return []; }
  }

  function msg(text) { if (msgEl) msgEl.textContent = text || ''; }

  var loading = false;
  function load() {
    if (loading) return Promise.resolve();
    loading = true;
    // лимит публичного API — 50 запросов в сутки на IP, поэтому без частых повторов и автоопроса
    return retryGet(2).then(function (people) {
      saveCache(people);
      paint(people);
    }).catch(function () {
      var cached = readCache();
      if (cached.length) paint(cached, ' · нет связи — сохранённые данные');
      else setEmpty('нет связи — обновите страницу позже');
    }).then(function () { loading = false; });
  }

  function markOnce(name) {
    return retryGet(2).then(function (people) {
      var low = name.toLowerCase();
      people = people.filter(function (p) { return p.name.toLowerCase() !== low; });
      people.unshift({ name: name, ts: Date.now() });
      if (people.length > 100) people = people.slice(0, 100);
      return retryPut(people, 2).then(function () { return people; });
    });
  }

  function mark() {
    if (!markEl || markEl.disabled) return;
    var name = sanitizeName(nameEl && nameEl.value) || 'Аноним';
    markEl.disabled = true;
    msg('Отмечаю…');
    markOnce(name).then(function (people) {
      saveCache(people);
      paint(people);
      if (nameEl) nameEl.value = '';
      msg('Готово: вы в списке скачавших!');
      markEl.disabled = false;
    }).catch(function () {
      msg('Не удалось отметиться — попробуйте ещё раз.');
      markEl.disabled = false;
    });
  }

  if (markEl) markEl.addEventListener('click', mark);
  load();
})();


/* Цена, промокод и доступ (V5.3.1): 500 ₽, промокод Maksim (-99%), бесплатно для Максима и Айлин */
(function () {
  'use strict';
  var BASE = 500;
  // Ссылка на оплату (например, ЮKassa / ЮMoney). Пусто — оплата через автора на GitHub.
  var PAY_URL = '';
  var CONTACT_URL = 'https://github.com/Max000Team';
  var KEY = 'wg_access_v1';
  var CODES = {
    'maksim': { discount: 99 },
    'максим': { discount: 100 },
    'айлин': { discount: 100 }
  };
  var card = document.getElementById('price-card');
  if (!card) return;
  function el(id) { return document.getElementById(id); }
  var nowEl = el('price-now'), wasEl = el('price-was'), tagEl = el('price-tag'), subEl = el('price-sub');
  var inputEl = el('promo-input'), applyEl = el('promo-apply'), resetEl = el('promo-reset'), msgEl = el('promo-msg');
  var buyEl = el('buy-btn'), noteEl = el('buy-note');
  var DL = ['dl-portable', 'dl-setup', 'dl-mac-arm64', 'dl-mac-x64'];

  function norm(v) {
    return String(v == null ? '' : v).trim().toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ');
  }
  function priceOf(d) { return Math.max(0, Math.round(BASE * (100 - d) / 100)); }
  function readState() {
    try {
      var j = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!j || typeof j !== 'object') return null;
      var d = Math.max(0, Math.min(100, Number(j.discount) || 0));
      return { code: String(j.code || ''), discount: d };
    } catch (e) { return null; }
  }
  function saveState(st) {
    try {
      if (st) localStorage.setItem(KEY, JSON.stringify(st));
      else localStorage.removeItem(KEY);
    } catch (e) { /* ignore */ }
  }
  function setMsg(text, err) {
    if (!msgEl) return;
    msgEl.textContent = text || '';
    msgEl.className = 'promo-msg' + (err ? ' err' : '');
  }
  function setLocked(locked) {
    DL.forEach(function (id) {
      var a = el(id);
      if (!a) return;
      a.classList.toggle('locked', locked);
      if (locked) a.setAttribute('aria-disabled', 'true');
      else a.removeAttribute('aria-disabled');
    });
  }

  function paint() {
    var st = readState();
    var disc = st ? st.discount : 0;
    var price = priceOf(disc);
    if (nowEl) nowEl.textContent = disc >= 100 ? 'Бесплатно' : (price + ' ₽');
    if (wasEl) wasEl.hidden = !(disc > 0 && disc < 100);
    if (tagEl) {
      if (disc > 0) { tagEl.hidden = false; tagEl.textContent = '−' + disc + '%'; }
      else tagEl.hidden = true;
    }
    if (subEl) {
      if (disc >= 100) subEl.textContent = 'Бесплатный доступ открыт — скачивание бесплатно';
      else if (disc > 0) subEl.textContent = 'Промокод ' + st.code + ' применён: скидка ' + disc + '% — доступ открыт';
      else subEl.innerHTML = 'Бесплатно для Максима и Айлин · промокод <code>Maksim</code> — скидка 99%';
    }
    if (buyEl) {
      if (disc >= 100) {
        buyEl.hidden = true;
      } else {
        buyEl.hidden = false;
        buyEl.textContent = 'Оплатить ' + price + ' ₽';
        buyEl.href = PAY_URL || CONTACT_URL;
        buyEl.target = '_blank';
        buyEl.rel = 'noopener';
      }
    }
    if (noteEl) {
      noteEl.textContent = PAY_URL
        ? 'Оплата откроется на странице платёжного сервиса'
        : 'Онлайн-касса пока не подключена — оплата через автора на GitHub';
    }
    if (resetEl) resetEl.hidden = !st;
    setLocked(!st);
  }

  function apply() {
    var code = norm(inputEl ? inputEl.value : '');
    if (!code) { setMsg('Введите промокод.', true); return; }
    var hit = CODES[code];
    if (!hit) { setMsg('Промокод не найден. Доступен промокод Maksim (−99%).', true); return; }
    var st = { code: code === 'maksim' ? 'Maksim' : code, discount: hit.discount };
    saveState(st);
    if (inputEl) inputEl.value = '';
    paint();
    if (hit.discount >= 100) setMsg('Личный промокод принят: бесплатно для ' + (code === 'айлин' ? 'Айлин' : 'Максима') + ' — скачивание открыто.');
    else setMsg('Промокод Maksim применён: скидка −' + hit.discount + '%, цена ' + priceOf(hit.discount) + ' ₽ — скачивание открыто.');
  }

  function reset() {
    saveState(null);
    paint();
    setMsg('Промокод сброшен. Цена — ' + BASE + ' ₽.');
  }

  if (applyEl) applyEl.addEventListener('click', apply);
  if (resetEl) resetEl.addEventListener('click', reset);
  if (inputEl) inputEl.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); apply(); } });

  // Касса без промокода: подсказка оплатить
  if (buyEl) buyEl.addEventListener('click', function (e) {
    if (readState()) return;
    if (!PAY_URL) return; // без платёжной ссылки кнопка ведёт на GitHub автора
    e.preventDefault();
    setMsg('Оплата 500 ₽ откроется в новой вкладке. После оплаты получите промокод.', false);
    window.open(PAY_URL, '_blank', 'noopener');
  });

  // Пока доступ не открыт (промокод не введён) — скачивание платное
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('#dl-portable,#dl-setup,#dl-mac-arm64,#dl-mac-x64') : null;
    if (!a) return;
    if (readState()) return;
    e.preventDefault();
    e.stopPropagation();
    setMsg('Скачивание платное — ' + BASE + ' ₽. Введите промокод (Maksim — скидка 99%) или оплатите.', true);
    try { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (err) { /* ignore */ }
    if (inputEl) inputEl.focus();
  }, true);

  paint();
})();

/* PWA: установка приложения на телефон (V5.3.1) */
(function () {
  'use strict';
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* ignore */ });
    });
  }
  var btns = [document.getElementById('pwa-install'), document.getElementById('pwa-install-hero')].filter(Boolean);
  var hint = document.getElementById('pwa-hint');
  var deferred = null;
  var standalone = false;
  try {
    standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  } catch (e) { /* ignore */ }
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent || '');
  function show() {
    var vis = !standalone && (!!deferred || isIOS);
    btns.forEach(function (b) { b.hidden = !vis; });
    if (hint) hint.hidden = !(isIOS && !standalone);
  }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    show();
  });
  window.addEventListener('appinstalled', function () {
    deferred = null;
    if (hint) hint.hidden = true;
    btns.forEach(function (b) { b.hidden = true; });
  });
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      if (deferred) {
        deferred.prompt();
        deferred.userChoice.then(function () { deferred = null; show(); }).catch(function () {});
      } else if (hint) {
        hint.hidden = false;
        try { hint.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* ignore */ }
      }
    });
  });
  show();
})();
