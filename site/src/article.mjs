// Turns article HTML into the reading layout: key answers, charts, checklist, quiz.
const fmt=(v,u='')=>u=='$'?'$'+(+v).toLocaleString('en-US'):(+v).toLocaleString('en-US')+u;
const src=d=>d.s?`<p class="sr2">Source: ${d.s}</p>`:'';
const VIZ={
 waffle:d=>`<figure class="vz" data-live><figcaption>${d.t}</figcaption><div class="wf">${d.v.map(([n,l])=>`<div><div class="wg" role="img" aria-label="${n} percent">${Array.from({length:100},(_,i)=>{const k=(9-(i/10|0))*10+i%10;return k<n?`<i class="f" style="--i:${k}"></i>`:'<i></i>'}).join('')}</div><p><b>${n}%</b>${l}</p></div>`).join('')}</div>${src(d)}</figure>`,
 bars:d=>`<figure class="vz" data-live><figcaption>${d.t}</figcaption><div class="br">${d.v.map(([l,n])=>`<div><span>${l}</span><b>${fmt(n,d.u)}</b><i style="--v:${(n/d.m*100).toFixed(1)}%"></i></div>`).join('')}</div>${src(d)}</figure>`,
 big:d=>`<figure class="vb" data-live="num"><b data-n="${parseInt(d.n)}">${d.n}</b><p>${d.t}</p>${src(d)}</figure>`,
 range:d=>`<figure class="vz" data-live><figcaption>${d.t}</figcaption><div class="rg">${d.v.map(([l,a,b])=>`<div><span>${l}</span><b>${a==b?fmt(a,d.u):d.u=='$'?fmt(a,'$')+' to '+fmt(b,'$'):a.toLocaleString('en-US')+' to '+fmt(b,d.u)}</b><i style="--a:${(a/d.m*100).toFixed(1)}%;--b:${Math.max(1.5,(b-a)/d.m*100).toFixed(1)}%"></i></div>`).join('')}</div>${src(d)}</figure>`,
 line:d=>`<figure class="vz" data-live><figcaption>${d.t}</figcaption><ol class="ln2">${d.v.map(([a,b],i)=>`<li style="--i:${i}"><b>${a}</b><span>${b}</span></li>`).join('')}</ol>${src(d)}</figure>`,
 pick:d=>`<div class="pkq"><p class="qq">${d.q}</p>${d.v.map(([a,b])=>`<details name="pick"><summary>${a}</summary><p>${b}</p></details>`).join('')}</div>`,
 quiz:d=>`<div class="qz" data-ok="${d.ok}" role="group" aria-label="One-question quiz"><p class="qq">${d.q}</p>${d.a.map((a,i)=>`<button type="button" data-i="${i}">${a}</button>`).join('')}<p class="qr" role="status" data-y="${d.y}" data-n="${d.n}"></p></div>`};
const LOGO=(n,f)=>n=='Web of Picasso'?'/img/logo-light.svg':`/img/l/${f}.webp`;
export const logoName=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export function article(html){
 html=html.replace(/<!--viz:(\w+) (\{.*?\})-->/gs,(_,k,j)=>VIZ[k](JSON.parse(j)));
 let n=0;html=html.replace(/<ol data-check>([\s\S]*?)<\/ol>/,(_,b)=>`<div class="ckl"><ol class="ck2">${b.replace(/<li>([\s\S]*?)<\/li>/g,(_,t)=>{n++;return`<li><label><input type="checkbox" id="ck${n}"><span>${t}</span></label></li>`})}</ol><p class="ckr" role="status">0 of ${n} ticked</p></div>`);
 // the first paragraph after each H2 holds the answer: it becomes the "short version"
 return html.replace(/(<h2[^>]*>.*?<\/h2>\s*(?:<!--logo:[^>]*-->\s*)?)<p>/g,'$1<p class="key">').replace(/<!--logo:\d+\|([^>]*?)-->/g,(_,n)=>`<p class="lgo"><img src="${LOGO(n,logoName(n))}" alt="${n} logo" width="210" height="84" loading="lazy" decoding="async"></p>`)}
export const words=h=>h.replace(/<(style|script)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length;
