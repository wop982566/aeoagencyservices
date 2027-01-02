// Emails every message from the website to the team. The same message is also stored in the host's own form inbox (public/__forms.html),
// so nothing is lost if the email service has a bad day. Needs RESEND_API_KEY. Optional: LEAD_TO, REPORT_FROM.
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const data = (o, status = 200) => new Response(JSON.stringify(o), {status, headers: {'content-type': 'application/json', 'cache-control': 'no-store'}});
const SHOW = [['name', 'Name'], ['email', 'Email'], ['website', 'Website'], ['topic', 'About'], ['message', 'Message'], ['plan', 'Plan and offer'], ['sells', 'Sells'], ['page', 'Sent from'], ['story', 'How they found you']];
// what a visitor without JavaScript sees after pressing send
const page = (ok, status) => new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Web of Picasso</title></head><body style="font:19px/1.6 Arial,sans-serif;max-width:560px;margin:12vh auto;padding:0 20px;color:#07140e"><h1 style="line-height:1.15">${ok ? 'Thank you. Your message is with us.' : "That didn't send."}</h1><p>${ok ? "We'll reply by email." : 'Please write to <a href="mailto:info@webofpicasso.net">info@webofpicasso.net</a> and we will help you from there.'}</p><p><a href="/">Back to the website</a></p></body></html>`, {status, headers: {'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store'}});
export async function lead(req, env, f = fetch) {
  const plain = /urlencoded/.test(req.headers.get('content-type') || ''), json = (o, status = 200) => plain ? page(o.ok, status) : data(o, status);
  if (req.method !== 'POST') return json({error: 'post_only'}, 405);
  const raw = await req.text(); if (raw.length > 20000) return json({error: 'too_long'}, 413);
  let b; try { b = plain ? Object.fromEntries(new URLSearchParams(raw)) : JSON.parse(raw) } catch { return json({error: 'bad_json'}, 400) }
  if (!b || typeof b != 'object') return json({error: 'bad_json'}, 400);
  if (b.leave_empty) return json({ok: true});                                   // the hidden field only robots fill in
  const v = k => String(b[k] ?? '').trim().slice(0, k == 'message' ? 6000 : k == 'story' ? 1800 : 300), email = v('email');
  if (!/^[^\s@<>",;]+@[^\s@<>",;]+\.[a-z]{2,}$/i.test(email)) return json({error: 'bad_email'}, 400);
  if (!env('RESEND_API_KEY')) return json({error: 'no_mail'}, 503);
  const who = (v('name') || v('website') || email).replace(/[\r\n]+/g, ' ');
  const r = await f('https://api.resend.com/emails', {method: 'POST', signal: AbortSignal.timeout(12000), headers: {'content-type': 'application/json', authorization: `Bearer ${env('RESEND_API_KEY')}`},
    body: JSON.stringify({from: env('REPORT_FROM') || 'Web of Picasso <info@webofpicasso.net>', to: [env('LEAD_TO') || env('REPORT_TO') || 'info@webofpicasso.net'], reply_to: email, subject: `New message from ${who}: ${(v('topic') || 'website').replace(/[\r\n]+/g, ' ')}`,
      html: SHOW.filter(([k]) => v(k)).map(([k, t]) => `<p style="margin:0 0 10px;font:16px/1.5 Arial,sans-serif"><b>${t}:</b> ${esc(v(k)).replace(/\n/g, '<br>')}</p>`).join('')})}).catch(() => ({ok: false}));
  return r.ok ? json({ok: true}) : json({error: 'mail_failed'}, 502);
}
