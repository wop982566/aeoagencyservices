// Netlify turns every address of a static file into lowercase. These six names have capitals today and Google knows them that way, so they must not change.
// The build puts those pages in /_p/ under lowercase names (see build.mjs). This function shows them at the address people and Google use, with no redirect.
const NAMES = ['Blog-Page', 'About-page', 'Contact-Page', 'Pricing-page', 'Privacy-policy', 'Terms-&-conditions'];
const proper = Object.fromEntries(NAMES.map(n => [n.toLowerCase(), n]));

/* the right spelling of an address, and the file behind it; null when it isn't one of ours */
export function route(pathname) {
  let p; try { p = decodeURIComponent(pathname) } catch (e) { return null }
  const m = p.match(/^\/([^/.]+)(\.md|\.html)?(\/.*)?$/), name = m && proper[m[1].toLowerCase()];
  if (!name) return null;
  const rest = (m[3] || '').toLowerCase().replace(/\/+$/, '').replace(/\.html$/, ''), to = '/' + name + (m[2] == '.md' ? '.md' : '') + rest;
  return {from: p, to, file: '/_p' + to.toLowerCase().replace('&', 'and')};
}
const LIVE = 'https://aeoagencyservices.com';
/* once the site is on its own domain, the project's netlify.app address sends people to the same page there */
export const toLive = (host, site) => site === LIVE && /^[a-z0-9-]+\.netlify\.app$/i.test(host) && !host.includes('--');
export default async (req, context) => {
  const u = new URL(req.url), r = route(u.pathname);
  if (!r) return;
  if (toLive(u.hostname, context?.site?.url)) return new Response(null, {status: 301, headers: {location: LIVE + encodeURI(r.to) + u.search}});
  if (r.from !== r.to) return new Response(null, {status: 301, headers: {location: encodeURI(r.to) + u.search}});
  return new URL(r.file + u.search, u);
};
export const config = {path: NAMES.flatMap(n => [n, n.toLowerCase()]).flatMap(n => ['/' + n, '/' + n + '.md', '/' + n + '.html', '/' + n + '/*'])};
