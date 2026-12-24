/* Danantara homepage clone — behaviors rebuilt from the source page's scripts. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var hasGsap = window.gsap && window.ScrollTrigger;
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);
  var pop = $('#pop'), popReturn = null;
  var ov = $('#bookOv'), bookEl = $('#book'), trig = $('#bookTrigger'), bookTimers = [];

  /* ---------------- Header ---------------- */
  var nav = $('#nav');
  var openMenu = null;
  var lastY = scrollY;
  function updateNav() {
    var y = scrollY;
    var menuOpen = !!openMenu || $('#srch').classList.contains('on');
    if (!menuOpen) {
      if (y > 120 && y > lastY + 2) nav.classList.add('hide');
      else if (y < lastY - 2 || y <= 120) nav.classList.remove('hide');
    }
    nav.classList.toggle('solid', y > 10 && !nav.classList.contains('hide') && y > 0);
    lastY = y;
  }
  addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  function closeMenus() {
    $$('.nl[data-menu]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    $$('[data-mega]').forEach(function (m) { m.classList.remove('on'); });
    openMenu = null;
    nav.classList.toggle('open', $('#srch').classList.contains('on'));
  }
  $$('.nl[data-menu]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var k = btn.dataset.menu;
      var wasOpen = openMenu === k;
      closeMenus();
      closeSearch();
      if (wasOpen) return;
      openMenu = k;
      btn.setAttribute('aria-expanded', 'true');
      var panel = k === 'lang' ? $('#langMenu') : $('#mega-' + k);
      panel.classList.add('on');
      nav.classList.add('open');
      // reset sub panels
      $$('.mega-sub, .mega-main button', panel).forEach(function (s) { s.classList.remove('on'); });
    });
  });
  $$('.mega-main button[data-sub]').forEach(function (b) {
    var show = function () {
      var mega = b.closest('.mega');
      $$('.mega-main button', mega).forEach(function (x) { x.classList.toggle('on', x === b); });
      $$('.mega-sub', mega).forEach(function (s) { s.classList.toggle('on', s.dataset.subpanel === b.dataset.sub); });
    };
    b.addEventListener('click', show);
    b.addEventListener('mouseenter', show);
  });
  $$('.mega-main a').forEach(function (a) {
    a.addEventListener('mouseenter', function () {
      var mega = a.closest('.mega');
      $$('.mega-main button', mega).forEach(function (x) { x.classList.remove('on'); });
      $$('.mega-sub', mega).forEach(function (s) { s.classList.remove('on'); });
    });
  });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) { closeMenus(); closeSearch(); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenus(); closeSearch(); closeMobile(); closePopup(); closeBook(); } });

  // search
  var srch = $('#srch'), sBtn = $('#searchBtn'), sInput = $('#srch input[name=q]');
  function closeSearch() { srch.classList.remove('on'); sBtn.setAttribute('aria-expanded', 'false'); if (!openMenu) nav.classList.remove('open'); }
  sBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    var on = !srch.classList.contains('on');
    closeMenus();
    srch.classList.toggle('on', on);
    sBtn.setAttribute('aria-expanded', String(on));
    nav.classList.toggle('open', on);
    if (on) setTimeout(function () { sInput.focus(); }, 50);
  });
  $('#srchClr').addEventListener('click', function () { sInput.value = ''; sInput.focus(); });
  srch.addEventListener('submit', function (e) { if (!sInput.value.trim()) e.preventDefault(); });

  // mobile menu
  var mm = $('#mm');
  function closeMobile() { mm.classList.remove('on'); mm.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); }
  $('#burger').addEventListener('click', function () { mm.classList.add('on'); mm.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock'); });
  $('#mmClose').addEventListener('click', closeMobile);

  /* ---------------- Reveal helpers ---------------- */
  var rv = $$('.home .rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  // hero video
  var vid = $('.hero video');
  if (vid) {
    var c = navigator.connection || {};
    if (reduce || c.saveData || /2g/.test(c.effectiveType || '')) vid.removeAttribute('autoplay');
    else { var p = vid.play(); if (p) p.catch(function () {}); }
  }

  if (!hasGsap || reduce) {
    document.documentElement.classList.remove('hv2-intro');
    setupNonMotion();
    return;
  }

  /* ---------------- Hero ---------------- */
  (function () {
    var hero = $('.hero'), ph = $('.hero .ph');
    document.documentElement.classList.remove('hv2-intro');
    gsap.set(ph, { scale: 1.22 });
    gsap.timeline({ delay: 0.1 })
      .to(ph, { scale: 1.06, duration: 2.8, ease: 'power3.out' }, 0)
      .from('#heroH', { autoAlpha: 0, y: 28, duration: 1.2, ease: 'power3.out' }, 0.45)
      .from('.hero .cta', { autoAlpha: 0, y: 14, duration: 0.9, ease: 'power3.out' }, 1.1);
    gsap.fromTo(ph, { xPercent: -1.6 }, { xPercent: 1.6, duration: 18, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    gsap.to(ph, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero .copy', { yPercent: -18, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: '70% top', scrub: true } });
  })();

  /* ---------------- Split headings ---------------- */
  $$('.home .split').forEach(function (el) {
    gsap.from(el, { autoAlpha: 0, y: 28, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%' } });
  });

  /* ---------------- Facts ---------------- */
  (function () {
    var sec = $('.facts'), st = $('#factsSt');
    if (!sec) return;
    var words = $$('.w > span, .w > b > span', st);
    words.forEach(function (w) { w.closest('.w').style.overflow = 'visible'; });
    var mm = gsap.matchMedia();
    mm.add('(min-width:900px)', function () {
      gsap.fromTo(words, { opacity: 0.24 }, { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: sec, start: 'top 40%', end: 'bottom bottom', scrub: 0.5 } });
    });
    mm.add('(max-width:899px)', function () {
      gsap.fromTo(words, { opacity: 0.24 }, { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: st, start: 'top 85%', end: 'bottom 45%', scrub: 0.5 } });
    });
    $$('.m', sec).forEach(function (m) {
      var n = $('.n', m), ln = $('.ln', m), k = $('.k', m), d = $('.d', m);
      var text = n.textContent;
      var mt = /\d+(?:[.,]\d+)*/.exec(text);
      var count = (!mt || /[.,]/.test(mt[0])) ? null : Number(mt[0]);
      var pre = mt ? text.slice(0, mt.index) : text, suf = mt ? text.slice(mt.index + mt[0].length) : '';
      gsap.set(ln, { scaleX: 0 });
      gsap.set([k, d], { autoAlpha: 0, y: 16 });
      gsap.set(n, { autoAlpha: 0, yPercent: 35 });
      if (count !== null) n.textContent = pre + '0' + suf;
      gsap.timeline({ scrollTrigger: { trigger: m, start: 'top 84%' } })
        .to(ln, { scaleX: 1, duration: 1.2, ease: 'power3.inOut' }, 0)
        .to(k, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.05)
        .to(n, { autoAlpha: 1, yPercent: 0, duration: 0.9, ease: 'power3.out' }, 0.15)
        .to(d, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.35)
        .add(function () {
          if (count === null) return;
          var o = { v: 0 };
          gsap.to(o, { v: count, duration: 1.6, ease: 'power2.out', onUpdate: function () { n.textContent = pre + Math.round(o.v) + suf; }, onComplete: function () { n.textContent = text; } });
        }, 0);
    });
  })();

  /* ---------------- SOE five phases (pinned) ---------------- */
  (function () {
    var xg = $('.xg');
    if (!xg) return;
    var tops = $$('.xg-top .xg-s', xg), bots = $$('.xg-bot .xg-s', xg), bgs = $$('.xg-bg', xg), imgs = $$('.xg-bg img', xg), mks = $$('.xg-mk li', xg);
    var ln = $('.xg-ln', xg), mk = $('.xg-mk', xg), lf = $('.xg-lf', xg), n = tops.length, cur = -1;
    function fill(i) {
      var a = ln.getBoundingClientRect(), b = mk.getBoundingClientRect();
      var p = Math.max(0, Math.min(1, (b.left - a.left + (n > 1 ? b.width * i / (n - 1) : 0)) / (a.width || 1)));
      lf.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    }
    function set(i) {
      if (i === cur) return;
      cur = i;
      [tops, bots, bgs].forEach(function (list) {
        list.forEach(function (el, j) {
          el.classList.toggle('on', j === i); el.classList.toggle('past', j < i);
          if (el.classList.contains('xg-s')) el.setAttribute('aria-hidden', j === i ? 'false' : 'true');
        });
      });
      mks.forEach(function (el, j) { el.classList.toggle('on', j === i); el.classList.toggle('done', j < i); });
      fill(i);
      if (imgs[i + 1]) imgs[i + 1].loading = 'eager';
    }
    set(0);
    ScrollTrigger.create({
      trigger: xg, start: 'top top', end: '+=' + (60 * n) + '%', pin: true, refreshPriority: 1,
      onUpdate: function (s) { set(Math.min(n - 1, Math.floor(s.progress * n))); },
      onRefresh: function () { fill(Math.max(0, cur)); }
    });
  })();

  /* ---------------- Framework rows + line illustrations ---------------- */
  (function () {
    var rows = $('#frows');
    if (rows) {
      $$('.fr', rows).forEach(function (r, i) {
        r.addEventListener('mouseenter', function () {
          rows.classList.add('hov');
          $$('.fr', rows).forEach(function (x, j) { x.classList.toggle('on', j === i); });
        });
      });
      rows.addEventListener('mouseleave', function () {
        rows.classList.remove('hov');
        $$('.fr', rows).forEach(function (x) { x.classList.remove('on'); });
      });
    }
    $$('.home .il').forEach(function (svg) {
      var q = function (s) { return $$(s, svg); };
      q('.d,.acc').forEach(function (el) {
        var len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 0;
        el.style.strokeDasharray = len + ' ' + len;
        el.style.strokeDashoffset = len;
      });
      var tl = gsap.timeline({ paused: true });
      tl.to(q('.d'), { strokeDashoffset: 0, duration: 1.1, stagger: { each: 0.035 }, ease: 'power2.inOut' }, 0);
      var k = svg.dataset.k, at = tl.duration() * 0.72;
      tl.to(q('.acc'), { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out' }, at);
      if (k === 'growth') tl.from(svg.querySelector('.blk'), { y: -18, duration: 0.9, ease: 'power3.out' }, at);
      if (k === 'capacity') tl.from(q('.nest').reverse(), { scale: 0.6, transformOrigin: '0% 100%', duration: 1, stagger: 0.12, ease: 'power3.out' }, 0);
      if (k === 'risk') tl.fromTo(svg.querySelector('.mv'), { x: 0, y: 0 }, { x: -88, y: 62, duration: 1.2, ease: 'power3.inOut' }, at + 0.5);
      if (k === 'human') tl.from(q('.flat'), { y: -14, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' }, at - 0.3);
      var played = false;
      ScrollTrigger.create({ trigger: svg, start: 'top 88%', onEnter: function () { if (!played) { played = true; tl.play(0); } } });
      var row = svg.closest('.fr');
      if (row && matchMedia('(hover:hover)').matches) row.addEventListener('mouseenter', function () { if (tl.progress() === 1) tl.play(0); });
    });
  })();

  /* ---------------- Parallax images ---------------- */
  function parallax(sel, amt) {
    $$(sel).forEach(function (img) {
      gsap.fromTo(img, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }
  parallax('.home .ptim img', 6);
  parallax('.home .nc .ph img', 5);

  /* ---------------- Governance window (pinned) ---------------- */
  (function () {
    if (!$('#gwin')) return;
    var mm = gsap.matchMedia();
    var build = function (from) {
      gsap.timeline({ scrollTrigger: { trigger: '#gwin', pin: true, start: 'top top', end: '+=110%', scrub: 0.6 } })
        .fromTo('#gwin .ph', { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' }, 0)
        .fromTo('#gwin .ph img', { scale: 1.3 }, { scale: 1, ease: 'none' }, 0)
        .fromTo('#gwin .shade', { opacity: 0.15 }, { opacity: 0.5, ease: 'none' }, 0);
    };
    mm.add('(min-width:900px)', function () { build('inset(22% 30% 22% 30%)'); });
    mm.add('(max-width:899px)', function () { build('inset(28% 10% 28% 10%)'); });
    gsap.set('#pill .ln', { scaleX: 0 });
    gsap.set('#pill h3', { autoAlpha: 0, y: 18 });
    var done = false;
    ScrollTrigger.create({
      trigger: '#pill', start: 'top 85%', onEnter: function () {
        if (done) return; done = true;
        gsap.to('#pill .ln', { scaleX: 1, duration: 1.2, stagger: 0.15, ease: 'power3.inOut' });
        gsap.to('#pill h3', { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.15, delay: 0.25, ease: 'power3.out' });
      }
    });
  })();

  setupNonMotion();
  addEventListener('load', function () { ScrollTrigger.refresh(); });

  /* ---------------- Parts that work with or without motion ---------------- */
  function setupNonMotion() {
    // Portfolio: active project follows scroll; nav links scroll to project
    var pf = $('#portfolio');
    if (pf) {
      var arts = $$('.ptp', pf), links = $$('.ptn', pf);
      var setOn = function (i) { links.forEach(function (l, j) { l.classList.toggle('on', j === i); }); };
      if ('IntersectionObserver' in window) {
        var po = new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting) setOn(arts.indexOf(e.target)); });
        }, { rootMargin: '-45% 0px -45% 0px' });
        arts.forEach(function (a) { po.observe(a); });
      }
      links.forEach(function (l, i) {
        l.addEventListener('click', function (e) {
          e.preventDefault();
          var t = arts[i];
          scrollTo({ top: t.getBoundingClientRect().top + scrollY - 104, behavior: reduce ? 'auto' : 'smooth' });
        });
      });
    }
    setupPopup();
    setupBook();
  }

  /* ---------------- Annual report popup ---------------- */
  
  function openPopup() {
    try { sessionStorage.setItem('home-popup-seen', '1'); } catch (e) {}
    popReturn = document.activeElement;
    pop.classList.add('pop-on');
    document.body.classList.add('lock');
    setTimeout(function () { var c = $('.pop-card', pop); if (c) c.focus({ preventScroll: true }); }, 60);
  }
  function closePopup() {
    if (!pop || !pop.classList.contains('pop-on')) return;
    pop.classList.remove('pop-on');
    document.body.classList.remove('lock');
    if (popReturn && popReturn.focus) popReturn.focus({ preventScroll: true });
  }
  function setupPopup() {
    if (!pop || setupPopup.done) return;
    setupPopup.done = true;
    $$('[data-close]', pop).forEach(function (b) { b.addEventListener('click', closePopup); });
    var seen = false;
    try { seen = sessionStorage.getItem('home-popup-seen') === '1'; } catch (e) {}
    if (seen && !/[?&]popup\b/.test(location.search)) return;
    var go = function () {
      var im = new Image(); im.src = 'assets/img/annual-report-2025-front.webp';
      var dec = im.decode ? im.decode().catch(function () {}) : Promise.resolve();
      setTimeout(function () { Promise.race([dec, new Promise(function (r) { setTimeout(r, 3000); })]).then(openPopup); }, 1800);
    };
    if (document.readyState === 'complete') go(); else addEventListener('load', go);
  }

  /* ---------------- Annual report book ---------------- */
  
  function clearT() { bookTimers.forEach(clearTimeout); bookTimers = []; }
  function placeFromTrigger() {
    var r = (trig.querySelector('img') || trig).getBoundingClientRect();
    var bw = bookEl.offsetWidth, bh = bookEl.offsetHeight;
    var s = Math.min(r.width / bw, r.height / bh) * 0.86;
    bookEl.style.setProperty('--fx', (r.left + r.width / 2 - innerWidth / 2) + 'px');
    bookEl.style.setProperty('--fy', (r.top + r.height / 2 - innerHeight / 2) + 'px');
    bookEl.style.setProperty('--fs', s.toFixed(3));
  }
  function openBook() {
    clearT();
    ov.hidden = false;
    document.body.classList.add('lock');
    placeFromTrigger();
    bookEl.style.transition = 'none';
    void bookEl.offsetWidth;
    bookEl.style.transition = '';
    trig.classList.add('rb-away');
    requestAnimationFrame(function () {
      ov.classList.add('rb-on');
      bookTimers.push(setTimeout(function () { ov.classList.add('rb-open'); }, reduce ? 0 : 900));
      bookTimers.push(setTimeout(function () { ov.classList.add('rb-read'); }, reduce ? 0 : 1700));
    });
    setTimeout(function () { $('#bookClose').focus({ preventScroll: true }); }, 100);
  }
  function closeBook() {
    if (!ov || ov.hidden) return;
    clearT();
    ov.classList.remove('rb-read');
    ov.classList.remove('rb-open');
    placeFromTrigger();
    bookTimers.push(setTimeout(function () { ov.classList.remove('rb-on'); }, reduce ? 0 : 900));
    bookTimers.push(setTimeout(function () {
      ov.hidden = true; trig.classList.remove('rb-away'); document.body.classList.remove('lock'); trig.focus({ preventScroll: true });
    }, reduce ? 0 : 1750));
  }
  function setupBook() {
    if (!ov || setupBook.done) return;
    setupBook.done = true;
    trig.addEventListener('click', openBook);
    $('#bookClose').addEventListener('click', closeBook);
    $('.rb-bg', ov).addEventListener('click', closeBook);
  }
})();
