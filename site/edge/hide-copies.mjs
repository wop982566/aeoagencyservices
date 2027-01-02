// The site also answers at its netlify.app address (test copies, previews, and the production address after launch).
// Those copies must never show up in Google or Bing. This runs only when the address ends in netlify.app, so the real domain never waits for it.
const COPY = '(.+[.-])?netlify\\.app(:\\d+)?$';
export const isCopy = host => new RegExp('^' + COPY, 'i').test(host || '');
export default async (req, context) => {
  if (!isCopy(new URL(req.url).hostname)) return;
  const r = await context.next(), h = new Headers(r.headers);
  h.set('X-Robots-Tag', 'noindex, nofollow');
  return new Response(r.body, {status: r.status, statusText: r.statusText, headers: h});
};
export const config = {path: '/*', excludedPath: ['/img/*', '/f/*', '/*.js', '/*.svg', '/*.ico'], header: {host: COPY}, onError: 'bypass'};
