// Renders the theme's qs-v2 layout, templates and sections with local sample products and a cookie cart.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Liquid } from 'liquidjs';

const PORT = Number(process.env.PORT || 9293);
// On a host (Render sets RENDER) the preview listens publicly; PREVIEW_PASSWORD, when set, puts a password on every page.
const HOSTED = Boolean(process.env.RENDER || process.env.PREVIEW_HOSTED);
const HOST = HOSTED ? '0.0.0.0' : '127.0.0.1';
const PASSWORD = process.env.PREVIEW_PASSWORD || '';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const IMG_DIR = path.join(ROOT, 'claude/Q Sauce Staging Assets');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

/* ---------- catalogue from the dated capture of the live store ---------- */
// Products, variants, prices, stock and collection membership come from the storefront snapshot (see claude/data/shopqsauce/README.md).
const SNAPSHOT_DIR = path.join(ROOT, 'claude/data/shopqsauce/2026-12-29');
const LIVE_IMG_DIR = path.join(ROOT, 'claude/local-preview/live-images');
const HIDDEN_COLLECTIONS = ['frontpage'];
const csvRows = (text) => text.trim().split(/\r?\n/).slice(1).map((line) => line.replace(/^"|"$/g, '').split('","'));
// Store descriptions keep only plain text tags; attributes and anything else are dropped.
const DESCRIPTION_TAGS = new Set(['p', 'strong', 'em', 'ul', 'ol', 'li', 'br', 'h2', 'h3', 'h4']);
const cleanDescription = (html) => String(html ?? '').replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<(script|style)[\s\S]*?<\/\1>/gi, '')
  .replace(/<(\/?)([a-z0-9]+)[^>]*>/gi, (tag, slash, name) => (DESCRIPTION_TAGS.has(name.toLowerCase()) ? `<${slash}${name.toLowerCase()}>` : ''))
  .replace(/<p>(\s|&nbsp;)*<\/p>/g, '');
const toCents = (amount) => (amount == null || amount === '' ? null : Math.round(parseFloat(amount) * 100));
const SORT_OPTIONS = [
  ['manual', 'Featured'], ['best-selling', 'Best selling'], ['title-ascending', 'Alphabetically, A-Z'], ['title-descending', 'Alphabetically, Z-A'],
  ['price-ascending', 'Price, low to high'], ['price-descending', 'Price, high to low'],
].map(([value, name]) => ({ value, name }));

function loadCatalogue() {
  const snapshot = JSON.parse(fs.readFileSync(path.join(SNAPSHOT_DIR, 'storefront.json'), 'utf8'));
  // Image id -> staged local file, where the staging assets hold a copy; other images were downloaded to live-images.
  const staged = {};
  for (const row of csvRows(fs.readFileSync(path.join(SNAPSHOT_DIR, 'images.csv'), 'utf8'))) {
    if (row[0] === 'product' && row[8]) staged[row[2]] = row[8].replace('claude/Q Sauce Staging Assets/', '');
  }
  const downloaded = Object.fromEntries((fs.existsSync(LIVE_IMG_DIR) ? fs.readdirSync(LIVE_IMG_DIR) : []).map(name => [name.replace(/\.\w+$/, ''), name]));
  const imageSrc = (item) => (staged[item.id] ? `/img/${encodeURI(staged[item.id])}` : downloaded[item.id] ? `/live-img/${downloaded[item.id]}` : item.src);

  const products = {}, variants = {};
  for (const item of snapshot.products) {
    const images = [...item.images].sort((a, b) => a.position - b.position)
      .map(image => ({ id: String(image.id), src: imageSrc(image), alt: item.title, width: image.width, height: image.height }));
    const product = {
      id: String(item.id), handle: item.handle, title: item.title, url: `/products/${item.handle}`, type: item.product_type, vendor: item.vendor, tags: item.tags,
      description: cleanDescription(item.body_html), featured_image: images[0] ?? null, images, collections: [],
    };
    product.variants = item.variants.map(variant => ({
      id: String(variant.id), title: variant.title, options: [variant.option1, variant.option2, variant.option3].filter(value => value != null),
      price: toCents(variant.price), compare_at_price: toCents(variant.compare_at_price), available: variant.available, sku: variant.sku,
      featured_image: variant.featured_image ? images.find(image => image.id === String(variant.featured_image.id)) ?? null : null,
    }));
    const prices = product.variants.map(variant => variant.price);
    const compares = product.variants.map(variant => variant.compare_at_price).filter(value => value != null);
    const first = product.variants.find(variant => variant.available) ?? product.variants[0];
    Object.assign(product, {
      price: Math.min(...prices), price_min: Math.min(...prices), price_max: Math.max(...prices), price_varies: Math.min(...prices) !== Math.max(...prices),
      compare_at_price: compares.length ? Math.min(...compares) : null, available: product.variants.some(variant => variant.available),
      has_only_default_variant: product.variants.length === 1 && product.variants[0].title === 'Default Title',
      selected_or_first_available_variant: first,
    });
    product.options_with_values = product.has_only_default_variant ? []
      : item.options.map(option => ({ name: option.name, position: option.position, values: option.values, selected_value: first.options[option.position - 1] }));
    for (const variant of product.variants) variants[variant.id] = { product, variant };
    products[item.handle] = product;
  }

  const collections = {};
  for (const item of snapshot.collections) {
    const members = (snapshot.membership[item.handle] ?? []).map(handle => products[handle]).filter(Boolean);
    const collection = { id: String(item.id), handle: item.handle, title: item.title, url: `/collections/${item.handle}`, description: cleanDescription(item.description), products: members };
    collections[item.handle] = collection;
    if (!HIDDEN_COLLECTIONS.includes(item.handle)) for (const product of members) product.collections.push(collection);
  }
  const all = { handle: 'all', title: 'Products', url: '/collections/all', description: '', products: Object.values(products) };
  for (const c of [...Object.values(collections), all]) {
    Object.assign(c, { products_count: c.products.length, all_products_count: c.products.length, sort_options: SORT_OPTIONS, default_sort_by: 'manual', sort_by: '' });
  }
  const listed = Object.values(collections).filter(c => c.products.length && !HIDDEN_COLLECTIONS.includes(c.handle));
  const list = Object.assign(listed, collections, { all });
  return { products, collections: list, variants };
}

/* ---------- liquid engine with the Shopify bits the theme uses ---------- */
const engine = new Liquid({ root: path.join(ROOT, 'snippets'), extname: '.liquid', jsTruthy: false });
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));
const money = cents => `$${(Number(cents) / 100).toFixed(2)}`;
engine.registerFilter('asset_url', name => `/assets/${name}`);
engine.registerFilter('stylesheet_tag', url => `<link rel="stylesheet" href="${url}">`);
engine.registerFilter('image_url', image => image?.src ?? '');
engine.registerFilter('money', money);
engine.registerFilter('pluralize', (count, one, many) => (Number(count) === 1 ? one : many));
engine.registerFilter('handle', value => String(value ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
engine.registerFilter('payment_button', () => '<button type="button" class="qs-mock-pay" style="width:100%;height:52px;border-radius:99px;background:#1A1410;color:#F5F1E8;font:600 15px Inter,Arial">Buy it now (Shopify button, preview stand-in)</button>');
engine.registerFilter('structured_data', () => '{}');
engine.registerFilter('placeholder_svg_tag', () => '<svg viewBox="0 0 10 10"></svg>');
engine.registerFilter('default_errors', () => '');

const splitArgs = args => args.match(/(?:'[^']*'|"[^"]*"|[^,])+/g)?.map(part => part.trim()) ?? [];
const blockTag = (name, render) => engine.registerTag(name, {
  parse(tagToken, remainTokens) {
    this.args = tagToken.args;
    this.templates = [];
    const stream = this.liquid.parser.parseStream(remainTokens)
      .on(`tag:end${name}`, () => stream.stop())
      .on('template', template => this.templates.push(template))
      .on('end', () => { throw new Error(`tag ${name} not closed`); });
    stream.start();
  },
  render,
});
// {% form 'product', product, id: x, class: 'y' %}
blockTag('form', function* (ctx, emitter) {
  const [typeArg, ...rest] = splitArgs(this.args);
  const type = typeArg.replace(/['"]/g, '');
  const attrs = {};
  for (const part of rest) {
    const named = part.match(/^([\w-]+)\s*:\s*(.+)$/);
    if (named) attrs[named[1]] = this.liquid.evalValueSync(named[2], ctx);
  }
  const posted = type === 'contact' && ctx.getSync(['mock_contact_posted']) === true;
  const action = { product: '/cart/add', contact: '/contact#contact_form' }[type] ?? '/';
  ctx.push({ form: { 'posted_successfully?': posted, errors: null } });
  emitter.write(`<form method="post" action="${action}" accept-charset="UTF-8"${Object.entries(attrs).map(([key, value]) => ` ${key}="${escape(value)}"`).join('')}>`);
  yield this.liquid.renderer.renderTemplates(this.templates, ctx, emitter);
  emitter.write('</form>');
  ctx.pop();
});
// {% paginate collection.products by 16 %}
blockTag('paginate', function* (ctx, emitter) {
  const [, expression, sizeArg] = this.args.match(/^(\S+)\s+by\s+(\S+)/);
  const size = Number(this.liquid.evalValueSync(sizeArg, ctx));
  const parts = expression.split('.');
  const items = [...(this.liquid.evalValueSync(expression, ctx) ?? [])];
  const query = new URLSearchParams(ctx.getSync(['mock_query']) ?? '');
  const pages = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(pages, Math.max(1, Number(query.get('page')) || 1));
  const link = page => { query.set('page', page); return { title: String(page), url: `?${query}`, is_link: true }; };
  const paginate = {
    current_page: current, pages, page_size: size, items: items.length,
    previous: current > 1 ? link(current - 1) : null, next: current < pages ? link(current + 1) : null,
    parts: Array.from({ length: pages }, (_, i) => (i + 1 === current ? { title: String(i + 1), is_link: false } : link(i + 1))),
  };
  const page = items.slice((current - 1) * size, current * size);
  const scope = { paginate };
  if (parts.length === 1) scope[parts[0]] = page;
  else scope[parts[0]] = { ...this.liquid.evalValueSync(parts[0], ctx), [parts[1]]: page };
  ctx.push(scope);
  yield this.liquid.renderer.renderTemplates(this.templates, ctx, emitter);
  ctx.pop();
});

const routes = {
  root_url: '/', all_products_collection_url: '/collections/all', collections_url: '/collections',
  cart_url: '/cart', cart_add_url: '/cart/add', search_url: '/search',
};
const schemaTag = /{%-?\s*schema\s*-?%}([\s\S]+?){%-?\s*endschema\s*-?%}/;
async function renderTemplate(name, cat, cart, context = {}) {
  const template = JSON.parse(read(`templates/${name}.json`));
  const globals = {
    routes, shop: { name: 'Q Sauce', money_format: '${{amount}}' }, cart, settings: {},
    all_products: cat.products, collections: cat.collections,
    request: { locale: { iso_code: 'en' }, design_mode: false }, template: { name: name.split('.')[0] },
    current_page: 1, page_title: 'Q Sauce | Local theme preview', canonical_url: '/', ...context,
  };
  const body = [];
  for (const id of template.order) {
    const { type, settings = {} } = template.sections[id];
    const source = read(`sections/${type}.liquid`);
    const schema = JSON.parse(source.match(schemaTag)[1]);
    const resolved = {};
    for (const field of (schema.settings ?? []).filter(item => item.id)) {
      const value = settings[field.id] ?? field.default;
      if (field.type === 'product') resolved[field.id] = cat.products[value];
      else if (field.type === 'collection') resolved[field.id] = cat.collections[value];
      else resolved[field.id] = value;
    }
    const section = { id, settings: resolved, blocks: [] };
    body.push(await engine.parseAndRender(source.replace(schemaTag, ''), { section }, { globals }));
  }
  // The Dawn meta-tags snippet needs objects the mock does not have.
  const layout = read(`layout/${template.layout}.liquid`).replace("{% render 'meta-tags' %}", '');
  return engine.parseAndRender(layout, { content_for_layout: body.join('\n'), content_for_header: '' }, { globals });
}

/* ---------- mock cart ---------- */
function readCart(request, variants) {
  const cookie = request.headers.cookie?.split(';').map(item => item.trim()).find(item => item.startsWith('qs_mock_cart='));
  if (!cookie) return {};
  try {
    const entries = Object.entries(JSON.parse(decodeURIComponent(cookie.slice('qs_mock_cart='.length))));
    return Object.fromEntries(entries.filter(([key, value]) => Object.hasOwn(variants, key) && Number.isInteger(value) && value > 0 && value <= 99));
  } catch {
    return {};
  }
}
function cartObject(lines, variants) {
  const items = Object.entries(lines).map(([id, quantity], index) => {
    const { product, variant } = variants[id];
    const title = product.has_only_default_variant ? product.title : `${product.title} - ${variant.title}`;
    return {
      id, key: id, title, product, variant, quantity, url: product.url, image: variant.featured_image ?? product.featured_image,
      final_price: variant.price, original_price: variant.price, final_line_price: variant.price * quantity, original_line_price: variant.price * quantity,
      url_to_remove: `/cart/change?line=${index + 1}&quantity=0`, properties: [], line_level_discount_allocations: [], product_title: product.title,
    };
  });
  const total = items.reduce((sum, item) => sum + item.final_line_price, 0);
  return {
    items, item_count: items.reduce((sum, item) => sum + item.quantity, 0), total_price: total, items_subtotal_price: total,
    note: '', cart_level_discount_applications: [],
  };
}
async function readBody(request) {
  let body = '';
  for await (const chunk of request) {
    body += chunk;
    if (body.length > 16384) throw Object.assign(new Error('Body too large'), { status: 413 });
  }
  // Multipart (FormData from fetch) and urlencoded bodies both carry simple name/value pairs here.
  if (/multipart\/form-data/.test(request.headers['content-type'] ?? '')) {
    const params = new URLSearchParams();
    for (const match of body.matchAll(/name="([^"]+)"\r\n\r\n([\s\S]*?)\r\n--/g)) params.append(match[1], match[2]);
    return params;
  }
  return new URLSearchParams(body);
}

const samplePage = {
  title: 'Sample page', url: '/pages/sample',
  content: '<p>This is sample page content for the local preview. Real pages from Shopify show their own text here.</p><h2>A heading inside the page</h2><p>Body text sits in a comfortable column so long pages stay easy to read. <a href="/collections/all">A text link looks like this.</a></p><ul><li>First sample point</li><li>Second sample point</li><li>Third sample point</li></ul><blockquote>A pulled quote gets the ticket treatment.</blockquote><h3>A smaller heading</h3><p>More sample text to show paragraph spacing.</p>',
};
const sampleBlog = (cat) => {
  const blog = { title: 'News', url: '/blogs/news', handle: 'news' };
  blog.articles = ['First sample story', 'Second sample story', 'Third sample story'].map((title, i) => ({
    title, url: `/blogs/news/sample-${i + 1}`, handle: `sample-${i + 1}`, author: 'Q Sauce', published_at: `2026-0${i + 1}-15T12:00:00Z`,
    image: Object.values(cat.products)[i].featured_image, excerpt_or_content: samplePage.content, content: samplePage.content,
  }));
  return blog;
};

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const PAGE_HEADERS = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' };
const JSON_HEADERS = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
function sendFile(response, baseDir, relative) {
  const file = path.resolve(baseDir, relative);
  if (!file.startsWith(baseDir + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    response.writeHead(404).end('Not found');
    return;
  }
  response.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(response);
}
const sortProducts = (products, sortBy) => {
  const sorted = [...products];
  if (sortBy === 'title-ascending') sorted.sort((a, b) => a.title.localeCompare(b.title));
  if (sortBy === 'title-descending') sorted.sort((a, b) => b.title.localeCompare(a.title));
  if (sortBy === 'price-ascending') sorted.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-descending') sorted.sort((a, b) => b.price - a.price);
  return sorted;
};

http.createServer(async (request, response) => {
  try {
    if (request.url === '/healthz') return response.writeHead(200, { 'Content-Type': 'text/plain' }).end('ok');
    response.setHeader('X-Robots-Tag', 'noindex, nofollow');
    if (PASSWORD) {
      const given = Buffer.from((request.headers.authorization || '').replace(/^Basic /, ''), 'base64').toString().split(':').slice(1).join(':');
      if (given !== PASSWORD) return response.writeHead(401, { 'WWW-Authenticate': 'Basic realm="Q Sauce design preview"', 'Content-Type': 'text/plain; charset=utf-8' }).end('Password required.');
    }
    const parsed = new URL(request.url, 'http://127.0.0.1');
    const url = decodeURIComponent(parsed.pathname).replace(/(.)\/$/, '$1');
    const query = parsed.searchParams;
    if (url.startsWith('/assets/')) return sendFile(response, path.join(ROOT, 'assets'), url.slice(8));
    if (url.startsWith('/img/')) return sendFile(response, IMG_DIR, url.slice(5));
    if (url === '/banner-options.html') return sendFile(response, path.dirname(fileURLToPath(import.meta.url)), 'banner-options.html');
    if (url.startsWith('/live-img/')) return sendFile(response, LIVE_IMG_DIR, url.slice(10));

    const cat = loadCatalogue();
    const lines = readCart(request, cat.variants);
    const saveCart = (updated) => `qs_mock_cart=${encodeURIComponent(JSON.stringify(updated))}; Path=/; HttpOnly; SameSite=Lax`;
    const redirect = (location, updated) => response.writeHead(303, { Location: location, ...(updated && { 'Set-Cookie': saveCart(updated) }) }).end();

    if (request.method === 'POST') {
      const form = await readBody(request);
      if (url === '/cart/add' || url === '/cart/add.js') {
        const id = form.get('id');
        const quantity = Math.max(1, parseInt(form.get('quantity'), 10) || 1);
        const ajax = url.endsWith('.js');
        if (!Object.hasOwn(cat.variants, id)) {
          return ajax ? response.writeHead(422, JSON_HEADERS).end(JSON.stringify({ status: 422, description: 'That product could not be found.' }))
            : response.writeHead(404).end('Product not found');
        }
        lines[id] = Math.min((lines[id] ?? 0) + quantity, 99);
        if (!ajax) return redirect(form.get('return_to') === '/checkout' ? '/checkout' : '/cart', lines);
        const item = cartObject({ [id]: quantity }, cat.variants).items[0];
        return response.writeHead(200, { ...JSON_HEADERS, 'Set-Cookie': saveCart(lines) })
          .end(JSON.stringify({ id, title: item.title, product_title: item.product_title, quantity }));
      }
      if (url === '/cart/clear') return redirect('/cart', {});
      if (url === '/cart') {
        const updates = form.getAll('updates[]');
        const updated = {};
        Object.keys(lines).forEach((id, index) => {
          const quantity = Math.min(99, Math.max(0, parseInt(updates[index] ?? lines[id], 10) || 0));
          if (quantity > 0) updated[id] = quantity;
        });
        return redirect(form.has('checkout') ? '/checkout' : '/cart', updated);
      }
      if (url === '/contact') return redirect('/pages/contact?contact_posted=true');
      return response.writeHead(405).end();
    }
    if (request.method !== 'GET') return response.writeHead(405).end();

    if (url === '/cart/change') {
      const id = Object.keys(lines)[Number(query.get('line')) - 1];
      const quantity = Math.min(99, Math.max(0, parseInt(query.get('quantity'), 10) || 0));
      if (id && quantity === 0) delete lines[id]; else if (id) lines[id] = quantity;
      return redirect('/cart', lines);
    }
    const cart = cartObject(lines, cat.variants);
    if (url === '/cart.js') return response.writeHead(200, JSON_HEADERS).end(JSON.stringify({ item_count: cart.item_count, total_price: cart.total_price }));

    const render = (name, context) => renderTemplate(name, cat, cart, { mock_query: query.toString(), current_page: Number(query.get('page')) || 1, ...context });
    const product = cat.products[url.slice('/products/'.length)];
    const collection = url.startsWith('/collections/') ? cat.collections[url.slice('/collections/'.length)] : null;
    let html, status = 200;
    if (url === '/') html = await render('index');
    else if (url === '/cart') html = await render('cart', { page_title: 'Your cart' });
    else if (url === '/checkout') html = '<!doctype html><meta charset="utf-8"><title>Checkout</title><body style="font:16px/1.5 Arial;padding:40px;background:#F5F1E8"><h1>Checkout is not part of the local preview</h1><p>On the real store this is Shopify checkout.</p><a href="/cart">Back to the cart</a>';
    else if (url === '/collections') html = await render('list-collections', { page_title: 'Collections' });
    else if (url.startsWith('/products/') && product) {
      const variant = product.variants.find(item => item.id === query.get('variant')) ?? product.variants[0];
      const options = product.options_with_values.map(option => ({ ...option, selected_value: variant.options[option.position - 1] }));
      html = await render('product', { product: { ...product, selected_or_first_available_variant: variant, options_with_values: options }, page_title: product.title });
    } else if (collection) {
      const sortBy = query.get('sort_by') ?? '';
      html = await render('collection', { collection: { ...collection, sort_by: sortBy, products: sortProducts(collection.products, sortBy) }, page_title: collection.title });
    } else if (url === '/search') {
      const terms = (query.get('q') ?? '').trim();
      const words = terms.toLowerCase().split(/\s+/).filter(Boolean);
      const results = words.length ? Object.values(cat.products).filter(item => words.every(word => item.title.toLowerCase().includes(word)))
        .map(item => ({ ...item, object_type: 'product' })) : [];
      html = await render('search', { search: { performed: words.length > 0, terms, results, results_count: results.length }, page_title: 'Search' });
    } else if (url === '/pages/contact') {
      html = await render('page.contact', { page: { title: 'Contact', content: '', url }, mock_contact_posted: query.get('contact_posted') === 'true', page_title: 'Contact' });
    } else if (url === '/pages/sample') html = await render('page', { page: samplePage, page_title: samplePage.title });
    else if (url === '/blogs/news') html = await render('blog', { blog: sampleBlog(cat), page_title: 'News' });
    else if (url.startsWith('/blogs/news/')) {
      const blog = sampleBlog(cat);
      const article = blog.articles.find(item => item.url === url);
      if (article) html = await render('article', { blog, article, page_title: article.title });
    }
    if (!html) { status = 404; html = await render('404', { page_title: 'Page not found' }); }
    response.writeHead(status, PAGE_HEADERS).end(html);
  } catch (error) {
    console.error(error);
    response.writeHead(error.status ?? 500, { 'Content-Type': 'text/plain; charset=utf-8' }).end(HOSTED ? 'The preview could not render this page.' : `The local preview could not render this page.\n\n${error.stack ?? error}`);
  }
}).listen(PORT, HOST, () => console.log(`Q Sauce theme preview: http://${HOST}:${PORT}`));
