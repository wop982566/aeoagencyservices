/* What people do on the site, for Google Analytics (GA4 property "AEO Agency"), and the short story that goes along with a lead.
   Loaded by src/consent.js after the page is ready, and only while analytics are allowed.
   Never sent to Google: names, emails, websites or anything else people type into our forms. Only which form, which field and which button. */
(() => {
const D = document, W = window, $ = (s, e = D) => e.querySelector(s), $$ = (s, e = D) => [...e.querySelectorAll(s)], B = D.body.dataset, path = location.pathname;
const send = (e, o) => W.wopTrack && wopTrack(e, o), cut = (s, n = 90) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, n);
const on = () => W.ck && ck.on(), title = cut(D.title.replace(/\s*[|-] Web of Picasso$/i, ''), 80);

/* ---------- the visit: how someone found us and what they read. Kept in their own browser, and added to a message only if they write to us ---------- */
const KEY = 'visits', now = Date.now(); let J = {};
try { J = JSON.parse(localStorage[KEY] || '{}') } catch (e) {}
const keep = () => { if (on()) try { localStorage[KEY] = JSON.stringify(J) } catch (e) {} };
if (!J.n || now - J.l > 18e5) { J.n = (J.n || 0) + 1; J.w = W.wopSource(); if (!J.s) { J.s = J.w; J.f = [path, title]; J.d = now } if (W.wopAi) send('ai_visit', {ai_source: W.wopAi}) }
send('content_view');
J.l = now; J.p = (J.p || []).filter(p => p[0] != path).concat([[path, title, 0]]).slice(-14); keep();
const here = J.p[J.p.length - 1];
W.wopStory = () => { if (!on()) return ''; const day = t => new Date(t).toLocaleDateString('en-US', {month: 'long', day: 'numeric'});
  return [`Found us through: ${J.s}${J.w != J.s ? ` (this visit: ${J.w})` : ''}`, `First page: ${J.f[1]} (${J.f[0]}) on ${day(J.d)}`, `Visits: ${J.n}`, 'Pages read, newest first:\n' + J.p.slice().reverse().map(p => `- ${p[1]}${p[2] ? ` (${p[2]}% read)` : ''}`).join('\n'), `Device: ${innerWidth < 761 ? 'phone' : matchMedia('(hover:none)').matches ? 'tablet' : 'computer'}`].join('\n') };

/* ---------- how far people read, and real reading: half the page and 40 seconds with the tab open ---------- */
const main = $('#main'), marks = [25, 50, 75, 100]; let top = 0, secs = 0, read = 0, tick = 0;
const far = () => { tick = 0; const r = main.getBoundingClientRect(), p = Math.min(100, Math.round((innerHeight - r.top) / r.height * 100)); if (p <= top) return; top = p; while (marks.length && top >= marks[0]) send('read_progress', {percent: marks.shift()}); if (top - here[2] > 9 || top > 97) { here[2] = top; keep() } };
addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(far) }, {passive: true});
const clock = setInterval(() => { if (!D.hidden) secs += 5; if (!read && secs >= 40 && top >= 50) { read = 1; send('page_read', {seconds: secs}) } if (secs > 300) clearInterval(clock) }, 5000);

/* ---------- clicks that say something ---------- */
D.addEventListener('click', e => {
  const a = e.target.closest('a,button,summary'); if (!a) return; const h = a.getAttribute('href') || '', place = W.wopPlace(a);
  if (/^tel:/.test(h)) send('phone_click', {place}); else if (/^mailto:/.test(h)) send('email_click', {place});
  else if (a.closest('.aks,.aq1,.pf') && /^http/.test(h)) send('ask_ai', {engine: new URL(h).hostname.replace(/^www\.|\.com$|\.ai$/g, ''), place});
  else if (a.hasAttribute('data-copy')) send('copy_prompt', {place});
  else if (a.matches('summary') && a.closest('.fq,.faq,details') && !a.closest('.toc,.ai') && !a.parentElement.open) send('faq_open', {question: cut(a.textContent, 100)});
  else if (a.matches('[role=tab]')) send('tab_open', {label: cut(a.textContent, 60)});
}, true);
const pk = $('#pk'); if (pk) pk.addEventListener('change', () => { const n = +pk.value; send('plan_finder', {prompts: n < 11 ? '1-10' : n < 26 ? '11-25' : n < 46 ? '26-45' : '46+'}) });
$$('[data-score]').forEach(s => s.addEventListener('change', () => { clearTimeout(s.t); s.t = setTimeout(() => send('checklist_score', {percent: Math.round($$('input:checked', s).length / $$('input', s).length * 100)}), 4000) }));

/* ---------- forms: started, stuck, left. Field names only, never what is in them ---------- */
const name = f => f.matches('.bkf') ? 'booking' : f.closest('.bkh') ? 'call request' : f.matches('.cf') ? 'contact' : f.closest('#rs') ? 'report email' : f.matches('.rq') ? 'report website' : '';
$$('form').forEach(f => { const n = name(f); if (!n) return; let last = '', done = 0;
  f.addEventListener('input', e => { if (!e.isTrusted || !e.target.name) return; if (!last) send('lead_form_start', {form_name: n}); last = e.target.name });
  f.addEventListener('invalid', e => send('lead_form_error', {form_name: n, form_field: e.target.name}), true);
  addEventListener('wop:lead', () => done = 1);
  addEventListener('pagehide', () => { if (last && !done) { done = 1; send('lead_form_abandon', {form_name: n, form_field: last, transport_type: 'beacon'}) } }) });
const cal = $('#cal'); if (cal) new IntersectionObserver((E, o) => { if (E.some(e => e.isIntersecting)) { o.disconnect(); send('calendar_view') } }, {threshold: .4}).observe(cal);
far();
})();
