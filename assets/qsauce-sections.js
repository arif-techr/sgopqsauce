/* Q Sauce sections: hero bottle switcher, low & slow story dial, heat picker, rub finder.
   Works without GSAP (plain CSS transitions); GSAP only adds polish when present.
   Re-initialises when a section is edited in the Shopify theme editor. */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- tabs helper (hero, heat, finder) ---------- */
  function select(list, idx) { list.forEach((el, i) => el.setAttribute('aria-selected', i === idx ? 'true' : 'false')); }
  function keyNav(tabs, onPick) {
    tabs.forEach((tab, i) => tab.addEventListener('keydown', (e) => {
      const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!dir) return;
      e.preventDefault();
      const n = (i + dir + tabs.length) % tabs.length;
      tabs[n].focus(); onPick(n);
    }));
  }

  /* ---------- hero ---------- */
  function initHero(root) {
    if (root.dataset.qsReady) return; root.dataset.qsReady = '1';
    const slides = [...root.querySelectorAll('.qs-hero__slide')];
    const words = [...root.querySelectorAll('.qs-hero__word span')];
    const dots = [...root.querySelectorAll('.qs-hero__dot')];
    const stage = root.querySelector('.qs-hero__stage');
    if (slides.length < 2) return;
    let cur = 0, timer;
    function go(n) {
      if (n === cur) return;
      const prev = slides[cur];
      prev.classList.remove('is-active'); prev.classList.add('is-leaving'); prev.setAttribute('aria-hidden', 'true');
      setTimeout(() => prev.classList.remove('is-leaving'), 800);
      cur = n;
      slides[cur].classList.add('is-active'); slides[cur].setAttribute('aria-hidden', 'false');
      words.forEach((w, i) => w.classList.toggle('is-active', i === cur));
      select(dots, cur);
      stage.style.setProperty('--qs-accent', slides[cur].dataset.accent);
    }
    dots.forEach((d, i) => d.addEventListener('click', () => { go(i); restart(); }));
    keyNav(dots, (n) => { go(n); restart(); });
    const delay = parseInt(root.dataset.autoplay, 10) || 0;
    function restart() { clearInterval(timer); if (delay && !reduce) timer = setInterval(() => go((cur + 1) % slides.length), delay * 1000); }
    root.addEventListener('mouseenter', () => clearInterval(timer));
    root.addEventListener('mouseleave', restart);
    restart();
    // gentle mouse parallax on the bottle
    if (!reduce && window.matchMedia('(pointer:fine)').matches) {
      stage.addEventListener('mousemove', (e) => {
        const r = stage.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        stage.querySelectorAll('.qs-hero__bottle').forEach((b) => { b.style.transform = `translate(${x * 18}px, ${y * 18}px) rotate(${x * 4}deg)`; });
      });
      stage.addEventListener('mouseleave', () => stage.querySelectorAll('.qs-hero__bottle').forEach((b) => { b.style.transform = ''; }));
    }
    if (window.gsap && !reduce) {
      gsap.from(root.querySelectorAll('.qs-hero__title .qs-line, .qs-hero__text, .qs-hero__ctas, .qs-eyebrow'), { y: 60, autoAlpha: 0, duration: 1, stagger: .1, ease: 'power3.out', delay: .1 });
      gsap.from(stage, { scale: .85, autoAlpha: 0, duration: 1.2, ease: 'power3.out', delay: .25 });
    }
  }

  /* ---------- low & slow story ---------- */
  function initStory(root) {
    if (root.dataset.qsReady) return; root.dataset.qsReady = '1';
    const steps = [...root.querySelectorAll('.qs-step')];
    const hoursEl = root.querySelector('[data-qs-hours]');
    const tempEl = root.querySelector('[data-qs-temp]');
    const bar = root.querySelector('.qs-dial__bar');
    const max = Math.max(1, ...steps.map((s) => parseFloat(s.dataset.hours) || 0));
    const state = { h: 0, t: parseFloat(steps[0]?.dataset.temp) || 0 };
    function show(step) {
      steps.forEach((s) => s.classList.toggle('is-active', s === step));
      const h = parseFloat(step.dataset.hours) || 0, t = parseFloat(step.dataset.temp) || 0;
      if (bar) bar.style.strokeDashoffset = String(1 - h / max);
      const paint = () => { hoursEl.textContent = Math.round(state.h); tempEl.textContent = Math.round(state.t); };
      if (window.gsap && !reduce) gsap.to(state, { h, t, duration: 1, ease: 'power2.out', onUpdate: paint });
      else { state.h = h; state.t = t; paint(); }
    }
    if (!('IntersectionObserver' in window)) { steps.forEach((s) => s.classList.add('is-active')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) show(en.target); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach((s) => io.observe(s));
  }

  /* ---------- heat picker ---------- */
  function initHeat(root) {
    if (root.dataset.qsReady) return; root.dataset.qsReady = '1';
    const tabs = [...root.querySelectorAll('.qs-heat__tab')];
    const panels = [...root.querySelectorAll('.qs-heat__panel')];
    const marks = [...root.querySelectorAll('.qs-scale__mark')];
    function pick(i) {
      select(tabs, i);
      marks.forEach((m, j) => m.setAttribute('aria-pressed', j === i ? 'true' : 'false'));
      panels.forEach((p, j) => { p.hidden = j !== i; p.classList.toggle('is-in', j === i && !reduce); });
    }
    // sauces with the same heat level would sit on top of each other: fan them out
    const groups = {};
    marks.forEach((m) => { const k = m.style.getPropertyValue('--pos'); (groups[k] = groups[k] || []).push(m); });
    Object.values(groups).forEach((g) => g.forEach((m, j) => m.style.setProperty('--nudge', ((j - (g.length - 1) / 2) * 5.6) + 'rem')));
    tabs.forEach((t, i) => t.addEventListener('click', () => pick(i)));
    marks.forEach((m) => m.addEventListener('click', () => pick(parseInt(m.dataset.index, 10))));
    keyNav(tabs, pick);
  }

  /* ---------- rub finder ---------- */
  function initFinder(root) {
    if (root.dataset.qsReady) return; root.dataset.qsReady = '1';
    const chips = [...root.querySelectorAll('.qs-finder__chip')];
    const results = [...root.querySelectorAll('.qs-finder__result')];
    function pick(i) {
      select(chips, i);
      results.forEach((r, j) => { r.hidden = j !== i; r.classList.toggle('is-in', j === i && !reduce); });
    }
    chips.forEach((c, i) => c.addEventListener('click', () => pick(i)));
    keyNav(chips, pick);
  }

  /* ---------- wordmark rise ---------- */
  function initWordmark(root) {
    if (root.dataset.qsReady || !window.gsap || !window.ScrollTrigger || reduce) return; root.dataset.qsReady = '1';
    gsap.from(root.querySelectorAll('.qs-wordmark__word span'), { yPercent: 100, stagger: .05, ease: 'power3.out', duration: 1,
      scrollTrigger: { trigger: root, start: 'top 85%' } });
  }

  function initAll(scope) {
    const s = scope || document;
    s.querySelectorAll('[data-qs-hero]').forEach(initHero);
    s.querySelectorAll('[data-qs-story]').forEach(initStory);
    s.querySelectorAll('[data-qs-heat]').forEach(initHeat);
    s.querySelectorAll('[data-qs-finder]').forEach(initFinder);
    s.querySelectorAll('[data-qs-wordmark]').forEach(initWordmark);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initAll());
  else initAll();
  document.addEventListener('shopify:section:load', (e) => { initAll(e.target); if (window.ScrollTrigger) ScrollTrigger.refresh(); });
  // theme editor: selecting a block jumps to it
  document.addEventListener('shopify:block:select', (e) => {
    const el = e.target;
    if (el.matches('.qs-hero__slide')) { const root = el.closest('[data-qs-hero]'); const i = [...root.querySelectorAll('.qs-hero__slide')].indexOf(el); root.querySelectorAll('.qs-hero__dot')[i]?.click(); }
    if (el.matches('.qs-heat__panel')) { const root = el.closest('[data-qs-heat]'); const i = [...root.querySelectorAll('.qs-heat__panel')].indexOf(el); root.querySelectorAll('.qs-heat__tab')[i]?.click(); }
    if (el.matches('.qs-finder__result')) { const root = el.closest('[data-qs-finder]'); const i = [...root.querySelectorAll('.qs-finder__result')].indexOf(el); root.querySelectorAll('.qs-finder__chip')[i]?.click(); }
  });
})();
