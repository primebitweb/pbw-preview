/* Prime Bit Web — scroll engine */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var DATA = [
    { n: 'EdfaPay', t: { en: 'Fintech · Payments', ar: 'مدفوعات إلكترونية' },
      d: { en: 'Design work across the site, and the contact form wired into the client’s ERPNext system.', ar: 'تعديلات تصميم على الموقع، وربط فورم التواصل بنظام ERPNext عند العميل.' } },
    { n: 'Rozitana', t: { en: 'Marketplace · Flowers & gifts', ar: 'سوق · ورد وهدايا' },
      d: { en: 'Multi-vendor WooCommerce marketplace on Dokan, a connected mobile app and several payment gateways.', ar: 'سوق متعدد البائعين على ووكومرس وDokan، مربوط بتطبيق جوال وعدة بوابات دفع.' } },
    { n: 'HBR Clinic', t: { en: 'Clinic · Riyadh', ar: 'عيادة · الرياض' },
      d: { en: 'Full redesign of the clinic site and the online appointment booking system.', ar: 'إعادة تصميم كاملة لموقع العيادة مع نظام حجز إلكتروني.' } },
    { n: 'Younes Stone', t: { en: 'Marble & granite', ar: 'رخام وجرانيت' },
      d: { en: 'Built from zero: the WordPress install on the hosting, then the whole Arabic site.', ar: 'من الصفر: تثبيت ووردبريس على الاستضافة ثم الموقع العربي كامل.' } },
    { n: 'Nehal Habib', t: { en: 'Law office · Makkah', ar: 'مكتب محاماة · مكة' },
      d: { en: 'The whole site designed and built from scratch in Elementor.', ar: 'تصميم وبناء الموقع كامل من الصفر على إليمنتور.' } },
    { n: 'Kristy Mall', t: { en: 'Store · 624 products', ar: 'متجر · ٦٢٤ منتجًا' },
      d: { en: 'Store built and configured on the Komrz platform, priced in SAR for the Saudi market.', ar: 'متجر مبني ومُهيّأ على منصة Komrz، بأسعار بالريال للسوق السعودي.' } },
    { n: 'Abu Soliman', t: { en: 'Store · Appliances', ar: 'متجر · أجهزة منزلية' },
      d: { en: 'A complete online store with 249 products, each on its own clean page.', ar: 'متجر إلكتروني متكامل بـ٢٤٩ منتجًا، لكل منها صفحتها النظيفة.' } },
    { n: 'Afaaq Store', t: { en: 'Store · KSA', ar: 'متجر · السعودية' },
      d: { en: 'Mobile-first WooCommerce catalogue of commercial kitchen equipment.', ar: 'كتالوج ووكومرس بتصميم يبدأ من الجوال لمعدات مطابخ تجارية.' } },
    { n: 'Wasltec', t: { en: 'Corporate · Bilingual', ar: 'موقع شركة · ثنائي اللغة' },
      d: { en: 'Bilingual Arabic and English corporate site for the Saudi market.', ar: 'موقع شركة بالعربية والإنجليزية للسوق السعودي.' } }
  ];

  var langBtn = document.getElementById('lang');
  langBtn.addEventListener('click', function () {
    var next = root.lang === 'ar' ? 'en' : 'ar';
    root.lang = next;
    root.dir = next === 'ar' ? 'rtl' : 'ltr';
    document.title = next === 'ar'
      ? 'برايم بت ويب | أحمد نبيل — ووردبريس ووكومرس'
      : 'Prime Bit Web | Ahmed Nabil — WordPress & WooCommerce';
    try { localStorage.setItem('lang', next); } catch (e) {}
    lastIdx = -1;
    update();
  });

  var rvs = [].slice.call(document.querySelectorAll('.sec-h, .s-item, .bio, .nums, .stack, .work-foot, .work-info, .contact h2, .contact .cta, .contact .small, .big-loop, .work-head'));
  rvs.forEach(function (el) { el.classList.add('rv'); });

  var work = document.getElementById('work');
  var ring = document.getElementById('ring');
  var cards = [].slice.call(document.querySelectorAll('.card'));
  var hudCur = document.querySelector('.hud-cur');
  var infoName = document.querySelector('.info-name');
  var infoTag = document.querySelector('.info-tag');
  var infoDesc = document.querySelector('.info-desc');
  var lastIdx = -1;
  var hero = document.getElementById('hero');

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  function paintInfo(i) {
    var d = DATA[i];
    infoName.textContent = d.n;
    infoTag.textContent = d.t[root.lang] || d.t.en;
    infoDesc.textContent = d.d[root.lang] || d.d.en;
    hudCur.textContent = ('0' + (i + 1)).slice(-2);
    cards.forEach(function (c, k) { c.style.setProperty('--on', k === i ? '1' : '0'); c.style.setProperty('--s', k === i ? '1.06' : '1'); });
  }

  function update() {
    var vh = window.innerHeight;
    var y = window.scrollY || window.pageYOffset;
    var docH = document.documentElement.scrollHeight - vh;
    root.style.setProperty('--sp', (docH > 0 ? clamp(y / docH, 0, 1) : 0).toFixed(4));

    var hh = hero.offsetHeight || vh;
    root.style.setProperty('--hp', clamp(y / hh, 0, 1).toFixed(4));

    if (work && ring) {
      var top = work.offsetTop;
      var span = Math.max(1, work.offsetHeight - vh);
      var p = clamp((y - top) / span, 0, 1);
      ring.style.setProperty('--ring', p.toFixed(4));
      var idx = Math.round(p * cards.length) % cards.length;
      if (idx !== lastIdx) { lastIdx = idx; paintInfo(idx); }
    }

    for (var i = 0; i < rvs.length; i++) {
      var el = rvs[i];
      var r = el.getBoundingClientRect();
      var start = vh * 0.96, end = vh * 0.58;
      var e = clamp((start - r.top) / (start - end), 0, 1);
      el.style.setProperty('--e', e.toFixed(3));
    }
  }

  var cvs = document.getElementById('field');
  if (cvs && !reduce) {
    var ctx = cvs.getContext('2d');
    var pts = [], W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function size() {
      W = cvs.clientWidth; H = cvs.clientHeight;
      cvs.width = W * dpr; cvs.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(clamp(W * H / 15000, 40, 160));
      pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, z: 0.25 + Math.random() * 0.9, s: Math.random() * 1.6 + 0.4 });
    }
    size();
    window.addEventListener('resize', size);
    var mx = 0;
    window.addEventListener('pointermove', function (e) { mx = (e.clientX / W - 0.5); }, { passive: true });
    var last = window.scrollY, vel = 0;
    (function draw() {
      var sy = window.scrollY;
      vel = vel * 0.9 + (sy - last) * 0.1; last = sy;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.y -= (0.16 + p.z * 0.5) + vel * 0.02 * p.z;
        p.x += mx * 0.3 * p.z;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        if (p.y > H + 10) p.y = -10;
        ctx.fillStyle = p.z > 0.75 ? 'rgba(58,215,175,' + (0.5 * p.z) + ')' : 'rgba(28,86,246,' + (0.6 * p.z) + ')';
        ctx.fillRect(p.x, p.y, p.s, p.s);
      }
      requestAnimationFrame(draw);
    })();
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { update(); ticking = false; }); }
  }, { passive: true });
  window.addEventListener('resize', update);
  paintInfo(0);
  update();
})();
