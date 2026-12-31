{
const scriptUrl = document.currentScript.src;
let activeSection;

function initHomepage() {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const catalog = $('#qs-v2-catalog');
if (!catalog) return;
activeSection?.abort();
activeSection = new AbortController();
const { signal } = activeSection;
const motion = Boolean(window.gsap && window.ScrollTrigger) && !document.body.classList.contains('qs-v2-editor') && !matchMedia('(prefers-reduced-motion: reduce)').matches;
const RM = !motion;
document.body.classList.toggle('qs-v2-static', RM);
const asset = file => new URL(`qs-v2-${file}`, scriptUrl).href;
const pad = n => String(n).padStart(2, '0');
if (motion) gsap.registerPlugin(ScrollTrigger);
const setNav = dark => document.body.classList.toggle('nav-dark', dark);

/* ---------- data ---------- */
const SAUCES = [
  {k:'original', h:'q-sauce-original', no:'01', name:'Original', sub:'Sweet & tangy', heat:1, hl:'Mild', price:'$10.99', img:asset('sauce-original.webp'), c:'#D9702A',
   ds:'Sweet and tangy, the bottle most folks reach for first.', pairs:['Ribs','Pulled pork','Chicken']},
  {k:'gold', h:'q-sauce-gold', no:'02', name:'Gold', sub:'Sweet mustard', heat:2, hl:'Medium', price:'$11.99', img:asset('sauce-gold.webp'), c:'#6E2C16',
   ds:'A Carolina-style mustard sauce, bright and tangy.', pairs:['Pulled pork','Chicken','Sausage']},
  {k:'reserve', h:'q-sauce-grand-reserve', no:'03', name:'Grand Reserve', sub:'Limited release', heat:3, hl:'Warm', price:'$12.99', img:asset('sauce-grand-reserve.webp'), c:'#2A1D17',
   ds:'A limited small-batch release, dark and deep.', pairs:['Brisket','Ribs','Burgers']},
  {k:'spicy', h:'q-sauce-spicy', no:'04', name:'Spicy', sub:'Sweet tangy heat', heat:4, hl:'Hot', price:'$10.99', img:asset('sauce-spicy.webp'), c:'#B8261C',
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


/* Shopify renders prices, links and availability into the catalog template. */
const featured = new Map(Array.from(catalog.content.children)
  .filter(node => node.hasAttribute('data-product'))
  .map(node => [node.dataset.product, node.dataset]));
const groups = $$('[data-group]', catalog.content);
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]));
const productsUrl = $('#pit .rib').href;
const card = (p, title) => `<a class="pk" href="${esc(p.url)}" data-cursor="View">
  ${p.available === 'false' ? '<span class="so">Sold out</span>' : ''}
  <span class="im">${p.image ? `<img loading="lazy" src="${esc(p.image)}" alt="">` : ''}</span>
  <span class="bd"><span class="cl">${esc(title)}</span><span class="d t3">${esc(p.title)}</span>
  <span class="pr">${esc(p.price)}</span></span></a>`;
const rubHandles = ['ole-faithful-all-purpose-bbq-rub', 'the-longhorn-brisket-rub', 'moo-cow-steak-rub', 'the-clucker-poultry-rub', 'honey-pecan-bbq-rub', 'ole-smokey-bbq-rub'];
SAUCES.forEach(sauce => {
  const product = featured.get(sauce.h);
  sauce.url = product?.url || productsUrl;
  sauce.price = product?.price || '';
  sauce.ds = product?.description || sauce.ds;
});
RUBS.forEach((rub, index) => {
  const product = featured.get(rubHandles[index]);
  rub.url = product?.url || productsUrl;
  rub.price = product?.price || '';
  rub.ds = product?.description || '';
});

/* Hero: a fresh mix of four sauces and rubs on every visit. */
const shuffle = list => {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
};
// Two sauces and two rubs every time, in random slots, so both kinds always show.
const heroPool = shuffle([
  ...shuffle(SAUCES.map(s => ({name: `Q Sauce ${s.name}`, img: s.img, url: s.url, jar: false}))).slice(0, 2),
  ...shuffle(RUBS.map(r => ({name: r.n, img: asset(r.img), url: r.url, jar: true}))).slice(0, 2),
]);
$$('#hero .bt').forEach((button, i) => {
  const pick = heroPool[i], image = $('img', button);
  button.removeAttribute('data-open');
  button.dataset.productUrl = pick.url;
  button.setAttribute('aria-label', `Open ${pick.name}`);
  button.classList.toggle('jar', pick.jar);
  image.removeAttribute('width'); image.removeAttribute('height');
  image.alt = pick.name; image.src = pick.img;
});

/* Menu: one sauce, one rub and two products from two other kinds (kits, gifts, tools, merch...), a fresh pick each visit. */
const menuOthers = shuffle(groups.map(group => shuffle($$('[data-product][data-image]', group))[0]).filter(Boolean)).slice(0, 2)
  .map(node => ({name: node.dataset.title, img: node.dataset.image, url: node.dataset.url, price: node.dataset.price, photo: true}));
const menuSauces = shuffle(SAUCES.map(s => ({name: s.name, img: s.img, url: s.url, price: s.price, c: s.k === 'spicy' ? '#7A1510' : s.c})));
const menuRubs = shuffle(RUBS.map(r => ({name: r.n, img: asset(r.img), url: r.url, price: r.price, c: r.c})));
// More sauces and rubs fill in when the store has no other kinds to show.
const menuPicks = shuffle([menuSauces[0], menuRubs[0], ...menuOthers, menuSauces[1], menuRubs[1]].slice(0, 4));
$('#msauces').innerHTML = menuPicks.map(p => `<li class="m-in"><a data-cursor="Open" href="${esc(p.url)}"><span class="im${p.photo ? ' ph' : ''}"${p.c ? ` style="--c:${p.c}"` : ''}><img src="${esc(p.img)}" alt="" loading="lazy"></span>${esc(p.name)}<small>${esc(p.price)}</small></a></li>`).join('');
// The loose bottles and jars around the panel take the sauces and rubs the cards did not use.
const menuSpare = {sauce: menuSauces.slice(2), rub: menuRubs.slice(2)};
$$('#menu .mf').forEach(float => {
  const pick = menuSpare[float.dataset.float].shift();
  if (pick) float.src = pick.img;
});

if (motion && matchMedia('(hover: hover)').matches) {
  const cursor = $('#cur');
  const moveX = gsap.quickTo(cursor, 'x', {duration: .35, ease: 'power3'});
  const moveY = gsap.quickTo(cursor, 'y', {duration: .35, ease: 'power3'});
  addEventListener('pointermove', event => { moveX(event.clientX); moveY(event.clientY); });
  document.addEventListener('pointerover', event => {
    const target = event.target.closest('[data-cursor]');
    if (!target) return gsap.to(cursor, {scale: 0, duration: .25, overwrite: 'auto'});
    cursor.textContent = target.dataset.cursor;
    gsap.to(cursor, {scale: 1, duration: .35, ease: 'back.out(2)', overwrite: 'auto'});
  });
  document.addEventListener('pointerout', event => {
    const target = event.target.closest('[data-cursor]');
    if (target && !target.contains(event.relatedTarget) && !event.relatedTarget?.closest?.('[data-cursor]')) gsap.to(cursor, {scale: 0, duration: .25, overwrite: 'auto'});
  });
}

/* ---------- render ---------- */

const words = ['Small batch', 'Made by hand', 'Low & slow', 'Born in TN'];
const bigRow = words.map(w => `<span>${w}${star}</span>`).join('');
$('#mqa').innerHTML = bigRow + bigRow;
const names = [...SAUCES.map(s => s.name), ...RUBS.map(r => r.n)];
$('#mqa2').innerHTML = (names.map(n => `<span>${n} ·</span>`).join('')).repeat(2);
$('#mqb').innerHTML = (['Mississippi', 'Tennessee', 'The Carolinas'].map(n => `<span>${n} ✺</span>`).join('')).repeat(4);
$$('.mq .tr').forEach(t => t.innerHTML += t.innerHTML);

$('#sNums').innerHTML = SAUCES.map((s, i) => `<button aria-pressed="${i === 0}" aria-label="${s.name}">${s.no}</button>`).join('');
$('#stack').innerHTML = SAUCES.map((s, i) => `<button class="card" data-product-url="${esc(s.url)}" data-cursor="Open" style="background:${s.c};z-index:${10 - i}" aria-label="Open ${s.name}">
  <span class="rays"></span><span class="no">No.${s.no}</span><span class="tp">Q Sauce<br>${s.sub}</span>
  <img src="${s.img}" alt=""><span class="cn d">${s.name}</span></button>`).join('');
const sInfo = i => {
  const s = SAUCES[i];
  return `<div class="ln"><div class="sub an">No.${s.no} · ${s.sub}</div></div>
  <div class="ln"><h3 class="d nm an">${s.name}</h3></div>
  <div class="heat an">${[1,2,3,4,5].map(n => flame(n <= s.heat)).join('')}<span>Heat ${s.heat}/5 · ${s.hl}</span></div>
  <p class="ds an">${esc(s.ds)}</p>
  <div class="pr an"><b>${esc(s.price)}</b><small>Good on ${s.pairs.join(', ').toLowerCase()}</small></div>
  <a class="ul go an" href="${esc(s.url)}">Open No.${s.no} ${s.name} →</a>`;
};
$('#sInfo').innerHTML = sInfo(0);
$('#pg').innerHTML = PLATES.map(p => {
  const s = SAUCES[p.s];
  return `<button class="pc" data-product-url="${esc(s.url)}" data-cursor="Pour" style="--c:${p.c}"><span class="tg">${s.name}</span>
  <p class="bl">${p.bl}</p><span class="po">Pour No.${s.no} →</span><h3 class="d">${p.p}</h3><span class="nn">+ No.${s.no}</span>
  <img src="${s.img}" alt=""></button>`;
}).join('');
$('#rs').innerHTML = RUBS.map((r, i) => `<div tabindex="0" class="rb${i === 0 ? ' on' : ''}" style="--c:${r.c}" aria-label="${r.n}, for ${r.f}">
  <span class="v">${r.n}</span><span class="x"><small>For ${r.f}</small><b>${r.n}</b><span>${esc(r.price)}</span><em>${esc(r.ds)}</em><a class="vw" href="${esc(r.url)}">View rub →</a></span>
  <img src="${asset(r.img)}" alt=""></div>`).join('');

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
if (motion) {
  loader.hidden = false;
  document.body.classList.add('lock');
  const dismissLoader = () => { loader.hidden = true; document.body.classList.remove('lock'); };
  const loaderTimeout = setTimeout(dismissLoader, 4200);
  const n = {v: 0};
  const tab = $('#tab');
  gsap.timeline()
    .to(n, {v: 14, duration: 1.9, ease: 'power1.inOut', onUpdate: () => { $('#ld-n').textContent = pad(Math.round(n.v)); }})
    .from('#loader .in > *', {y: 30, opacity: 0, duration: .8, ease: 'expo.out', stagger: .08}, 0)
    .to('#loader .in, #loader .bar', {opacity: 0, duration: .3}, '+=.15')
    .add(() => {
      const r = tab.getBoundingClientRect();
      gsap.to(loader, {left: r.left, top: r.top, width: r.width, height: r.height, borderBottomLeftRadius: 12, borderBottomRightRadius: 12, duration: .95, ease: 'expo.inOut',
        onComplete: () => { clearTimeout(loaderTimeout); dismissLoader(); startIdle(); }});
      gsap.delayedCall(.55, heroIn);
    });

/* hero exit on scroll */
gsap.timeline({scrollTrigger: {trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true}})
  .to('#hero h1', {yPercent: -30, scale: .94, ease: 'none'}, 0)
  .to('.bt.o, .bt.g', {xPercent: -40, rotate: '-=10', ease: 'none'}, 0)
  .to('.bt.r, .bt.s', {xPercent: 40, rotate: '+=10', ease: 'none'}, 0);

/* ---------- marquee ---------- */
$$('.mq .tr').forEach(t => {
  const dir = +t.dataset.dir;
  const tw = gsap.fromTo(t, {xPercent: dir < 0 ? 0 : -50}, {xPercent: dir < 0 ? -50 : 0, duration: 38, ease: 'none', repeat: -1});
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
let ptl;
ptl = gsap.timeline({defaults: {ease: 'power2.inOut'},
  onUpdate: () => {
    if (!ptl) return;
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
  .to('#steam', {opacity: 1, duration: .5, ease: 'power2.out'}, 6.7)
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
let stl;
stl = gsap.timeline({onUpdate: () => { if (stl) setSauce(Math.min(3, Math.floor(stl.time() + .5))); },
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
$$('#plates h2 , #rubs h2').forEach(h => gsap.from(h, {y: 60, opacity: 0, duration: .9, ease: 'expo.out', scrollTrigger: {trigger: h, start: 'top 85%'}}));
gsap.from('#ft .wm span', {yPercent: 100, duration: 1, stagger: .06, ease: 'expo.out', scrollTrigger: {trigger: '#ft .wm', start: 'top 95%'}});
} else {
  loader.remove();
  const cards = $$('#stack .card');
  const pills = $$('#sNums button');
  const selectSauce = index => {
    pills.forEach((pill, i) => pill.setAttribute('aria-pressed', i === index));
    cards.forEach((card, i) => { card.hidden = i !== index; });
    $('#sInfo').innerHTML = sInfo(index);
  };
  pills.forEach((pill, index) => pill.addEventListener('click', () => selectSauce(index)));
  selectSauce(0);
  $$('.cnt').forEach(counter => { counter.textContent = counter.dataset.to; });
}

const rbs = $$('.rb');
rbs.forEach(b => { const on = () => rbs.forEach(x => x.classList.toggle('on', x === b)); b.addEventListener('pointerenter', on); b.addEventListener('focus', on); b.addEventListener('click', on); });

const tabs = $('#pitTabs');
const row = $('#pitRow');
const showGroup = index => {
  const group = groups[index];
  $$('button', tabs).forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  row.innerHTML = $$('[data-product]', group).map(node => card(node.dataset, group.dataset.title)).join('');
  row.scrollLeft = 0;
};
tabs.innerHTML = groups.map(group => `<button type="button" aria-pressed="false">${esc(group.dataset.title)}</button>`).join('');
$$('button', tabs).forEach((button, index) => button.addEventListener('click', () => showGroup(index)));
if (groups.length) showGroup(0);

/* ---------- menu ---------- */
const menu = $('#menu'), tabBtn = $('#tab');
let menuOpen = false;
menu.inert = true;
const tabInset = () => { const r = tabBtn.getBoundingClientRect(); return `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 12px)`; };
const openMenu = () => {
  menuOpen = true; tabBtn.setAttribute('aria-expanded', 'true'); tabBtn.setAttribute('aria-label', 'Close menu'); document.body.classList.add('lock');
  menu.inert = false;
  if (RM) { menu.style.visibility = 'visible'; menu.style.clipPath = 'none'; $('#menu .close').focus(); return; }
  gsap.set(menu, {visibility: 'visible', clipPath: tabInset()});
  gsap.to(menu, {clipPath: 'inset(0px 0px 0px 0px round 0px)', duration: RM ? 0 : .85, ease: 'expo.inOut'});
  gsap.fromTo('#menu .m-in', {yPercent: 110, opacity: 0}, {yPercent: 0, opacity: 1, duration: .7, stagger: .035, ease: 'expo.out', delay: RM ? 0 : .4});
  gsap.fromTo('#menu .close', {opacity: 0}, {opacity: 1, delay: .5});
  $('#menu .close').focus({preventScroll: true});
};
const closeMenu = cb => {
  if (!menuOpen) { cb && cb(); return; }
  menuOpen = false; tabBtn.setAttribute('aria-expanded', 'false'); tabBtn.setAttribute('aria-label', 'Open menu');
  menu.inert = true;
  if (RM) { menu.style.visibility = 'hidden'; document.body.classList.remove('lock'); tabBtn.focus(); cb?.(); return; }
  gsap.to('#menu .m-in', {yPercent: -60, opacity: 0, duration: .25, stagger: .015});
  gsap.to(menu, {clipPath: tabInset(), duration: RM ? 0 : .75, ease: 'expo.inOut', delay: .15, onComplete: () => {
    gsap.set(menu, {visibility: 'hidden'}); document.body.classList.remove('lock'); tabBtn.focus({preventScroll: true}); cb && cb();
  }});
};
tabBtn.addEventListener('click', () => menuOpen ? closeMenu() : openMenu());
$('#menu .close').addEventListener('click', () => closeMenu());
addEventListener('keydown', event => {
  if (!menuOpen) return;
  if (event.key === 'Escape') closeMenu();
  if (event.key !== 'Tab') return;
  const controls = $$('button, a[href]', menu);
  const first = controls[0];
  const last = controls[controls.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}, { signal });

/* in-page links */
const goTo = h => { const el = h === '#top' ? document.body : $(h); if (!el) return; scrollTo({top: el.getBoundingClientRect().top + scrollY, behavior: RM ? 'auto' : 'smooth'}); };
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  const hash = a?.getAttribute('href');
  if (!hash || hash === '#' || a.classList.contains('qs-v2-skip')) return;
  e.preventDefault();
  if (menuOpen) closeMenu(() => goTo(hash)); else goTo(hash);
  history.replaceState(null, '', hash);
}, { signal });


document.addEventListener('click', event => {
  const tile = event.target.closest('[data-product-url], .bt[data-open]');
  if (!tile) return;
  const sauce = SAUCES.find(item => item.k === tile.dataset.open);
  location.assign(tile.dataset.productUrl || sauce?.url || productsUrl);
}, { signal });

if (motion) {
/* ---------- nav colour ---------- */
$$('[data-nav]').forEach(sec => ScrollTrigger.create({trigger: sec, start: 'top 60px', end: 'bottom 60px',
  onToggle: s => { if (s.isActive) setNav(sec.dataset.nav === 'dark'); }}));

/* refresh after fonts settle */
document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
}
}

/* hide the header side links while scrolling down, so they never sit on top of content */
let lastScrollY = scrollY;
addEventListener('scroll', () => {
  const y = scrollY;
  if (Math.abs(y - lastScrollY) < 6) return;
  document.body.classList.toggle('qs-down', y > lastScrollY && y > 140);
  lastScrollY = y;
}, {passive: true});

initHomepage();
if (document.body.classList.contains('qs-v2-editor')) {
  document.addEventListener('shopify:section:unload', event => {
    if (!event.target.querySelector('#qs-v2-catalog')) return;
    activeSection?.abort();
    document.body.classList.remove('lock');
  });
  document.addEventListener('shopify:section:load', event => {
    if (event.target.querySelector('#qs-v2-catalog')) initHomepage();
  });
}
}
