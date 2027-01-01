// Local preview of the real site, report included:  OPENAI_API_KEY=... node tools/dev.mjs [port]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {handle} from '../server/report.mjs';
const root = new URL('../dist/', import.meta.url).pathname, port = +process.argv[2] || 8888;
const TYPES = {html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2', md: 'text/markdown; charset=utf-8', txt: 'text/plain; charset=utf-8', xml: 'application/xml'};
// REPORT_FAKE_DNS is for sandboxes that cannot look up names; never set it on a real server
const deps = process.env.REPORT_FAKE_DNS ? {lookup: async () => [{address: '93.184.216.34'}]} : {};
http.createServer(async (q, s) => {
  const u = new URL(q.url, `http://${q.headers.host}`);
  if (u.pathname === '/api/report') {
    const chunks = []; for await (const c of q) chunks.push(c);
    const r = await handle(new Request(u, {method: q.method, headers: q.headers, body: q.method === 'GET' ? undefined : Buffer.concat(chunks)}), k => process.env[k], deps);
    s.writeHead(r.status, Object.fromEntries(r.headers)); return s.end(await r.text());
  }
  let f = path.join(root, path.normalize(decodeURIComponent(u.pathname)));
  if (!f.startsWith(root)) { s.writeHead(403); return s.end() }
  if (u.pathname === '/') f = root + 'index.html'; else if (!path.extname(f) && fs.existsSync(f + '.html')) f += '.html';
  const ok = fs.existsSync(f) && fs.statSync(f).isFile();
  s.writeHead(ok ? 200 : 404, {'content-type': TYPES[path.extname(ok ? f : '.html').slice(1)] || 'application/octet-stream'});
  fs.createReadStream(ok ? f : root + '404-page.html').pipe(s);
}).listen(port, () => console.log(`http://localhost:${port}`));
