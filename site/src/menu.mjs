// The site header: mega menu on wide screens, full-screen sheet on small ones. One set of links serves both.
// Service pages come from content/services. Each has a picture; the panel's pixel art turns into it on hover.
import {POSTS} from '../content/posts.mjs';
import {SERVICES_ALL, SERVICE_PAGES, LABEL} from '../content/services/index.mjs';

// a line for each group, shown when you point at it: [link words for the full list, hint]
export const GROUPS = {core: ['All services', 'What we do'], assistants: ['All AI assistants', 'Where buyers ask'], platforms: ['All platforms', 'What your site runs on'], markets: ['All countries', 'Where you sell'], industries: ['All industries', 'Who you sell to']};
export const RESOURCES = [
  ['Learn', [
    ['Blog-Page', 'AEO blog', `${POSTS.length} guides to AI search`, 'book'],
    ['Blog-Page/what-is-answer-engine-optimization', 'What is AEO?', 'Start here if it\'s new', 'qm'],
    ['Blog-Page/aeo-tools', 'AEO tools', 'How to choose a tracker', 'bars']]],
  ['Use and ask', [
    ['free-ai-visibility-report', 'Free AI visibility report', 'See who AI names', 'lens'],
    ['ai-agents', 'For AI agents', 'Send your assistant here', 'bot'],
    ['Contact-Page', 'Contact', 'Ask us anything', 'env']]]];
const LINKS = [['why-choose-us', 'Why Choose Us'], ['Pricing-page', 'Pricing'], ['About-page', 'About']];
// pictures the panel can turn into; fetched the first time the menu opens
// the menu's art, and the art beside search results
export const MENU_SHAPES = [...new Set(['bird', ...SERVICE_PAGES.map(c => c.shape), ...POSTS.map(p => p[5]), 'lens', 'price', 'env', 'shield', 'book', 'bot', 'qm', 'grid'])];

/* small square icons made from the same artwork: one rectangle per run of squares, in three tones. All of them sit in /icons.svg */
const draw = s => {
  const N = 17, k = Math.max(s.w, s.d.length / s.w) / N, h = s.d.length / s.w, ox = (N - s.w / k) / 2, oy = (N - h / k) / 2, lv = (x, y) => { const c = x < 0 || y < 0 || x >= s.w || y >= h ? '.' : s.d[(y | 0) * s.w + (x | 0)]; return c == '.' ? -1 : c >= 'a' ? c.charCodeAt(0) - 97 : +c };
  const out = ['', '', ''];
  for (let y = 0; y < N; y++) for (let x = 0, run = null; x <= N; x++) {
    let t = -1;
    if (x < N) { let n = 0, sum = 0; for (const a of [.17, .5, .83]) for (const b of [.17, .5, .83]) { const l = lv((x + a - ox) * k, (y + b - oy) * k); if (l >= 0) { n++; sum += l } } if (n > 4) t = sum / n >= 5 ? 1 : sum / n < 2.3 ? 2 : 0 }
    if (run && run[0] != t) { out[run[0]] += `M${run[1]} ${y}h${x - run[1]}v1h-${x - run[1]}z`; run = null }
    if (t >= 0 && !run) run = [t, x];
  }
  return out;
};
export const sprite = SH => `<svg xmlns="http://www.w3.org/2000/svg">${Object.entries(SH).map(([k, s]) => `<symbol id="${k}" viewBox="0 0 17 17">${draw(s).map((d, i) => d ? `<path fill="var(--m${i},${['#13b973', '#a5f0cd', '#11764b'][i]})" d="${d}"/>` : '').join('')}</symbol>`).join('')}</svg>`;
export const mini = k => `<i class="hmt"><svg viewBox="0 0 17 17" aria-hidden="true"><use href="/icons.svg#${k}"/></svg></i>`;
const chev = '<svg class="hcv" viewBox="0 0 10 6" aria-hidden="true"><path d="M0 0h2v2H0zM2 2h2v2H2zM4 4h2v2H4zM6 2h2v2H6zM8 0h2v2H8z"/></svg>';

export function header({path, ic, CAL, esc}) {
  const here = h => h == path ? ' aria-current="page"' : '';
  const link2 = ([h, n, d, k], i) => `<li style="--i:${i}"><a href="/${h}" data-p="${k}"${here(h)}>${mini(k)}<b>${n}</b><span>${d}</span></a></li>`;
  const cols = G => G.map(([t, L]) => `<div class="mc"><p>${t}</p><ul>${L.map(link2).join('')}</ul></div>`).join('');
  const item = (id, t, on, inner) => `<li class="mi${on ? ' hin' : ''}"><button type="button" aria-expanded="false" aria-controls="${id}">${t}${chev}</button><div class="mg" id="${id}"><div>${inner}</div></div></li>`;
  const link = ([h, t]) => `<li><a href="/${h}"${here(h)}>${t}</a></li>`;
  const cur = SERVICE_PAGES.find(c => c.path == path), G = Object.keys(SERVICES_ALL).filter(g => SERVICES_ALL[g].length), g0 = cur?.group || G[0];
  const groups = `<ul class="mgt">${G.map(g => `<li><a href="/services#${g}" data-g="${g}"${g == g0 ? ' class="on"' : ''}><b>${LABEL[g]}</b><span>${GROUPS[g][1]}</span></a></li>`).join('')}</ul><div class="mgp">${G.map(g => `<div class="mc${g == g0 ? ' on' : ''}" data-g="${g}"><p>${LABEL[g]}</p><ul>${g == 'core' ? link2(['', 'AEO services', 'For every AI assistant', 'bird'], 0) + link2(['free-ai-visibility-report', 'Free AI report', 'See who AI names today', 'chat'], 1) : ''}${SERVICES_ALL[g].map((c, i) => link2([c.path, c.name, c.card, c.shape], i)).join('')}</ul><a class="mal" href="/services#${g}">${GROUPS[g][0]}${ic('arr', '')}</a></div>`).join('')}</div>`;
  const art = cur ? [cur.shape, cur.name, cur.card] : ['bird', 'AEO services', 'For every AI assistant'];
  const latest = [...POSTS].sort((a, b) => b[3].localeCompare(a[3])).slice(0, 2);
  return `<header class="hd"><div class="w"><a class="logo" href="/" aria-label="Web of Picasso, home"><img src="/img/logo.svg" alt="Web of Picasso" width="196" height="32"></a>
<nav class="nv" id="nv" aria-label="Main"><ul>${item('m1', 'Services', cur || path == 'services', `<div class="mw h4w">${groups}<div class="ms" aria-hidden="true"><canvas data-menu="${art[0]}" data-fit="box"></canvas><p><b>${art[1]}</b><span>${art[2]}</span></p></div></div><div class="hmf"><a href="/free-ai-visibility-report"><span>Not sure where you stand?</span> <b>Find my buyer prompts</b>${ic('arr', '')}</a><a href="/Pricing-page"><span>Know what you need?</span> <b>Compare plans</b>${ic('arr', '')}</a></div>`)}${link(LINKS[0])}${link(LINKS[1])}${item('m2', 'Resources', RESOURCES.some(([, L]) => L.some(x => x[0] == path)) || path.startsWith('Blog-Page'), `<div class="mw h2w">${cols(RESOURCES)}<div class="mc ml"><p>Newest guides</p><div>${latest.map(p => `<a href="/Blog-Page/${p[0]}"><img src="/img/c-${p[0]}-s.webp" alt="" width="640" height="360" loading="lazy"><b>${esc(p[1])}</b></a>`).join('')}</div></div></div>`)}${link(LINKS[2])}</ul>
<div class="nf"><a class="b g" href="${CAL}">Book my free AI visibility call${ic('arr', '')}</a><a class="b o" href="/free-ai-visibility-report">Find my buyer prompts</a><p><a href="tel:+19809982563">+1 (980) 998-2563</a><a href="mailto:info@webofpicasso.net">info@webofpicasso.net</a></p></div></nav>
<button class="sb" type="button" aria-label="Search the site" aria-keyshortcuts="/">${ic('find', '')}<kbd aria-hidden="true">/</kbd></button><a class="hc" href="${CAL}">Book a free call${ic('arr', '')}</a><button class="hbu" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nv"><i></i><i></i></button></div><i class="pr" aria-hidden="true"></i></header>`;
}
