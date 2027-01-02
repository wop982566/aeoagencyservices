// After each live deploy, tell Bing and the other IndexNow search engines which pages changed (ChatGPT search and Copilot lean on Bing).
// Google doesn't take part in IndexNow: it reads the dates in sitemap.xml instead.
const SITE = 'https://aeoagencyservices.com', KEY = 'b7c41f0e9a5d4e6c8f2a1d3b5e7f9a0c';

export default {
  async deploySucceeded(event) {
    if (event.deploy?.context && event.deploy.context !== 'production') return;
    if (Netlify.env.get('URL') !== SITE) return console.log('not the live domain, nothing announced');
    const r = await fetch(SITE + '/updates.json', {headers: {'cache-control': 'no-cache'}});
    if (!r.ok) return console.log('updates.json', r.status);
    // on launch day set INDEXNOW_ALL=1 and deploy once after the domain has moved: every page is announced. Then remove it
    const all = Netlify.env.get('INDEXNOW_ALL'), since = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10), urls = (await r.json()).filter(x => all || x.updated >= since).map(x => x.url);
    if (!urls.length) return console.log('nothing new to announce');
    const a = await fetch('https://api.indexnow.org/indexnow', {method: 'POST', headers: {'content-type': 'application/json; charset=utf-8'}, body: JSON.stringify({host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls})});
    console.log('IndexNow', a.status, urls.length, 'pages');
  }
};
