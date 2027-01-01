// Sections for the service pages (content/services/*.mjs). A page is a list of blocks: [name, data].
// Text fields take **bold**, [links](/page) and, in chat answers, *highlight*.
import {LABEL} from '../content/services/index.mjs';
import {POSTS} from '../content/posts.mjs';
import {AUTHOR, EDITORIAL} from '../content/author.mjs';

export function blocks(h, X) {
  const {md, ic, btn, sec, hd, hero, ck, faq, cta, esc, ei, LIVE, QUOTES} = h;
  const t = s => md(String(s)).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  const mark = s => t(s).replace(/\*([^*]+)\*/g, '<mark>$1</mark>');
  const src = s => s ? `<a class="srl" href="${s[1]}" rel="noopener" target="_blank">Source: ${s[0]}</a>` : '';
  const engines = {ChatGPT: 'https://chatgpt.com/?q=', Perplexity: 'https://www.perplexity.ai/search?q=', 'Google AI': 'https://www.google.com/search?udm=50&q=', Claude: 'https://claude.ai/new?q=', Gemini: 'https://gemini.google.com/app?q=', Copilot: 'https://copilot.microsoft.com/?q=', Grok: 'https://grok.com/?q='};
  const mk = {ChatGPT: 'oa', Perplexity: 'px', 'Google AI': 'gg', Gemini: 'gg', Claude: 'cl'};
  const B = {
    /* the question people ask, answered straight away, with the facts beside it */
    answer: b => sec(`<div class="an1"><div><p class="tag">${b.tag || 'In short'}</p><h2>${b.q}</h2><p class="anp">${t(b.a)}</p>${b.more ? b.more.map(p => `<p>${t(p)}</p>`).join('') : ''}</div><dl>${b.facts.map(([a, c]) => `<div><dt>${a}</dt><dd>${t(c)}</dd></div>`).join('')}</dl></div>`),
    /* checked facts, each with where it comes from */
    field: b => sec(hd(b.tag, b.h, b.p) + `<div class="fd1${b.items.length % 2 ? ' odd' : ''}">${b.items.map(x => `<article><h3>${x.t}</h3><p>${t(x.p)}</p>${src(x.src)}</article>`).join('')}</div>`),
    /* any comparison. `hl` is the column to highlight, counted from 1 */
    table: b => sec(hd(b.tag, b.h, b.p) + `<div class="tw1"><table class="tb1"><thead><tr>${b.head.map((x, i) => `<th scope="col"${i && i == b.hl ? ' class="me"' : ''}>${x}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map((x, i) => i ? `<td data-h="${esc(b.head[i].replace(/<[^>]+>/g, ''))}"${i == b.hl ? ' class="me"' : ''}>${t(x)}</td>` : `<th scope="row">${t(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>${b.note ? `<p class="fine" style="margin-top:16px">${t(b.note)}</p>` : ''}`),
    /* real questions, one click from being asked. items: [question, why it matters, {lang, en}] */
    asks: b => { const e = b.engine || 'ChatGPT'; return sec(hd(b.tag, b.h, b.p) + `<ul class="aq1">${b.items.map(([q, w, o = {}]) => `<li><p class="aqq"${o.lang ? ` lang="${o.lang}"` : ''}>${esc(q)}</p>${o.en ? `<p class="aqe">${esc(o.en)}</p>` : ''}<p>${t(w)}</p><a href="${engines[e]}${encodeURIComponent(q)}" target="_blank" rel="noopener nofollow">Ask ${e} this${ic('arr', '')}</a></li>`).join('')}</ul>${b.note ? `<p class="fine" style="margin-top:18px">${t(b.note)}</p>` : ''}`) },
    /* what we find, why it matters, what we change */
    fixes: b => sec(hd(b.tag, b.h, b.p) + `<ol class="fx1">${b.items.map(([a, w, f]) => `<li><h3>${a}</h3><p>${t(w)}</p><p class="fxd"><b>What we change</b>${t(f)}</p></li>`).join('')}</ol>`),
    /* writing with a heading that stays put. body: strings, {h, p}, {ul: []} */
    prose: b => sec(`<div class="pr1"><div class="stk"><p class="tag">${b.tag}</p><h2>${b.h}</h2>${b.p ? `<p>${t(b.p)}</p>` : ''}</div><div>${b.body.map(x => typeof x == 'string' ? `<p>${t(x)}</p>` : x.ul ? `<ul>${x.ul.map(y => `<li>${t(y)}</li>`).join('')}</ul>` : `<h3>${x.h}</h3>${[].concat(x.p).map(y => `<p>${t(y)}</p>`).join('')}`).join('')}${b.src ? `<p class="fine">${[].concat([b.src]).flat(Array.isArray(b.src[0]) ? 1 : 0).length && (Array.isArray(b.src[0]) ? b.src : [b.src]).map(src).join(' ')}</p>` : ''}</div></div>`),
    /* real code, before and after. lines: [sign, text], sign is '-', '+' or ' ' */
    code: b => sec(`<div class="cd1"><div><p class="tag">${b.tag}</p><h2 class="sm">${b.h}</h2><p>${t(b.p)}</p>${b.li ? ck(b.li.map(t)) : ''}${src(b.src)}</div><figure><figcaption>${b.file}</figcaption><pre tabindex="0"><code>${b.lines.map(([s, x]) => `<span class="${s == '-' ? 'xrm' : s == '+' ? 'xad' : ''}">${s == ' ' ? '  ' : s + ' '}${esc(x)}</span>`).join('\n')}</code></pre></figure></div>`),
    /* the same question to different assistants, or in different languages. tabs: [label, lang, question, answer, small print, engine] */
    chat: b => sec(hd(b.tag, b.h, b.p) + X.tabs(b.id || 'chat', b.tabs.map(x => x[0]), i => { const [, l, q, a, s, e] = b.tabs[i]; return `<div class="lgp"${l && l != 'en' ? ` lang="${l}"` : ''}><p class="bu">${esc(q)}</p><p class="ba">${ei(mk[e] || 'oa')}<span>${mark(a)}${s ? `<small lang="en">${s}</small>` : ''}</span></p></div>` }) + (b.note ? `<p class="fine" style="margin-top:16px">${t(b.note)}</p>` : '')),
    /* wording that gets skipped or is risky, and wording that can be quoted. Tap to flip. rows: [bad, good, why] */
    flip: b => sec(hd(b.tag, b.h, b.p) + `<div class="cm">${b.rows.map(([a, c, w]) => `<button type="button" aria-pressed="false"><span class="cma"><em>${b.bad || 'Skipped'}</em>${a}<small>${w}</small></span><span class="cmb"><em>${b.good || 'Quotable'}</em>${c}</span></button>`).join('')}</div>${b.note ? `<p class="fine" style="margin-top:16px">${t(b.note)}</p>` : ''}`),
    /* what happens when. items: [label, title, text] */
    steps: b => b.dark ? `<section class="s dk"><div class="w"><div class="in">${hd(b.tag, b.h, b.p)}<ol class="st1">${b.items.map(([a, c, d]) => `<li><p>${a}</p><h3>${c}</h3><p>${t(d)}</p></li>`).join('')}</ol></div></div></section>` : sec(`<div class="two"><div class="stk"><p class="tag">${b.tag}</p><h2>${b.h}</h2>${b.p ? `<p>${t(b.p)}</p>` : ''}</div><ol class="tl">${b.items.map(([a, c, d]) => `<li><p class="tly">${a}</p><h3>${c}</h3><p>${t(d)}</p></li>`).join('')}</ol></div>`),
    /* check your own site. items: [statement, what to do if not] */
    score: b => sec(`<div class="sc1" data-score data-last="${esc(b.end || 'Fix the unticked ones first.')}"><div class="stk"><p class="tag">${b.tag}</p><h2>${b.h}</h2><p>${t(b.p)}</p><p class="scn" role="status"><b>0</b> of ${b.items.length}</p><div class="scb" aria-hidden="true">${b.items.map(() => '<i></i>').join('')}</div></div><ul>${b.items.map(([q, w]) => `<li><label><input type="checkbox"><span><b>${q}</b>${t(w)}</span></label></li>`).join('')}</ul></div>`),
    /* published numbers, each with its source */
    nums: b => sec((b.h ? hd(b.tag, b.h, b.p || '') : '') + `<div class="nm1">${b.items.map(([n, x, s]) => `<div><b>${n}</b><p>${t(x)}</p>${src(s)}</div>`).join('')}</div>`),
    /* who it suits and who it doesn't */
    fit: b => sec(`<div class="fit1"><div><p class="tag">${b.tag || 'Is it for you?'}</p><h2 class="sm">${b.h}</h2></div><div><h3>A good fit if</h3>${ck(b.yes.map(t))}</div><div class="xno"><h3>Probably not if</h3><ul>${b.no.map(x => `<li>${t(x)}</li>`).join('')}</ul></div></div>`),
    /* one client, in their own words: 0 Chris (ecommerce), 1 Robert (fintech), 2 David (medtech) */
    quote: b => { const q = QUOTES[b.i]; return sec(`<figure class="q1"><blockquote>${esc(q[3])}</blockquote><figcaption><img src="/img/${q[0]}.webp" alt="" width="48" height="48" loading="lazy" decoding="async"><span><b>${q[1]}</b>${q[2]}</span></figcaption></figure>`) },
    strip: b => X.strip(b.h, b.p, b.id || 'sr'),
    band: b => `<section class="s dk"><div class="w"><div class="in bd1"><p class="tag">${b.tag}</p><h2>${b.h}</h2><div>${b.p.map(p => `<p>${t(p)}</p>`).join('')}</div></div></div></section>`,
    /* hand-made piece, kept from an older page */
    raw: b => b.html
  };
  const post = s => POSTS.find(p => p[0] == s);
  /* pages to read next: [page or article, the words of the link, why] */
  const related = (c, g) => { const P = (c.related || []).map(([p, a, w]) => `<li><a href="/${p}">${a}</a> <span>${t(w)}</span></li>`).join(''); return sec(`<div class="rl1"><div><p class="tag">Keep going</p><h2 class="sm">${c.relh || 'Related services and guides'}</h2><p class="fine"><a href="/${AUTHOR.path}">${AUTHOR.name}</a>, founder, is responsible for this page. See <a href="/${EDITORIAL.path}">how we write and source what we publish</a>.</p></div><ul>${P}</ul></div>`) };
  const crumb = g => `<nav class="cr cr2" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/services${g ? '#' + g : ''}">${g ? LABEL[g] : 'All services'}</a></nav>`;
  const page = c => hero({...c, shape: 'bird,' + c.shape}, {crumb: crumb(c.group), tag: LIVE, b: X.heroBtns(c.cta)}) + c.blocks.map(([k, d]) => { if (!B[k]) throw Error(c.path + ': no block called ' + k); return B[k](d) }).join('') + related(c) + faq(c.faq) + (c.end == 'report' ? X.offer(c.c || {}) : cta(c.c));
  /* what the page is, for search engines: only things a visitor can read on it */
  const plain = s => String(s).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*/g, '');
  const schema = (c, S) => { const u = S + '/' + c.path, org = {'@id': S + '/#organization'}; return {'@context': 'https://schema.org', '@graph': [
    {'@type': 'Service', '@id': u + '#service', name: c.h1, serviceType: 'Answer Engine Optimization (AEO)', description: c.desc, url: u, provider: org, ...(c.area ? {areaServed: [].concat(c.area).map(n => ({'@type': n == 'Europe' ? 'Continent' : 'Country', name: n}))} : {}), ...(c.audience ? {audience: {'@type': 'BusinessAudience', audienceType: c.audience}} : {})},
    {'@type': 'FAQPage', '@id': u + '#faq', mainEntity: c.faq.q.map(([q, x]) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: plain(x)}}))},
    {'@type': 'BreadcrumbList', itemListElement: [['Home', S + '/'], ['All services', S + '/services'], [c.name, u]].map(([n, i], k) => ({'@type': 'ListItem', position: k + 1, name: n, item: i}))}]} };
  return {page, B, crumb, schema};
}
