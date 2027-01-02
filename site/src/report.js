/* Free AI visibility report: runs the three steps of /api/report and fills the page in as each one really finishes. */
(() => {
const D = document, $ = (s, e = D) => e.querySelector(s), demo = D.documentElement.hasAttribute('data-preview');
const el = (t, c, x) => { const e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e };
const track = (event, o) => window.wopTrack && wopTrack(event, o);
const run = $('#run'), paper = $('#rp'), side = $('#rs'), msg = $('#rm'), F = [...D.querySelectorAll('form.rq')];
let S = null;
const wait = ms => new Promise(r => setTimeout(r, ms));

/* the sample link has no server, so it plays back a made-up company */
const SAMPLE = {site: 'oakfold.example', brand: 'Oakfold', sells: 'inventory software with live stock counts', buyer: 'small warehouses with up to 20 staff', engine: 'ChatGPT', ask: 4,
 checks: [[1, 'Access for AI assistants', 'The robots.txt lets ChatGPT, Perplexity, Claude and Gemini read the site.'], [1, 'Text without JavaScript', 'About 640 words are readable straight from the homepage code.'], [0, 'Structured data', 'No schema markup on the homepage, so assistants have to guess what it sells.'], [1, 'One clear main heading', '"Stock you can trust"'], [0, 'A usable description', 'The meta description is very short.'], [0, 'Questions buyers ask', 'Hardly any headings are written as the questions buyers ask.'], [0, 'A guide for AI agents', 'No llms.txt file yet. It is optional, and quick to add.']].map(([ok, t, d]) => ({ok: !!ok, t, d})),
 prompts: [['What is the best inventory software for a warehouse with 15 staff?', 'Comparing', 'It is the exact customer the pricing page is built for'], ['Which inventory tools sync with my accounting software without a paid add-on?', 'Comparing', 'Accounting sync is the feature people switch for'], ['How do I stop overselling when I list stock on three marketplaces?', 'Just looking', 'It reaches buyers before they know they need software'], ['Is there an inventory system with flat monthly pricing under $100?', 'Ready to buy', 'Budget is set, so the next step is a trial'], ['What do small warehouses use instead of spreadsheets for stock?', 'Just looking', 'Spreadsheets are the main competitor'], ['Which barcode scanners work with cloud inventory software?', 'Just looking', 'Hardware questions come just before a purchase'], ['What is the easiest inventory system to set up in a week?', 'Ready to buy', 'Setup time is the usual objection'], ['Kestrel alternatives for a small team', 'Comparing', 'People asking this are already leaving someone'], ['How much should a small warehouse pay for stock software?', 'Comparing', 'It frames the price before the demo'], ['Inventory software with good phone support for UK warehouses', 'Ready to buy', 'Support decides close calls']].map(([q, stage, why]) => ({q, stage, why})),
 A: [[['Kestrel', 'Tidemark', 'Plainworks'], 0], [['Tidemark', 'Oakfold', 'Kestrel'], 2], [['Plainworks', 'Kestrel'], 0], [['Kestrel', 'Plainworks', 'Tidemark'], 0]]};
async function api(b) {
 if (demo) {
  await wait(b.step == 'read' ? 2600 : b.step == 'ask' ? 1900 + b.i * 1300 : 500);
  if (b.step == 'read') return {...SAMPLE, token: 'demo'};
  if (b.step == 'send') return {sent: false};
  const [n, p] = SAMPLE.A[b.i]; return {i: b.i, q: SAMPLE.prompts[b.i].q, named: p > 0, place: p, cited: false, companies: n.map(name => ({name, you: name == 'Oakfold'})), sources: ['review-site.example', 'forum.example']};
 }
 const r = await fetch('/api/report', {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify(b)});
 const j = await r.json().catch(() => ({error: 'no_server'}));
 if (!r.ok || j.error) throw Object.assign(new Error(j.error || 'busy'), {code: j.error || 'busy'});
 return j;
}

/* ---------- drawing ---------- */
function head() {
 paper.textContent = '';
 const h = el('div', 'rh1'); h.append(el('p', 'tag', demo ? 'Sample report, made-up company' : 'AI visibility report'), el('h2', '', S.r ? S.r.site : S.site));
 if (!S.hand) h.append(el('p', 'rsum', S.r ? `${S.r.brand} sells ${S.r.sells} to ${S.r.buyer}. If that's wrong, AI assistants may have it wrong too.` : 'Reading the homepage and working out what it sells.'));
 paper.append(h);
}
function draw() {
 head(); const r = S.r, full = !!S.email;
 if (!r) { for (let i = 0; i < 3; i++) paper.append(el('div', 'sk')); return }
 const a = el('section', 'rpk'); a.append(el('h3', '', `Who ${r.engine} names when your buyers ask`));
 for (let i = 0; i < r.ask; i++) {
  const x = S.A[i], c = el('article', 'ra'), lock = i > 0 && !full; c.append(el('p', 'rq1', r.prompts[i].q));
  if (!x) c.append(el('p', 'rw8', 'Asking now, with live web search'));
  else if (x.fail) c.append(el('p', 'rw8 no', "This one didn't come back. The rest of the report is fine."));
  else if (lock) { c.classList.add('lk'); const b = el('button', 'lkb', 'Answer ready. Open it with your email'); b.type = 'button'; b.onclick = () => focusMail(); c.append(b) }
  else {
   const v = el('p', 'rv ' + (x.named ? 'y' : 'n'), x.named ? (x.place ? `You were named, number ${x.place}` : 'You were named') : 'You were not named'); c.append(v);
   if (x.companies.length) { const u = el('ol', 'rc'); x.companies.forEach(k => u.append(el('li', k.you ? 'me' : '', k.name))); c.append(u) }
   if (x.sources.length) c.append(el('p', 'rsr', 'It read: ' + x.sources.join(', ')));
  }
  a.append(c);
 }
 paper.append(a);
 const p = el('section', 'rpk'); p.append(el('h3', '', '10 questions worth winning')); const o = el('ol', 'rpq');
 r.prompts.slice(0, full ? 10 : 3).forEach(q => { const l = el('li'); l.append(el('p', 'rq1', q.q), el('p', 'rwy', `${q.stage}. ${q.why}.`)); o.append(l) }); p.append(o);
 if (!full && r.prompts.length > 3) { const b = el('button', 'lkb', `Show the other ${r.prompts.length - 3}`); b.type = 'button'; b.onclick = () => focusMail(); p.append(b) }
 paper.append(p);
 const k = el('section', 'rpk'); k.append(el('h3', '', 'What AI sees on your homepage')); const u = el('ul', 'rch');
 r.checks.forEach(c => { const l = el('li', c.ok ? 'ok' : 'fix'); l.append(el('b', '', c.t), el('span', '', c.d)); u.append(l) }); k.append(u); paper.append(k);
 if (S.done && full) {
  const got = S.A.filter(x => x && x.named).length, n = S.A.filter(x => x && !x.fail).length, e = el('section', 'rnx');
  e.append(el('h3', '', !n ? "The live answers didn't come back this time" : got == n ? 'You are in every answer. Keep it that way.' : `${n - got} of ${n} answers went to someone else`), el('p', '', !n ? 'Your questions and homepage checks are above. Run it again in a minute, or pick a time and Tanuj will ask the questions with you, live.' : got == n ? 'Tanuj can show you what is holding you up there, and which of the other questions are still open. 30 minutes, free.' : `Tanuj Sarva started Web of Picasso to get companies like ${r.brand} into answers like these. On a free call, Tanuj asks AI the question again with you, shows you why those names come up, and tells you the first three things to change.`));
  const t = el('a', 'b g', 'Pick a time with Tanuj'); t.href = book(); const pr = el('button', 'b l', 'Print or save as PDF'); pr.type = 'button'; pr.onclick = () => print(); const w = el('div', 'row'); w.append(t, pr); e.append(w); paper.append(e);
 }
}
const book = () => $('a[data-book]').getAttribute('href') + '?site=' + encodeURIComponent(S.r ? S.r.site : S.site) + '#cal';
const STEPS = () => [[!!S.r, 'Read the homepage', S.r ? 'Done' : 'Reading'], [!!S.r, 'Find what buyers ask', S.r ? '10 questions' : 'Waiting'], ...Array.from({length: S.r ? S.r.ask : 4}, (_, i) => [!!S.A[i], `Ask question ${i + 1}`, S.A[i] ? 'Answered' : S.r ? 'Asking' : 'Waiting'])];
function panel() {
 const L = STEPS(), n = L.filter(x => x[0]).length, bar = $('.rpb', side); bar.textContent = '';
 L.forEach(x => bar.append(el('i', x[0] ? 'f' : x[2] == 'Waiting' ? '' : 'wt')));
 $('.rst', side).textContent = S.done ? 'Report finished' : (L.find(x => !x[0]) || L[L.length - 1])[1];
 $('.rpc', side).textContent = `${n} of ${L.length}`;
 const t = $('.rtt', side), f = $('form', side), q = $('.rnt', side);
 f.hidden = !!S.email;
 t.textContent = S.email ? (S.done ? 'Your full report is open' : 'Thanks. Opening it as it arrives') : S.done ? 'Your report is ready. Where should we send it?' : 'Your report is being written. Where should we send it?';
 q.textContent = S.note || (S.email ? 'Saved on this device too, so you can close this page and come back.' : 'You get all 10 questions, every answer and the fix list. We may follow up once about it.');
}
const focusMail = () => { side.scrollIntoView({block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); $('input', side).focus({preventScroll: true}) };
const save = () => { if (!demo && S.r && S.done) try { localStorage.wopr = JSON.stringify({site: S.site, r: S.r, A: S.A, email: S.email, sent: S.sent, at: S.at = S.at || Date.now()}) } catch (e) {} };
const both = () => { draw(); panel() };

/* ---------- running it ---------- */
const WHY = {bad_site: "That doesn't look like a website address. Try something like yourcompany.com.", no_site: "We couldn't reach that website. Check the spelling, or try it with www."};
async function start(site) {
 site = site.trim().replace(/^https?:\/\//i, '').replace(/\/.*$/, ''); if (!site || (S && S.site === site && !S.done && !S.hand)) return; msg.hidden = true; F.forEach(f => f.site.removeAttribute('aria-invalid'));
 try { localStorage.site = site } catch (e) {}
 const my = S = {site, r: null, A: [], email: '', done: false}; track('report_start'); run.hidden = false; $('#top').classList.add('on'); both(); run.scrollIntoView({block: 'start'});
 try { const r = await api({step: 'read', site}); if (S !== my) return; my.r = r } catch (e) {
  if (S !== my) return;                                                             // a newer website was entered in the meantime
  if (WHY[e.code]) { S = null; run.hidden = true; $('#top').classList.remove('on'); msg.hidden = false; msg.textContent = WHY[e.code]; F[0].site.setAttribute('aria-invalid', 'true'); F[0].site.focus(); return }
  return byHand(e.code);
 }
 both();
 await Promise.all(Array.from({length: my.r.ask}, async (_, i) => { try { my.A[i] = await api({step: 'ask', token: my.r.token, i}) } catch (e) { my.A[i] = {fail: 1, companies: [], sources: []} } if (S === my) both() }));
 if (S !== my) return;
 S.done = true; both(); save(); if (!demo) try { history.replaceState(null, '', location.pathname) } catch (e) {}   // a reload shows this report instead of starting over
 track('report_ready', {named_result: S.A.filter(a => a && a.named).length ? 'named' : 'not named'}); if (S.email) deliver();
}
/* no server, a busy one, or a site we can't read: be honest and offer to do it by hand */
function byHand(code) {
 S.hand = 1; head(); const p = el('section', 'rpk'); p.append(el('h3', '', code == 'unreadable' ? "There isn't enough text on that homepage for a robot" : 'The automatic report is busy right now'), el('p', '', (code == 'unreadable' ? "That's worth knowing in itself: AI assistants read pages the same way. " : '') + 'Leave your email and one of us will run it for you and send you what we find.')); paper.append(p);
 $('.rpb', side).textContent = ''; $('.rst', side).textContent = ''; $('.rpc', side).textContent = ''; $('.rtt', side).textContent = 'Where should we send it?'; $('.rnt', side).textContent = 'One email with your results. No list.';
}
/* the finished report emails the team as well. If someone leaves before that, or it fails, tell the team here, so no lead is missed */
const tell = why => { if (demo || !S || !S.email || S.hand || S.sent) return; S.sent = 1; wopLead({email: S.email, website: S.site, topic: 'Free AI visibility report, ' + why, sells: S.r ? S.r.sells : ''}) };
addEventListener('pagehide', () => tell('left before it was sent'));
async function deliver() {
 if (demo) return panel();
 const my = S;
 try { const r = await api({step: 'send', token: my.r.token, email: my.email, story: window.wopStory ? wopStory() : '', proofs: my.A.map(a => a && a.proof).filter(Boolean)}); if (r.told) my.sent = 1; if (!r.sent) throw 0; my.note = `Sent to ${my.email}. It can take a minute to arrive.` }
 catch (e) { my.note = "Your report is open here. The automatic email didn't go out, so we'll send it to you ourselves." }
 if (S !== my) return;
 if (!my.sent) tell('please send them the report by hand'); save(); panel();
}
$('form', side).addEventListener('submit', e => { e.preventDefault(); mail() });
$('form button', side).addEventListener('click', e => { e.preventDefault(); mail() });
function mail() {
 const i = $('input[type=email]', side); if (!i.reportValidity()) return; if ($('input[name=leave_empty]', side).value) return;
 S.email = i.value.trim(); track('report_email');
 const kept = demo ? Promise.resolve({ok: true}) : wopLead({email: S.email, website: S.site, topic: 'Free AI visibility report' + (S.hand ? ', please run by hand' : ''), sells: S.r ? S.r.sells : ''}, S.hand ? 1 : 0).then(ok => ({ok}));
 if (S.hand) { const t = $('.rtt', side), q = $('.rnt', side); t.textContent = 'Saving'; kept.then(r => { $('form', side).hidden = r.ok; t.textContent = r.ok ? 'Thank you. It is on our list.' : "That didn't save"; q.textContent = r.ok ? `We'll write to ${S.email}.` : 'Please try again, or write to info@webofpicasso.net.'; if (!r.ok) S.email = '' }); return }
 S.note = demo ? 'In this sample nothing is sent. On your live site the report also goes to this inbox.' : ''; both(); save(); if (S.done) deliver(); const h = $('h2', paper); if (h) { h.tabIndex = -1; h.focus({preventScroll: true}); h.scrollIntoView({block: 'center'}) }
}
F.forEach(f => { const go = e => { e.preventDefault(); if (f.site.reportValidity()) start(f.site.value) }; f.addEventListener('submit', go); $('button', f).addEventListener('click', go) });
const asked = new URLSearchParams(location.search).get('site');
if (asked) { F.forEach(f => f.site.value = asked); start(asked) }
else try {
 const o = JSON.parse(localStorage.wopr || 'null');
 if (o && Date.now() - o.at < 12096e5) { S = {...o, done: true, sent: o.sent || (o.email ? 0 : undefined)}; if (S.email && S.sent) S.note = `Sent to ${S.email}.`; run.hidden = false; $('#top').classList.add('on'); both(); msg.textContent = `Your report for ${o.site} is still here, below. You can also check another site.`; msg.hidden = false }
} catch (e) {}
})();
