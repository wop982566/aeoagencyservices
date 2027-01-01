// Makes the favicon set from public/img/mark.svg:  node tools/icons.mjs   (needs Playwright; the results are committed)
import fs from 'node:fs';
import {createRequire} from 'node:module';
const {chromium} = createRequire('/tmp/')('playwright');
const pub = new URL('../public/', import.meta.url).pathname, mark = fs.readFileSync(pub + 'img/mark.svg', 'utf8');
const [, w, h] = mark.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).map(Number), inner = mark.replace(/^<svg[^>]*>|<\/svg>\s*$/g, '');
// square tile; `pad` is the free space around the bird, `r` the corner radius
const tile = (pad, r) => { const k = (100 - pad * 2) / Math.max(w, h); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="${r}" fill="#06130d"/><g transform="translate(${(100 - w * k) / 2} ${(100 - h * k) / 2}) scale(${k})">${inner}</g></svg>` };
fs.writeFileSync(pub + 'img/favicon.svg', tile(11, 20));
const b = await chromium.launch(), shot = async (size, svg) => { const g = await b.newPage({viewport: {width: size, height: size}}); await g.setContent(`<style>*{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`); const p = await g.screenshot({omitBackground: true}); await g.close(); return p };
fs.writeFileSync(pub + 'img/icon-48.png', await shot(48, tile(9, 18)));
fs.writeFileSync(pub + 'img/icon-96.png', await shot(96, tile(11, 20)));
fs.writeFileSync(pub + 'img/icon-192.png', await shot(192, tile(11, 20)));
fs.writeFileSync(pub + 'img/icon-512.png', await shot(512, tile(11, 20)));
fs.writeFileSync(pub + 'img/icon-maskable.png', await shot(512, tile(22, 0)));   // Android crops this one to its own shape
fs.writeFileSync(pub + 'img/apple-touch-icon.png', await shot(180, tile(15, 0))); // iPhones round the corners themselves
// favicon.ico holding 16, 32 and 48 px, for older browsers and anything that asks for /favicon.ico
const P = await Promise.all([16, 32, 48].map(async s => [s, await shot(s, tile(s < 32 ? 4 : 8, 18))])), head = Buffer.alloc(6 + 16 * P.length); head.writeUInt16LE(1, 2); head.writeUInt16LE(P.length, 4); let at = head.length;
P.forEach(([s, d], i) => { const o = 6 + i * 16; head[o] = s; head[o + 1] = s; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(d.length, o + 8); head.writeUInt32LE(at, o + 12); at += d.length });
fs.writeFileSync(pub + 'favicon.ico', Buffer.concat([head, ...P.map(x => x[1])]));
fs.writeFileSync(pub + 'img/site.webmanifest', JSON.stringify({name: 'Web of Picasso', short_name: 'Web of Picasso', description: 'Answer Engine Optimization agency', start_url: '/', scope: '/', display: 'browser', background_color: '#06130d', theme_color: '#06130d', icons: [{src: 'icon-192.png', sizes: '192x192', type: 'image/png'}, {src: 'icon-512.png', sizes: '512x512', type: 'image/png'}, {src: 'icon-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable'}]}, null, 1));
await b.close(); console.log('icons made');
