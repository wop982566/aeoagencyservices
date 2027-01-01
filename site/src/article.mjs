// Turns article HTML into the reading layout: key answers, charts, checklist, quiz.
const fmt=(v,u)=>v+u;
const VIZ={
 waffle:d=>`<figure class="vz" data-live><figcaption>${d.t}</figcaption><div class="wf">${d.v.map(([n,l])=>`<div><div class="wg" role="img" aria-label="${n} percent">${Array.from({length:100},(_,i)=>{const k=(9-(i/10|0))*10+i%10;return k<n?`<i class="f" style="--i:${k}"></i>`:'<i></i>'}).join('')}</div><p><b>${n}%</b>${l}</p></div>`).join('')}</div><p class="sr2">Source: ${d.s}</p></figure>`,
 bars:d=>`<figure class="vz" data-live><figcaption>${d.t}</figcaption><div class="br">${d.v.map(([l,n])=>`<div><span>${l}</span><b>${fmt(n,d.u)}</b><i style="--v:${(n/d.m*100).toFixed(1)}%"></i></div>`).join('')}</div><p class="sr2">Source: ${d.s}</p></figure>`,
 big:d=>`<figure class="vb" data-live="num"><b data-n="${parseInt(d.n)}">${d.n}</b><p>${d.t}</p><p class="sr2">Source: ${d.s}</p></figure>`,
 quiz:d=>`<div class="qz" data-ok="${d.ok}" role="group" aria-label="One-question quiz"><p class="qq">${d.q}</p>${d.a.map((a,i)=>`<button type="button" data-i="${i}">${a}</button>`).join('')}<p class="qr" role="status" data-y="${d.y}" data-n="${d.n}"></p></div>`};
export function article(html){
 html=html.replace(/<!--viz:(\w+) (\{.*?\})-->/gs,(_,k,j)=>VIZ[k](JSON.parse(j)));
 let n=0;html=html.replace(/<ol data-check>([\s\S]*?)<\/ol>/,(_,b)=>`<div class="ckl"><ol class="ck2">${b.replace(/<li>([\s\S]*?)<\/li>/g,(_,t)=>{n++;return`<li><label><input type="checkbox" id="ck${n}"><span>${t}</span></label></li>`})}</ol><p class="ckr" role="status">0 of ${n} ticked</p></div>`);
 // the first paragraph after each H2 holds the answer: it becomes the "short version"
 return html.replace(/(<h2[^>]*>.*?<\/h2>\s*)<p>/g,'$1<p class="key">')}
export const words=h=>h.replace(/<(style|script)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length;
