// Keeps "last updated" honest and automatic.
// content/updates.json remembers a fingerprint of every page and the day it last changed in a way a reader would notice.
//   node build.mjs --stamp   compares today's text with the fingerprint and moves the date only for pages with a real change
// Typos and single-word edits don't move a date. Google ignores (and can distrust) dates that move when the text doesn't.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const short = s => createHash('sha1').update(s).digest('base64url').slice(0, 8);
const plain = h => h.replace(/<!--viz:(\w+) (\{.*?\})-->/gs, ' $2 ').replace(/<!--[\s\S]*?-->|<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<\/(p|li|h\d|tr|dd|dt|blockquote|figure|summary)>/g, '\n').replace(/<[^>]+>/g, ' ').toLowerCase().replace(/[^\p{L}\p{N}$%\n]+/gu, ' ');
export const print = html => plain(html).split('\n').map(x => x.trim()).filter(x => x.split(' ').length > 4).map(short);

export function freshness(file, {stamp = false, today = new Date().toISOString().slice(0, 10)} = {}) {
  const db = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {}, moved = [], waiting = [];
  return {
    // date a page last changed; `born` is its first publication date
    date(key, html, born) {
      const now = print(html), old = db[key];
      if (!old) { if (stamp) { db[key] = {updated: today, p: now}; moved.push(key) } else waiting.push(key); return stamp ? today : born || today }
      const a = new Set(old.p), b = new Set(now), diff = now.filter(x => !a.has(x)).length + old.p.filter(x => !b.has(x)).length;
      if (diff >= 3 && diff / Math.max(now.length, 1) >= .03) {
        if (stamp) { db[key] = {...old, updated: today, p: now}; moved.push(key) } else waiting.push(key);
      }
      return db[key].updated;
    },
    save() {
      if (stamp) fs.writeFileSync(file, '{\n' + Object.keys(db).sort().map(k => ` ${JSON.stringify(k)}: ${JSON.stringify(db[k])}`).join(',\n') + '\n}\n');
      if (stamp) console.log(moved.length, 'pages dated', today); else if (waiting.length) console.log(waiting.length, 'pages changed since they were last dated. Run: node build.mjs --stamp');
    }
  };
}
