// AI tools that prefer plain text say so when they ask for a page ("Accept: text/markdown"). They get the Markdown copy at the same address,
// with the same words people see. Runs only for those requests, so visitors and search engines never pass through here.
import {route} from './keep-case.mjs';
/* true when Markdown is wanted at least as much as a web page */
export function wants(accept) {
  const q = {}; for (const part of String(accept || '').toLowerCase().split(',')) { const [type, ...p] = part.trim().split(';'), v = p.map(x => x.trim()).find(x => x.startsWith('q=')); q[type.trim()] = v ? +v.slice(2) || 0 : 1 }
  return (q['text/markdown'] || 0) > 0 && q['text/markdown'] >= (q['text/html'] || 0);
}
/* the file with the text version, or null for anything that isn't a page */
export function copyOf(pathname) {
  const p = pathname.replace(/\/+$/, '').replace(/\.html$/, ''), last = p.split('/').pop();
  if (/^\/(api|img|f|_p|\.well-known)(\/|$)/.test(p) || /\./.test(last)) return null;
  const r = route(p + '.md') || route(p); if (r) return r.file.replace(/(\.md)?$/, '.md');
  return (p || '/index') + '.md';
}
export default async req => {
  const u = new URL(req.url), file = wants(req.headers.get('accept')) && copyOf(u.pathname);
  return file ? new URL(file, u) : undefined;
};
export const config = {path: '/*', method: 'GET', header: {accept: '.*text/markdown.*'}, excludedPath: ['/img/*', '/f/*', '/api/*', '/_p/*', '/*.js', '/*.svg', '/*.ico', '/*.md', '/*.txt', '/*.json', '/*.xml'], onError: 'bypass'};
