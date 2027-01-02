// Emails every message from the website to the team. The same message is also stored in the host's own form inbox (public/__forms.html),
// so nothing is lost if the email service has a bad day. Needs RESEND_API_KEY. Optional: LEAD_TO, REPORT_FROM.
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const json = (o, status = 200) => new Response(JSON.stringify(o), {status, headers: {'content-type': 'application/json', 'cache-control': 'no-store'}});
const SHOW = [['name', 'Name'], ['email', 'Email'], ['website', 'Website'], ['topic', 'About'], ['message', 'Message'], ['sells', 'Sells'], ['page', 'Sent from']];
export async function lead(req, env, f = fetch) {
  if (req.method !== 'POST') return json({error: 'post_only'}, 405);
  const raw = await req.text(); if (raw.length > 20000) return json({error: 'too_long'}, 413);
  let b; try { b = JSON.parse(raw) } catch { return json({error: 'bad_json'}, 400) }
  if (!b || typeof b != 'object') return json({error: 'bad_json'}, 400);
  if (b.company) return json({ok: true});                                   // the hidden field only robots fill in
  const v = k => String(b[k] ?? '').trim().slice(0, k == 'message' ? 6000 : 300), email = v('email');
  if (!/^[^\s@<>",;]+@[^\s@<>",;]+\.[a-z]{2,}$/i.test(email)) return json({error: 'bad_email'}, 400);
  if (!env('RESEND_API_KEY')) return json({error: 'no_mail'}, 503);
  const who = (v('name') || v('website') || email).replace(/[\r\n]+/g, ' ');
  const r = await f('https://api.resend.com/emails', {method: 'POST', signal: AbortSignal.timeout(12000), headers: {'content-type': 'application/json', authorization: `Bearer ${env('RESEND_API_KEY')}`},
    body: JSON.stringify({from: env('REPORT_FROM') || 'Web of Picasso <info@webofpicasso.net>', to: [env('LEAD_TO') || env('REPORT_TO') || 'info@webofpicasso.net'], reply_to: email, subject: `New message from ${who}: ${(v('topic') || 'website').replace(/[\r\n]+/g, ' ')}`,
      html: SHOW.filter(([k]) => v(k)).map(([k, t]) => `<p style="margin:0 0 10px;font:16px/1.5 Arial,sans-serif"><b>${t}:</b> ${esc(v(k)).replace(/\n/g, '<br>')}</p>`).join('')})}).catch(() => ({ok: false}));
  return r.ok ? json({ok: true}) : json({error: 'mail_failed'}, 502);
}
