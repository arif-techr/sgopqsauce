{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad = n => String(n).padStart(2, '0');
gsap.registerPlugin(ScrollTrigger);

/* ---------- data ---------- */
const SAUCES = [
  {k:'original', no:'01', name:'Original', sub:'Sweet & tangy', heat:1, hl:'Mild', price:'$10.99', img:'img/sauce-original.webp', c:'#D9702A',
   ds:'Sweet and tangy, the bottle most folks reach for first.', pairs:['Ribs','Pulled pork','Chicken']},
  {k:'gold', no:'02', name:'Gold', sub:'Sweet mustard', heat:2, hl:'Medium', price:'$11.99', img:'img/sauce-gold.webp', c:'#6E2C16',
   ds:'A Carolina-style mustard sauce, bright and tangy.', pairs:['Pulled pork','Chicken','Sausage']},
  {k:'reserve', no:'03', name:'Grand Reserve', sub:'Limited release', heat:3, hl:'Warm', price:'$12.99', img:'img/sauce-grand-reserve.webp', c:'#2A1D17',
   ds:'A limited small-batch release, dark and deep.', pairs:['Brisket','Ribs','Burgers']},
  {k:'spicy', no:'04', name:'Spicy', sub:'Sweet tangy heat', heat:4, hl:'Hot', price:'$10.99', img:'img/sauce-spicy.webp', c:'#B8261C',
   ds:'Sweet and tangy, with heat that builds as you go.', pairs:['Wings','Ribs','Burgers']}
];
const PLATES = [
  {p:'Ribs', s:0, c:'#5A2414', bl:'Low and slow, then glazed in the last stretch.'},
  {p:'Pulled pork', s:1, c:'#B8261C', bl:'Tangy mustard cuts right through the richness.'},
  {p:'Brisket', s:2, c:'#2A1D17', bl:'Dark and deep, made for a long cook.'},
  {p:'Wings', s:3, c:'#D9702A', bl:'Toss them hot, with a kick that builds.'},
  {p:'Chicken', s:0, c:'#B9801C', bl:'Sweet and sticky, straight off the grill.'},
  {p:'Burgers', s:3, c:'#7A1F16', bl:'A spoonful on the bun, every single time.'}
];
const RUBS = [
  {n:'Ole Faithful', f:'A bit of everything', img:'rub-ole-faithful-all-purpose-bbq-rub.webp', c:'#C8652A'},
  {n:'The Longhorn', f:'Brisket', img:'rub-the-longhorn-brisket-rub.webp', c:'#9E1F17'},
  {n:'Moo Cow', f:'Steak', img:'rub-moo-cow-steak-rub.webp', c:'#3A2A22'},
  {n:'The Clucker', f:'Chicken & turkey', img:'rub-the-clucker-poultry-rub.webp', c:'#C99417'},
  {n:'Honey Pecan', f:'Ribs & seafood', img:'rub-honey-pecan-bbq-rub.webp', c:'#A87A2A'},
  {n:'Ole Smokey', f:'Pork & bark', img:'rub-ole-smokey-bbq-rub.webp', c:'#6E2C16'}
];
const flame = on => `<svg viewBox="0 0 24 30" aria-hidden="true"><path d="M12 1c2 6 9 9 9 17a9 9 0 0 1-18 0c0-5 3-7 4-10 1 3 2 4 4 4-1-4-1-8 1-11z" fill="${on ? '#B8261C' : 'none'}" stroke="#B8261C" stroke-width="1.6"/></svg>`;
const star = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 0l2.6 8.4L24 12l-9.4 3.6L12 24l-2.6-8.4L0 12l9.4-3.6z"/></svg>';

/* ---------- render ---------- */
$('#msauces').innerHTML = SAUCES.map(s => `<li class="m-in"><a href="#" data-open="${s.k}"><small>No.${s.no}</small>${s.name}</a></li>`).join('');
const words = ['Small batch', 'Made by hand', 'Low & slow', 'Born in TN'];
const bigRow = words.map(w => `<span>${w}${star}</span>`).join('');
$('#mqa').innerHTML = bigRow + bigRow;
const names = [...SAUCES.map(s => s.name), ...RUBS.map(r => r.n)];
$('#mqa2').innerHTML = (names.map(n => `<span>${n} ·</span>`).join('')).repeat(2);
$('#mqb').innerHTML = (['Mississippi', 'Tennessee', 'The Carolinas'].map(n => `<span>${n} ✺</span>`).join('')).repeat(4);
$$('.mq .tr').forEach(t => t.innerHTML += t.innerHTML);

$('#sNums').innerHTML = SAUCES.map((s, i) => `<button aria-pressed="${i === 0}" aria-label="${s.name}">${s.no}</button>`).join('');
$('#stack').innerHTML = SAUCES.map((s, i) => `<button class="card" data-open="${s.k}" data-cursor="Open" style="background:${s.c};z-index:${10 - i}" aria-label="Open ${s.name}">
  <span class="rays"></span><span class="no">No.${s.no}</span><span class="tp">Q Sauce<br>${s.sub}</span>
  <img src="${s.img}" alt=""><span class="cn d">${s.name}</span></button>`).join('');
const sInfo = i => {
  const s = SAUCES[i];
  return `<div class="ln"><div class="sub an">No.${s.no} · ${s.sub}</div></div>
  <div class="ln"><h3 class="d nm an">${s.name}</h3></div>
  <div class="heat an">${[1,2,3,4,5].map(n => flame(n <= s.heat)).join('')}<span>Heat ${s.heat}/5 · ${s.hl}</span></div>
  <p class="ds an">${s.ds}</p>
  <div class="pr an"><b>${s.price}</b><small>Good on ${s.pairs.join(', ').toLowerCase()}</small></div>
  <a class="ul go an" href="#" data-open="${s.k}">Open No.${s.no} ${s.name} →</a>`;
};
$('#sInfo').innerHTML = sInfo(0);
$('#pg').innerHTML = PLATES.map(p => {
  const s = SAUCES[p.s];
  return `<button class="pc" data-open="${s.k}" data-cursor="Pour" style="--c:${p.c}"><span class="tg">${s.name}</span>
  <p class="bl">${p.bl}</p><span class="po">Pour No.${s.no} →</span><h3 class="d">${p.p}</h3><span class="nn">+ No.${s.no}</span>
  <img src="${s.img}" alt=""></button>`;
}).join('');
$('#rs').innerHTML = RUBS.map((r, i) => `<button class="rb${i === 0 ? ' on' : ''}" style="--c:${r.c}" aria-label="${r.n}, for ${r.f}">
  <span class="v">${r.n}</span><span class="x"><small>For ${r.f}</small><b>${r.n}</b><span>$11.99</span></span>
  <img src="img/${r.img}" alt=""></button>`).join('');

/* ---------- cursor ---------- */
const cur = $('#cur');
const cx = gsap.quickTo(cur, 'x', {duration: .35, ease: 'power3'}), cy = gsap.quickTo(cur, 'y', {duration: .35, ease: 'power3'});
addEventListener('pointermove', e => { cx(e.clientX); cy(e.clientY); });
document.addEventListener('pointerover', e => {
  const t = e.target.closest('[data-cursor]');
  if (t) { cur.textContent = t.dataset.cursor; gsap.to(cur, {scale: 1, duration: .35, ease: 'back.out(2)'}); }
});
document.addEventListener('pointerout', e => {
  const t = e.target.closest('[data-cursor]');
  if (t && !t.contains(e.relatedTarget)) gsap.to(cur, {scale: 0, duration: .25});
});

/* ---------- loader + hero intro ---------- */
const loader = $('#loader');
const heroIn = () => {
  const tl = gsap.timeline();
  tl.from('#hero h1 .line>span', {yPercent: 110, duration: 1, ease: 'expo.out', stagger: .12})
    .from('.h-bt', {y: 120, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08}, .1)
    .from('.h-in, .hd-fade', {y: 20, opacity: 0, duration: .7, ease: 'power3.out', stagger: .05}, .35)
    .from('.h-pop', {scale: 0, duration: .7, ease: 'back.out(2.2)', stagger: .08}, .55);
  return tl;
};
const startIdle = () => {
  $$('.bt img').forEach((im, i) => gsap.to(im, {y: -16 - i * 3, duration: 2.2 + i * .35, ease: 'sine.inOut', yoyo: true, repeat: -1}));
  const hero = $('#hero');
  const movers = $$('.bt').map((b, i) => ({x: gsap.quickTo(b, 'x', {duration: .9}), y: gsap.quickTo(b, 'y', {duration: .9}), d: [18, 34, 18, 34][i]}));
  hero.addEventListener('pointermove', e => {
    const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
    movers.forEach(m => { m.x(-nx * m.d); m.y(-ny * m.d); });
  });
};
if (RM) {
  loader.remove(); document.body.classList.remove('lock');
} else {
  const n = {v: 0};
  const tab = $('#tab');
  gsap.timeline()
    .to(n, {v: 14, duration: 1.9, ease: 'power1.inOut', onUpdate: () => { $('#ld-n').textContent = pad(Math.round(n.v)); }})
    .from('#loader .in > *', {y: 30, opacity: 0, duration: .8, ease: 'expo.out', stagger: .08}, 0)
    .to('#loader .in, #loader .bar', {opacity: 0, duration: .3}, '+=.15')
    .add(() => {
      const r = tab.getBoundingClientRect();
      gsap.to(loader, {left: r.left, top: r.top, width: r.width, height: r.height, borderBottomLeftRadius: 12, borderBottomRightRadius: 12, duration: .95, ease: 'expo.inOut',
        onComplete: () => { loader.remove(); document.body.classList.remove('lock'); startIdle(); }});
      gsap.delayedCall(.55, heroIn);
    });
}

/* hero exit on scroll */
gsap.timeline({scrollTrigger: {trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true}})
  .to('#hero h1', {yPercent: -30, scale: .94, ease: 'none'}, 0)
  .to('.bt.o, .bt.g', {xPercent: -40, rotate: '-=10', ease: 'none'}, 0)
  .to('.bt.r, .bt.s', {xPercent: 40, rotate: '+=10', ease: 'none'}, 0);

/* ---------- marquee ---------- */
$$('.mq .tr').forEach(t => {
  const dir = +t.dataset.dir;
  const tw = gsap.fromTo(t, {xPercent: dir < 0 ? 0 : -50}, {xPercent: dir < 0 ? -50 : 0, duration: 38, ease: 'none', repeat: -1});
  if (RM) tw.pause();
  ScrollTrigger.create({trigger: '#band', start: 'top bottom', end: 'bottom top', onUpdate: s => {
    gsap.to(tw, {timeScale: s.direction * (1 + Math.min(Math.abs(s.getVelocity()) / 400, 5)), duration: .3, overwrite: true,
      onComplete: () => gsap.to(tw, {timeScale: s.direction, duration: 1})});
  }});
});

/* ---------- idea ---------- */
const it = $('#ideaTxt');
it.innerHTML = it.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
gsap.to('#ideaTxt .w', {opacity: 1, stagger: .1, ease: 'none', scrollTrigger: {trigger: '#ideaTxt', start: 'top 78%', end: 'bottom 40%', scrub: true}});
const sw = $('#swash'), L = sw.getTotalLength();
gsap.set(sw, {strokeDasharray: L, strokeDashoffset: L});
gsap.timeline({scrollTrigger: {trigger: '#idea .scr', start: 'top 72%'}})
  .to('#idea .scr span', {clipPath: 'inset(0 0% 0 0)', duration: 1.3, ease: 'power2.inOut'})
  .to(sw, {strokeDashoffset: 0, duration: .8, ease: 'power2.out'}, '-=.4')
  .from('#ideaAfter', {y: 30, opacity: 0, duration: .7, ease: 'power3.out'}, '-=.4');
gsap.from('#idea .rv', {y: 40, opacity: 0, duration: .8, stagger: .12, ease: 'power3.out', scrollTrigger: {trigger: '#idea .cols', start: 'top 85%'}});

/* ---------- process (pinned smoker) ---------- */
const setNav = dark => document.body.classList.toggle('nav-dark', dark);
const steps = $$('.step'), hourTxt = $('#hourTxt');
gsap.set('#needle', {rotation: -70, svgOrigin: '580 208'});
// the lid flies off the smoker and lands on the "Low & slow" title line, beside its first line
const lid = $('#lid'), lidP = {lift: 0, fly: 0};
let lidEnd;
const lidDraw = () => {
  const e = lidEnd || (lidEnd = lidTo()), f = lidP.fly;
  const x = e.x * f, y = -70 * lidP.lift * (1 - f) + e.y * f, r = -12 * lidP.lift - 353 * f, s = 1 + (e.s - 1) * f;
  lid.setAttribute('transform', `translate(${x + 472} ${y + 200}) rotate(${r}) scale(${s}) translate(-472 -200)`);
};
ScrollTrigger.addEventListener('refresh', () => { lidEnd = lidTo(); lidDraw(); });
const lidTo = () => {
  const svg = $('#smoker svg').getBoundingClientRect(), line = $('#process .pt .line').getBoundingClientRect();
  const txt = document.createRange(); txt.selectNodeContents($('#process .pt .line>span'));
  const u = 800 / svg.width, left = txt.getBoundingClientRect().right + line.height * .2;   // u = svg units per px
  const s = Math.max(.3, Math.min(.6, (innerWidth - 16 - left) * u / 420));
  const a = -5 * Math.PI / 180, cx = -210 * s, cy = 52 * s;   // lid's bottom-left corner, measured from its centre
  return {s, x: (left - svg.left) * u - (472 + cx * Math.cos(a) - cy * Math.sin(a)),
    y: (line.bottom - line.height * .1 - svg.top) * u - (200 + cx * Math.sin(a) + cy * Math.cos(a))};
};
const ptl = gsap.timeline({defaults: {ease: 'power2.inOut'},
  onUpdate: () => {
    const t = ptl.time();
    hourTxt.textContent = 'HOUR ' + pad(Math.round(1 + 13 * Math.min(1, t / 7)));
    if (ptl.scrollTrigger && ptl.scrollTrigger.isActive) setNav(t > 4.2);
  },
  scrollTrigger: {trigger: '#process', start: 'top top', end: '+=460%', scrub: .6, pin: true}});
gsap.from('.pt .line>span', {yPercent: 110, duration: 1, stagger: .12, ease: 'expo.out', scrollTrigger: {trigger: '#process', start: 'top 65%'}});
ptl.to('#needle', {rotation: 70, duration: 7, ease: 'none'}, 0);
steps.forEach((st, i) => {
  const at = .5 + i * 1.6;
  ptl.fromTo(st, {opacity: 0, y: 60, rotate: i % 2 ? -6 : 6}, {opacity: 1, y: 0, rotate: i % 2 ? -2 : 2, duration: .5, ease: 'back.out(1.6)'}, at);
  if (i < 3) ptl.to(st, {opacity: 0, y: -40, duration: .4}, at + 1.2);
});
ptl.to('#process .night', {opacity: 1, duration: 2.4}, 3)
  .to('#process .sun', {yPercent: 120, opacity: 0, duration: 1.8}, 3)
  .to('#process .ground', {backgroundColor: '#3a1d10', duration: 2.4}, 3)
  .to('#process .moon', {opacity: 1, rotate: 0, duration: 1.2}, 4.6)
  .to('#process .stars', {opacity: 1, duration: 1.2}, 4.8)
  .to('#process .pt p:not(.kick)', {color: '#F5F1E8', duration: .6}, 3.6)
  .to(lidP, {lift: 1, duration: .3, ease: 'power2.out', onUpdate: lidDraw}, 6.7)
  .to(lidP, {fly: 1, duration: 1, ease: 'power2.inOut', onUpdate: lidDraw}, 7)
  .to('#meat', {opacity: 1, duration: .6}, 7)
  .to(steps[3], {opacity: 0, y: -40, duration: .4}, 7.9)
  .to('#process .pay', {opacity: 1, duration: .7}, 8.3)
  .from('#process .pay h2', {y: 80, opacity: 0, duration: .8, ease: 'expo.out'}, 8.5)
  .to({}, {duration: .7});

/* ---------- pick your sauce (pinned stack) ---------- */
const cards = $$('.card'), pills = $$('#sNums button');
cards.forEach((c, i) => gsap.set(c, {rotation: i * 3, y: i * 16, scale: 1 - i * .045}));
let cur_i = 0;
const setSauce = i => {
  if (i === cur_i) return; cur_i = i;
  pills.forEach((p, k) => p.setAttribute('aria-pressed', k === i));
  gsap.to('#sInfo .an', {yPercent: -40, opacity: 0, duration: .18, stagger: .02, overwrite: true, onComplete: () => {
    $('#sInfo').innerHTML = sInfo(cur_i);
    gsap.from('#sInfo .an', {yPercent: 60, opacity: 0, duration: .45, stagger: .04, ease: 'power3.out'});
  }});
};
const stl = gsap.timeline({onUpdate: () => setSauce(Math.min(3, Math.floor(stl.time() + .5))),
  scrollTrigger: {trigger: '#sauces', start: 'top top', end: '+=320%', scrub: .5, pin: true}});
for (let i = 0; i < 3; i++) {
  stl.to(cards[i], {xPercent: 75, yPercent: -150, rotation: 24, duration: 1, ease: 'power2.in'}, i);
  cards.slice(i + 1).forEach((c, k) => stl.to(c, {rotation: k * 3, y: k * 16, scale: 1 - k * .045, duration: 1, ease: 'power2.inOut'}, i));
}
stl.to({}, {duration: .3});
pills.forEach((p, i) => p.addEventListener('click', () => {
  const st = stl.scrollTrigger, d = stl.duration();
  scrollTo({top: st.start + (st.end - st.start) * (i / d) + 2, behavior: 'smooth'});
}));

/* ---------- stats ---------- */
ScrollTrigger.create({trigger: '#stats', start: 'top 80%', once: true, onEnter: () => {
  $$('.cnt').forEach(el => { const o = {v: 0}; gsap.to(o, {v: +el.dataset.to, duration: 1.6, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v); }}); });
  gsap.from('#stats .c', {y: 50, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out'});
}});

/* ---------- plates + rubs reveal ---------- */
['.pc', '.rb'].forEach(sel => {
  gsap.set(sel, {y: 70, opacity: 0});
  ScrollTrigger.batch(sel, {start: 'top 90%', once: true, onEnter: els => gsap.to(els, {y: 0, opacity: 1, duration: .9, stagger: .08, ease: 'power3.out'})});
});
const rbs = $$('.rb');
rbs.forEach(b => { const on = () => rbs.forEach(x => x.classList.toggle('on', x === b)); b.addEventListener('pointerenter', on); b.addEventListener('focus', on); b.addEventListener('click', on); });
$$('#plates h2 , #rubs h2').forEach(h => gsap.from(h, {y: 60, opacity: 0, duration: .9, ease: 'expo.out', scrollTrigger: {trigger: h, start: 'top 85%'}}));

/* ---------- footer ---------- */
gsap.from('#ft .wm span', {yPercent: 100, duration: 1, stagger: .06, ease: 'expo.out', scrollTrigger: {trigger: '#ft .wm', start: 'top 95%'}});

/* ---------- menu ---------- */
const menu = $('#menu'), tabBtn = $('#tab');
let menuOpen = false;
const tabInset = () => { const r = tabBtn.getBoundingClientRect(); return `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 12px)`; };
const openMenu = () => {
  menuOpen = true; tabBtn.setAttribute('aria-expanded', 'true'); document.body.classList.add('lock');
  gsap.set(menu, {visibility: 'visible', clipPath: tabInset()});
  gsap.to(menu, {clipPath: 'inset(0px 0px 0px 0px round 0px)', duration: RM ? 0 : .85, ease: 'expo.inOut'});
  gsap.fromTo('#menu .m-in', {yPercent: 110, opacity: 0}, {yPercent: 0, opacity: 1, duration: .7, stagger: .035, ease: 'expo.out', delay: RM ? 0 : .4});
  gsap.fromTo('#menu .close', {opacity: 0}, {opacity: 1, delay: .5});
  setTimeout(() => $('#menu .close').focus(), 450);
};
const closeMenu = cb => {
  if (!menuOpen) { cb && cb(); return; }
  menuOpen = false; tabBtn.setAttribute('aria-expanded', 'false');
  gsap.to('#menu .m-in', {yPercent: -60, opacity: 0, duration: .25, stagger: .015});
  gsap.to(menu, {clipPath: tabInset(), duration: RM ? 0 : .75, ease: 'expo.inOut', delay: .15, onComplete: () => {
    gsap.set(menu, {visibility: 'hidden'}); document.body.classList.remove('lock'); tabBtn.focus({preventScroll: true}); cb && cb();
  }});
};
tabBtn.addEventListener('click', () => menuOpen ? closeMenu() : openMenu());
$('#menu .close').addEventListener('click', () => closeMenu());
addEventListener('keydown', e => { if (e.key === 'Escape') { if (pvOpen) closePV(); else if (menuOpen) closeMenu(); } });

/* in-page links */
const goTo = h => { const el = h === '#top' ? document.body : $(h); if (!el) return; scrollTo({top: el.getBoundingClientRect().top + scrollY, behavior: RM ? 'auto' : 'smooth'}); };
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a && !a.dataset.open) { e.preventDefault(); const h = a.getAttribute('href'); if (menuOpen) closeMenu(() => goTo(h)); else goTo(h); }
});

/* ---------- page transition + product view ---------- */
const wipe = $('#wipe'), pv = $('#pv'), pvIn = $('#pvIn');
gsap.set(wipe, {yPercent: 100, visibility: 'visible'});
let pvOpen = false, busy = false;
const transition = cb => {
  if (busy) return; busy = true;
  gsap.timeline({onComplete: () => { busy = false; }})
    .fromTo(wipe, {yPercent: 100}, {yPercent: 0, duration: RM ? 0 : .6, ease: 'expo.inOut'})
    .to('#wipe img', {opacity: 1, duration: .25})
    .add(cb)
    .to('#wipe img', {opacity: 0, duration: .2}, '+=.25')
    .to(wipe, {yPercent: -100, duration: RM ? 0 : .6, ease: 'expo.inOut'});
};
const pvHTML = s => {
  const i = SAUCES.indexOf(s), nx = SAUCES[(i + 1) % SAUCES.length];
  return `<section class="pvh" style="--c:${s.c};--c2:${s.c}">
    <span class="meta l">No.${s.no}<br>${s.sub}</span><span class="meta r">Heat ${s.heat}/5<br>${s.hl}</span>
    <h2 class="big d">${s.name}</h2>
    <div class="bot"><img src="${s.img}" alt="Q Sauce ${s.name} bottle"></div>
    <div class="info"><h3>${s.sub}</h3><p>${s.ds} Draft line: the full Shopify description shows here.</p></div>
    <div class="buy"><b>${s.price}</b><button class="rib" onclick="this.textContent='Preview only'">Add to cart</button></div>
  </section>
  <section class="pvs"><div class="wrap">
    <p class="lab kick">How hot</p>
    <div class="num"><b>${s.heat}<i>/5</i></b><span>${s.hl}. Heat ratings are draft until the shop confirms them.</span></div>
    <div class="scale">${SAUCES.map((o, k) => `<div class="m${o === s ? ' on' : ''}" style="left:${8 + k * 28}%"><img src="${o.img}" alt=""><small>${o.name}</small></div>`).join('')}
      <div class="ends"><span>Sweet &amp; smoky</span><span>Bring the heat</span></div></div>
    <p class="lab kick" style="margin-top:80px">Good on</p>
    <div class="chips">${s.pairs.map(p => `<span>${p}</span>`).join('')}</div>
  </div></section>
  <button class="nx" data-next="${nx.k}"><div class="wrap"><span class="lab">Next up · No.${nx.no}</span><b>${nx.name} →</b></div></button>`;
};
const showPV = k => {
  const s = SAUCES.find(x => x.k === k); if (!s) return;
  pvIn.innerHTML = pvHTML(s); pv.style.visibility = 'visible'; pv.scrollTop = 0; pvOpen = true; document.body.classList.add('lock');
  gsap.from('.pvh .big', {yPercent: 40, opacity: 0, duration: 1, ease: 'expo.out', delay: .5});
  gsap.from('.pvh .bot', {y: 160, rotation: -14, opacity: 0, duration: 1.2, ease: 'expo.out', delay: .6});
  gsap.from('.pvh .info, .pvh .buy, .pvh .meta', {y: 30, opacity: 0, duration: .7, stagger: .06, delay: .9});
  $('#pv .back').focus({preventScroll: true});
};
const openProduct = k => { if (menuOpen) closeMenu(() => transition(() => showPV(k))); else transition(() => showPV(k)); };
const closePV = () => transition(() => { pv.style.visibility = 'hidden'; pvOpen = false; document.body.classList.remove('lock'); pvIn.innerHTML = ''; });
$('#pv .back').addEventListener('click', closePV);
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); openProduct(o.dataset.open); return; }
  const n = e.target.closest('[data-next]'); if (n) transition(() => showPV(n.dataset.next));
});

/* ---------- nav colour ---------- */
$$('[data-nav]').forEach(sec => ScrollTrigger.create({trigger: sec, start: 'top 60px', end: 'bottom 60px',
  onToggle: s => { if (s.isActive) setNav(sec.dataset.nav === 'dark'); }}));

/* refresh after fonts settle */
document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
}
