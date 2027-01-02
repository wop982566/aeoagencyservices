// Site search. Loaded the first time somebody opens it (button or the / key), so no page pays for it.
// Rows come from search.json: [address, title, label, pixel shape, group, one-line description]
const CSS = `
.sd{width:min(1000px,calc(100vw - 40px));height:min(640px,86dvh);margin:7vh auto auto;padding:0;border:0;border-radius:8px;background:#fff;color:var(--ink);overflow:hidden;box-shadow:0 50px 110px -30px #020b07}
.sd[open]{display:grid;grid-template:auto minmax(0,1fr) auto/minmax(0,1fr) 320px;animation:sdi .26s cubic-bezier(.2,.8,.2,1)}
.sd::backdrop{background:#04100bd9;animation:sdb .26s}
@keyframes sdi{from{opacity:0;transform:translateY(-14px)}}@keyframes sdb{from{opacity:0}}
.sdh{grid-column:1/-1;display:flex;align-items:center;gap:14px;padding:0 20px 0 24px;height:76px;position:relative;border-bottom:1px solid var(--line)}
.sdh>svg{flex:none;width:24px;height:24px;fill:none;stroke:var(--gd);stroke-width:1.8;stroke-linecap:round}
.sdh input{flex:1;min-width:0;height:100%;border:0;outline:0;background:none;font:500 24px/1.2 Geist,GeistAlt,sans-serif;letter-spacing:-.02em;color:var(--ink);padding:0}
.sdh input::placeholder{color:#5b6a63;opacity:1;font-weight:400}.sdh input::-webkit-search-cancel-button{display:none}
.sdh:after{content:"";position:absolute;left:0;bottom:-3px;height:5px;width:var(--w,0%);background:repeating-linear-gradient(90deg,var(--g) 0 5px,#0000 5px 8px);transition:width .5s cubic-bezier(.2,.8,.2,1);z-index:1}
.sdx{flex:none;height:34px;min-width:44px;padding:0 11px;border:1px solid var(--line2);border-radius:5px;background:#f3f8f5;color:var(--mute);font:500 14px Geist,GeistAlt,sans-serif;cursor:pointer}.sdx span+span{display:none}.sdx:hover{border-color:var(--g);color:var(--ink)}
.sdl{overflow:auto;padding:14px 14px 18px;overscroll-behavior:contain;scrollbar-width:thin}
.sdl h2{font-size:14px;font-weight:500;letter-spacing:0;line-height:1.3;color:var(--mute);margin:0;padding:14px 12px 8px}.sdl>div:first-child>h2{padding-top:6px}
.sdl a{display:grid;grid-template-columns:44px minmax(0,1fr) 20px;gap:0 14px;align-items:center;padding:9px 12px;border-radius:6px;text-decoration:none;color:var(--ink);position:relative;scroll-margin:46px}
.sdl a i{width:44px;height:44px;border-radius:5px;background:var(--dk);display:grid;place-items:center;transition:background-color .16s}.sdl a i svg{width:32px;height:32px;shape-rendering:crispEdges}
.sdl a b{display:block;font-weight:500;font-size:17px;line-height:1.3;letter-spacing:-.012em}.sdl a span span{display:block;font-size:15px;line-height:1.35;color:var(--mute);margin-top:2px}
.sdl mark{background:#c9f5df;color:inherit;border-radius:2px;box-shadow:0 0 0 1px #c9f5df}
.sdl a>svg{width:20px;height:20px;fill:none;stroke:var(--gd);stroke-width:1.8;opacity:0;transform:translateX(-6px);transition:.18s}
.sdl a[aria-selected=true]{background:#edf7f2}.sdl a[aria-selected=true]:before{content:"";position:absolute;left:0;top:6px;bottom:6px;width:4px;background:repeating-linear-gradient(var(--g) 0 4px,#0000 4px 7px)}
.sdl a[aria-selected=true]>svg{opacity:1;transform:none}.sdl a[aria-selected=true] i{background:var(--g);--m0:#03140c;--m1:#03140c;--m2:#0c7f4d}
.sdt{display:flex;flex-wrap:wrap;gap:8px;padding:6px 12px 10px}.sdt button{height:38px;padding:0 14px;border:1px solid var(--line2);border-radius:5px;background:#fff;font:500 15px Geist,GeistAlt,sans-serif;color:var(--ink);cursor:pointer;transition:.16s}.sdt button:hover,.sdt button:focus-visible{border-color:var(--g);background:#edf7f2}
.sdp{background:var(--dk);color:#fff;display:grid;grid-template-rows:minmax(0,1fr) auto;overflow:hidden;position:relative}.sdp canvas{width:100%;height:100%;display:block}
.sdp div{padding:0 26px 26px}.sdp p{margin:0;color:var(--dm);font-size:15px;line-height:1.5}.sdp p:first-child{color:var(--mint);font-size:14px;margin-bottom:6px}.sdp b{display:block;font-weight:500;font-size:21px;line-height:1.2;letter-spacing:-.02em;margin-bottom:8px;text-wrap:balance}
.sdf{grid-column:1/-1;display:flex;gap:20px;align-items:center;height:46px;padding:0 24px;border-top:1px solid var(--line);background:#f3f8f5;font-size:14px;color:var(--mute)}.sdf kbd{display:inline-grid;place-items:center;min-width:22px;height:22px;padding:0 5px;border-radius:3px;background:#dfeae5;color:var(--ink);font:500 13px/1 Geist,GeistAlt,sans-serif;margin-right:3px}.sdf output{margin-left:auto}
.sdn{padding:34px 12px}.sdn b{display:block;font-weight:500;font-size:22px;letter-spacing:-.02em;overflow-wrap:anywhere}.sdn p{color:var(--mute);margin:8px 0 20px}.sdn div{display:flex;flex-wrap:wrap;gap:10px}.sdn div a{display:inline-flex;align-items:center;height:46px;padding:0 18px;border-radius:4px;background:var(--g);color:#03140c;font-weight:500}.sdn div a+a{background:#fff;border:1px solid var(--line2);color:var(--ink)}
@media(max-width:860px){.sd[open]{grid-template-columns:minmax(0,1fr)}.sdp{display:none}}
@media(max-width:620px){.sd{width:100vw;max-width:none;height:100dvh;max-height:none;margin:0;border-radius:0}.sdh{height:66px;padding:0 12px 0 16px;gap:10px}.sdh input{font-size:19px}.sdx{height:44px}.sdx span{display:none}.sdx span+span{display:inline}.sdl{padding:10px 6px 24px}.sdf{display:none}}
@media(hover:none){.sdx{height:44px}.sdx span{display:none}.sdx span+span{display:inline}.sdf{display:none}}
@media(prefers-reduced-motion:reduce){.sd,.sd::backdrop{animation:none!important}.sdh:after,.sdl *{transition:none!important}}`;
const TRY = ['ChatGPT', 'Pricing', 'Shopify', 'Dubai', 'Law firms', 'GEO'];
const START = ['free-ai-visibility-report', 'Pricing-page', 'book-a-call', 'aeo-audit'], GUIDES = ['leading-aeo-companies-globally', 'ai-citations-and-mentions', 'best-aeo-trackers'];
const NAMES = {s: 'Services', g: 'Guides', c: 'Company'}, MAX = {s: 6, g: 7, c: 4};
// what people type -> a word our pages use
const SAME = {guarantee: 'pric', guarantees: 'pric', refund: 'pric', refunds: 'pric', cancel: 'pric', contract: 'pric', testimonials: 'why', testimonial: 'why', reviews: 'review', case: 'why', clients: 'why', results: 'why', cost: 'pric', costs: 'pric', price: 'pric', prices: 'pric', fee: 'pric', fees: 'pric', plan: 'plan', lawyer: 'law', lawyers: 'law', attorney: 'law', attorneys: 'law', legal: 'law', doctor: 'health', doctors: 'health', clinic: 'health', dentist: 'health', medical: 'health', hospital: 'health', shop: 'ecommerce', store: 'ecommerce', stores: 'ecommerce', retail: 'ecommerce', bank: 'financ', banks: 'financ', fintech: 'financ', finance: 'financ', insurance: 'financ', uae: 'dubai', emirates: 'dubai', america: 'usa', us: 'usa', england: 'uk', britain: 'uk', london: 'uk', sydney: 'australia', toronto: 'canada', berlin: 'germany', holland: 'netherlands', amsterdam: 'netherlands', openai: 'chatgpt', gpt: 'chatgpt', bing: 'copilot', microsoft: 'copilot', anthropic: 'claude', bard: 'gemini', woo: 'woocommerce', property: 'real estate', realtor: 'real estate', software: 'saas', factory: 'manufactur', hemp: 'cbd', email: 'contact', phone: 'contact', call: 'call', meeting: 'call', demo: 'call', founder: 'tanuj', team: 'team', seo: 'aeo', reddit: 'citation', quora: 'citation', wikipedia: 'citation', backlinks: 'citation', reviews: 'geo', g2: 'geo', tool: 'tool', tracker: 'track'};
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e };
const LENS = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>', ARR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';

export default async ({base, ver = '', Px, S, fields, track}) => {
  const st = el('style'); st.textContent = CSS; document.head.append(st);
  const d = el('dialog', 'sd'); d.setAttribute('aria-label', 'Search the site');
  d.innerHTML = `<div class="sdh">${LENS}<input type="search" role="combobox" aria-expanded="true" aria-controls="sdl" aria-autocomplete="list" aria-label="Search pages and guides" placeholder="Search the site" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"><button type="button" class="sdx" aria-label="Esc, close search"><span>Esc</span><span>Close</span></button></div><div class="sdl" id="sdl" role="listbox" aria-label="Results"></div><div class="sdp" aria-hidden="true"><canvas data-px="lens" data-fit="pop" data-amb="0"></canvas><div><p></p><b></b><p></p></div></div><div class="sdf"><span><kbd>&uarr;</kbd><kbd>&darr;</kbd> move</span><span><kbd>&crarr;</kbd> open</span><span><kbd>esc</kbd> close</span><output></output></div>`;
  document.body.append(d);
  const q = d.querySelector('input'), list = d.querySelector('.sdl'), head = d.querySelector('.sdh'), out = d.querySelector('output'), pane = d.querySelectorAll('.sdp div > *'), cv = d.querySelector('canvas');
  // base is the folder this site lives in, as a full address; rows hold addresses from the top (/page) or beside us (page.html)
  const at = u => new URL(u, base).pathname;
  let ix, rows = [], on = 0, art = null, want = 'lens', sent = '';
  const mark = (t, W) => { const f = document.createDocumentFragment(); if (!W.length) { f.append(t); return f } const re = new RegExp('(' + W.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'ig'); t.split(re).forEach((x, i) => f.append(i % 2 ? el('mark', '', x) : x)); return f };
  const pick = (i, scroll) => { if (!rows.length) return; on = (i + rows.length) % rows.length; rows.forEach((r, k) => r.a.setAttribute('aria-selected', k == on)); const {a, x} = rows[on]; q.setAttribute('aria-activedescendant', a.id); if (scroll) a.scrollIntoView({block: 'nearest'}); pane[0].textContent = x[2]; pane[1].textContent = x[1]; pane[2].textContent = x[5] || ''; want = x[3]; if (art) art.to(want) };
  const row = (x, W) => { const a = el('a'), i = el('i'), t = el('span'), b = el('b'); a.href = at(x[0]); a.id = 'sr' + rows.length; a.setAttribute('role', 'option'); a.tabIndex = -1; i.innerHTML = `<svg viewBox="0 0 17 17" aria-hidden="true"><use href="${base}icons.svg${ver}#${x[3]}"/></svg>`; b.append(mark(x[1], W)); t.append(b, el('span', '', x[2])); a.append(i, t); a.insertAdjacentHTML('beforeend', ARR); const k = rows.length; a.addEventListener('pointermove', () => on != k && pick(k)); a.addEventListener('click', () => track('site_search', {search_term: q.value.trim(), opened: x[1]})); rows.push({a, x}); return a };
  const block = (name, L, W = []) => { if (!L.length) return; const g = el('div'), h = el('h2', '', name); g.setAttribute('role', 'group'); g.setAttribute('aria-label', name); h.setAttribute('role', 'presentation'); g.append(h); L.forEach(x => g.append(row(x, W))); list.append(g) };
  const by = s => (ix || []).find(x => x[0].replace(/^\//, '').replace(/\.html$/, '').replace('Blog-Page/', '') == s);
  const draw = () => {
    const v = q.value.trim(), raw = v.toLowerCase().replace(/chat[\s-]+gpt/g, 'chatgpt').replace(/open[\s-]+ai/g, 'openai').replace(/[^\p{L}\p{N}\s&.]/gu, ' ').split(/\s+/).filter(w => w && !/^(the|for|a|an|and|of|in|to|how|what|is|do|does|i|my|you|your)$/.test(w)), seek = raw.length || !v ? raw : v.toLowerCase().split(/\s+/); rows = []; list.textContent = ''; list.scrollTop = 0; head.style.setProperty('--w', v ? Math.min(100, 22 + v.length * 9) + '%' : '0%');
    // never say "nothing found" before the list is here, or when it couldn't be fetched
    if (!ix) { out.textContent = ''; const n = el('div', 'sdn'); if (ix === null) { const b = el('a', '', 'Try again'), w = el('div'); b.href = '#'; b.onclick = e => { e.preventDefault(); load() }; w.append(b); n.append(el('b', '', 'Search didn\'t load'), el('p', '', 'Check your connection and try once more.'), w) } else n.append(el('p', '', 'Loading pages…')); list.append(n); return }
    if (!v) {
      list.append(el('h2', '', 'Try')); const c = el('div', 'sdt'); c.setAttribute('role', 'group'); c.setAttribute('aria-label', 'Suggestions'); TRY.forEach(t => { const b = el('button', '', t); b.type = 'button'; b.onclick = () => { q.value = t; draw(); q.focus() }; c.append(b) }); list.append(c);
      block('Start here', START.map(by).filter(Boolean)); block('Popular guides', GUIDES.map(by).filter(Boolean)); out.textContent = ix.length + ' pages'; pick(0); return;
    }
    const find = words => ix.map(x => { let s = 0; const t = x[1].toLowerCase(), k = x[2].toLowerCase(), p = (x[5] || '').toLowerCase(), u = x[0].toLowerCase(); for (const w of words) { const n = t.indexOf(w); if (n == 0) s += 12; else if (n > 0 && /\W/.test(t[n - 1])) s += 9; else if (n > 0) s += 5; else if (k.includes(w)) s += 4; else if (u.includes(w)) s += 3; else if (p.includes(w)) s += 2; else return null } return [s + ({s: 2, c: 3}[x[4]] || 0), x] }).filter(Boolean).sort((a, b) => b[0] - a[0]);
    // the words as typed, then their everyday equivalents, then any one of them
    let W = seek, hit = find(W); const alt = W.map(w => SAME[w] || w);
    if (alt.join() != W.join()) { const more = find(alt), got = new Set(hit.map(h => h[1])); more.forEach(h => got.has(h[1]) || hit.push(h)); W = [...new Set([...W, ...alt])]; hit.sort((a, b) => b[0] - a[0]) }
    if (!hit.length && alt.length > 1) { const got = new Map(); alt.forEach(w => find([w]).forEach(h => got.set(h[1], (got.get(h[1]) || 0) + h[0]))); hit = [...got].map(([x, n]) => [n, x]).sort((a, b) => b[0] - a[0]).slice(0, 12); W = alt }
    const best = {}; hit.forEach(([s, x]) => best[x[4]] = Math.max(best[x[4]] || 0, s));
    Object.keys(best).sort((a, b) => best[b] - best[a]).forEach(g => { const L = hit.filter(h => h[1][4] == g), A = L.filter(h => h[0] > 6), B = L.filter(h => h[0] <= 6); block(NAMES[g], (A.length ? A.concat(B.slice(0, 2)) : B).slice(0, MAX[g]).map(h => h[1]), W) });
    out.textContent = hit.length > rows.length ? `Best ${rows.length} of ${hit.length} results` : hit.length + (hit.length == 1 ? ' result' : ' results');
    // still nothing: forgive one wrong, missing or extra letter
    if (!hit.length && seek.some(w => w.length > 4)) { const near = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0, j = 0, e = 0; while (i < a.length && j < b.length) { if (a[i] == b[j]) { i++; j++ } else { if (++e > 1) return false; if (a[i] == b[j + 1] && a[i + 1] == b[j]) { i += 2; j += 2 } else if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++ } } } return e + a.length - i + b.length - j < 2 }; const V = [...new Set(ix.flatMap(x => x[1].toLowerCase().split(/[^\p{L}\p{N}]+/u)))].filter(w => w.length > 4), fix = seek.map(w => w.length > 4 && V.find(t => near(w, t)) || w); if (fix.join() != seek.join()) { q.dataset.fix = fix.join(' '); hit = find(fix); hit.slice(0, 8).length && block('Did you mean ' + fix.join(' ') + '?', hit.slice(0, 8).map(h => h[1]), fix); out.textContent = hit.length + ' close matches' } }
    if (!hit.length) { const n = el('div', 'sdn'), a = el('a', '', 'Ask us'), b = el('a', '', 'Find my buyer prompts'), w = el('div'); a.href = at((by('Contact-Page') || [''])[0]); b.href = at((by('free-ai-visibility-report') || [''])[0]); w.append(a, b); n.append(el('b', '', `Nothing for "${v}" yet`), el('p', '', 'Ask us and a person will answer, or see what buyers ask AI about you.'), w); list.append(n); q.removeAttribute('aria-activedescendant'); pane[0].textContent = 'No match'; pane[1].textContent = 'Try one word'; pane[2].textContent = 'For example an AI assistant, a country or your industry.'; if (art) art.to('qm') } else pick(0);
  };
  q.addEventListener('input', draw);
  q.addEventListener('keydown', e => { const m = {ArrowDown: 1, ArrowUp: -1}[e.key]; if (m) { e.preventDefault(); pick(on + m, 1) } else if (e.key == 'Enter') { e.preventDefault(); rows[on] && rows[on].a.click() } });
  d.querySelector('.sdx').onclick = () => d.close(); d.addEventListener('click', e => { if (e.target == d) d.close() });
  d.addEventListener('close', () => { const v = q.value.trim(); if (v && v != sent) { sent = v; track('site_search', {search_term: v, results: rows.length}) } });
  const get = f => fetch(base + f + ver).then(r => r.ok ? r.json() : null).catch(() => null);
  const open = () => { d.showModal(); q.select(); q.focus() };
  const load = async () => { ix = undefined; draw(); ix = await get('search.json'); draw() };
  open(); await load();
  if (matchMedia('(min-width:861px)').matches) get('menu.json').then(j => { if (!j) return; Object.assign(S, j); cv.dataset.px = 'lens'; art = new Px(cv); fields.push(art); art.to && art.to(want) });
  return open;
};
