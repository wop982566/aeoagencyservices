// The site also answers at its netlify.app address (test copies and previews). Those copies must never show up in Google or Bing.
// It looks at the address of each visit, so the real domain can never be hidden by mistake. Once the site is live on its own domain,
// build.mjs leaves this file out of production and sends the netlify.app address to the real one, so visitors never wait for it.
export const isCopy = host => /(^|\.)netlify\.app(:\d+)?$/i.test(host || '');
export default async (req, context) => {
  if (!isCopy(new URL(req.url).hostname)) return;
  const r = await context.next(), h = new Headers(r.headers);
  h.set('X-Robots-Tag', 'noindex, nofollow');
  return new Response(r.body, {status: r.status, statusText: r.statusText, headers: h});
};
export const config = {path: '/*', method: ['GET', 'HEAD'], excludedPath: ['/img/*', '/f/*', '/*.js', '/*.svg', '/*.ico', '/_p/*', '/api/*'], onError: 'bypass'};
