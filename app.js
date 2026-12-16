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
