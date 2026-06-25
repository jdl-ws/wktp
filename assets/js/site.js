/* ═══════════════════════════════════════════════════════════════
   WOTKNOT — SITE CHROME behaviours (shared sub-page shell)
   9-dot → staggered menu · social FAB · smooth scroll · footer year
   Progressive enhancement: works without GSAP/Lenis and respects
   prefers-reduced-motion.
   ═══════════════════════════════════════════════════════════════ */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ── STAGGERED MENU (opened by the 9-dot icon) ── */
  const dotBtn = document.querySelector('[data-dotmenu]');
  const sm     = document.querySelector('.staggered-menu');
  if (dotBtn && sm) {
    const smPanel = sm.querySelector('.sm-panel');
    const smPre   = Array.from(sm.querySelectorAll('.sm-prelayer'));
    const smItems = Array.from(sm.querySelectorAll('.sm-panel-itemLabel'));
    const smNums  = Array.from(sm.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item'));
    const smTitle = sm.querySelector('.sm-socials-title');
    const smSoc   = Array.from(sm.querySelectorAll('.sm-socials-link'));
    const smLinks = Array.from(sm.querySelectorAll('.sm-panel-item'));
    const GSAP    = !reduce && !!window.gsap;
    let open = false, tl = null;

    if (GSAP) gsap.set([smPanel, ...smPre], { xPercent: 100 });
    else sm.classList.add('sm--css');

    function buildTl() {
      if (!GSAP) return null;
      tl?.kill();
      gsap.set(smItems, { yPercent: 140, rotate: 8 });
      gsap.set(smNums, { '--sm-num-opacity': 0 });
      if (smTitle) gsap.set(smTitle, { opacity: 0 });
      gsap.set(smSoc, { y: 22, opacity: 0 });
      tl = gsap.timeline({ paused: true });
      smPre.forEach((el, i) => tl.fromTo(el, { xPercent: 100 }, { xPercent: 0, duration: 0.5, ease: 'power4.out' }, i * 0.07));
      const at = smPre.length * 0.07;
      tl.fromTo(smPanel, { xPercent: 100 }, { xPercent: 0, duration: 0.62, ease: 'power4.out' }, at);
      tl.to(smItems, { yPercent: 0, rotate: 0, duration: 0.9, ease: 'power4.out', stagger: 0.08 }, at + 0.12);
      tl.to(smNums, { '--sm-num-opacity': 1, duration: 0.5, ease: 'power2.out', stagger: 0.07 }, at + 0.22);
      if (smTitle) tl.to(smTitle, { opacity: 1, duration: 0.4 }, at + 0.28);
      tl.to(smSoc, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.07 }, at + 0.3);
      return tl;
    }
    function setOpen(v) {
      open = v;
      sm.classList.toggle('open', v);
      dotBtn.setAttribute('aria-expanded', String(v));
      dotBtn.setAttribute('aria-label', v ? 'Close menu' : 'Open menu');
      smPanel.setAttribute('aria-hidden', String(!v));
      document.body.style.overflow = v ? 'hidden' : '';
      if (GSAP) { if (v) buildTl().play(0); else gsap.to([smPanel, ...smPre], { xPercent: 100, duration: 0.32, ease: 'power3.in' }); }
    }
    dotBtn.addEventListener('click', () => setOpen(!open));
    smLinks.forEach(a => a.addEventListener('click', () => setOpen(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape' && open) setOpen(false); });
    document.addEventListener('click', e => {
      if (open && !smPanel.contains(e.target) && !dotBtn.contains(e.target)) setOpen(false);
    });
  }

  /* ── SOCIAL FAB ── */
  const fab = document.querySelector('[data-social-fab]');
  const fabBtn = document.querySelector('[data-social-toggle]');
  if (fab && fabBtn) {
    let o = false;
    const set = v => { o = v; fab.classList.toggle('open', v); fabBtn.setAttribute('aria-expanded', String(v)); fabBtn.setAttribute('aria-label', v ? 'Hide socials' : 'Show socials'); };
    fabBtn.addEventListener('click', () => set(!o));
    document.addEventListener('click', e => { if (o && !fab.contains(e.target)) set(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && o) set(false); });
  }

  /* ── SCROLL ──
     Native page scroll, intentionally. No smooth-scroll library: scroll is a
     100×/day action and momentum-easing every wheel tick fights the user.
     In-page anchor jumps still ease via CSS `scroll-behavior:smooth`. */

  /* ── Footer year ── */
  const yr = document.querySelector('[data-year]');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ── Footer subscribe — client-side confirmation (no real signup yet) ── */
  const subForm = document.querySelector('.footer__form');
  if (subForm) {
    subForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = subForm.querySelector('input');
      if (email && !email.checkValidity()) { email.reportValidity(); return; }
      subForm.innerHTML = '<p role="status" style="margin:.5rem 0;font-family:var(--mono);font-size:var(--t-cap);letter-spacing:.04em;color:var(--paper);">Thank you — you’re on the list. Watch for the next dispatch.</p>';
    });
  }
})();
