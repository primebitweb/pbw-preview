(function () {
  var root = document.documentElement;

  // language
  var btn = document.getElementById('lang');
  function setLang(l) {
    root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
    document.title = l === 'ar' ? 'برايم بت ويب — أحمد نبيل، تصميم ووكومرس' : 'Prime Bit Web — Ahmed Nabil, web design & WooCommerce';
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  if (btn) btn.addEventListener('click', function () { setLang(root.lang === 'ar' ? 'en' : 'ar'); });
  window.addEventListener('hashchange', function () {
    var h = location.hash.replace('#', '');
    if (h === 'ar' || h === 'en') setLang(h);
  });

  // reveal
  var items = [].slice.call(document.querySelectorAll('.rv'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // spine progress + header state
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      root.style.setProperty('--sp', p.toFixed(4));
      var top = document.querySelector('.top');
      if (top) top.classList.toggle('scrolled', window.scrollY > 40);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // hero art: gentle scroll drift
  var art = document.querySelector('.big-loop');
  if (art) {
    window.addEventListener('scroll', function () {
      var y = Math.min(window.scrollY, 700);
      art.style.transform = 'translateY(' + (-y * 0.06).toFixed(1) + 'px)';
    }, { passive: true });
  }
})();
