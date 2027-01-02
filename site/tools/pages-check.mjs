// Checks every service page in content/services against our writing rules and Google's spam policies.
//   node tools/pages-check.mjs            all pages
//   node tools/pages-check.mjs aeo-dubai  only these (still compared with all the others)
import fs from 'node:fs';
import {SERVICE_PAGES as P, ORDER} from '../content/services/index.mjs';
import {POSTS} from '../content/posts.mjs';
const SH = JSON.parse(fs.readFileSync(new URL('../content/shapes.json', import.meta.url))), only = process.argv.slice(2);
const old = ['', 'why-choose-us', 'About-page', 'Pricing-page', 'free-ai-visibility-report', 'Blog-Page', 'Contact-Page', 'book-a-call', 'ai-agents', 'services', 'author/tanuj-sarva', 'how-we-write'];
const ok = new Set([...old, ...P.map(c => c.path), ...Object.values(ORDER).flat(), ...POSTS.map(p => 'Blog-Page/' + p[0])]);
const strings = (o, skip = false) => typeof o == 'string' ? [o] : Array.isArray(o) ? o.flatMap(x => strings(x)) : o && typeof o == 'object' ? Object.entries(o).flatMap(([k, v]) => /^(src|id|lang|shape|path|group|hl|i|engine|card_img|area)$/.test(k) ? [] : strings(v)) : [];
const plain = s => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/<[^>]+>/g, ' ').replace(/\*/g, '');
const body = c => [c.h1, c.lede, ...strings(c.blocks), ...strings(c.related), ...strings(c.faq), ...strings(c.c)].map(plain);
const grams = c => { const S = new Map(); for (const s of body(c)) { const w = s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').split(/\s+/).filter(Boolean); for (let i = 0; i + 7 <= w.length; i++) S.set(w.slice(i, i + 7).join(' '), s) } return S };
const G = new Map(P.map(c => [c.path, grams(c)]));
const AIWORDS = /\b(delve|crucial|pivotal|seamless(ly)?|robust|leverag\w+|unlock\w*|elevat\w+|empower\w*|landscape|tapestry|testament|game.?changer|cutting.?edge|in today's|ever.?evolving|supercharge|skyrocket|harness\w*|furthermore|moreover|additionally|navigat(e|ing) the|dive in|deep dive|not just|isn't just|it's not about)\b/i;
let bad = 0, shown = 0;
for (const c of P) {
  if (only.length && !only.includes(c.path)) continue; shown++;
  const E = [], W = [], T = body(c), all = T.join(' \n '), words = all.split(/\s+/).filter(Boolean).length, raw = JSON.stringify(c);
  if (c.title.length > 62 || c.title.length < 35) W.push(`title is ${c.title.length} characters (aim for 45 to 60)`);
  if (c.desc.length > 165 || c.desc.length < 110) W.push(`description is ${c.desc.length} characters (aim for 130 to 160)`);
  if (!SH[c.shape]) E.push('no picture called ' + c.shape);
  for (const k of ['path', 'group', 'name', 'card', 'title', 'desc', 'h1', 'lede', 'blocks', 'related', 'faq', 'c']) if (!c[k]) E.push('missing ' + k);
  if (words < 1500) E.push(`only ${words} words`); if (words > 3200) W.push(`${words} words, check for padding`);
  if (c.blocks.length < 7) E.push(`only ${c.blocks.length} sections`);
  const m = all.match(/[\u2013\u2014]/); if (m) E.push('dash: ' + all.slice(Math.max(0, m.index - 30), m.index + 30));
  const ai = all.match(new RegExp(AIWORDS.source, 'gi')); if (ai) E.push('stock phrases: ' + [...new Set(ai.map(x => x.toLowerCase()))].join(', '));
  const se = T.filter(s => /\bSEO\b/.test(s)); if (se.length > (c.seo || 0)) E.push(`says SEO ${se.length} times (allowed ${c.seo || 0}): ${se[0].slice(0, 80)}`);
  // the same phrase again and again
  for (const t of c.terms || []) { const n = (all.toLowerCase().match(new RegExp('\\b' + t.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'g')) || []).length, d = n * t.split(' ').length / words * 100; if (d > 1.6) E.push(`"${t}" makes up ${d.toFixed(1)}% of the page (${n} times)`) }
  const hs = c.blocks.flatMap(([k, b]) => [b.h || b.q, ...(b.items || []).map(x => x.t || (k == 'fixes' ? x[0] : ''))]).filter(Boolean), ex = hs.filter(h => /\b(AEO (agency|services?|company)|answer engine optimi[sz]ation)\b/i.test(h)); if (ex.length > 3) E.push(`${ex.length} headings carry the main keyword`);
  // links
  const L = [...raw.matchAll(/\]\((\/[^)#?\\"]*)/g)].map(x => x[1].slice(1)).concat((c.related || []).map(r => r[0]));
  for (const l of L) if (!ok.has(l)) E.push('link to a page that does not exist: /' + l);
  if (L.includes(c.path)) E.push('links to itself');
  const inText = [...raw.matchAll(/\]\((\/[^)\\"]*)/g)].length; if (inText < 3) W.push(`only ${inText} links inside the text`);
  if ((c.related || []).length < 4) E.push('fewer than 4 related links');
  const srcs = new Set([...raw.matchAll(/https?:\/\/[^)"\\\s]+/g)].map(x => x[0])); if (srcs.size < 4) E.push(`only ${srcs.size} outside sources`);
  const mine = (raw.match(/\b(guarantee(d)?|#1|number one|world's best)\b/gi) || []).length; if (mine > 4) W.push('many guarantee or number-one words, check each is a denial or a quote');
  // copied from a sister page
  for (const [p, g] of G) { if (p == c.path) continue; const S = new Set(); for (const [k, s] of G.get(c.path)) if (g.has(k)) S.add(s); const n = [...G.get(c.path).keys()].filter(k => g.has(k)).length; if (n > 40) E.push(`${n} runs of 7 words shared with ${p}, e.g. "${[...S][0].slice(0, 90)}"`); else if (n > 15) W.push(`${n} runs of 7 words shared with ${p}: "${[...S][0].slice(0, 70)}"`) }
  const order = c.blocks.map(b => b[0]).join(); for (const o of P) if (o != c && o.group == c.group && o.blocks.map(b => b[0]).join() == order) E.push('same section order as ' + o.path);
  if (c.faq.q.length < 5) E.push('fewer than 5 questions');
  if (E.length) bad++;
  // a service page has to stay true without monthly edits, and must sell. No dates that run out, no notes on our own research, no talking ourselves down
  const MON = '(?:January|February|March|April|May|June|July|August|September|October|November|December)';
  const plain = JSON.stringify(c).replace(/\]\([^)]*\)/g, ']').replace(/https?:[^"\s)]+/g, '');
  for (const [why, re] of [['a date that will age', new RegExp(`\\b(?:\\d{1,2} ${MON}|${MON} \\d{1,2}\\b|${MON},? 20\\d\\d|(?:spring|summer|autumn|early|late|mid) 20\\d\\d|Q[1-4] 20\\d\\d|(?:in|by|until) 202\\d)`, 'i')], ['a note about our own research', /DataForSEO|looked up by us|we (?:looked and )?found none|read on \d|checked on \d|that we could find|nobody has measured|we haven.?'t found|we couldn.?'t (?:find|confirm)/i], ['a line that talks us down', /same work, (?:another|same)|another name for|us included|you don.?'t need us|hire someone local|read it with that in mind|don.?'t buy it|wrong purchase|keep (?:your|the) money|hire locally|ask us the same|hold us to|including us\b|ours included|whether (?:or not )?you hire us|whoever you (?:end up )?hir/i]]) {
    const hit = plain.match(new RegExp('.{0,50}' + re.source + '.{0,40}', re.flags)); if (hit && !/"(?:\+|-| )","/.test(hit[0])) E.push(`${why}: "${hit[0].trim()}"`);
  }
  console.log(`${E.length ? 'FIX ' : 'ok  '}${c.path.padEnd(28)} ${words} words, ${c.blocks.length} sections, ${srcs.size} sources, ${inText} text links`); E.forEach(x => console.log('     ERROR ' + x)); W.forEach(x => console.log('     look  ' + x));
}
console.log(`${shown} pages, ${bad} to fix`); process.exitCode = bad ? 1 : 0;
