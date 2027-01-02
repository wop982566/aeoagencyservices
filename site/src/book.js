/* Booking on our own page. Open times come live from the Cal.com calendar and the booking goes straight into it; nobody leaves the site. */
(() => {
const D = document, $ = (s, e = D) => e.querySelector(s), $$ = (s, e = D) => [...e.querySelectorAll(s)], demo = D.documentElement.hasAttribute('data-preview');
const el = (t, c, x) => { const e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e };
const track = (event, o) => window.wopTrack && wopTrack(event, o);
const API = 'https://api.cal.com/v2/', EVENT = 2566004, K = $('#cal'); if (!K) return;
const grid = $('.cg7', K), title = $('.mo b', K), [prev, next] = $$('.mo button', K), times = $('.tms', K), form = $('.bkf', K), pick = $('.pk1', K), done = $('.bkd', K), tz = $('#tzs', K), note = $('.bkn', K), now = new Date;
const P = new URLSearchParams(location.search), z = n => String(n).padStart(2, '0');
let zone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC', y = now.getFullYear(), m = now.getMonth(), day = '', slot = null, seen = {}, days = {}, turn = 0;
const key = d => new Intl.DateTimeFormat('en-CA', {timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit'}).format(d);
const clock = d => d.toLocaleTimeString('en-US', {timeZone: zone, hour: 'numeric', minute: '2-digit'});
const long = d => d.toLocaleDateString('en-US', {timeZone: zone, weekday: 'long', month: 'long', day: 'numeric'});

/* ---------- open times ---------- */
const sample = (a, b) => { const r = []; for (let d = new Date(a); d < b; d.setDate(d.getDate() + 1)) { const w = d.getDay(); if (w && w < 6 && (d.getDate() * 7) % 5) for (let h = 9; h < 15; h++) for (const q of [0, 30]) if ((d.getDate() + h + q) % 3) { const t = new Date(d); t.setHours(h, q, 0, 0); if (t > now) r.push(t) } } return r };
async function load() {
 const id = y + '-' + m, a = new Date(Math.max(new Date(y, m, 1), now)), b = new Date(y, m + 1, 1);
 if (seen[id]) return;
 let L;
 if (demo) L = sample(a, b); else {
  const c = new AbortController; setTimeout(() => c.abort(), 9000);
  const r = await fetch(`${API}slots?eventTypeId=${EVENT}&start=${a.toISOString().slice(0, 10)}&end=${new Date(+b + 864e5).toISOString().slice(0, 10)}`, {headers: {'cal-api-version': '2024-09-04'}, signal: c.signal});
  const j = await r.json(); if (!r.ok || !j.data) throw new Error('slots'); L = Object.values(j.data).flat().map(x => new Date(x.start));
 }
 seen[id] = L.sort((p, q) => p - q);
}
const sort = () => { days = {}; const S = new Set; Object.values(seen).flat().forEach(t => { if (!S.has(+t)) { S.add(+t); (days[key(t)] = days[key(t)] || []).push(t) } }); Object.values(days).forEach(l => l.sort((a, b) => a - b)) };
async function month(move) {
 const my = ++turn; title.textContent = new Date(y, m, 1).toLocaleDateString('en-US', {month: 'long', year: 'numeric'}); prev.disabled = y == now.getFullYear() && m == now.getMonth(); paint(1);
 try { await load().catch(() => new Promise(r => setTimeout(r, 900)).then(() => my == turn && load())) } catch (e) {
  if (my != turn) return; if (!Object.keys(seen).length) return byHand();
  paint(); times.textContent = ''; const w = el('div', 'tml'), b = el('button', '', 'Try again'); b.type = 'button'; b.onclick = () => month(move); w.append(b); times.append(el('p', 'tmh', "This month didn't load."), w); return
 }
 if (my != turn) return; sort();
 const pre = `${y}-${z(m + 1)}-`, first = Object.keys(days).sort().find(k => k.startsWith(pre));
 if (!first && move == null) { if (turn < 4) return step(1, null); return byHand('No open times right now') }          // nothing left this month: open the next one
 paint(); const want = P.get('date'); if (move == null) choose(want && days[want] ? want : first); else if (first) choose(first); else { times.textContent = ''; times.append(el('p', 'tmh', 'No open times this month.')) }
}
function paint(wait) {
 $$('button,i', grid).forEach(e => e.remove()); const f = new Date(y, m, 1).getDay(), n = new Date(y, m + 1, 0).getDate();
 for (let i = 0; i < f; i++) grid.append(el('i'));
 for (let d = 1; d <= n; d++) {
  const k = `${y}-${z(m + 1)}-${z(d)}`, L = days[k];
  if (L && !wait) { const b = el('button', k == day ? 'on' : '', d); b.type = 'button'; b.dataset.k = k; b.setAttribute('aria-label', `${new Date(y, m, d).toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric'})}, ${L.length} open`); b.setAttribute('aria-pressed', k == day); b.onclick = () => choose(k, 1); grid.append(b) }
  else grid.append(el('i', wait ? 'w' : '', d));
 }
}
function choose(k, tap) {
 day = k; $$('button', grid).forEach(b => { const o = b.dataset.k == k; b.classList.toggle('on', o); b.setAttribute('aria-pressed', o) });
 const L = days[k] || []; times.textContent = ''; if (!L.length) return;
 times.append(el('p', 'tmh', long(L[0]))); const g = el('div', 'tml');
 L.forEach(t => { const b = el('button', '', clock(t)); b.type = 'button'; b.onclick = () => take(t); g.append(b) }); times.append(g);
 if (tap && innerWidth < 901) times.scrollIntoView({block: 'nearest', behavior: 'smooth'});
}
const step = (n, move = 1) => { m += n; if (m > 11) { m = 0; y++ } if (m < 0) { m = 11; y-- } month(move) };
prev.onclick = () => step(-1); next.onclick = () => step(1);

/* ---------- time zone ---------- */
const off = v => { try { return new Intl.DateTimeFormat('en-US', {timeZone: v, timeZoneName: 'shortOffset'}).formatToParts(now).find(p => p.type == 'timeZoneName').value } catch (e) { return '' } };
const opt = v => { const o = el('option', '', `${v.replace(/_/g, ' ').replace('Calcutta', 'Kolkata')} (${off(v)})`); o.value = v; return o };
tz.append(opt(zone)); tz.value = zone;
const fill = () => { if (tz.length < 2 && Intl.supportedValuesOf) { Intl.supportedValuesOf('timeZone').forEach(v => v != zone && tz.append(opt(v))) } };
tz.addEventListener('pointerdown', fill); tz.addEventListener('focus', fill);
tz.onchange = () => { zone = tz.value; sort(); paint(); const pre = `${y}-${z(m + 1)}-`; choose(days[day] ? day : Object.keys(days).sort().find(k => k.startsWith(pre))) };

/* ---------- details ---------- */
const show = s => { pick.hidden = s != 'pick'; form.hidden = s != 'form'; done.hidden = s != 'done'; K.dataset.step = s };
const top = () => (innerWidth < 1101 ? $('.bkm', K) : K).scrollIntoView({block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
function take(t) { slot = t; $('.bkw', form).textContent = `${long(t)}, ${clock(t)} to ${clock(new Date(+t + 18e5))}`; $('.bkz', form).textContent = zone.replace(/_/g, ' '); note.hidden = true; if (pick.hidden == false) try { history.pushState({bk: 1}, '') } catch (e) {} show('form'); track('book_time'); top(); (matchMedia('(hover:hover)').matches ? form.name : $('.bkw', form)).focus({preventScroll: true}) }
addEventListener('popstate', () => { if (!form.hidden) { show('pick'); top() } });
$('.bkw', form).tabIndex = -1; note.tabIndex = -1;
$('.bkc', form).onclick = () => { show('pick'); top(); const o = $('.cg7 .on', K); o && o.focus({preventScroll: true}) };
const gl = $('.gst', form), addG = $('.gsa', form);
addG.onclick = () => { const i = el('input'); i.type = 'email'; i.name = 'guest'; i.placeholder = 'colleague@yourcompany.com'; i.setAttribute('aria-label', 'Guest email'); gl.append(i); i.focus(); if (gl.children.length > 3) addG.hidden = true; addG.textContent = 'Add another guest' };
const ahead = (K.dataset.pay || '').split(',').map(x => x.split(':')).find(x => x[0] == P.get('pay')), half = () => window.jan && jan();
const plan = P.get('plan'); if (/^(Core|Pro|Elite)$/.test(plan || '')) { const p = $('.bkp', K); p.textContent = `We'll talk about the ${plan} plan${ahead ? `, paid for ${ahead[0]} months at ${ahead[1]}% off` : ''}. You can change your mind on the call.`; p.hidden = false }
try { form.website.value = P.get('site') || localStorage.site || ''; ['name', 'email'].forEach(k => { form[k].value = sessionStorage['bk' + k] || '' }) } catch (e) {}
['name', 'email'].forEach(k => form[k].addEventListener('input', () => { try { sessionStorage['bk' + k] = form[k].value } catch (e) {} }));
const say = (t, bad) => { note.textContent = t; note.hidden = false; note.classList.toggle('bad', !!bad) };
const wishes = () => [half() ? 'January offer: first month at half price.' : '', ahead ? `Wants to pay for ${ahead[0]} months at ${ahead[1]}% off.` : '', plan ? 'Interested in the ' + plan + ' plan.' : ''].filter(Boolean);
async function book(e) {
 e && e.preventDefault(); if (!form.reportValidity() || form.dataset.busy) return;
 const V = n => $$(`[name="${n}"]:checked`, form).map(i => i.value), want = V('first'), R = {};
 const notes = [...wishes(), want.length ? 'Wants to be named in: ' + want.join(', ') + '.' : '', form.notes.value.trim()].filter(Boolean).join('\n');
 if (form.website.value.trim()) R['Company---Website'] = form.website.value.trim(); if (V('budget')[0]) R['Monthly-Marketing-Budget'] = V('budget')[0]; if (notes) R.notes = notes;
 const b = {start: slot.toISOString().replace('.000', ''), eventTypeId: EVENT, attendee: {name: form.name.value.trim(), email: form.email.value.trim(), timeZone: zone, language: 'en'}, location: {type: 'integration', integration: V('place')[0]}, bookingFieldsResponses: R, metadata: {source: 'aeoagencyservices.com'}};
 const G = $$('[name=guest]', form).map(i => i.value.trim()).filter(Boolean); if (G.length) b.guests = G;
 const go = $('.bkg', form); form.dataset.busy = 1; go.disabled = true; say('Booking your call.');
 try {
  let j; if (demo) { await new Promise(r => setTimeout(r, 1100)); j = {data: {}} } else {
   const r = await fetch(API + 'bookings', {method: 'POST', headers: {'content-type': 'application/json', 'cal-api-version': '2024-08-13'}, body: JSON.stringify(b), signal: AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined});
   j = await r.json().catch(() => ({})); if (!r.ok || j.status == 'error') throw Object.assign(new Error, {code: r.status, msg: j.error && j.error.message || ''});
  }
  finish(b, j.data || {}); dispatchEvent(new Event('wop:lead')); track('book_confirmed', {plan: plan || 'not chosen', pay_months: ahead ? ahead[0] : '1', budget: V('budget')[0] || 'not given'});
  // the calendar sends its own email; this one adds how the person found us, when we know it
  if (!demo && window.wopStory && wopStory()) wopLead({name: b.attendee.name, email: b.attendee.email, website: form.website.value.trim(), topic: `Call booked for ${long(slot)}, ${clock(slot)}`, plan: wishes().join(' ')});
 } catch (x) {
  if (/email/i.test(x.msg || '')) say('That email address was not accepted. Please check it and try again.', 1);
  else if (x.code == 409 || /available|already|conflict|not.*slot/i.test(x.msg || '')) { seen = {}; say('Someone just took that time. Please pick another one.', 1); pick.prepend(note); show('pick'); month(1); top(); note.focus({preventScroll: true}) }
  else if (x.name == 'TimeoutError') say('This is taking longer than it should. Look for an invite in your email before you try again, or write to info@webofpicasso.net.', 1);
  else say("We couldn't save that booking. Please try again, or email info@webofpicasso.net and we'll set it up for you.", 1);
 } finally { delete form.dataset.busy; go.disabled = false; if (!form.hidden) go.before(note) }
}
form.addEventListener('submit', book); $('.bkg', form).addEventListener('click', book);

/* ---------- confirmed ---------- */
function finish(b, d) {
 const end = new Date(+slot + 18e5), ics = t => t.toISOString().replace(/[-:]|\.\d{3}/g, '');
 $('.bkw', done).textContent = `${long(slot)}, ${clock(slot)}`; $('.bkz', done).textContent = zone.replace(/_/g, ' ');
 if (demo) $('h3', done).textContent = 'Practice run: nothing was booked';
 $('.bke', done).textContent = demo ? 'The sample can\'t reach your Cal.com, so these times are made up and no invite was sent. On your live site, visitors see "You\'re booked" here and the call lands in your calendar.' : `The invite is on its way to ${b.attendee.email}, with the link to join. You can move or cancel the call from that email.${half() ? ' Your half-price first month is saved with this booking.' : ''}`;
 const f = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Web of Picasso//Call//EN', 'BEGIN:VEVENT', 'UID:' + (d.uid || +slot) + '@aeoagencyservices.com', 'DTSTAMP:' + ics(new Date), 'DTSTART:' + ics(slot), 'DTEND:' + ics(end), 'SUMMARY:AI visibility call with Web of Picasso', 'DESCRIPTION:' + (/^https:/.test(d.meetingUrl || d.location || '') ? 'Join: ' + (d.meetingUrl || d.location) : 'The link to join is in your invite email.'), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
 const a = $('.bki', done); a.href = URL.createObjectURL(new Blob([f], {type: 'text/calendar'})); const gc = $('.bkgc', done); if (gc) gc.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('AI visibility call with Web of Picasso') + `&dates=${ics(slot)}/${ics(end)}` + (/^https:/.test(d.meetingUrl || d.location || '') ? '&location=' + encodeURIComponent(d.meetingUrl || d.location) : ''); show('done'); top(); $('h3', done).focus({preventScroll: true}); try { localStorage.xo = Date.now();  ['name', 'email'].forEach(k => sessionStorage.removeItem('bk' + k)) } catch (e) {}
}
/* calendar unreachable: still no redirect, just a short request */
function byHand(why) { if (why) $('.bkh .bkw', K).textContent = why; times.textContent = ''; $('.cal1', K).hidden = true; const p = $('.bkh', K); p.hidden = false; const f = $('form', p), put = (n, v) => { if (!v) return; const i = el('input'); i.type = 'hidden'; i.name = n; i.value = v; f.append(i) };
 if (!f.website) { put('website', form.website.value.trim()); put('plan', wishes().join(' ')) } }

/* fetch only when the calendar is near, so the top of the page stays light */
if (demo) { const n = el('p', 'bkn', 'Practice calendar. The times are made up and nothing gets booked. Real booking works on your live site.'); n.setAttribute('role', 'note'); pick.prepend(n) }
show('pick'); let on = 0; new IntersectionObserver((E, o) => { if (!on && E.some(e => e.isIntersecting)) { on = 1; o.disconnect(); const w = P.get('date'); if (/^\d{4}-\d\d-\d\d$/.test(w || '') && new Date(w) > now) { y = +w.slice(0, 4); m = +w.slice(5, 7) - 1 } month(null) } }, {rootMargin: '600px'}).observe(K);
title.textContent = new Date(y, m, 1).toLocaleDateString('en-US', {month: 'long', year: 'numeric'}); prev.disabled = true; paint(1);
})();
