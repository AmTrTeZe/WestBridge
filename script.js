/* ══════════════════════════════════════════
   1. NAV — scroll shrink
══════════════════════════════════════════ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ══════════════════════════════════════════
   2. ACTIVE NAV LINK — IntersectionObserver on sections
══════════════════════════════════════════ */
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[data-section]');

const sectionMap = {};
navAnchors.forEach(a => { sectionMap[a.dataset.section] = a; });

const setActive = (id) => {
  navAnchors.forEach(a => a.classList.remove('active'));
  if (sectionMap[id]) sectionMap[id].classList.add('active');
};

// Use a root margin that fires when section top is near the nav
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setActive(entry.target.id);
    }
  });
}, {
  rootMargin: '-20% 0px -60% 0px',
  threshold: 0
});

sections.forEach(s => navObserver.observe(s));

/* ══════════════════════════════════════════
   3. SCROLL ANIMATIONS
══════════════════════════════════════════ */
const animEls = document.querySelectorAll('[data-anim]');

const animObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      animObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

animEls.forEach(el => animObserver.observe(el));

/* ══════════════════════════════════════════
   4. SECTION LABEL — line grow (::before via class)
══════════════════════════════════════════ */
// Already handled by animObserver adding .is-visible which triggers ::before width transition

/* ══════════════════════════════════════════
   5. ANIMATED DIVIDERS
══════════════════════════════════════════ */
const dividers = document.querySelectorAll('.divider-anim');
const divObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); divObs.unobserve(e.target); }
  });
}, { threshold: 0.5 });
dividers.forEach(d => divObs.observe(d));

/* ══════════════════════════════════════════
   6. ENGAGEMENT items — line appear via .is-visible
══════════════════════════════════════════ */
// engagement-item already has data-anim="fade-up", the ::before
// transition is also conditioned on .is-visible, handled above.