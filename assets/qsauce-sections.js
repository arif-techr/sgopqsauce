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
    const tags = [...root.querySelectorAll('.qs-hero__tag')];
    const dots = [...root.querySelectorAll('.qs-hero__dot')];
    const stage = root.querySelector('.qs-hero__stage');
    let cur = 0, timer;
    function go(n) {
      n = (n + slides.length) % slides.length;
      if (n === cur) return;
      const prev = slides[cur];
      prev.classList.remove('is-active'); prev.classList.add('is-leaving'); prev.setAttribute('aria-hidden', 'true');
      setTimeout(() => prev.classList.remove('is-leaving'), 900);
      cur = n;
      slides[cur].classList.add('is-active'); slides[cur].setAttribute('aria-hidden', 'false');
      tags.forEach((t, i) => t.classList.toggle('is-active', i === cur));
      select(dots, cur);
      root.style.setProperty('--qs-accent', slides[cur].dataset.accent);
    }
    root.qsGo = go;
    const delay = parseInt(root.dataset.autoplay, 10) || 0;
    function restart() { clearInterval(timer); if (delay && !reduce && slides.length > 1) timer = setInterval(() => go(cur + 1), delay * 1000); }
    dots.forEach((d, i) => d.addEventListener('click', () => { go(i); restart(); }));
    keyNav(dots, (n) => { go(n); restart(); });
    root.querySelector('[data-qs-prev]')?.addEventListener('click', () => { go(cur - 1); restart(); });
    root.querySelector('[data-qs-next]')?.addEventListener('click', () => { go(cur + 1); restart(); });
    root.addEventListener('mouseenter', () => clearInterval(timer));
    root.addEventListener('mouseleave', restart);
    root.addEventListener('focusin', () => clearInterval(timer));
    restart();
    // bottle and floating shapes drift with the mouse
    if (!reduce && window.matchMedia('(pointer:fine)').matches) {
      const floaties = [...root.querySelectorAll('.qs-floaty')];
      root.addEventListener('mousemove', (e) => {
        const r = root.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        stage.querySelectorAll('.qs-hero__bottle').forEach((b) => { b.style.transform = `translate(${x * 26}px, ${y * 18}px) rotate(${x * 5}deg)`; });
        floaties.forEach((f, i) => { const d = 14 + (i % 3) * 14; f.style.transform = `translate(${-x * d}px, ${-y * d}px)`; });
      });
    }
    if (window.gsap && !reduce) {
      const wait = document.querySelector('.qs-preloader') ? 1.5 : .1;
      gsap.from(root.querySelectorAll('.qs-hero__l'), { xPercent: -30, autoAlpha: 0, duration: 1.1, stagger: .12, ease: 'power3.out', delay: wait });
      gsap.from(root.querySelectorAll('.qs-hero__r'), { xPercent: 30, autoAlpha: 0, duration: 1.1, stagger: .12, ease: 'power3.out', delay: wait });
      gsap.from(stage, { yPercent: 30, scale: .7, autoAlpha: 0, duration: 1.3, ease: 'power3.out', delay: wait + .15 });
      gsap.from(root.querySelectorAll('.qs-hero__eyebrow, .qs-hero__bar > *, .qs-hero__arrow, .qs-floaty'), { autoAlpha: 0, y: 30, duration: .8, stagger: .05, ease: 'power2.out', delay: wait + .5 });
    }
  }

  /* ---------- header overlay menu ---------- */
  function initHeader(root) {
    if (root.dataset.qsReady) return; root.dataset.qsReady = '1';
    const btn = root.querySelector('.qs-header__toggle');
    const label = root.querySelector('.qs-header__toggle-label');
    const menu = document.getElementById(btn.getAttribute('aria-controls'));
    if (!menu) return;
    function set(open) {
      document.documentElement.classList.toggle('qs-menu-open', open);
      btn.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-hidden', String(!open));
      label.textContent = open ? label.dataset.close : label.dataset.open;
      if (window.qsLenis) open ? window.qsLenis.stop() : window.qsLenis.start();
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) menu.querySelector('a')?.focus({ preventScroll: true }); else btn.focus({ preventScroll: true });
    }
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') set(false); });
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  }

  /* ---------- falling tags ---------- */
  function initTags(root) {
    if (root.dataset.qsReady || !window.gsap || !window.ScrollTrigger || reduce) return; root.dataset.qsReady = '1';
    const tags = root.querySelectorAll('.qs-tag');
    tags.forEach((tag, i) => {
      gsap.from(tag, { y: -innerHeight * .9, rotation: (i % 2 ? 1 : -1) * (25 + i * 8), autoAlpha: 0, ease: 'bounce.out', duration: 1.1, delay: (tags.length - 1 - i) * .16,
        scrollTrigger: { trigger: root.querySelector('.qs-tags__stack'), start: 'top 70%', toggleActions: 'play none none none' } });
    });
  }

  /* ---------- count-up numbers ---------- */
  function initStats(root) {
    if (root.dataset.qsReady) return; root.dataset.qsReady = '1';
    const nums = [...root.querySelectorAll('[data-qs-count]')];
    if (reduce || !('IntersectionObserver' in window)) return;
    nums.forEach((el) => { el.textContent = '0'; });
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((en) => en.isIntersecting)) return;
      io.disconnect();
      nums.forEach((el) => {
        const end = parseFloat(el.dataset.qsCount) || 0, t0 = performance.now(), dur = 1400;
        (function tick(now) { const p = Math.min(1, (now - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); })(t0);
      });
    }, { threshold: .4 });
    io.observe(root);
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
    s.querySelectorAll('[data-qs-header]').forEach(initHeader);
    s.querySelectorAll('[data-qs-tags]').forEach(initTags);
    s.querySelectorAll('[data-qs-stats]').forEach(initStats);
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
    if (el.matches('.qs-hero__slide')) { const root = el.closest('[data-qs-hero]'); root.qsGo?.([...root.querySelectorAll('.qs-hero__slide')].indexOf(el)); }
    if (el.matches('.qs-heat__panel')) { const root = el.closest('[data-qs-heat]'); const i = [...root.querySelectorAll('.qs-heat__panel')].indexOf(el); root.querySelectorAll('.qs-heat__tab')[i]?.click(); }
    if (el.matches('.qs-finder__result')) { const root = el.closest('[data-qs-finder]'); const i = [...root.querySelectorAll('.qs-finder__result')].indexOf(el); root.querySelectorAll('.qs-finder__chip')[i]?.click(); }
  });
})();
