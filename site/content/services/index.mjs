// Every service page lives in its own file in this folder. Add a file and it is built; add its address to ORDER to place it in menus and lists.
import fs from 'node:fs';
const dir = new URL('.', import.meta.url);
export const LABEL = {core: 'Core services', assistants: 'AI assistants', platforms: 'Website platforms', markets: 'Countries', industries: 'Industries'};
export const ORDER = {
  core: ['aeo-audit', 'aeo-implementation-services', 'generative-engine-optimization'],
  assistants: ['chatgpt-seo-aeo', 'google-ai-overviews-aeo', 'perplexity-seo-aeo', 'copilot-aeo', 'gemini-aeo', 'claude-aeo'],
  platforms: ['aeo-shopify', 'aeo-wordpress', 'aeo-woocommerce', 'aeo-webflow', 'aeo-bigcommerce', 'aeo-magento', 'aeo-hubspot', 'aeo-prestashop', 'aeo-framer'],
  markets: ['aeo-usa', 'aeo-uk', 'aeo-dubai', 'aeo-australia', 'aeo-canada', 'aeo-new-zealand', 'aeo-singapore', 'aeo-agency-europe', 'aeo-germany', 'aeo-netherlands', 'aeo-sweden'],
  industries: ['saas-aeo', 'b2b-aeo', 'ecommerce-aeo', 'healthcare-aeo', 'financial-services-aeo', 'law-firm-aeo', 'real-estate-aeo', 'manufacturing-aeo', 'cbd-aeo']};
// Considered and left out, because there isn't enough to say that is true only there: Grok, Wix, Squarespace, recruitment, travel, home services, consultants (see B2B).
const strict = /build\.mjs$/.test(process.argv[1] || '');
const L = (await Promise.all(fs.readdirSync(dir).filter(f => f.endsWith('.mjs') && f != 'index.mjs').map(async f => { try { return (await import(new URL(f, dir))).default } catch (e) { if (strict) throw e; console.error('cannot read ' + f + ': ' + e.message) } }))).filter(Boolean);
const at = c => { const i = ORDER[c.group].indexOf(c.path); return i < 0 ? 99 : i };
export const SERVICES_ALL = Object.fromEntries(Object.keys(ORDER).map(g => [g, L.filter(c => c.group == g).sort((a, b) => at(a) - at(b))]));
export const SERVICE_PAGES = Object.values(SERVICES_ALL).flat();
