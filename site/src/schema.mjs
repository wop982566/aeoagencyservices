// Structured data. Every page gets one script with one @graph, built from what that page shows.
// Breadcrumbs, questions, answers and company lists are read from the finished HTML, so they can't drift from it.
// Rules: nothing a visitor can't see, no ratings or reviews of ourselves, nothing invented. Check with: node tools/schema-check.mjs
import {SERVICE_PAGES} from '../content/services/index.mjs';
import {SERVICE} from '../content/copy.mjs';
import {PLANS} from '../content/plans.mjs';
import {POSTS} from '../content/posts.mjs';
import {AUTHOR, EDITORIAL, person} from '../content/author.mjs';

const SITE = 'https://aeoagencyservices.com', IMG = SITE + '/img/', NAME = 'Web of Picasso';
const ORG = {'@id': SITE + '/#organization'}, WEB = {'@id': SITE + '/#website'};
const AEO = 'Answer Engine Optimization (AEO)', GEO = 'Generative Engine Optimization (GEO)';

/* ---------- reading the page ---------- */
const ENT = {amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', copy: '\u00a9', larr: '\u2190', rarr: '\u2192'};
const text = h => h.replace(/<!--[\s\S]*?-->/g, '').replace(/<\/?(a|b|strong|em|i|code|span|small|sup|sub|mark|q|u|time|abbr)(\s[^>]*)?>/gi, '').replace(/<[^>]+>/g, ' ')
  .replace(/&(#(\d+)|\w+);/g, (m, n, d) => d ? String.fromCodePoint(d) : ENT[n] ?? m).replace(/\s+/g, ' ').trim();
const wordCount = h => text(h).split(' ').filter(w => /[\p{L}\p{N}]/u.test(w)).length;
// one paragraph is plain text; an answer with a list keeps its paragraphs and list items
const answer = L => L.length == 1 && L[0][1] == 'p' ? text(L[0][2]) : L.map(([, t, x]) => t == 'p' ? `<p>${text(x)}</p>` : `<${t}>${[...x.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map(y => `<li>${text(y[1])}</li>`).join('')}</${t}>`).join('');
const blocks = h => [...h.matchAll(/<(p|ul|ol)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/g)];

/* questions and answers on the page: the FAQ section of a page, or the last "Frequently asked questions" / "FAQs" heading of an article */
export function questions(body) {
  const box = body.indexOf('<div class="fq">');
  if (box >= 0) return [...body.slice(box).matchAll(/<details[^>]*><summary><h3>([\s\S]*?)<\/h3><\/summary>([\s\S]*?)<\/details>/g)].map(m => [text(m[1]), answer(blocks(m[2]))]);
  const a = body.indexOf('<div class="pw"'), z = body.indexOf('<aside class="rs">'); if (a < 0 || z < 0) return [];
  const html = body.slice(a, z).replace(/<(aside|figure)[\s>][\s\S]*?<\/\1>/g, '');
  const h = [...html.matchAll(/<h2[^>]*>\s*(frequently asked questions|faqs?)\s*<\/h2>/gi)].pop(); if (!h) return [];
  let s = html.slice(h.index + h[0].length); const end = s.search(/<h2[\s>]/); if (end >= 0) s = s.slice(0, end);
  return s.split(/<h3[^>]*>/).slice(1).map((x, i, all) => {
    const [q, r] = x.split('</h3>'), L = blocks(r);
    // when the article ends here, paragraphs after the last answer are its closing words, not part of the answer
    if (end < 0 && i == all.length - 1) { const k = L.findIndex((b, j) => j && b[1] == 'p'); if (k > 0) L.length = k }
    return [text(q), answer(L)] }).filter(([, r]) => r);
}
/* the companies or tools of a comparison article, in the order shown: the first run of headings numbered 1, 2, 3... */
const ranked = html => { const L = []; for (const m of html.matchAll(/<h[23][^>]*>\s*(\d+)\.\s+([\s\S]*?)<\/h[23]>/g)) { if (+m[1] == L.length + 1) L.push(text(m[2]).split(': ')[0]); else if (L.length) break } return L.length > 7 ? L : [] };
/* links of the visible breadcrumb, then this page. Pages without one use the names of the site's own menu */
const MENU = {[EDITORIAL.path]: 'How we write', services: 'All services', 'why-choose-us': 'Why Choose Us', 'Pricing-page': 'Pricing', 'About-page': 'About Us', 'Blog-Page': 'Blog', 'Contact-Page': 'Contact', 'free-ai-visibility-report': 'Free AI visibility report', 'ai-agents': 'For AI agents', 'book-a-call': 'Book a free call'};
const crumbs = (body, here, url) => [...((body.match(/<nav class="cr[\s\S]*?<\/nav>/) || ['<a href="/">Home</a>'])[0].matchAll(/<a href="([^"]*)">([\s\S]*?)<\/a>/g))].map(m => [text(m[2]), SITE + m[1]]).concat([[here, url]]);

/* ---------- who ---------- */
// the author: one record, kept in content/author.mjs. Articles and the company both point to it
const SHORT = {'@type': 'Organization', ...ORG, name: NAME, url: SITE + '/', logo: {'@type': 'ImageObject', url: IMG + 'logo.png', width: 600, height: 200}, sameAs: ['https://www.facebook.com/webofpicasso/', 'https://x.com/WebOfPicasso', 'https://www.webofpicasso.net/']};
const PHONE = {telephone: '+1-980-998-2563', email: 'info@webofpicasso.net'};
const ADDRESS = {'@type': 'PostalAddress', streetAddress: '1600 Capitol Avenue', addressLocality: 'Cheyenne', addressRegion: 'WY', postalCode: '82001', addressCountry: 'US'};
const HOURS = {'@type': 'ContactPoint', contactType: 'customer service', ...PHONE, hoursAvailable: {'@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00'}};
const organization = path => {
  if (!/^(|About-page|Contact-Page)$/.test(path)) return SHORT;
  const o = {...SHORT, alternateName: NAME + ' AEO', description: 'We get brands named when people ask AI. Our Answer Engine Optimization (AEO) services cover the content, schema and tracking behind it, so more of the right buyers find you.', ...PHONE, address: ADDRESS};
  if (path == 'Contact-Page') return {...o, contactPoint: HOURS};
  Object.assign(o, {foundingDate: '2019', founder: person(), publishingPrinciples: SITE + '/' + EDITORIAL.path});
  return path ? {...o, contactPoint: HOURS, areaServed: ['North America', 'Europe', 'Asia', 'Australia'], employee: {'@type': 'Person', name: 'Pritesh S.', jobTitle: 'Head of AEO', image: IMG + 'pritesh.webp'}} : {...o, knowsAbout: [AEO, GEO]};
};

/* ---------- what ---------- */
const FREE = {'@type': 'Offer', price: 0, priceCurrency: 'USD'};
const main = (type, id, o) => ({'@type': type, '@id': id, ...o});
const list = (id, L) => main('ItemList', id, {numberOfItems: L.length, itemListElement: L.map((x, i) => ({'@type': 'ListItem', position: i + 1, ...x}))});
// the name each service has in the menus
const label = c => ({assistants: c.name + ' AEO', platforms: 'AEO for ' + c.name, markets: 'AEO ' + (c.short || c.name), industries: c.foot || c.name})[c.group] || c.name;
const KIND = {'aeo-audit': 'AEO audit', 'generative-engine-optimization': GEO};
const service = (c, url) => main('Service', url + '#service', {name: label(c), serviceType: KIND[c.path] || AEO, description: c.desc, url, provider: ORG,
  ...(c.area ? {areaServed: [].concat(c.area).map(name => ({'@type': name == 'Europe' ? 'Continent' : 'Country', name}))} : {}), ...(c.audience ? {audience: {'@type': 'BusinessAudience', audienceType: c.audience}} : {})});
const aeo = o => main('Service', SITE + '/#service', {name: AEO + ' services', serviceType: AEO, url: SITE + '/', provider: ORG, ...o});
// the one thing each of these pages is about
const TOPIC = {
  '': () => aeo({description: SERVICE[''].desc}),
  'Pricing-page': u => aeo({hasOfferCatalog: {'@type': 'OfferCatalog', name: 'Pricing', itemListElement: PLANS.map(p => ({'@type': 'Offer', name: p.n + ' plan', description: p.sum, url: u + '#plans', priceSpecification: {'@type': 'UnitPriceSpecification', price: p.price, priceCurrency: 'USD', unitText: 'month', referenceQuantity: {'@type': 'QuantitativeValue', value: 1, unitCode: 'MON'}}}))}}),
  'book-a-call': (u, desc) => main('Service', u + '#call', {name: 'Free 30-minute strategy call', description: desc, url: u, provider: ORG, offers: FREE, potentialAction: {'@type': 'ScheduleAction', target: {'@type': 'EntryPoint', urlTemplate: u}}}),
  // a WebApplication would need a rating or review to pass Google's check for apps, so this is a free service
  'free-ai-visibility-report': (u, desc) => main('Service', u + '#report', {name: 'Free AI visibility report', description: desc, url: u, provider: ORG, offers: FREE}),
  services: u => list(u + '#list', SERVICE_PAGES.map(c => ({url: SITE + '/' + c.path}))),
  [AUTHOR.path]: (u, desc, body) => list(u + '#articles', [...body.slice(body.indexOf('<div class="aul">')).matchAll(/<li><a href="(\/Blog-Page\/[^"]+)"/g)].map(m => ({url: SITE + m[1]}))),
  'Blog-Page': u => list(u + '#list', POSTS.map(p => ({url: u + '/' + p[0]})))};
const TYPE = {'About-page': 'AboutPage', 'Contact-Page': 'ContactPage', 'Blog-Page': 'CollectionPage', services: 'CollectionPage'};

/* an article. `html` is its text as written, without the charts and tools we add */
function article(p, {url, dates, html, desc: description}) {
  const [slug, headline, , , , , section] = p, file = IMG + 'c-' + slug, names = /^(Agency guides|Tools)$/.test(section) ? ranked(html) : [], [born, moved] = dates;
  // our own artwork: who made it and where the terms are (Google Images shows this)
  const cover = {'@type': 'ImageObject', contentUrl: file + '.webp', width: 1200, height: 675, creator: ORG, creditText: NAME, copyrightNotice: NAME, license: SITE + '/Terms-&-conditions', acquireLicensePage: SITE + '/Contact-Page'};
  return [main('BlogPosting', url + '#article', {headline, description, url, mainEntityOfPage: {'@id': url}, image: [cover, file + '.jpg'], datePublished: born + 'T09:00:00+00:00', dateModified: moved + (moved > born ? 'T12' : 'T09') + ':00:00+00:00', author: person(), publisher: ORG, articleSection: section, wordCount: wordCount(html), inLanguage: 'en', ...(names.length ? {mainEntity: {'@id': url + '#list'}} : {})}),
    ...(names.length ? [list(url + '#list', names.map(name => ({name})))] : [])];
}

/* ---------- one graph per page ---------- */
const slot = n => { const t = String(n['@type']); return t == 'FAQPage' || t == 'BreadcrumbList' ? t : /Page$/.test(t) ? 'page' : n['@id'] };
/* page: {path, desc, body, dates, html}. `extra` nodes ({'@graph': [...]}) join the graph and replace ours of the same kind,
   for example a ProfilePage in place of the plain WebPage */
export function graph({path, desc, body, dates, html, extra}) {
  const G = new Map(), add = (...L) => L.forEach(n => n && G.set(slot(n), n)), url = SITE + '/' + path;
  add({'@type': 'WebSite', ...WEB, name: NAME, ...(path ? {} : {alternateName: [NAME + ' AEO', 'aeoagencyservices.com']}), url: SITE + '/', publisher: ORG}, organization(path));
  if (path != '404-page') {
    const name = text((body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || ''), c = SERVICE_PAGES.find(x => x.path == path), p = dates && POSTS.find(x => 'Blog-Page/' + x[0] == path);
    const topic = p ? article(p, {url, dates, html, desc}) : c ? [service(c, url)] : TOPIC[path] ? [TOPIC[path](url, desc, body)] : [], faq = questions(body), company = /^(About-page|Contact-Page)$/.test(path);
    // the description is given once: here, or on the article or service the page is about
    add({'@type': TYPE[path] || 'WebPage', '@id': url, url, name, ...(topic[0]?.description ? {} : {description: desc}), inLanguage: 'en', isPartOf: WEB, ...(path ? {breadcrumb: {'@id': url + '#breadcrumb'}} : {}), ...(topic.length || company ? {mainEntity: company ? ORG : {'@id': topic[0]['@id']}} : {}), ...(/^(|why-choose-us|ai-agents)$/.test(path) ? {about: ORG} : {})}, ...topic);
    if (path) add({'@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: crumbs(body, MENU[path] || c?.name || name, url).map(([name, item], i) => ({'@type': 'ListItem', position: i + 1, name, item}))});
    if (faq.length) add({'@type': 'FAQPage', '@id': url + '#faq', isPartOf: {'@id': url}, mainEntity: faq.map(([name, t]) => ({'@type': 'Question', name, acceptedAnswer: {'@type': 'Answer', text: t}}))});
  }
  add(...(extra?.['@graph'] || []));
  return {'@context': 'https://schema.org', '@graph': [...G.values()]};
}
export const jsonld = page => `<script type="application/ld+json">${JSON.stringify(graph(page)).replace(/</g, '\\u003c')}</script>`;
