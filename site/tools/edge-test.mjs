// node tools/edge-test.mjs : the addresses that must keep their capitals
import {route, toLive} from '../edge/keep-case.mjs';
import {isCopy, config as hide} from '../edge/hide-copies.mjs';
import {config as keep} from '../edge/keep-case.mjs';
import {wants, copyOf, config as agents} from '../edge/agents.mjs';
const T = [['/Blog-Page', '/Blog-Page', '/_p/blog-page'], ['/Blog-Page/', '/Blog-Page', '/_p/blog-page'], ['/blog-page/aeo-tools', '/Blog-Page/aeo-tools', '/_p/blog-page/aeo-tools'], ['/Blog-Page/aeo-tools', '/Blog-Page/aeo-tools', '/_p/blog-page/aeo-tools'],
  ['/Blog-Page/aeo-tools.html', '/Blog-Page/aeo-tools', '/_p/blog-page/aeo-tools'], ['/Blog-Page/aeo-tools.md', '/Blog-Page/aeo-tools.md', '/_p/blog-page/aeo-tools.md'], ['/Terms-&-conditions', '/Terms-&-conditions', '/_p/terms-and-conditions'], ['/Terms-%26-conditions', '/Terms-&-conditions', '/_p/terms-and-conditions'],
  ['/About-page.md', '/About-page.md', '/_p/about-page.md'], ['/pricing-page', '/Pricing-page', '/_p/pricing-page'], ['/aeo-uk', null], ['/', null], ['/%E0%A4%A', null]];
let bad = 0; for (const [a, to, file] of T) { const r = route(a); if ((r ? r.to : null) !== to || (r && r.file !== file)) { bad++; console.log('WRONG', a, r) } }
for (const [h, x] of [['wop.netlify.app', 1], ['deploy-preview-3--wop.netlify.app', 1], ['aeoagencyservices.com', 0], ['www.aeoagencyservices.com', 0], ['notnetlify.app.example.com', 0]]) if (isCopy(h) != !!x) { bad++; console.log('WRONG host', h) }
for (const [a, x] of [['text/markdown', 1], ['text/markdown, text/html;q=0.9, */*;q=0.1', 1], ['text/html,application/xhtml+xml,*/*;q=0.8', 0], ['text/html, text/markdown;q=0.5', 0], ['*/*', 0], ['', 0]]) if (wants(a) != !!x) { bad++; console.log('WRONG accept', a) }
for (const [a, x] of [['/', '/index.md'], ['/aeo-uk', '/aeo-uk.md'], ['/aeo-uk/', '/aeo-uk.md'], ['/Blog-Page/aeo-tools', '/_p/blog-page/aeo-tools.md'], ['/Terms-&-conditions', '/_p/terms-and-conditions.md'], ['/author/tanuj-sarva', '/author/tanuj-sarva.md'], ['/app.js', null], ['/llms.txt', null], ['/api/lead', null]]) if (copyOf(a) !== x) { bad++; console.log('WRONG copy', a, copyOf(a)) }
for (const [h, s, x] of [['wop.netlify.app', 'https://aeoagencyservices.com', 1], ['wop.netlify.app', 'https://wop.netlify.app', 0], ['abc--wop.netlify.app', 'https://aeoagencyservices.com', 0], ['aeoagencyservices.com', 'https://aeoagencyservices.com', 0], ['www.aeoagencyservices.com', 'https://aeoagencyservices.com', 0]]) if (toLive(h, s) != !!x) { bad++; console.log('WRONG live', h, s) }
for (const c of [hide, keep, agents]) for (const m of [].concat(c.method || [])) if (!['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'].includes(m)) { bad++; console.log('Netlify refuses the method', m) }
console.log(bad ? bad + ' wrong' : 'all ' + T.length + ' addresses right'); process.exitCode = bad ? 1 : 0;
