/* MA HAIR STUDIO — shared site behavior */
(function () {
  'use strict';

  /* ---- Header scroll state ---- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 24) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile nav ---- */
  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.mobile-nav');
  function toggleNav(force) {
    if (!burger || !drawer) return;
    var open = force !== undefined ? force : !drawer.classList.contains('open');
    drawer.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (burger) burger.addEventListener('click', function () { toggleNav(); });
  if (drawer) drawer.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { toggleNav(false); });
  });

  /* ---- Scroll reveal (robust: never leaves content permanently hidden) ---- */
  var reveals = [].slice.call(document.querySelectorAll('[data-reveal]'));
  function doReveal(el) {
    if (el.classList.contains('is-visible')) return;
    var d = el.getAttribute('data-reveal-delay');
    if (d) el.style.setProperty('--d', d);
    el.classList.add('is-visible');
  }
  function revealInView() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    for (var i = reveals.length - 1; i >= 0; i--) {
      var el = reveals[i];
      if (el.classList.contains('is-visible')) { reveals.splice(i, 1); continue; }
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) { doReveal(el); reveals.splice(i, 1); }
    }
  }
  // 1) reveal anything already in/above the viewport, synchronously
  revealInView();
  // 2) observe the rest for scroll-in
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { doReveal(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }
  // 3) belt-and-braces: scroll/resize + a final timeout that guarantees visibility
  window.addEventListener('scroll', revealInView, { passive: true });
  window.addEventListener('resize', revealInView);
  window.addEventListener('load', revealInView);
  setTimeout(function () {
    document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach(doReveal);
  }, 1800);

  /* ---- Count-up stats ---- */
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, target = parseFloat(el.getAttribute('data-count'));
        var suffix = el.getAttribute('data-suffix') || '';
        var dur = 1500, start = performance.now();
        function tick(now) {
          var p = Math.min((now - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          var val = target * eased;
          el.textContent = (target % 1 === 0 ? Math.round(val) : val.toFixed(1)) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  }
})();
