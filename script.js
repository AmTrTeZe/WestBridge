/* =====================================================
   WESTBRIDGE PUBLIC AFFAIRS — script.js
   ===================================================== */

(function () {
  'use strict';

  /* ---------------------------------------------------
     1. NAV — shrink on scroll
  --------------------------------------------------- */
  var nav = document.getElementById('nav');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });

  /* ---------------------------------------------------
     2. ACTIVE NAV LINK — highlight current section
  --------------------------------------------------- */
  var sections   = document.querySelectorAll('section[id]');
  var navLinks   = document.querySelectorAll('.nav-links a[data-section]');
  var sectionMap = {};

  navLinks.forEach(function (a) {
    sectionMap[a.dataset.section] = a;
  });

  function setActive(id) {
    navLinks.forEach(function (a) { a.classList.remove('active'); });
    if (sectionMap[id]) { sectionMap[id].classList.add('active'); }
  }

  /* Fire when ≥20% of section is visible — wide rootMargin catches it early */
  var navObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        setActive(entry.target.id);
      }
    });
  }, {
    rootMargin: '-15% 0px -60% 0px',
    threshold: 0
  });

  sections.forEach(function (s) { navObserver.observe(s); });

  /* ---------------------------------------------------
     3. SCROLL-REVEAL — generic animated elements
  --------------------------------------------------- */
  var animEls = document.querySelectorAll(
    '.a-fade-up, .a-fade-left, .a-clip, .a-scale, .section-label, .hr-anim, .engagement-item'
  );

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -50px 0px'
  });

  animEls.forEach(function (el) { revealObserver.observe(el); });

})();
