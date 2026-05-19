// ============================================================
// Puneet Madhav — Portfolio interactions
// ============================================================

(function () {
  'use strict';

  // ---------- Nav scroll state ----------
  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---------- Mobile burger ----------
  const burger = document.querySelector('.nav__burger');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('.nav__links a').forEach(a =>
      a.addEventListener('click', () => nav.classList.remove('is-open'))
    );
  }

  // ---------- Lens tint toggle ----------
  const lensButtons = document.querySelectorAll('.lens-toggle__btn');
  const setLens = (lens) => {
    document.documentElement.setAttribute('data-lens', lens);
    lensButtons.forEach(b => b.classList.toggle('is-active', b.dataset.lens === lens));
    try { localStorage.setItem('lens', lens); } catch (e) {}
  };
  lensButtons.forEach(b => b.addEventListener('click', () => setLens(b.dataset.lens)));
  try {
    const saved = localStorage.getItem('lens');
    if (saved) setLens(saved);
  } catch (e) {}

  // ---------- Lens filter tiles ----------
  document.querySelectorAll('.lens-tile').forEach(tile => {
    tile.addEventListener('click', () => {
      document.querySelectorAll('.lens-tile').forEach(t => t.classList.remove('is-active'));
      tile.classList.add('is-active');
      const target = document.getElementById('frames');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ---------- Reveal on scroll ----------
  const revealables = document.querySelectorAll(
    '.hero__title, .hero__sub, .hero__cta, .section-head, .frame-card, .lens-tile, .rx__card, .about__grid, .try-banner__inner, .eye-chart'
  );
  revealables.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealables.forEach(el => io.observe(el));
  } else {
    revealables.forEach(el => el.classList.add('is-visible'));
  }

  // ---------- Keyboard shortcuts ----------
  const modal = document.getElementById('kbdModal');
  const closeBtn = modal && modal.querySelector('.kbd-modal__close');
  const openModal = () => modal && modal.removeAttribute('hidden');
  const closeModal = () => modal && modal.setAttribute('hidden', '');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  let gPending = false;
  let gTimer = null;
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea')) return;
    const key = e.key.toLowerCase();

    if (key === '?' || (e.shiftKey && key === '/')) {
      e.preventDefault();
      modal && modal.hasAttribute('hidden') ? openModal() : closeModal();
      return;
    }
    if (key === 'escape') { closeModal(); return; }

    if (['1','2','3','4'].includes(key)) {
      const map = { '1': 'clear', '2': 'sun', '3': 'night', '4': 'read' };
      setLens(map[key]);
      return;
    }

    if (key === 'g') {
      gPending = true;
      clearTimeout(gTimer);
      gTimer = setTimeout(() => { gPending = false; }, 900);
      return;
    }

    if (gPending) {
      const sections = { f: 'frames', l: 'lenses', r: 'prescription', a: 'about', c: 'contact' };
      const id = sections[key];
      if (id) {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      gPending = false;
    }
  });

  // ---------- Footer year + now() date ----------
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  const nowDateEl = document.getElementById('now-date');
  if (nowDateEl) {
    const d = new Date();
    nowDateEl.textContent = d.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  }

  // ---------- Parallax glasses (subtle) ----------
  const glasses = document.querySelector('.hero__glasses');
  if (glasses && window.matchMedia('(min-width: 900px)').matches) {
    let raf = null;
    window.addEventListener('scroll', () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY * 0.12, 80);
        glasses.style.transform = `translateY(${y}px)`;
        raf = null;
      });
    }, { passive: true });
  }

  // ---------- Console signature (delight for the curious) ----------
  if (window.console && console.log) {
    const style1 = 'font-family: Fraunces, serif; font-size: 18px; font-style: italic; color: #0F1B2E;';
    const style2 = 'font-family: monospace; color: #5A6478; font-size: 12px;';
    console.log('%c👓 You opened the console.', style1);
    console.log('%cThat\'s a PM-curiosity move. Email me: pmadhav204@gmail.com', style2);
  }
})();
