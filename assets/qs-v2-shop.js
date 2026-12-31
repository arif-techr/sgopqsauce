/* Q Sauce v2: inner pages. Menu, header colour, reveals, product form, cart. No dependencies. */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const QS = window.QS || {};
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- menu ---------- */
const menu = $('#menu'), tab = $('#tab');
/* Menu cards: of the products the theme renders, keep a random sauce, a rub and two from two other kinds. */
const menuCards = $('#msauces');
if (menuCards) {
  const shuffle = (list) => {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  };
  const ofKind = kind => shuffle($$('[data-kind]', menuCards).filter(card => card.dataset.kind === kind));
  const sauces = ofKind('sauce'), rubs = ofKind('rub');
  const otherKinds = shuffle([...new Set($$('[data-kind]', menuCards).map(card => card.dataset.kind))].filter(kind => kind !== 'sauce' && kind !== 'rub'));
  const others = otherKinds.slice(0, 2).map(kind => ofKind(kind)[0]);
  // More sauces and rubs fill in when the store has no other kinds to show.
  menuCards.replaceChildren(...shuffle([sauces[0], rubs[0], ...others, sauces[1], rubs[1]].filter(Boolean).slice(0, 4)));
  // The loose bottles and jars around the panel take the sauces and rubs the cards did not use.
  const spare = {sauce: sauces.slice(2), rub: rubs.slice(2)};
  $$('.mf', menu).forEach(float => {
    const card = spare[float.dataset.float].shift();
    if (card) float.src = $('img', card).src;
  });
}
if (menu && tab) {
  const closeBtn = $('.close', menu);
  let open = false;
  menu.inert = true;
  $$('.m-in', menu).forEach((el, i) => el.style.setProperty('--i', i));
  const tabInset = () => { const r = tab.getBoundingClientRect(); return `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 12px)`; };
  const openMenu = () => {
    open = true; menu.inert = false;
    tab.setAttribute('aria-expanded', 'true'); tab.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('lock');
    menu.style.transition = 'none'; menu.style.clipPath = tabInset(); menu.style.visibility = 'visible';
    menu.getBoundingClientRect();
    menu.style.transition = ''; menu.style.clipPath = 'inset(0px 0px 0px 0px round 0px)';
    menu.classList.add('open');
    closeBtn.focus({preventScroll: true});
  };
  const closeMenu = () => {
    if (!open) return;
    open = false; menu.inert = true;
    tab.setAttribute('aria-expanded', 'false'); tab.setAttribute('aria-label', 'Open menu');
    menu.classList.remove('open');
    menu.style.clipPath = tabInset();
    setTimeout(() => {
      if (open) return;
      menu.style.visibility = 'hidden'; document.body.classList.remove('lock'); tab.focus({preventScroll: true});
    }, RM ? 0 : 760);
  };
  tab.addEventListener('click', () => open ? closeMenu() : openMenu());
  closeBtn.addEventListener('click', closeMenu);
  document.addEventListener('keydown', event => {
    if (!open) return;
    if (event.key === 'Escape') return closeMenu();
    if (event.key !== 'Tab') return;
    const controls = $$('button, a[href]', menu);
    const first = controls[0], last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
}

/* ---------- round cursor label over the menu links ---------- */
const cursor = $('#cur');
if (cursor && !RM && matchMedia('(hover: hover)').matches) {
  addEventListener('pointermove', event => { cursor.style.translate = `${event.clientX}px ${event.clientY}px`; }, {passive: true});
  document.addEventListener('pointerover', event => {
    const target = event.target.closest('[data-cursor]');
    if (target) cursor.textContent = target.dataset.cursor;
    cursor.classList.toggle('on', Boolean(target));
  });
}

/* ---------- header colour + hide the side links on the way down ---------- */
const navSections = $$('[data-nav]');
let lastY = scrollY, ticking = false;
const onScroll = () => {
  ticking = false;
  const under = navSections.find(sec => { const r = sec.getBoundingClientRect(); return r.top <= 60 && r.bottom > 60; });
  if (under) document.body.classList.toggle('nav-dark', under.dataset.nav === 'dark');
  const y = scrollY;
  if (Math.abs(y - lastY) > 6) { document.body.classList.toggle('qs-down', y > lastY && y > 140); lastY = y; }
};
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, {passive: true});
onScroll();

/* ---------- reveals ---------- */
const revealTargets = $$('.qs-grid > *, .qs-tiles > *, .qs-posts > *, .qs-line, .qs-sum, .qs-ticket, .qs-facts, .qs-more .hd');
if (!RM && 'IntersectionObserver' in window && !document.body.classList.contains('qs-v2-editor')) {
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in'); io.unobserve(entry.target);
  }), {rootMargin: '0px 0px -6% 0px'});
  revealTargets.forEach(el => {
    const index = [...el.parentElement.children].indexOf(el);
    el.style.setProperty('--i', index % 4);
    el.classList.add('qs-rv'); io.observe(el);
  });
}

/* ---------- money + cart count + toast ---------- */
const money = cents => {
  const format = QS.moneyFormat || '${{amount}}';
  const fixed = (decimals, thousands, point) => {
    const [whole, fraction] = (cents / 100).toFixed(decimals).split('.');
    return whole.replace(/\B(?=(\d{3})+(?!\d))/g, thousands) + (fraction ? point + fraction : '');
  };
  return format.replace(/\{\{\s*(\w+)\s*\}\}/, (match, key) => ({
    amount: fixed(2, ',', '.'), amount_no_decimals: fixed(0, ',', '.'),
    amount_with_comma_separator: fixed(2, '.', ','), amount_no_decimals_with_comma_separator: fixed(0, '.', ','),
    amount_with_apostrophe_separator: fixed(2, "'", '.'), amount_no_decimals_with_space_separator: fixed(0, ' ', '.'),
    amount_with_space_separator: fixed(2, ' ', ','),
  }[key] ?? fixed(2, ',', '.')));
};
const plain = html => { const el = document.createElement('span'); el.innerHTML = html; return el.textContent; };
const setCount = count => {
  $$('[data-cart-count]').forEach(el => { el.textContent = count; });
  $$('[data-cart-count-menu]').forEach(el => { el.textContent = count > 0 ? `(${count})` : ''; });
  const pill = $('.pill.cart');
  if (pill) { pill.classList.remove('bump'); pill.getBoundingClientRect(); pill.classList.add('bump'); }
};
const toast = $('[data-toast]');
let toastTimer;
const showToast = title => {
  if (!toast) return;
  toast.textContent = '';
  const label = Object.assign(document.createElement('p'), {className: 'lab', textContent: 'Added to cart'});
  const name = Object.assign(document.createElement('b'), {textContent: title});
  const actions = Object.assign(document.createElement('div'), {className: 'acts'});
  const link = Object.assign(document.createElement('a'), {className: 'ul', href: QS.cartUrl || '/cart', textContent: 'View cart →'});
  const dismiss = Object.assign(document.createElement('button'), {type: 'button', textContent: 'Keep shopping'});
  dismiss.addEventListener('click', () => { toast.hidden = true; });
  actions.append(link, dismiss);
  toast.append(label, name, actions);
  toast.hidden = true; toast.getBoundingClientRect(); toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 6000);
};

/* ---------- quantity steppers ---------- */
document.addEventListener('click', event => {
  const button = event.target.closest('[data-qty]');
  if (!button) return;
  const input = $('input', button.parentElement);
  const min = Number(input.min || 0);
  input.value = Math.max(min, (parseInt(input.value, 10) || 0) + Number(button.dataset.qty));
  input.dispatchEvent(new Event('change', {bubbles: true}));
});

/* ---------- product page ---------- */
const pdp = $('[data-qs-product]');
if (pdp) {
  const main = $('[data-main]', pdp);
  const thumbs = $$('.qs-thumbs button', pdp);
  const showImage = button => {
    if (!main || !button || main.getAttribute('src') === button.dataset.src) return;
    thumbs.forEach(item => item.toggleAttribute('aria-current', item === button));
    const next = new Image();
    next.onload = () => { main.src = button.dataset.src; main.alt = button.dataset.alt || ''; main.classList.remove('sw'); };
    main.classList.add('sw'); next.src = button.dataset.src;
  };
  thumbs.forEach(button => button.addEventListener('click', () => showImage(button)));

  const data = $('[data-variants]', pdp);
  const select = $('select[name="id"]', pdp);
  const addBtn = $('[data-add]', pdp), addLabel = $('[data-add-label]', pdp);
  if (data && select) {
    const variants = JSON.parse(data.textContent);
    const groups = $$('[data-opt]', pdp);
    const update = () => {
      const chosen = groups.map(group => $('input:checked', group)?.value);
      const variant = variants.find(item => item.options.every((value, i) => value === chosen[i]));
      const available = Boolean(variant && variant.available);
      addBtn.disabled = !available;
      addLabel.textContent = !variant ? 'Unavailable' : available ? 'Add to cart' : 'Sold out';
      $('[data-out]', pdp).hidden = !variant || available;
      if (!variant) return;
      select.value = variant.id;
      $('[data-price]', pdp).textContent = plain(money(variant.price));
      const onSale = variant.compare_at_price > variant.price;
      const compare = $('[data-compare]', pdp);
      compare.hidden = !onSale; if (onSale) compare.textContent = plain(money(variant.compare_at_price));
      $('[data-sale]', pdp).hidden = !(onSale && available);
      if (variant.featured_image) showImage(thumbs.find(button => button.dataset.imageId === String(variant.featured_image.id)));
      const url = new URL(location.href); url.searchParams.set('variant', variant.id);
      history.replaceState(null, '', url);
    };
    groups.forEach(group => group.addEventListener('change', update));
  }

  const form = $('form.qs-buy', pdp), error = $('[data-error]', pdp);
  if (form && window.fetch && QS.cartAddUrl) form.addEventListener('submit', async event => {
    event.preventDefault();
    error.hidden = true; addBtn.classList.add('busy');
    try {
      const response = await fetch(`${QS.cartAddUrl}.js`, {method: 'POST', headers: {Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest'}, body: new FormData(form)});
      const item = await response.json();
      if (!response.ok) { error.textContent = item.description || item.message || 'That could not be added to the cart.'; error.hidden = false; return; }
      const cart = await (await fetch(`${QS.cartUrl}.js`, {headers: {Accept: 'application/json'}})).json();
      setCount(cart.item_count);
      showToast(item.product_title || item.title);
    } catch {
      form.submit();
    } finally {
      addBtn.classList.remove('busy');
    }
  });
}

/* ---------- product cards: the cart icon adds in place; Buy now posts the form and lands on checkout ---------- */
if (window.fetch && QS.cartAddUrl) document.addEventListener('submit', async event => {
  const form = event.target.closest('[data-card-form]');
  const button = event.submitter;
  if (!form || !button?.matches('[data-card-add]')) return;
  event.preventDefault();
  button.classList.add('busy');
  const body = new URLSearchParams(new FormData(form)); body.delete('return_to');
  try {
    const response = await fetch(`${QS.cartAddUrl}.js`, {method: 'POST', headers: {Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest'}, body});
    const item = await response.json();
    if (!response.ok) throw new Error(item.description || response.status);
    const cart = await (await fetch(`${QS.cartUrl}.js`, {headers: {Accept: 'application/json'}})).json();
    setCount(cart.item_count);
    showToast(item.product_title || item.title);
    button.classList.add('ok'); setTimeout(() => button.classList.remove('ok'), 1400);
  } catch {
    location.assign(form.closest('.qs-card').querySelector('a.t3').href);
  } finally {
    button.classList.remove('busy');
  }
});

/* ---------- cart page: quantities and Remove update in place, no reload ---------- */
if ($('[data-cart-form]')) {
  let timer, request = 0;
  // Send the change, then swap in the cart markup from the page Shopify answers with.
  const refresh = async (send, fallback, refocus) => {
    const current = ++request;
    const form = $('[data-cart-form]');
    form?.classList.add('busy');
    try {
      const response = await send();
      if (!response.ok) throw new Error(response.status);
      const next = new DOMParser().parseFromString(await response.text(), 'text/html');
      if (current !== request) return;
      const note = $('.qs-sum textarea')?.value, noteOpen = $('.qs-sum details')?.open;
      for (const selector of ['.qs-head', '.qs-cart']) {
        const from = $(selector, next), to = $(selector);
        if (!from || !to) throw new Error('cart markup missing');
        to.replaceWith(document.importNode(from, true));
      }
      const textarea = $('.qs-sum textarea');
      if (textarea && note !== undefined) { textarea.value = note; $('.qs-sum details').open = noteOpen; }
      setCount(Number($('[data-cart-count]', next)?.textContent) || 0);
      (refocus && $(refocus) || $('.qs-cart a, .qs-cart button'))?.focus({preventScroll: true});
    } catch {
      if (current === request) fallback();
    } finally {
      if (current === request) $('[data-cart-form]')?.classList.remove('busy');
    }
  };
  document.addEventListener('change', event => {
    const form = event.target.closest('[data-cart-form]');
    if (!form || !event.target.matches('[data-auto]')) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const active = document.activeElement?.closest?.('.qs-line');
      const line = active ? $$('.qs-line').indexOf(active) + 1 : 0;
      const step = document.activeElement?.dataset?.qty;
      const refocus = line && `.qs-line:nth-of-type(${line + 1}) ${step ? `[data-qty="${step}"]` : 'input'}`;
      refresh(() => fetch(form.action, {method: 'POST', body: new URLSearchParams(new FormData(form)), headers: {'X-Requested-With': 'XMLHttpRequest'}}), () => form.submit(), refocus);
    }, 350);
  });
  document.addEventListener('click', event => {
    const remove = event.target.closest('.qs-line .rm');
    if (!remove || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    clearTimeout(timer);
    refresh(() => fetch(remove.href, {headers: {'X-Requested-With': 'XMLHttpRequest'}}), () => location.assign(remove.href));
  });
}

/* ---------- collection: categories, sort and page links swap the list in place, no reload ---------- */
if ($('#products')) {
  let request = 0;
  const showList = async (url, push) => {
    const current = ++request;
    $('#products').classList.add('busy');
    try {
      const response = await fetch(url, {headers: {'X-Requested-With': 'XMLHttpRequest'}});
      if (!response.ok) throw new Error(response.status);
      const next = new DOMParser().parseFromString(await response.text(), 'text/html');
      if (current !== request) return;
      const head = $('.qs-head', next), list = $('#products', next);
      if (!head || !list) throw new Error('list markup missing');
      $('.qs-head').replaceWith(document.importNode(head, true));
      $('#products').replaceWith(document.importNode(list, true));
      document.title = next.title;
      if (push) history.pushState({qsList: true}, '', url);
      $('#products').scrollIntoView({behavior: RM ? 'auto' : 'smooth', block: 'start'});
    } catch {
      if (current === request) location.assign(url);
    }
  };
  document.addEventListener('click', event => {
    const link = event.target.closest('#products .qs-chip, #products .qs-pages a');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
    event.preventDefault();
    if (link.getAttribute('aria-current') !== 'page') showList(link.href, true);
  });
  document.addEventListener('change', event => {
    if (!event.target.matches('[data-sort]')) return;
    const url = new URL(location.href);
    url.searchParams.set('sort_by', event.target.value); url.searchParams.delete('page'); url.hash = 'products';
    showList(url.href, true);
  });
  addEventListener('popstate', () => showList(location.href, false));
}
}
