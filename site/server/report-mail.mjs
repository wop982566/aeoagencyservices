// The email with the finished report. Built from tables with the styles written inline, because that is what every email app understands.
// Pictures are PNG and JPG from /img/mail-*. Everything that matters is real text, so it still reads well with pictures turned off.
// Keep it under 100 KB: Gmail cuts longer emails.
const SITE = 'https://aeoagencyservices.com';
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const list = L => L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' and ' + L[L.length - 1];
const F = "font-family:Geist,'Helvetica Neue',Helvetica,Arial,sans-serif";
const C = {dark: '#06130d', dark2: '#0f2b1f', line: '#dbe7e0', ink: '#07140e', text: '#33453c', mute: '#56685f', green: '#13b973', deep: '#0b7a4b', mint: '#63e0ab', pale: '#e6f7ee', pan: '#f3f8f5', warn: '#a4471b', onDark: '#d5e2db'};
const T = (inner, a = '') => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"${a}>${inner}</table>`;
const tag = (t, c = C.mute) => `<p style="margin:0 0 10px;${F};font-size:14px;line-height:1.3;color:${c}"><span style="display:inline-block;width:8px;height:8px;background:${C.green};margin-right:9px;vertical-align:1px;font-size:0;line-height:8px">&nbsp;</span>${t}</p>`;
const h2 = (t, c = C.ink) => `<h2 style="margin:0;${F};font-size:27px;line-height:1.14;letter-spacing:-.8px;font-weight:600;color:${c}">${t}</h2>`;
const p = (t, c = C.text, m = '0 0 14px') => `<p style="margin:${m};${F};font-size:16px;line-height:1.6;color:${c}">${t}</p>`;
const button = (href, t) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0" class="bt"><tr><td align="center" bgcolor="${C.green}" style="border-radius:5px;background:${C.green}"><a href="${href}" style="display:block;${F};font-size:17px;line-height:1.2;font-weight:600;color:#04140c;text-decoration:none;padding:17px 26px">${t}&nbsp;&nbsp;&rarr;</a></td></tr></table>`;
const section = (inner, bg = '#ffffff', top = 40) => `<tr><td class="pd" bgcolor="${bg}" style="background:${bg};padding:${top}px 40px 40px">${inner}</td></tr>`;
const rule = `<tr><td bgcolor="#ffffff" style="background:#fff;padding:0 40px" class="pdx">${T(`<tr><td height="1" style="height:1px;line-height:1px;font-size:0;background:${C.line}">&nbsp;</td></tr>`)}</td></tr>`;

/* one pixel for every answer: full when you were named, an outline when you weren't */
const pixels = A => `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>${A.map(a => `<td width="46" height="46" style="width:46px;height:46px;font-size:0;line-height:0;${a.named ? `background:${C.green};border:2px solid ${C.green}` : `background:${C.dark2};border:2px solid #2c5a45`}" ${a.named ? `bgcolor="${C.green}"` : `bgcolor="${C.dark2}"`}>&nbsp;</td><td width="8" style="width:8px;font-size:0">&nbsp;</td>`).join('')}</tr></table>`;
const chip = (c, i) => `<span style="display:inline-block;margin:0 6px 7px 0;padding:7px 11px;border:1px solid ${c.you ? C.green : '#cfdcd5'};border-radius:4px;background:${c.you ? C.pale : '#ffffff'};${F};font-size:15px;line-height:1.2;color:${C.ink}${c.you ? ';font-weight:600' : ''}"><span style="color:${C.mute};font-weight:400">${i + 1}.</span>&nbsp;${esc(c.name)}</span>`;
const answer = a => `<tr><td style="padding:0 0 14px">${T(`<tr><td width="5" bgcolor="${a.named ? C.green : '#e2b79f'}" style="width:5px;background:${a.named ? C.green : '#e2b79f'};font-size:0">&nbsp;</td><td style="padding:20px 20px 14px;border:1px solid ${C.line};border-left:0">
<p style="margin:0 0 10px;${F};font-size:18px;line-height:1.35;letter-spacing:-.2px;font-weight:600;color:${C.ink}">${esc(a.q)}</p>
<p style="margin:0 0 12px;${F};font-size:15px;line-height:1.4;font-weight:600;color:${a.named ? C.deep : C.warn}">${a.named ? `You were named${a.place ? `, number ${a.place}` : ''}` : 'You were not named'}</p>
${a.companies.length ? `<div>${a.companies.map(chip).join('')}</div>` : p('It named no company at all. That place is open.', C.text, '0 0 8px')}
${(a.sources || []).length ? `<p style="margin:4px 0 6px;${F};font-size:14px;line-height:1.5;color:${C.mute}">It read: ${a.sources.map(s => `<span style="white-space:nowrap">${esc(s).replace(/\./g, '&#8203;.')}</span>`).join(', ')}</p>` : ''}</td></tr>`)}</td></tr>`;
const question = (q, i) => `<tr><td width="44" valign="top" style="width:44px;padding:16px 0;border-top:1px solid ${C.line}"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="30" height="30" align="center" valign="middle" bgcolor="${C.dark}" style="width:30px;height:30px;background:${C.dark};${F};font-size:15px;line-height:30px;font-weight:600;color:${C.mint}">${i + 1}</td></tr></table></td><td valign="top" style="padding:16px 0;border-top:1px solid ${C.line}"><p style="margin:0 0 5px;${F};font-size:17px;line-height:1.4;font-weight:600;color:${C.ink}">${esc(q.q)}</p><p style="margin:0;${F};font-size:15px;line-height:1.5;color:${C.mute}">${esc(q.stage)}. ${esc(q.why)}.</p></td></tr>`;
const check = c => `<tr><td width="30" valign="top" style="width:30px;padding:19px 0 14px;border-top:1px solid ${C.line}"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="12" height="12" style="width:12px;height:12px;font-size:0;line-height:0;${c.ok ? `background:${C.green};border:2px solid ${C.green}` : `border:2px solid #c0622f`}">&nbsp;</td></tr></table></td><td valign="top" style="padding:14px 0;border-top:1px solid ${C.line}"><p style="margin:0 0 3px;${F};font-size:16px;line-height:1.4;font-weight:600;color:${C.ink}">${esc(c.t)}${c.ok ? '' : ` <span style="font-weight:600;color:${C.warn}">&nbsp;To fix</span>`}</p><p style="margin:0;${F};font-size:15px;line-height:1.5;color:${C.mute}">${esc(c.d)}</p></td></tr>`;

/* the last words: about one real answer from this report, and one person to talk to */
function closing(t, A, book, base) {
  const miss = A.find(a => !a.named && a.companies.length) || A.find(a => !a.named), names = miss ? list(miss.companies.slice(0, 3).map(c => c.name)) : '';
  const words = miss ? [
    `The next person to ask "${miss.q}" will probably hear ${names ? 'about ' + names : 'about someone else'}.`,
    `It doesn't have to stay that way. Tanuj Sarva started Web of Picasso to get companies like ${t.brand} into answers like this one, and would be glad to go through yours with you.`,
    `On the call, Tanuj will ask AI that question again while you watch, explain why ${names || 'those companies'} ${miss.companies.length === 1 ? 'comes' : 'come'} up, and tell you the first three things to change. It takes 30 minutes, it's free, and the plan is yours to keep.`
  ] : A.length ? [
    `${t.brand} came up every time we asked. That's rare, and it can slip quickly when a competitor starts working on it.`,
    `Tanuj Sarva, who started Web of Picasso, can show you what is holding you up there and which of the 10 questions above are still open. It takes 30 minutes and it's free.`
  ] : [
    `Any one of those 10 questions could be someone with a budget, asking today.`,
    `Tanuj Sarva, who started Web of Picasso, can ask them with you and show you who AI names. It takes 30 minutes, it's free, and you keep the notes.`
  ];
  return section(`${h2(miss ? 'Want your name in that answer?' : 'Want to go through it together?', '#ffffff')}<div style="height:18px;line-height:18px;font-size:0">&nbsp;</div>${words.map(w => p(esc(w), C.onDark)).join('')}
<div style="height:10px;line-height:10px;font-size:0">&nbsp;</div>${button(book, 'Pick a time with Tanuj')}
<div style="height:28px;line-height:28px;font-size:0">&nbsp;</div>${T(`<tr><td width="66" valign="middle" style="width:66px"><img src="${base}/img/mail-tanuj.jpg" width="52" height="52" alt="Tanuj Sarva" style="display:block;width:52px;height:52px;border-radius:4px;border:0"></td><td valign="middle"><p style="margin:0;${F};font-size:16px;line-height:1.4;font-weight:600;color:#ffffff">Tanuj Sarva</p><p style="margin:0;${F};font-size:15px;line-height:1.45;color:#a9bbb1">Founder, Web of Picasso. Not ready for a call? Reply to this email and a person will read it.</p></td></tr>`)}`, C.dark, 44);
}

export function mail(t, A, base = SITE) {
  const got = A.filter(a => a.named).length, fix = t.checks.filter(c => !c.ok).length, book = `${base}/book-a-call?site=${encodeURIComponent(t.site)}#cal`;
  const title = A.length ? `${esc(t.brand)} was named in ${got} of ${A.length} AI answers` : '10 questions your buyers ask AI';
  const pre = A.length ? 'Who AI recommends when your buyers ask, and 10 questions worth winning.' : '10 questions worth winning, and what to fix on your homepage.';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light"><meta name="format-detection" content="telephone=no,date=no,address=no,email=no"><title>${title}</title>
<style>@font-face{font-family:Geist;font-weight:400 600;src:url(${base}/f/geist.woff2) format("woff2")}a{color:${C.deep}}@media(max-width:620px){.pd{padding-left:22px!important;padding-right:22px!important}.pdx{padding-left:22px!important;padding-right:22px!important}.h1{font-size:31px!important}.bt,.bt td{width:100%!important}.tr{display:none!important}}</style></head>
<body style="margin:0;padding:0;background:#e9f1ed;-webkit-text-size-adjust:100%"><div style="display:none;max-height:0;overflow:hidden;mso-hide:all">${pre}${'&#8199;&#65279;&#847; '.repeat(40)}</div>
${T(`<tr><td align="center" style="padding:26px 10px 34px"><!--[if mso]><table role="presentation" width="640" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:640px;border-radius:8px;overflow:hidden">
<tr><td class="pd" bgcolor="${C.dark}" style="background:${C.dark};padding:24px 40px 20px">${T(`<tr><td><a href="${base}/" style="text-decoration:none"><img src="${base}/img/mail-logo.png" width="183" height="30" alt="Web of Picasso" style="display:block;border:0;width:183px;height:30px;${F};font-size:20px;color:#ffffff"></a></td><td class="tr" align="right" style="${F};font-size:14px;color:#a9bbb1">AI visibility report</td></tr>`)}</td></tr>
<tr><td bgcolor="${C.dark}" style="background:${C.dark};font-size:0;line-height:0"><img src="${base}/img/mail-bird.png" width="640" alt="" style="display:block;width:100%;max-width:640px;height:auto;border:0"></td></tr>
<tr><td class="pd" bgcolor="${C.dark}" style="background:${C.dark};padding:26px 40px 42px">${tag(`Prepared for ${esc(t.site).replace(/\./g, '&#8203;.')}`, C.mint)}<h1 class="h1" style="margin:0 0 20px;${F};font-size:38px;line-height:1.08;letter-spacing:-1.4px;font-weight:600;color:#ffffff">${title}</h1>${A.length ? pixels(A) + '<div style="height:20px;line-height:20px;font-size:0">&nbsp;</div>' : ''}
${p(`We read your homepage, worked out that you sell ${esc(t.sells)}${A.length ? `, and put ${A.length} of your buyers' questions to ${esc(t.engine)} with live web search.` : ', and wrote down what your buyers ask.'}`, C.onDark, '0 0 24px')}${button(book, 'Go through it with Tanuj')}</td></tr>
${A.length ? section(`${tag('The answers')}${h2(`Who ${esc(t.engine)} named`)}<div style="height:22px;line-height:22px;font-size:0">&nbsp;</div>${T(A.map(answer).join(''))}`) + rule : ''}
${section(`${tag('Your market')}${h2('The 10 questions worth winning')}<div style="height:20px;line-height:20px;font-size:0">&nbsp;</div>${T(t.prompts.map(question).join(''))}`)}
${section(`${tag('Your homepage')}${h2(fix ? `${fix} ${fix === 1 ? 'thing' : 'things'} to fix on your homepage` : 'Your homepage is easy for AI to read')}<div style="height:20px;line-height:20px;font-size:0">&nbsp;</div>${T([...t.checks].sort((a, b) => a.ok - b.ok).map(check).join(''))}`, C.pan)}
${closing(t, A, book, base)}
<tr><td class="pd" bgcolor="#ffffff" style="background:#fff;padding:26px 40px 30px;border-top:1px solid ${C.line}"><p style="margin:0 0 10px;${F};font-size:14px;line-height:1.6;color:${C.mute}">AI answers change from day to day and person to person, so treat this as a snapshot. You got this email because someone asked for this report at ${base.replace(/^https?:\/\//, '')}. Don't want to hear from us again? Reply and say so.</p><p style="margin:0;${F};font-size:14px;line-height:1.6;color:${C.mute}">Web of Picasso, 1600 Capitol Avenue, Cheyenne, WY 82001, USA &nbsp;·&nbsp; <a href="${base}/Privacy-policy" style="color:${C.deep}">Privacy</a> &nbsp;·&nbsp; <a href="https://x.com/WebOfPicasso" style="color:${C.deep}">X</a></p></td></tr>
</table><!--[if mso]></td></tr></table><![endif]--></td></tr>`, ' bgcolor="#e9f1ed"')}</body></html>`;
}
