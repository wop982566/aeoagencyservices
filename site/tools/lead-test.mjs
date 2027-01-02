// node tools/lead-test.mjs : what happens to a message from the website (nothing is sent)
import {lead} from '../server/lead.mjs';
const sent = []; let code = 200; const f = async (u, o) => { sent.push(JSON.parse(o.body)); return {ok: code == 200} };
const go = (b, env = {RESEND_API_KEY: 'x'}) => lead(new Request('https://x.example/api/lead', {method: 'POST', body: typeof b == 'string' ? b : JSON.stringify(b)}), k => env[k], f).then(async r => [r.status, await r.json()]);
let bad = 0; const is = (t, x) => { if (!x) { bad++; console.log('WRONG', t) } };
let r = await go({name: 'Jane <b>Roe</b>', email: 'jane@example.com', topic: 'Pricing\nBcc: x', message: 'Hi\n<script>alert(1)</script>'});
is('sent', r[0] == 200 && sent.length == 1); is('reply goes to the lead', sent[0].reply_to == 'jane@example.com'); is('html is escaped', !/<script|<b>Roe/.test(sent[0].html)); is('one-line subject', !/\n/.test(sent[0].subject));
is('robots are ignored', (await go({email: 'a@b.co', leave_empty: 'x'}))[0] == 200 && sent.length == 1); is('bad email', (await go({email: 'nope'}))[0] == 400); is('two addresses', (await go({email: 'a@b.co,c@d.co'}))[0] == 400); is('bad json', (await go('{'))[0] == 400);
is('no key', (await go({email: 'a@b.co'}, {}))[0] == 503); code = 500; is('mail down', (await go({email: 'a@b.co'}))[0] == 502); is('too long', (await go({email: 'a@b.co', message: 'x'.repeat(30000)}))[0] == 413);
code = 200; const np = await lead(new Request('https://x.example/api/lead', {method: 'POST', headers: {'content-type': 'application/x-www-form-urlencoded'}, body: 'name=Jo&email=jo%40example.com&message=Hi'}), () => 'x', f), t = await np.text();
is('works without JavaScript', np.status == 200 && /Thank you/.test(t) && sent.at(-1).reply_to == 'jo@example.com');
console.log(bad ? bad + ' wrong' : 'all passed'); process.exitCode = bad ? 1 : 0;
