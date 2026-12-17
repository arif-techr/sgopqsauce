// Static design preview of the Q Sauce home page: no Shopify login needed.
// Renders the real qs-* theme sections with the staging images into preview/index.html.
// Run:  node claude/preview-tool/render.js   (needs: npm i liquidjs)
const fs = require('fs'), path = require('path');
const { Liquid, Tag, Hash } = require('liquidjs');
const T = path.join(__dirname, '..', '..');
const LIVE = 'https://shopqsauce.com';
// live prices captured from shopqsauce.com/products.json on 2026-12-17
const PRICES = {'bbq-rub-tins-gift-set':21,'bbq-log-book':5,'outset-rosewood-spatula':18,'outset-rosewood-meat-hook':12,'outset-grill-gloves':28,'grill-master-gift-box-1':76.95,'whole-hog-gift-box':51.95,'sauce-sampler':46,'ole-smokey-bbq-rub':11.99,'q-sauce-gold':11.99,'q-sauce-original-gallon-size':75,'q-sauce-spicy-gallon-size':75,'moo-cow-steak-rub':11.99,'q-sauce-gift-card-1':15,'q-sauce-gift-card':15,'moo-cow-brisket-collection':24.5,'whole-hog-collection':57.5,'yardbird-collection':45.5,'rub-trio-gift-box':35,'q-sauce-grand-reserve':12.99,'q-sauce-snap-back-cap-1':25,'q-sauce-apron':65,'q-sauce-rtic-tumbler':25,'q-sauce-snap-back-cap':25,'tailgate-special':115,'half-case-assorted-rubs':70,'grill-master-starter-kit':45,'ultimate-rub-kit':70,'the-longhorn-brisket-rub':11.99,'the-clucker-poultry-rub':11.99,'honey-pecan-bbq-rub':11.99,'ole-faithful-all-purpose-bbq-rub':11.99,'q-sauce-spicy':10.99,'q-sauce-original':10.99,'honey-pecan-bbq-rub-tin':6.99,'the-clucker-tin':6.99,'moo-cow-steak-rub-tin':6.99};
const NOTES = {'q-sauce-original':'Sweet and tangy.','q-sauce-spicy':'Sweet, tangy heat.','q-sauce-gold':'Carolina-style mustard sauce.','q-sauce-grand-reserve':'Limited small-batch release.','the-longhorn-brisket-rub':'Built for brisket.','moo-cow-steak-rub':'Made for steak.','the-clucker-poultry-rub':'Poultry rub with apple and cherry.','honey-pecan-bbq-rub':'For ribs and seafood.','ole-smokey-bbq-rub':'For building bark.','ole-faithful-all-purpose-bbq-rub':'The all-purpose rub.'};
const ASSETS = 'claude/Q Sauce Staging Assets';

// ---------- mock catalogue from the asset inventory ----------
function parseCSV(s) {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < s.length; i++) { const c = s[i];
    if (q) { if (c === '"' && s[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && s[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; } else f += c; }
  if (f || row.length) { row.push(f); rows.push(row); } return rows;
}
const rows = parseCSV(fs.readFileSync(path.join(T, ASSETS, 'Asset inventory.csv'), 'utf8')).slice(1).filter(r => r[0]);
const products = {}; const byFolder = {};
for (const r of rows) {
  const [file, title, , price, page] = r;
  const m = /products\/([^/?]+)/.exec(page); if (!m || /label-detail/.test(file)) continue;
  const handle = m[1];
  const p = { handle, title, url: LIVE + '/products/' + handle, price_min: Math.round((PRICES[handle] ?? parseFloat(price || '0')) * 100), price: 0,
    price_varies: false, available: !/scratch|foodservice/.test(handle), has_only_default_variant: !/pack|gift-card/.test(handle),
    compare_at_price: 0, description: `<p>${NOTES[handle] || ''} (Draft line: the product description from Shopify shows here on the real site.)</p>`,
    featured_image: { src: '../' + ASSETS + '/' + file, alt: '' }, selected_or_first_available_variant: { id: 1 } };
  p.price = p.price_min; products[handle] = p;
  const folder = file.split('/')[0]; (byFolder[folder] = byFolder[folder] || []).push(p);
}
const coll = (handle, list) => ({ handle, url: LIVE + '/collections/' + handle, products: list, products_count: list.length });
const collections = {
  sauces: coll('sauces', byFolder['01-sauces']), rubs: coll('rubs', byFolder['02-rubs']),
  kits: coll('kits', [...byFolder['04-kits'], products['ultimate-rub-kit']]),
  'gift-boxes': coll('gift-boxes', [...byFolder['06-gift-boxes'], ...byFolder['05-gift-cards']]),
  'smoking-grilling-tools': coll('smoking-grilling-tools', byFolder['07-grilling-tools']), merch: coll('merch', byFolder['08-merch']),
};

const MENU = { links: [['Sauces','sauces'],['Rubs','rubs'],['Merch','merch'],['Gift Boxes','gift-boxes']].map(([title,h]) => ({ title, url: LIVE + '/collections/' + h, current: false })) };
const GLOBALS = { routes: { all_products_collection_url: LIVE + '/collections/all', root_url: '#', cart_url: LIVE + '/cart' }, shop: { name: 'Q Sauce' }, cart: { item_count: 0 }, request: { design_mode: false, page_type: 'index' } };

// ---------- liquid engine with Shopify-ish filters/tags ----------
const engine = new Liquid({ root: [path.join(T, 'snippets')], extname: '.liquid', strictFilters: false, jsTruthy: false });
const kw = (args) => Object.fromEntries(args.filter(Array.isArray));
engine.registerFilter('money', (c) => '$' + (Number(c || 0) / 100).toFixed(2));
engine.registerFilter('image_url', (img) => (img && img.src) || '');
engine.registerFilter('image_tag', (src, ...a) => { const o = kw(a); delete o.widths; delete o.sizes;
  return `<img src="${src}" ${Object.entries(o).map(([k, v]) => `${k}="${String(v).replace(/"/g, '&quot;')}"`).join(' ')}>`; });
engine.registerFilter('placeholder_svg_tag', (_, cls) => `<svg class="${cls || ''}" viewBox="0 0 100 100" style="background:#ddd"></svg>`);
engine.registerFilter('asset_url', (n) => '../assets/' + n);
engine.registerFilter('stylesheet_tag', (u) => `<link rel="stylesheet" href="${u}">`);
engine.registerFilter('abs', (n) => Math.abs(Number(n)));
engine.registerTag('schema', { parse(t, rem) { this.tpls = []; const s = this.liquid.parser.parseStream(rem); s.on('tag:endschema', () => s.stop()).on('template', () => {}).on('end', () => { throw new Error('no endschema'); }); s.start(); }, render() { return ''; } });
engine.registerTag('form', { parse(t, rem) { this.tpls = []; const s = this.liquid.parser.parseStream(rem); s.on('tag:endform', () => s.stop()).on('template', (x) => this.tpls.push(x)).on('end', () => { throw new Error('no endform'); }); s.start(); },
  *render(ctx, emitter) { emitter.write('<form onsubmit="this.querySelector(\'button\').textContent=\'Preview only\';return false">'); yield this.liquid.renderer.renderTemplates(this.tpls, ctx, emitter); emitter.write('</form>'); } });

function schemaOf(src) { const m = /{% schema %}([\s\S]*?){% endschema %}/.exec(src); return JSON.parse(m[1]); }
function resolve(def, v) { if (v === undefined) v = def.default;
  if (def.type === 'product') return products[v] || '';
  if (def.type === 'collection') return collections[v] || '';
  if (def.type === 'link_list') return MENU;
  if (def.type === 'image_picker') return def.id === 'logo' ? { src: '../' + ASSETS + '/00-brand/q-sauce-logo-full-color.png', alt: 'Q Sauce' } : '';
  if (typeof v === 'string' && v.startsWith('shopify://')) return LIVE + '/' + v.slice(10);
  return v === undefined ? '' : v; }
function settingsFor(defs, vals) { const o = {}; for (const d of defs || []) if (d.id) o[d.id] = resolve(d, (vals || {})[d.id]); return o; }

async function renderSection(id, data) {
  const src = fs.readFileSync(path.join(T, 'sections', data.type + '.liquid'), 'utf8');
  const sch = schemaOf(src);
  const blocks = (data.block_order || []).filter((bid) => sch.blocks).map((bid) => { const b = data.blocks[bid]; const bd = sch.blocks.find((x) => x.type === b.type);
    return { id: bid, type: b.type, settings: settingsFor(bd.settings, b.settings), shopify_attributes: '' }; });
  const section = { id, settings: settingsFor(sch.settings, data.settings), blocks };
  const body = src.replace(/{% schema %}[\s\S]*{% endschema %}/, '');
  const html = await engine.parseAndRender(body, { section, ...GLOBALS });
  return `<div id="shopify-section-${id}" class="${sch.class || ''}">${html}</div>`;
}

(async () => {
  const sd = JSON.parse(fs.readFileSync(path.join(T, 'config/settings_data.json'), 'utf8'));
  const preset = sd.presets[sd.current];
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(',');
  const schemeCSS = Object.entries(preset.color_schemes).map(([k, v]) => `.color-${k}{--color-background:${hex(v.settings.background)};--color-foreground:${hex(v.settings.text)};--color-button:${hex(v.settings.button)};--color-button-text:${hex(v.settings.button_label)};}`).join('\n');
  const idx = JSON.parse(fs.readFileSync(path.join(T, 'templates/index.json'), 'utf8'));
  const head = JSON.parse(fs.readFileSync(path.join(T, 'sections/header-group.json'), 'utf8'));
  const header = await renderSection('header', head.sections.header);
  const pre = await engine.parseAndRender("{% render 'qs-preloader' %}", GLOBALS);
  const foot = JSON.parse(fs.readFileSync(path.join(T, 'sections/footer-group.json'), 'utf8'));
  let main = ''; for (const id of idx.order) main += await renderSection(id, idx.sections[id]);
  const wm = await renderSection('wordmark', foot.sections.wordmark);
  const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Q Sauce — design preview</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Oswald:wght@500;700&display=swap" rel="stylesheet">
<style>
:root{--font-heading-family:Oswald,'Arial Narrow',sans-serif;--font-body-family:Inter,Arial,sans-serif}
html{font-size:62.5%}body{margin:0;font-family:var(--font-body-family);font-size:1.6rem;color:#1A1410;background:#F5F1E8}
*,*::before,*::after{box-sizing:border-box}img{max-width:100%;display:block}
.page-width{max-width:130rem;margin:0 auto;padding:0 1.5rem}@media(min-width:750px){.page-width{padding:0 5rem}}
.mock-bar{background:#1A1410;color:#F5F1E8;text-align:center;font-size:1.3rem;padding:.8rem;letter-spacing:.06em}
.mock-header{display:flex;align-items:center;justify-content:space-between;padding:1.6rem 5rem;background:#F5F1E8;border-bottom:1px solid rgba(26,20,16,.12);position:sticky;top:0;z-index:50}
.mock-header img{height:4.4rem;width:auto}.mock-header nav{display:flex;gap:3rem;font-family:var(--font-heading-family);text-transform:uppercase;letter-spacing:.06em;font-size:1.5rem}
@media(max-width:749px){.mock-header nav{display:none}.mock-header{padding:1.2rem 1.5rem}}.mock-foot{background:#1A1410;color:#F5F1E8;padding:3rem 5rem;font-size:1.3rem;opacity:.9}
${schemeCSS}
</style>
<link rel="stylesheet" href="../assets/lenis.css"><link rel="stylesheet" href="../assets/qsauce-brand.css"><link rel="stylesheet" href="../assets/qsauce-sections.css">
</head><body>
${pre}${header}
<main>${main}</main>${wm}<div class="mock-foot">Design preview · the Shopify footer (newsletter, links, policies) appears here on the real site.</div>
<script src="../assets/gsap.min.js"></script><script src="../assets/ScrollTrigger.min.js"></script><script src="../assets/SplitText.min.js"></script><script src="../assets/lenis.min.js"></script>
<script src="../assets/qsauce-motion.js"></script><script src="../assets/qsauce-sections.js"></script>
</body></html>`;
  const out = path.join(T, 'preview'); fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'index.html'), page);
  console.log('rendered', idx.order.length, 'sections,', page.length, 'bytes');
})().catch((e) => { console.error(e); process.exit(1); });
