/* Article reading experience: the picture that builds as you read, short version, checklist, quiz, resume. */
(()=>{
const D=document,$=(s,e=D)=>e.querySelector(s),$$=(s,e=D)=>[...e.querySelectorAll(s)],S=window.WOP_SHAPES,sys=matchMedia('(prefers-reduced-motion: reduce)'),still={get matches(){return !D.documentElement.classList.contains('motion-full')&&sys.matches}};
const pw=$('.pw'),H=$$('.pw h2'),L=$$('.toc a'),key='read:'+location.pathname;const store={get(k){try{return localStorage.getItem(k)}catch(e){}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const R=['#0f2b1f','#124030','#146044','#138157','#13a067','#13b973','#4fdba0','#c9f7e1'];
/* ---- a picture drawn cell by cell, bottom up ---- */
class Pic{constructor(c){const s=S[c.dataset.build];this.c=c;this.s=s;this.x=c.getContext('2d');this.n=[];for(let i=0;i<s.d.length;i++){const q=s.d[i];if(q!='.'){const l=q>='a'?q.charCodeAt(0)-97:+q,x=i%s.w,y=i/s.w|0;this.n.push([x,y,l,0])}}this.n.sort((a,b)=>b[1]-a[1]+((a[0]*7+a[1]*3)%5-(b[0]*7+b[1]*3)%5)*.7);this.k=0;this.w=0;new ResizeObserver(()=>{const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;c.width=r.width*d;c.height=r.height*d;this.x.setTransform(d,0,0,d,0,0);this.W=r.width;this.H=r.height;this.draw(99)}).observe(c)}
 to(p){const k=Math.round(p*this.n.length);if(k!=this.k){this.k=k;if(still.matches)this.draw(99);else if(!this.go){this.go=1;this.l=performance.now();requestAnimationFrame(t=>this.tick(t))}}}
 tick(t){const m=this.draw((t-this.l)/1000);this.l=t;if(m&&!D.hidden)requestAnimationFrame(t=>this.tick(t));else this.go=0}
 draw(dt){const{x,s,W,H}=this;if(!W)return 0;const c=Math.min((W-6)/s.w,(H-6)/s.h),ox=(W-c*s.w)/2,oy=(H-c*s.h)/2;let m=0;x.clearRect(0,0,W,H);this.n.forEach((q,i)=>{const g=i<this.k?1:0;if(q[3]!=g){q[3]=g>q[3]?Math.min(1,q[3]+dt*3.2):Math.max(0,q[3]-dt*4);m=1}x.fillStyle=R[1];const a=q[3],z=c*.82;if(a<1){x.globalAlpha=.5;x.fillRect(ox+q[0]*c,oy+q[1]*c,z,z);x.globalAlpha=1}if(a>0){const e=z*(a<1?a*(1.5-.5*a):1),o=(z-e)/2;x.fillStyle=R[a<1?7:q[2]];x.fillRect(ox+q[0]*c+o,oy+q[1]*c+o,e,e)}});return m}}
const P=$$('canvas[data-build]:not([data-fin])').map(c=>new Pic(c)),F=new Pic($('[data-fin]'));let fin=0;
new IntersectionObserver(([e])=>{if(e.isIntersecting&&!fin){fin=1;F.to(1)}},{threshold:.5}).observe(F.c);
/* ---- progress ---- */
let short=0,tick=0,last=-2;const rn=$('.rn'),rl=$$('.rl');
const upd=()=>{tick=0;const r=pw.getBoundingClientRect(),v=innerHeight,p=Math.max(0,Math.min(1,(v*.55-r.top)/(r.height-v*.25)));P.forEach(q=>q.to(p));
 const t=Math.ceil((short?+pw.dataset.brief:+pw.dataset.min)*(1-p));const s=p>.985?'Finished':t<=1?'Under a minute left':t+' min left';if(rl[0].textContent!=s)rl.forEach(e=>e.textContent=s);
 let k=-1;H.forEach((h,i)=>{if(h.getBoundingClientRect().top<v*.35)k=i});if(k!=last){last=k;L.forEach((a,i)=>{a.classList.toggle('on',i==k);a.classList.toggle('rd',i<k)});rn.textContent=H[Math.max(0,k)].firstChild.textContent;if(rn.scrollHeight>rn.clientHeight+2)rn.textContent=`Part ${Math.max(0,k)+1} of ${H.length}`;const o=$('.toc ol'),a=L[k];if(a&&innerWidth>900)o.scrollTo({top:a.offsetTop-o.clientHeight/2,behavior:'smooth'})}
 if(p>.06&&p<.95)store.set(key,Math.max(0,k));else if(p>=.95)store.set(key,'')};
addEventListener('scroll',()=>{if(!tick){tick=1;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd();
/* ---- carry on where you left off ---- */
const sv=store.get(key);if(sv&&+sv>0&&H[+sv]&&!location.hash&&scrollY<200){const b=D.createElement('button');b.type='button';b.className='rz';b.append('Carry on from ');const s=D.createElement('b');s.textContent=H[+sv].textContent;b.append(s);b.onclick=()=>{H[+sv].scrollIntoView();b.remove()};D.body.append(b);addEventListener('scroll',()=>{if(scrollY>900)b.remove()},{passive:true})}
/* ---- full guide or just the answers ---- */
$$('.rm button').forEach(b=>b.onclick=()=>{short=b.dataset.m=='short';$$('.rm button').forEach(x=>x.setAttribute('aria-pressed',x==b));const f=()=>{pw.classList.toggle('short',!!short);upd()};D.startViewTransition&&!still.matches?D.startViewTransition(f):f();if(short)$('.ag').scrollIntoView()});
/* ---- copy a link to any section ---- */
const copy=async(u,el,t)=>{const o=el.textContent;try{await navigator.clipboard.writeText(u);el.textContent=t}catch(e){el.textContent=u}setTimeout(()=>el.textContent=o,2200)};
H.forEach(h=>{const b=D.createElement('button');b.type='button';b.className='lk';b.setAttribute('aria-label','Copy link to this section');b.textContent='Copy link';b.onclick=()=>copy(location.href.split('#')[0]+'#'+h.id,b,'Copied');h.append(b)});
const cp=$('#cp');cp.onclick=()=>copy(location.href.split('#')[0],cp,'Link copied');
/* ---- checklist ---- */
const C=$$('.ck2 input'),cr=$('.ckr');if(C.length){const k=key+':ck',sv=(store.get(k)||'').split(',');const u=()=>{const n=C.filter(c=>c.checked).length,T=C.length;cr.textContent=n==T?`${n} of ${T}. Your page is ready to be cited.`:n>=T-2?`${n} of ${T}. Close. Fix what's left before you write anything new.`:n?`${n} of ${T} so far. Start with the first one you couldn't tick.`:`0 of ${T} ticked`;cr.style.setProperty('--p',n/T);store.set(k,C.map((c,i)=>c.checked?i:'').join(','))};C.forEach((c,i)=>{c.checked=sv.includes(String(i));c.onchange=u});u()}
/* ---- quiz ---- */
$$('.qz').forEach(z=>$$('button',z).forEach(b=>b.onclick=()=>{const ok=b.dataset.i==z.dataset.ok,r=$('.qr',z);$$('button',z).forEach(x=>{x.className=x.dataset.i==z.dataset.ok?'ok':x==b?'no':''});r.textContent=r.dataset[ok?'y':'n']}));
})();
