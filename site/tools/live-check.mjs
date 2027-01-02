// node tools/live-check.mjs https://SITE : asks a real deployment for every address in the sitemap and checks what comes back.
// Each page must answer 200 at its exact spelling with no redirect. On a netlify.app address every page must also be hidden from search engines; on the real domain none may be.
import fs from 'node:fs';
import {execFile} from 'node:child_process';
const B = (process.argv[2] || '').replace(/\/$/, ''), LIVE = 'https://aeoagencyservices.com', copy = /netlify\.app$/.test(new URL(B).hostname);
const get = (u, a = []) => new Promise(r => execFile('curl', ['-s', '-m', '20', '-D', '-', '-o', '/dev/null', ...a, u], (e, o) => { const H = {}; o.split(/\r?\n/).forEach(l => { const m = l.match(/^([\w-]+): (.*)$/); if (m) H[m[1].toLowerCase()] = m[2] }); r({code: +(o.match(/^HTTP\/\S+ (\d+)(?![\s\S]*^HTTP)/m) || [])[1], H}) }));
const pool = async (L, f, n = 8) => { const R = []; let i = 0; await Promise.all(Array.from({length: n}, async () => { while (i < L.length) { const k = i++; R[k] = await f(L[k]) } })); return R };
const urls = [...fs.readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8').matchAll(/<loc>([^<]+)/g)].map(m => m[1].replace(/&amp;/g, '&').replace(LIVE, ''));
const bad = [], caps = urls.filter(u => /[A-Z]/.test(u));
await pool(urls, async u => { const r = await get(B + u), x = r.H['x-robots-tag'] || ''; if (r.code != 200) bad.push(`${u}: ${r.code} ${r.H.location || ''}`); else if (copy != /noindex/.test(x)) bad.push(`${u}: x-robots-tag "${x}"`); else if (!/text\/html/.test(r.H['content-type'])) bad.push(`${u}: ${r.H['content-type']}`) });
await pool(caps, async u => { const r = await get(B + u.toLowerCase()); if (r.code != 301 || decodeURIComponent((r.H.location || '').replace(B, '')) != decodeURIComponent(u)) bad.push(`${u.toLowerCase()}: wanted one 301 to ${u}, got ${r.code} ${r.H.location || ''}`) });
const more = [['/no-such-page', 404], ['/Blog-Page/no-such-article', 404], ['/about/tanuj-sarva', 301], ['/robots.txt', 200], ['/llms.txt', 200], ['/facts.json', 200], ['/sitemap.xml', 200], ['/feed.xml', 200], ['/favicon.ico', 200], ['/aeo-uk.md', 200], ['/Blog-Page/aeo-tools.md', 200], ['/img/share.jpg', 200], ['/app.js', 200]];
await pool(more, async ([u, c]) => { const r = await get(B + u); if (r.code != c) bad.push(`${u}: wanted ${c}, got ${r.code}`) });
await pool(urls, async u => { const r = await get(B + u, ['-H', 'Accept: text/markdown, text/html;q=0.9']); if (r.code != 200 || !/markdown/.test(r.H['content-type'])) bad.push('no text version for an agent that asks: ' + u) });
await pool(['GPTBot/1.2', 'OAI-SearchBot/1.0', 'ChatGPT-User/1.0', 'PerplexityBot/1.0', 'ClaudeBot/1.0', 'Claude-SearchBot/1.0', 'Googlebot/2.1', 'bingbot/2.0'], async a => { const r = await get(B + '/Blog-Page/aeo-tools', ['-A', `Mozilla/5.0 (compatible; ${a})`]); if (r.code != 200) bad.push(`${a}: ${r.code}`) });
console.log(`${urls.length} pages (${caps.length} with capitals), ${caps.length} lowercase spellings, ${more.length} other addresses, 8 crawlers: ${bad.length} problems`); bad.slice(0, 60).forEach(x => console.log('  ' + x)); process.exitCode = bad.length ? 1 : 0;
