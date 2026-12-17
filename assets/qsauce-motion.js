/* Q Sauce motion layer: smooth scroll + scroll reveals.
   Usage in any section: data-qs-reveal (fade up), data-qs-split (word-by-word reveal),
   data-qs-parallax="0.2" (depth), data-qs-pin (pin while scrolling). */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function init() {
    if (!window.gsap || reduce) { document.documentElement.classList.add('qs-no-motion'); return; }
    gsap.registerPlugin(ScrollTrigger, SplitText);
    if (window.Lenis && !window.Shopify?.designMode) {
      const lenis = new Lenis({ lerp: 0.1 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      window.qsLenis = lenis;
    }
    document.querySelectorAll('[data-qs-reveal]').forEach((el) => {
      gsap.from(el, { y: 40, autoAlpha: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%' } });
    });
    document.querySelectorAll('[data-qs-split]').forEach((el) => {
      const split = new SplitText(el, { type: 'words' });
      gsap.from(split.words, { autoAlpha: 0.15, stagger: 0.05, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 40%', scrub: true } });
    });
    document.querySelectorAll('[data-qs-parallax]').forEach((el) => {
      const s = parseFloat(el.dataset.qsParallax) || 0.2;
      gsap.to(el, { yPercent: -100 * s, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }
  document.addEventListener('DOMContentLoaded', init);
  document.addEventListener('shopify:section:load', () => window.ScrollTrigger && ScrollTrigger.refresh());
})();
