(function () {
  var root = document.documentElement;

  function setLang(l) {
    root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
    document.title = l === 'ar' ? 'برايم بت ويب — أحمد نبيل، تصميم ووكومرس' : 'Prime Bit Web — Ahmed Nabil, web design & WooCommerce';
    try { localStorage.setItem('lang', l); } catch (e) {}
    paintMode();
  }
  function paintMode() {
    var t = root.getAttribute('data-theme') === 'navy' ? 'navy' : 'paper';
    var label = document.getElementById('mode-label');
    if (label) label.textContent = root.lang === 'ar'
      ? (t === 'navy' ? 'ورقي' : 'كحلي')
      : (t === 'navy' ? 'Paper' : 'Navy');
    var btn = document.getElementById('mode');
    if (btn) btn.setAttribute('aria-pressed', t === 'navy' ? 'true' : 'false');
    var meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.setAttribute('content', t === 'navy' ? '#010F2A' : '#F1F3F1');
  }
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('theme', t); } catch (e) {}
    paintMode();
  }
  var modeBtn = document.getElementById('mode');
  if (modeBtn) modeBtn.addEventListener('click', function () {
    setTheme(root.getAttribute('data-theme') === 'navy' ? 'paper' : 'navy');
  });
  var langBtn = document.getElementById('lang');
  if (langBtn) langBtn.addEventListener('click', function () { setLang(root.lang === 'ar' ? 'en' : 'ar'); });
  window.addEventListener('hashchange', function () {
    var h = location.hash.replace('#', '');
    if (h === 'ar' || h === 'en') setLang(h);
  });
  paintMode();

  var items = [].slice.call(document.querySelectorAll('.rv'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }


  /* ---------- motion engine ---------- */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rtl = function () { return root.dir === 'ar' ? -1 : 1; };

  /* stagger: sequence reveals inside a section */
  [].slice.call(document.querySelectorAll('.work, .services, .about, .contact, .hero')).forEach(function (sec) {
    [].slice.call(sec.querySelectorAll('.rv')).forEach(function (el, i) {
      el.style.setProperty('--d', Math.min(i, 6));
    });
  });

  if (!reduce) {
    var mq = window.matchMedia('(max-width: 900px)');
    var heroArt = document.querySelector('.hero-art');
    var heroCopy = document.querySelector('.hero-copy');
    var stage = document.querySelector('.showcase');
    var wrap = document.querySelector('.stage-wrap');
    var desk = document.querySelector('.device.desk');
    var phone = document.querySelector('.device.phone');
    var projs = [].slice.call(document.querySelectorAll('.proj-media'));
    var vh = window.innerHeight;
    var cache = [];

    function measure() {
      vh = window.innerHeight;
      cache = projs.map(function (el) { return { el: el, top: 0, h: 0 }; });
      if (stage) { var r = stage.getBoundingClientRect(); stage._top = r.top + window.scrollY; stage._h = r.height; }
    }
    function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

    function frame() {
      var y = window.scrollY, small = mq.matches, sgn = rtl();

      /* hero parallax */
      if (y < vh * 1.2) {
        if (heroArt) {
          var hp = Math.min(1, y / (vh * 0.9));
          heroArt.style.transform = 'translate3d(0,' + (y * 0.10).toFixed(2) + 'px,0) rotateX(' + (hp * 6).toFixed(2) + 'deg) rotateY(' + (hp * 10 * rtl()).toFixed(2) + 'deg)';
        }
        if (heroCopy) heroCopy.style.transform = 'translate3d(0,' + (y * 0.035).toFixed(2) + 'px,0)';
      }

      /* project card tilt */
      var k = small ? 0.45 : 1;
      for (var i = 0; i < projs.length; i++) {
        var el = projs[i], r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        var c = (r.top + r.height / 2 - vh / 2) / vh;      /* -1..1 through viewport */
        var ry = clamp(c * 9 * k, -9, 9) * sgn;
        var rx = clamp(-c * 5 * k, -5, 5);
        el.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateZ(0)';
      }

      /* pinned 3D showcase */
      if (stage && wrap && desk && phone) {
        var p = clamp((y - stage._top) / (stage._h - vh), 0, 1);
        var rotY = (-15 + 30 * p) * (small ? 0.6 : 1) * sgn;
        var rotX = (7 - 10 * p) * (small ? 0.6 : 1);
        wrap.style.transform = 'rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg) translate3d(0,' + ((p - .5) * -18).toFixed(1) + 'px,0)';
        desk.style.transform = 'translate3d(' + (p * -14 * sgn).toFixed(1) + 'px,' + (p * -8).toFixed(1) + 'px,' + (p * 40).toFixed(1) + 'px)';
        phone.style.transform = 'translate3d(' + (p * 26 * sgn).toFixed(1) + 'px,' + (p * 18).toFixed(1) + 'px,' + (60 + p * 40).toFixed(1) + 'px) rotateY(' + (rotY * -0.5).toFixed(2) + 'deg)';
      }
    }

    var queued = false;
    function onScroll2() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { frame(); queued = false; });
    }
    window.addEventListener('scroll', onScroll2, { passive: true });
    window.addEventListener('resize', function () { measure(); frame(); });
    window.addEventListener('load', function () { measure(); frame(); });
    measure(); frame();
  }

  /* ---------- counters ---------- */
  function countUp(el) {
    var raw = el.getAttribute('data-count');
    var digits = (raw.match(/\d+/) || ['0'])[0];
    var target = parseInt(digits, 10);
    var suffix = raw.replace(digits, '');
    var pad = digits.length;
    if (reduce) { el.textContent = raw; return; }
    var t0 = null, dur = 1100;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      var v = Math.round(target * e).toString();
      while (v.length < pad) v = '0' + v;
      el.textContent = v + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = [].slice.call(document.querySelectorAll('[data-count]'));
  if ('IntersectionObserver' in window && counters.length) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty('--sp', (h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0).toFixed(4));
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
