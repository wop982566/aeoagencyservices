// node tools/edge-test.mjs : the addresses that must keep their capitals
import {route} from '../edge/keep-case.mjs';
import {isCopy, config as hide} from '../edge/hide-copies.mjs';
import {config as keep} from '../edge/keep-case.mjs';
const T = [['/Blog-Page', '/Blog-Page', '/_p/blog-page'], ['/Blog-Page/', '/Blog-Page', '/_p/blog-page'], ['/blog-page/aeo-tools', '/Blog-Page/aeo-tools', '/_p/blog-page/aeo-tools'], ['/Blog-Page/aeo-tools', '/Blog-Page/aeo-tools', '/_p/blog-page/aeo-tools'],
  ['/Blog-Page/aeo-tools.html', '/Blog-Page/aeo-tools', '/_p/blog-page/aeo-tools'], ['/Blog-Page/aeo-tools.md', '/Blog-Page/aeo-tools.md', '/_p/blog-page/aeo-tools.md'], ['/Terms-&-conditions', '/Terms-&-conditions', '/_p/terms-and-conditions'], ['/Terms-%26-conditions', '/Terms-&-conditions', '/_p/terms-and-conditions'],
  ['/About-page.md', '/About-page.md', '/_p/about-page.md'], ['/pricing-page', '/Pricing-page', '/_p/pricing-page'], ['/aeo-uk', null], ['/', null], ['/%E0%A4%A', null]];
let bad = 0; for (const [a, to, file] of T) { const r = route(a); if ((r ? r.to : null) !== to || (r && r.file !== file)) { bad++; console.log('WRONG', a, r) } }
for (const [h, x] of [['wop.netlify.app', 1], ['deploy-preview-3--wop.netlify.app', 1], ['aeoagencyservices.com', 0], ['www.aeoagencyservices.com', 0], ['notnetlify.app.example.com', 0]]) if (isCopy(h) != !!x) { bad++; console.log('WRONG host', h) }
for (const c of [hide, keep]) for (const m of [].concat(c.method || [])) if (!['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'].includes(m)) { bad++; console.log('Netlify refuses the method', m) }
console.log(bad ? bad + ' wrong' : 'all ' + T.length + ' addresses right'); process.exitCode = bad ? 1 : 0;
