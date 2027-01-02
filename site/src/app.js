/* Web of Picasso: every live element on the site. No libraries. Starts after the page has loaded. */
(()=>{
const D=document,$=(s,e=D)=>e.querySelector(s),$$=(s,e=D)=>[...e.querySelectorAll(s)];
/* three ways to move. Full: everything. Gentle: the phone or computer asks for less motion (often just battery saver), so nothing flies or slides,
   but the pictures still breathe slowly and texts still change. Off: someone pressed Pause. Pressing Play always wins over the device setting. */
const sys=matchMedia('(prefers-reduced-motion: reduce)');let off=0,play=0;try{const m=localStorage.getItem('motion');off=m=='off';play=m=='on'}catch(e){}
const still={get matches(){return !play&&sys.matches}},fields=[];
const DARK=['#0f2b1f','#124030','#146044','#138157','#13a067','#13b973','#4fdba0','#c9f7e1'];
const GREEN=['#11ad6b','#10a264','#0e945b','#0c7f4d','#0a6a40','#085233','#053a24','#03140c'];
const S=window.WOP_SHAPES||{};

/* ---------- pixel canvas: a shape built from squares that assembles, moves and reacts ---------- */
class Px{
 constructor(c){
  this.c=c;this.x=c.getContext('2d');this.o=c.dataset;this.pal=this.o.pal=='green'?GREEN:DARK;
  this.names=this.o.px.split(',');this.k=0;this.t=0;this.m={x:-999,y:-999};this.rip=[];this.p=[];this.sc=0;
  new ResizeObserver(()=>this.size()).observe(c);
  const h=c.parentElement;
  if(matchMedia('(hover:hover)').matches){h.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();this.m={x:e.clientX-r.left,y:e.clientY-r.top}},{passive:true});h.addEventListener('pointerleave',()=>this.m={x:-999,y:-999})}
  if(!matchMedia('(hover:hover)').matches){const go=e=>{const r=c.getBoundingClientRect();this.m={x:e.clientX-r.left,y:e.clientY-r.top}},no=()=>this.m={x:-999,y:-999};h.addEventListener('pointerdown',go,{passive:true});h.addEventListener('pointermove',go,{passive:true});for(const k of['pointerup','pointercancel'])h.addEventListener(k,()=>setTimeout(no,260))}
  h.addEventListener('pointerdown',e=>{const r=c.getBoundingClientRect();this.rip.push([e.clientX-r.left,e.clientY-r.top,this.t])},{passive:true});
  new IntersectionObserver(([e])=>{this.v=e.isIntersecting;this.v&&this.run()},{rootMargin:'80px'}).observe(c);
  D.addEventListener('visibilitychange',()=>!D.hidden&&this.run());
 }
 cells(n){const s=S[n],r=[];for(let i=0;i<s.d.length;i++){const q=s.d[i];if(q=='.')continue;const w=q>='a',l=w?q.charCodeAt(0)-97:+q;r.push([i%s.w,i/s.w|0,l,w])}return r}
 place(s){const W=this.W,H=this.H,o=this.o;let c,x,y;
  if(o.fit=='box'){c=Math.min((W-56)/s.w,(H-128)/s.h);return[c,(W-s.w*c)/2,(H-84-s.h*c)/2+6]}
  if(o.fit=='pop'){c=(H-34)/s.h;return[c,(W-s.w*c)/2,17]}if(o.fit=='fill'){c=W/s.w;return[c,0,(H-s.h*c)/2]}
  if(o.fit=='mid'){if(innerWidth<=900){c=150/s.h;return[c,W*.07,26]}c=Math.min(Math.min(.24*innerWidth,310)*.86/s.w,H*.66/s.h);const f=this.c.parentElement.querySelector('form').offsetLeft;return[c,f-Math.min(.24*innerWidth,310)/2-s.w*c/2,(H-s.h*c)/2]}
  if(innerWidth<=900){const a=this.top();if(a){c=Math.min(W*.62/s.w,(a-22)/s.h);return[c,this.c.nextElementSibling.offsetLeft+parseFloat(getComputedStyle(this.c.nextElementSibling).paddingLeft),16]}c=Math.min(W*.8/s.w,(H-50)/s.h);x=(W-s.w*c)/2;y=(H-s.h*c)/2-6}
  else{const z=W*.415;c=Math.min(z/s.w,(H-96)/s.h,12.5);x=W-z-W*.03+(z-s.w*c)/2;y=(H-s.h*c)/2}
  return[c,x,y]}
 /* room above the headline on small screens */
 top(){return this.o.bot&&innerWidth<=900?this.c.nextElementSibling.offsetTop:0}
 size(){const r=this.c.getBoundingClientRect();if(!r.width)return;const d=Math.min(devicePixelRatio||1,2);this.W=r.width;this.H=r.height;this.c.width=r.width*d;this.c.height=r.height*d;this.x.setTransform(d,0,0,d,0,0);
  this.aim(!this.p.length);if(this.o.amb!='0')this.field();if(off)this.draw(1)}
 aim(first){const s=S[this.names[this.k]],[c,ox,oy]=this.place(s),L=this.cells(this.names[this.k]);this.s=s;this.cs=c;this.ox=ox;this.oy=oy;
  const P=this.p,now=this.t;
  L.forEach((q,i)=>{const hx=ox+q[0]*c,hy=oy+q[1]*c;let p=P[i];if(p&&p.hx!=null&&!this.morph){p.x+=hx-p.hx;p.y+=hy-p.hy}
   if(!p){const a=Math.random()*6.28,d=80+Math.random()*260;p=P[i]={x:hx+Math.cos(a)*d+(first?120:0),y:hy+Math.sin(a)*d,vx:0,vy:0,a:0};p.s=now+(first?q[0]/s.w*.55+Math.random()*.45:Math.random()*.4)}
   else if(p.hx!=null&&!first&&this.morph){p.s=now+Math.random()*.55}
   p.hx=hx;p.hy=hy;p.tl=q[2];p.w=q[3];p.gx=q[0];p.gy=q[1];p.on=1;p.r=p.r||Math.random()});
  for(let i=L.length;i<P.length;i++){P[i].on=0}this.morph=0}
 /* turn into another picture, quickly */
 to(n){if(n==this.names[this.k])return;this.names=[n];this.k=0;this.did=1;this.morph=1;this.aim();for(const p of this.p)if(p.s>this.t)p.s=this.t+(p.s-this.t)*.4;if(off)this.draw(1)}
 field(){const{W,H}=this,c=10.5,A=[],n=innerWidth<=900,tp=this.top();this.f=A;for(let y=4;y<H;y+=c)for(let x=4;x<W;x+=c){let d=n?Math.max(0,(y-H+300)/300)*.5:Math.max(0,(x/W-.5)*2)**1.2*.6;if(tp)d=y<tp-4?.16+.5*(x/W)**1.5:0;if(this.o.fit=='box')d=y<H-92?.17:0;if(this.o.amb=='r'){const q=this.c.parentElement.querySelector('h2');d=innerWidth<=900?(y<185?.3:0):x>q.offsetLeft+q.offsetWidth+30?.3:0}if(Math.random()<d*.5)A.push([x,y,Math.random()*6.28,.3+Math.random()*1.1,Math.random()])}
  this.sg=Array.from({length:tp?6:n?4:10},()=>this.spawn(Math.random()*3))}
 spawn(d){const{W}=this,n=innerWidth<=900,tp=this.top(),H=tp||this.H,y0=tp?12:n?H-290:20;return{x:W+20,y:Math.round((y0+Math.random()*(H-y0-(this.o.fit=='box'?110:20)))/10.5)*10.5+4,v:120+Math.random()*150,d:this.t+d}}
 run(){if(this.go||off)return;this.go=1;let last=performance.now();const f=n=>{if(!this.v||D.hidden||off){this.go=0;return}const dt=Math.min((n-last)/1000,.05)*(still.matches?.5:1);last=n;this.t+=dt;
   if(this.names.length>1&&!this.did&&this.t>1.9){this.did=1;this.k=1;this.morph=1;this.aim()}
   this.draw(dt);requestAnimationFrame(f)};requestAnimationFrame(f)}
 draw(dt){const{x,W,H,t,pal,cs:c}=this,st=off,gn=!off&&still.matches,m=gn?{x:-999,y:-999}:this.m;if(!W)return;x.clearRect(0,0,W,H);
  const B=[[],[],[],[],[],[],[],[]],bd=this.names[this.k]=='bird';
  if(this.f)for(const a of this.f){const b=.5+.5*Math.sin(t*a[3]+a[2]);if(b>.35)B[Math.min(3,(b*a[4]*4)|0)].push(a[0],a[1],3+b*4*a[4]+1)}
  if(this.sg&&!st&&!gn)for(const q of this.sg){if(t<q.d)continue;q.x-=q.v*dt;const ex=this.ox+this.s.w*c*.55;if(q.x<ex){if(q.y>this.oy&&q.y<this.oy+this.s.h*c)this.rip.push([q.x,q.y,t]);Object.assign(q,this.spawn(.3+Math.random()*2.4))}
   for(let i=0;i<7;i++){const gx=Math.round((q.x+i*10.5)/10.5)*10.5+4;if(gx<W)B[Math.max(0,6-i)].push(gx,q.y,7-i*.6)}}
  this.rip=this.rip.filter(q=>t-q[2]<1.3);
  const sw=(t*.55%3.2)*this.s.w,fl=Math.sin(t*3.4),hinge=this.s.w*.53;
  for(const p of this.p){let l=p.tl,hx=p.hx,hy=p.hy;
   if(st){p.x=hx;p.y=hy;p.a=p.on}else if(gn||t>p.s||p.a>0){if(gn){p.x=hx;p.y=hy;p.vx=p.vy=0}
    /* soft spring (barely overshoots) and room made for the cursor */
    const dx=p.x-m.x,dy=p.y-m.y,d2=dx*dx+dy*dy;let fx=0,fy=0;if(d2<9025){const d=Math.sqrt(d2)||1,k=(95-d)/95*2900;fx=dx/d*k;fy=dy/d*k}
    if(p.on){if(t>p.s){p.vx+=((hx-p.x)*81-p.vx*13.5+fx)*dt;p.vy+=((hy-p.y)*81-p.vy*13.5+fy)*dt;p.a+=(1-p.a)*Math.min(1,dt*5)}}else p.a-=p.a*Math.min(1,dt*3);
    p.x+=p.vx*dt;p.y+=p.vy*dt;
    const g=p.gx+p.gy*.6-sw;let ad=d2<5600?1:0;if(g<0&&g>-7)ad=Math.max(ad,bd?1+(g>-3):+(g>-4));
    for(const q of this.rip){const d=Math.hypot(p.x-q[0],p.y-q[1])-(t-q[2])*330;if(d<0&&d>-34)ad=Math.max(ad,bd?2:1)}l=bd?l+ad:Math.min(Math.max(l,6),l+ad)}
   /* wing beat and a light bob, added when drawing so the beat keeps its full reach */
   let wx=0,wy=0;if(!st&&bd){if(p.w){const u=(hinge-p.gx)/hinge,k=gn?.6:1;wy=(fl*u*u*c*4.6-u*c*.9)*k;wx=Math.abs(fl)*u*c*.9*k}if(!gn)wy+=Math.sin(t*1.7)*c*.35}
   if(p.a<.04)continue;l=Math.max(0,Math.min(7,Math.round(l*Math.min(1,p.a*1.15))));const z=c*.84*(.5+.5*p.a)*(.86+l*.02);B[l].push(p.x+wx+(c-z)/2,p.y+wy+(c-z)/2,z)}
  for(let i=0;i<8;i++){const b=B[i];if(!b.length)continue;x.fillStyle=pal[i];x.beginPath();for(let j=0;j<b.length;j+=3)x.rect(b[j],b[j+1],b[j+2],b[j+2]);x.fill()}
  const C=this.s.c;if(C&&this.did&&t>3)C.forEach((q,i)=>{const X=this.ox+q[0]*c,Y=this.oy+q[1]*c,k=(t*.7+i*.37)%1;x.strokeStyle=`rgba(201,247,225,${1-k})`;x.lineWidth=2;const R=c*(.8+k*3.4);x.strokeRect(X-R/2,Y-R/2,R,R);x.fillStyle='#fff';x.fillRect(X-c*.5,Y-c*.5,c,c)})}
}

/* ---------- live cards: run only while on screen ---------- */
const live={
 ans(el){const C=JSON.parse(el.dataset.c),T=$$('.at>span',el);let i=-1,h;
  const next=()=>{i=(i+1)%C.length;const c=C[i];el.classList.remove('go');T.forEach((t,j)=>t.classList.toggle('on',j==c.e));
   $('.aq',el).textContent=c.q;const a=$('.aa',el);a.textContent='';let n=0;c.a.split(/(\*[^*]+\*| )/).forEach(w=>{if(!w)return;if(w==' '){a.append(' ');return}const s=D.createElement(w[0]=='*'?'mark':'span');s.textContent=w.replace(/\*/g,'');const k=D.createElement('w');k.style.setProperty('--i',n++);k.append(s);a.append(k)});
   const s=$('.as',el);s.textContent='';c.s.forEach((x,j)=>{const k=D.createElement('span');k.textContent=x;k.style.setProperty('--i',j);s.append(k)});void el.offsetWidth;el.classList.add('go')};
  return{on(){clearInterval(h);next();h=setInterval(next,7400)},off(){clearInterval(h)}}},
 rank(el){const L=$$('li',el),F=[[3,0,1,2],[2,0,1,3],[1,0,2,3],[0,1,2,3],[0,1,2,3]],V=[[14,41,29,16],[24,37,26,13],[33,34,22,11],[46,27,17,10],[52,24,15,9]];let i=0,h;
  const st=()=>{L.forEach((l,j)=>{l.style.setProperty('--r',F[i][j]);l.style.setProperty('--v',V[i][j]/56);$('b',l).textContent=F[i][j]+1;$('em',l).textContent=V[i][j]+'%'});i=(i+1)%F.length};
  return{on(){clearInterval(h);i=0;st();h=setInterval(st,still.matches?3200:1900)},off(){clearInterval(h)}}},
 num(el){let d;return{on(){if(d)return;d=1;$$('[data-n]',el).forEach(b=>{const f=b.textContent,n=+b.dataset.n,t0=performance.now();const s=t=>{const k=Math.min(1,(t-t0)/1100),e=1-(1-k)**4;b.textContent=f.replace(/[\d,.]+/,Math.round(n*e).toLocaleString('en-US'));k<1?requestAnimationFrame(s):b.textContent=f};requestAnimationFrame(s)})},off(){}}},
 /* the citation scoreboard: pixels fly in and build the number, then new ones keep landing on the plus */
 cite(el){const c=$('canvas',el),x=c.getContext('2d'),F={0:[5,14,17,17,17,17,17,14],1:[5,4,12,4,4,4,4,14],',':[2,0,0,0,0,0,3,3,2],'+':[5,0,4,4,31,4,4,0]},P=[],V=11;let N=2,h,t0=0,done=0,R=[],nx=0,hit=-1e9;
  for(const k of el.dataset.t){const g=F[k]||F[0],w=g[0];for(let r=1;r<g.length;r++)for(let b=0;b<w;b++)if(g[r]>>(w-1-b)&1)P.push({c:N+b,r:r+1,k,d:0,m:Math.random()});N+=w+1}N+=1;P.forEach(p=>p.d=p.c*20+p.m*520);
  const end=N*20+1300,pl=P.filter(p=>p.k=='+'),px=pl.length?pl.reduce((a,p)=>a+p.c,0)/pl.length:N-4,G=['#0f8a57','#13b973','#13b973','#34cf8d'];
  const dr=fin=>{const d=Math.min(devicePixelRatio||1,2),W=c.clientWidth,H=c.clientHeight;if(!W)return;if(c.width!=Math.round(W*d)){c.width=Math.round(W*d);c.height=Math.round(H*d)}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);const s=W/N,g=Math.max(1,s*.14),q=(a,b,f)=>{x.fillStyle=f;x.fillRect(a*s+g/2,b*s+g/2,s-g,s-g)},n=performance.now(),t=fin?1e9:n-t0;
   for(let a=0;a<N;a++)for(let b=0;b<V;b++)q(a,b,'#eef5f1');
   P.forEach(p=>{const k=Math.min(1,(t-p.d)/680);if(k<=0)return;const e=1-(1-k)**3,o=p.c<N/2?-5:N+5,v=o+(p.c-o)*e;if(k<1){q(Math.round(v),p.r,'#8fdcb6');return}q(p.c,p.r,p.k=='+'&&n-hit<420||t-p.d<860?'#7df0bd':G[p.m*4|0])});
   if(fin)return;if(t>end){done=1;if(n>nx){nx=n+1500;R=[{t:n,r:2+Math.random()*7|0,o:Math.random()<.75?-2:N+2}]}R.forEach(a=>{const k=(n-a.t)/1000;if(k>=1){if(!a.h){a.h=1;hit=n}return}for(let j=0;j<4;j++){const e=Math.max(0,k-j*.02),v=a.o+(px-a.o)*e*e*(3-2*e);q(Math.round(v),Math.round(a.r+(5-a.r)*e*e),['#13b973','#4fdba0','#9fe9c9','#cdf3e2'][j])}})}};
  el.classList.add('go');const calm=()=>still.matches||off;dr(calm());addEventListener('resize',()=>dr(calm()||done),{passive:true});
  return{on(){clearInterval(h);if(calm())return dr(1);if(!done){t0=performance.now();R=[]}h=setInterval(dr,40)},off(){clearInterval(h);dr(1)}}},
 heat(el){const c=$('canvas',el),x=c.getContext('2d'),R=6,N=18;let h,t=0;const sd=(a,b)=>{const v=Math.sin(a*12.9+b*78.2)*43758.5;return v-Math.floor(v)};
  const dr=()=>{const d=Math.min(devicePixelRatio||1,2),W=c.clientWidth,H=c.clientHeight;if(c.width!=W*d){c.width=W*d;c.height=H*d}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);const g=4,w=(W-g*(N-1))/N,hh=(H-8*(R-1))/R,P=['#e7efea','#c4ead6','#8fdcb6','#4fcb92','#13b973','#0f8a57'];
   for(let r=0;r<R;r++)for(let k=0;k<N;k++){const a=Math.min(1,Math.max(0,(t-k*1.5-r*.8)/5)),v=a*(.12+k/N*.8+sd(r,k)*.34-.1)*5;let l=Math.max(0,Math.min(5,Math.round(v)));if(t>36&&sd(r+((t/5)|0),k)>.93)l=Math.min(5,l+1);x.fillStyle=P[l];x.fillRect(k*(w+g),r*(hh+8),w,hh)}t+=.5;if(t>110)t=0};
  if(still.matches||off)t=40;dr();return{on(){clearInterval(h);h=setInterval(dr,still.matches?160:70)},off(){clearInterval(h)}}},
 svg(el){const s=$$('svg',el);s.forEach(x=>x.pauseAnimations());return{on(){still.matches||s.forEach(x=>x.unpauseAnimations())},off(){s.forEach(x=>x.pauseAnimations())}}},
 ps(el){const Q=JSON.parse(el.dataset.q),I=['oa','px','gg','cp','cl'];[0,1].forEach(r=>{const d=D.createElement('div');[...Q.keys(),...Q.keys()].forEach(i=>{if(i%2!=r)return;const s=D.createElement('span');s.innerHTML=`<i class="ei"><svg><use href="#${I[(i+r)%5]}"/></svg></i>`;s.append(Q[i]);d.append(s)});el.append(d)});return{on(){},off(){}}}
};
function start(){typed();ticker();cookies();
 $$('canvas[data-px]').forEach(c=>fields.push(new Px(c)));
 const M=new Map,io=new IntersectionObserver(E=>E.forEach(e=>{const c=M.get(e.target);e.target.classList.toggle('on',e.isIntersecting);if(off&&e.target.dataset.live!='num')return;e.isIntersecting?c&&c.on():c&&c.off()}),{threshold:.25});
 $$('[data-live]').forEach(e=>{const f=live[e.dataset.live];M.set(e,f?f(e):null);io.observe(e)});

 /* the button in the footer, and a second one on the banner whenever the page isn't moving in full, so nobody has to hunt for it */
 const mo=$('#mo'),hero=$('canvas[data-bot]');let chip;
 const sync=()=>{const less=off||still.matches;D.documentElement.classList.toggle('calm',!!off);D.documentElement.classList.toggle('motion-full',!!play);mo.textContent=less?'Play animations':'Pause animations';
  if(less&&hero&&!chip){chip=D.createElement('button');chip.type='button';chip.className='mpl';chip.innerHTML='<i></i><span>Play<b> animations</b></span>';chip.onclick=()=>mo.click();hero.parentElement.append(chip)}else if(!less&&chip){chip.remove();chip=null}};sync();sys.addEventListener&&sys.addEventListener('change',()=>{sync();fields.forEach(f=>f.v&&f.run())});
 mo.onclick=()=>{const go=off||still.matches;off=!go;play=go;try{localStorage.setItem('motion',off?'off':'on')}catch(e){}sync();fields.forEach(f=>{if(off)return setTimeout(()=>f.draw(1),60);f.p=[];f.aim(1);f.v&&f.run()});M.forEach((c,e)=>{if(c&&e.classList.contains('on')&&e.dataset.live!='num')off?c.off():c.on()})};
 /* phone booking bar: appears once the hero button has scrolled away */
 const mb=$('.mb'),hb=$('.ht .b');if(mb){const c=$('.ct');let a=1,b=0;const u=()=>mb.classList.toggle('on',!a&&!b);if(hb){new IntersectionObserver(([e])=>{a=e.isIntersecting||e.boundingClientRect.top>0;u()}).observe(hb)}else{const f=()=>{a=scrollY<innerHeight*.9;u()};addEventListener('scroll',f,{passive:true});f()}if(c)new IntersectionObserver(([e])=>{b=e.isIntersecting||e.boundingClientRect.top<0;u()}).observe(c);u()}
}
/* ---------- small helpers that should work straight away ---------- */
const bs=$('#find');if(bs)bs.addEventListener('input',()=>{const q=bs.value.trim().toLowerCase();let n=0;$$('.pc').forEach(c=>{const v=c.textContent.toLowerCase().includes(q);c.hidden=!v;c.style.display=v?'':'none';n+=v});$('#found').textContent=q?n+(n==1?' article':' articles'):''});
/* "ask it yourself": the links carry the visitor's own category as they type */
const pf=$('.pf');if(pf){const i=$('input',pf),u=()=>{const q=pf.dataset.q.replace('{x}',i.value.trim()||i.placeholder);$('q',pf).textContent=q;$$('.aks a',pf).forEach(a=>a.href=a.dataset.u+encodeURIComponent(q))};i.addEventListener('input',u);i.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();$('.aks a',pf).click()}});u()}
/* review copy only: its viewer may block other websites, so say so instead of doing nothing */
if(D.documentElement.hasAttribute('data-preview'))D.addEventListener('click',e=>{const l=e.target.closest('a[href^="http"]');if(!l)return;e.preventDefault();const w=window.open(l.href,'_blank');if(w){w.opener=null;return}let t=$('.pvt');if(!t){t=D.createElement('p');t.className='pvt';t.setAttribute('role','status');D.body.append(t)}t.textContent=`This review copy can't open ${new URL(l.href).hostname}. On your live site, this link opens it.`;clearTimeout(t.h);t.h=setTimeout(()=>t.remove(),5000)});
/* website forms: remember the address so nobody types it twice, and open the page directly (works inside previews too) */
const track=(event,o)=>window.ck&&ck.on()&&gtag('event',event,{send_to:'G-9PGQVB5VRB',...window.wopPage,...o});window.wopTrack=track;
/* where on the page something was pressed, in words the reports can show */
window.wopPlace=e=>{const c=s=>e.closest(s);if(c('.ob'))return'ticker';if(c('.hd'))return'header';if(c('.mb'))return'phone bar';if(c('.xo'))return'exit popup';if(c('.ai'))return'ask your AI panel';if(c('footer'))return'footer';if(c('.hero'))return'banner';if(c('.pl'))return'plan card';if(c('.cpt'))return'plan table';if(c('.rs'))return'article side';if(c('.ct'))return'closing section';const h=c('section,article');return h&&$('h2',h)?'section: '+$('h2',h).textContent.replace(/\s+/g,' ').trim().slice(0,60):'page'};
D.addEventListener('click',e=>{const a=e.target.closest('a[href*="book-a-call"]');if(a&&!/book-a-call/.test(location.pathname)){const u=new URL(a.href);track('click_book_a_call',{link_text:a.textContent.trim().slice(0,80),link_url:a.href,place:wopPlace(a),plan:u.searchParams.get('plan')||'',pay_months:u.searchParams.get('pay')||''})}},true);let known='';try{known=localStorage.site||''}catch(e){}
const wire=f=>{const i=$('[name=site]',f);if(!i)return;if(!i.value)i.value=known;if(!f.matches('.go')&&!/book/.test(f.getAttribute('action')))return;const go=e=>{e.preventDefault();if(i.value.trim()||i.required){if(!i.value.trim()){i.reportValidity();return}try{localStorage.site=i.value.trim()}catch(e){}}track(f.matches('.go')?'report_click':'book_click',{from:f.dataset.from||'page'});location.href=f.getAttribute('action')+(i.value.trim()?'?site='+encodeURIComponent(i.value.trim()):'')};f.addEventListener('submit',go);$('button',f).addEventListener('click',go)};
$$('form').forEach(wire);
/* one polite offer when someone is about to leave: once in 14 days, never early, never over another window or a half-written message */
const B=D.body;if(B.dataset.xh){let ok=0,peak=0,ly=0,lt=0;const t0=Date.now();try{ok=Date.now()-(+localStorage.xo||0)>12096e5&&!JSON.parse(localStorage.wopr||'{}').email}catch(e){ok=1}
 const show=()=>{if(!ok||Date.now()-t0<12000||$('dialog[open],.op,.sh,.cn:not(.min)')||/INPUT|TEXTAREA/.test(D.activeElement.tagName)&&D.activeElement.value)return;ok=0;try{localStorage.xo=Date.now()}catch(e){}
  const d=D.createElement('dialog'),pre=$('.ai .fine a').getAttribute('href').replace(/ai-agents(\.html)?$/,'free-ai-visibility-report$1');d.className='xo';d.setAttribute('aria-labelledby','xh');
  d.innerHTML=`<canvas data-px="lens" data-fit="pop" data-amb="0" aria-hidden="true"></canvas><div><p id="xh"></p><p></p><form class="inl go" data-from="exit" action="${pre}"><label for="xs">Your website</label><input id="xs" name="site" type="text" inputmode="url" autocomplete="url" required placeholder="yourcompany.com"><button class="b g">Find my buyer prompts</button></form><button type="button" class="xn">No thanks</button></div><button type="button" class="xx" aria-label="Close">&times;</button>`;
  const P=$$('p',d);P[0].textContent=B.dataset.xh;P[1].textContent=B.dataset.xp;D.body.append(d);wire($('form',d));$$('.xn,.xx',d).forEach(b=>b.onclick=()=>d.close());d.addEventListener('click',e=>{if(e.target==d)d.close()});d.addEventListener('close',()=>d.remove());if(innerWidth>760){d.showModal();new Px($('canvas',d))}else{d.show();D.activeElement.blur();P[0].setAttribute('role','status');const y0=scrollY,sh=()=>{if(Math.abs(scrollY-y0)>innerHeight*.9&&!$('#xs').value){removeEventListener('scroll',sh);d.close()}};setTimeout(()=>addEventListener('scroll',sh,{passive:true}),900)}track('exit_offer_view')};
 if(matchMedia('(hover:hover)').matches)D.addEventListener('mouseout',e=>{if(!e.relatedTarget&&e.clientY<=4)show()});
 else addEventListener('scroll',()=>{const n=performance.now();peak=Math.max(peak,scrollY);if(n-lt>120){if(ly-scrollY>260&&peak>innerHeight*3)show();ly=scrollY;lt=n}},{passive:true})}
/* after going Back the browser puts old choices into the fields: show what belongs to them */
const again=[];addEventListener('pageshow',()=>setTimeout(()=>{again.forEach(f=>f());$$('#find,.pf input,#pk').forEach(e=>e.dispatchEvent(new Event('input')));$$('#dif,[data-score] input').forEach((e,i)=>{if(e.id||e.checked)e.dispatchEvent(new Event('change'))})},0));
/* plan finder */
/* pay monthly, or for 3 or 6 months: the switch changes every price on the page and travels with the booking link */
const pay=$$('[name=pay]');if(pay.length){const F=n=>'$'+n.toLocaleString('en-US'),set=r=>{const m=+r.value,off=+r.dataset.off,each=n=>Math.floor(n*(100-off)/100);
 $$('[data-m]').forEach(e=>e.textContent=F(each(+e.dataset.m)));
 $$('.pl>article').forEach(a=>{const n=+$('[data-m]',a).dataset.m;$('.pzn',a).textContent=m<2?'Billed monthly':`${F(each(n)*m)} every ${m} months, saves ${F((n-each(n))*m)}`});jo(m,off);
 $$('a[href*="plan="]').forEach(a=>{const u=new URL(a.href);m>1?u.searchParams.set('pay',m):u.searchParams.delete('pay');a.href=u.href})};
 again.push(()=>{const r=pay.find(r=>r.checked);r&&set(r)});
 const want=pay.find(r=>r.value==new URLSearchParams(location.search).get('pay'));if(want){want.checked=true;set(want)}
 pay.forEach(r=>r.addEventListener('change',()=>{set(r);$('#pays').textContent=r.value<2?'Showing monthly prices':`Showing prices for ${r.value} months`;track('pay_switch',{months:+r.value})}))}
const pk=$('#pk');if(pk){const A=$$('.pl>article'),o=$('#pko');const u=()=>{const n=+pk.value,i=n<=10?0:n<=25?1:n<=45?2:-1;pk.style.setProperty('--p',(n-1)/59);A.forEach((a,j)=>a.classList.toggle('fit',j==i));o.innerHTML=i<0?`<b>${n} prompts.</b> That's a custom plan. <a href="${$('.hd a.b').getAttribute('href')}">Talk to us</a>`:`<b>${n} prompt${n>1?'s':''}.</b> ${['Core','Pro','Elite'][i]} covers that.`};pk.addEventListener('input',u);u()}
/* remember what someone typed in the contact form if they leave and come back */
$$('.cf input:not([type=radio]):not([type=hidden]),.cf textarea').forEach(e=>{const k='form:'+(e.closest('.bkh')&&e.name=='message'?'times':e.name);try{e.value=e.value||sessionStorage.getItem(k)||''}catch(_){}e.addEventListener('input',()=>{try{sessionStorage.setItem(k,e.value)}catch(_){}})});
/* header menu: opens on hover with a mouse, on tap or Enter otherwise; on small screens it is a full-screen sheet */
const hd=$('.hd'),nv=$('.nv'),bu=$('.hbu');if(nv){const R=D.documentElement,wide=matchMedia('(min-width:1041px)'),M=$$('.mi',nv),ms=$('.ms',nv),mc=$('canvas',ms);R.classList.add('js');let cur=null,tm,at=0,art,want;
 const art0=()=>{if(art)return;art=1;const q=$('script[src*="app.js"]').getAttribute('src').replace('app.js','menu.json');fetch(q).then(r=>r.json()).then(j=>{Object.assign(S,j);mc.dataset.px=mc.dataset.menu;art=new Px(mc);fields.push(art);if(want)art.to(want)}).catch(()=>{art=0})};
 const set=li=>{clearTimeout(tm);if(li==cur)return;hd.classList.toggle('hsw',!!(li&&cur));cur=li;at=performance.now();M.forEach(m=>{m.classList.toggle('on',m==li);m.firstElementChild.setAttribute('aria-expanded',m==li)});hd.classList.toggle('op',!!li&&wide.matches);if(li&&wide.matches)art0();if(li&&!wide.matches)setTimeout(()=>{const y=li.getBoundingClientRect().top-nv.getBoundingClientRect().top;if(cur==li&&y<0)nv.scrollBy({top:y-6,behavior:still.matches||off?'auto':'smooth'})},340)};
 const sheet=o=>{hd.classList.toggle('sh',o);R.classList.toggle('nolock',o);bu.setAttribute('aria-expanded',o);bu.setAttribute('aria-label',o?'Close menu':'Open menu');$$('main,footer,.ai,.mb').forEach(e=>e.inert=o);if(!o)set(null)};
 M.forEach(m=>{const b=m.firstElementChild;
  m.addEventListener('pointerenter',e=>{if(e.pointerType!='mouse'||!wide.matches)return;clearTimeout(tm);if(m!=cur)tm=setTimeout(()=>set(m),cur?120:70)});
  m.addEventListener('pointerleave',e=>{if(e.pointerType!='mouse'||!wide.matches)return;clearTimeout(tm);tm=setTimeout(()=>set(null),240)});
  b.addEventListener('click',()=>{if(cur!=m)set(m);else if(!wide.matches||performance.now()-at>500)set(null)});
  b.addEventListener('keydown',e=>{if(e.key=='ArrowDown'){e.preventDefault();set(m);$('.mg a',m).focus()}})});
 const pick=e=>{const a=e.target.closest('.ms~*,[data-p]');if(!a||!a.dataset.p||!wide.matches||!$('#m1').contains(a))return;want=a.dataset.p;$('b',ms).textContent=$('b',a).textContent;$('span',ms).textContent=$('span',a).textContent;if(art&&art.to)art.to(want)};
 /* groups inside Services: point at one, or reach it with Tab, and its pages show */
 const grp=e=>{const a=e.target.closest('.mgt a');if(a&&wide.matches&&!a.classList.contains('on'))$$('.mgt a,.mgp .mc',nv).forEach(x=>x.classList.toggle('on',x.dataset.g==a.dataset.g))};let gt;
 nv.addEventListener('pointerover',e=>{clearTimeout(gt);if(e.target.closest('.mgt a'))gt=setTimeout(()=>grp(e),cur?90:0)});nv.addEventListener('focusin',grp);
 nv.addEventListener('pointerover',pick);nv.addEventListener('focusin',pick);
 /* arrows move between the groups and into their pages; the first tap on a touch screen shows a group, the second opens it */
 const G=$$('.mgt a',nv);let tp='',was;nv.addEventListener('pointerdown',e=>{tp=e.pointerType;was=(e.target.closest('.mgt a')||nv).classList.contains('on')});
 G.forEach((a,i)=>{a.addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowUp:-1}[e.key];if(k){e.preventDefault();G[(i+k+G.length)%G.length].focus()}else if(e.key=='ArrowRight'){const f=$('.mgp .mc.on a',nv);if(f){e.preventDefault();f.focus()}}});
  a.addEventListener('click',e=>{if(wide.matches&&tp=='touch'&&!was){e.preventDefault();clearTimeout(gt);grp(e)}})});
 $$('.mgp .mc',nv).forEach(p=>p.addEventListener('keydown',e=>{const L=$$('a',p),i=L.indexOf(D.activeElement),k={ArrowDown:1,ArrowUp:-1}[e.key];if(k){e.preventDefault();L[(i+k+L.length)%L.length].focus()}else if(e.key=='ArrowLeft'){e.preventDefault();G.find(g=>g.dataset.g==p.dataset.g).focus()}}));
 nv.addEventListener('focusout',e=>{if(cur&&wide.matches&&e.relatedTarget&&!cur.contains(e.relatedTarget))set(null)});
 D.addEventListener('pointerdown',e=>{if(cur&&wide.matches&&(e.target==hd||!hd.contains(e.target)))set(null)});
 D.addEventListener('keydown',e=>{if(e.key!='Escape')return;if(cur){const b=cur.firstElementChild;set(null);b.focus()}else if(hd.classList.contains('sh')){sheet(false);bu.focus()}});
 bu.addEventListener('click',e=>{const o=!hd.classList.contains('sh');sheet(o);if(o&&!e.detail){const f=$$('a,button',nv).find(x=>x.getClientRects().length);f&&f.focus()}});wide.addEventListener('change',()=>sheet(false));addEventListener('pageshow',e=>e.persisted&&sheet(false))}
/* site search: opens with the button or the / key, index loads on first use */
const sb=$('.sb');let so;const look=async()=>{if(so){so();return}const me=new URL($('script[src*="app.js"]').src),base=new URL('.',me).href,ver=me.search;so=()=>{};try{so=await import(base+'search.js'+ver).then(m=>m.default({base,ver,Px,S,fields,track}))}catch(e){so=null}};
if(sb){sb.onclick=look;addEventListener('keydown',e=>{if(e.key=='/'&&!e.ctrlKey&&!e.metaKey&&!$('dialog[open]')&&!/INPUT|TEXTAREA|SELECT/.test(D.activeElement.tagName)){e.preventDefault();look()}})}

/* ask-your-AI panel and prompt cards: copy buttons, close on outside click or Escape */
$$('[data-copy]').forEach(b=>{const o=b.textContent;b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied'}catch(e){const r=D.createRange();r.selectNodeContents(b.closest('article,.ai>div').querySelector('.qt'));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Press Ctrl+C'}clearTimeout(b.t);b.t=setTimeout(()=>b.textContent=o,2200)}});
const ai=$('.ai');if(ai){D.addEventListener('click',e=>{if(ai.open&&!ai.contains(e.target))ai.open=false});ai.addEventListener('keydown',e=>{if(e.key=='Escape'){ai.open=false;$('summary',ai).focus()}})}
/* WebMCP: tools for agents that browse with the visitor. Read-only; booking and sending stay with the person. */
const mc=D.modelContext||navigator.modelContext;if(mc&&mc.registerTool){const b=$('script[src*="app.js"]').getAttribute('src').replace(/app\.js.*/,''),J=f=>fetch(b+f).then(r=>r.json()),T=x=>({content:[{type:'text',text:typeof x=='string'?x:JSON.stringify(x)}]}),R={readOnlyHint:true};
 [{name:'search_site',description:'Search the pages and articles on this site. Returns titles and addresses.',inputSchema:{type:'object',properties:{query:{type:'string',description:'Words to look for, for example pricing or schema'}},required:['query']},annotations:R,execute:async({query})=>{const w=String(query).toLowerCase().split(/\s+/);return T((await J('search.json')).filter(x=>w.every(k=>(x[1]+' '+x[2]).toLowerCase().includes(k))).slice(0,10).map(x=>({title:x[1],section:x[2],url:new URL(x[0][0]=='/'?x[0]:b+x[0],location).href})))}},
  {name:'get_facts',description:'Get Web of Picasso services, plans, prices, timelines and contact details.',inputSchema:{type:'object',properties:{}},annotations:R,execute:async()=>T(await J('facts.json'))},
  {name:'get_booking_link',description:'Get a link to book a free 30-minute call, opened on a date. The person picks the time and confirms.',inputSchema:{type:'object',properties:{website:{type:'string',description:"The company's website"},date:{type:'string',description:'Preferred day as YYYY-MM-DD'}}},annotations:R,execute:async({website,date})=>{const u=new URL('https://aeoagencyservices.com/book-a-call');if(/^\d{4}-\d\d-\d\d$/.test(date||''))u.searchParams.set('date',date);if(website)u.searchParams.set('site',website);return T(u.href)}}
 ].forEach(t=>{try{const p=mc.registerTool(t);p&&p.catch&&p.catch(()=>{})}catch(e){}})}
/* next open call, read live from the public booking calendar once the card is close. If it can't be read, the plain text stays. */
const nc=$$('.nc');if(nc.length&&!D.documentElement.hasAttribute('data-preview')){let d=0;const o=new IntersectionObserver(E=>{if(d||!E.some(e=>e.isIntersecting))return;d=1;o.disconnect();
 const n=Date.now(),day=t=>new Date(t).toISOString().slice(0,10),c=new AbortController;setTimeout(()=>c.abort(),5000);
 fetch(`https://api.cal.com/v2/slots?username=webofpicasso&eventTypeSlug=free-aeo-consultation&start=${day(n)}&end=${day(n+1209600000)}`,{headers:{'cal-api-version':'2024-09-04'},signal:c.signal}).then(r=>r.json()).then(j=>{
  const T=Object.values(j.data).flat().map(x=>new Date(x.start)).filter(t=>t>n).sort((a,b)=>a-b);if(!T.length)return;const a=T[0],k=T.filter(t=>t.toDateString()==a.toDateString()).length,
   g=Math.round((new Date(a).setHours(0,0,0,0)-new Date().setHours(0,0,0,0))/864e5),w=g?g==1?'tomorrow':a.toLocaleDateString('en-US',{weekday:'short',month:g>6?'short':undefined,day:g>6?'numeric':undefined}):'today';
  nc.forEach(e=>{$('b',e).textContent=`Next open call: ${w}, ${a.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}`;$('span',e).textContent=k>1?k+' times left':'Last one'})}).catch(()=>{})},{rootMargin:'500px'});nc.forEach(e=>o.observe(e))}
/* every lead goes to two places of our own, our email through Resend, and the site's form inbox as a copy */
window.wopLead=async(o,mail=1)=>{const b={page:location.pathname,story:window.wopStory?wopStory():''};for(const k in o)b[k]=String(o[k]||'').slice(0,6000);dispatchEvent(new Event('wop:lead'));
 const J={method:'POST',keepalive:true,headers:{'content-type':'application/json',accept:'application/json'},body:JSON.stringify(b)},ok=(u,i)=>fetch(u,i).then(r=>r.ok).catch(()=>false);
 const R=await Promise.all([ok('/__forms.html',{method:'POST',keepalive:true,headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({'form-name':'leads',...b})+''}),mail?ok('/api/lead',J):false]);if(!mail&&!R[0])R[1]=await ok('/api/lead',J);
 if(mail&&!R[1]||!R[0]&&!R[1]){const again=new Promise(r=>setTimeout(r,1500)).then(()=>ok('/api/lead',J));if(!R[0])return again}return true};
$$('.cf').forEach(f=>{const o=$('[role=status]',f),go=$('button',f);let busy;f.email.pattern='[^@\\s]+@[^@\\s]+\\.[A-Za-z]{2,}';f.email.title='An address like name@company.com';f.addEventListener('submit',async e=>{if(D.documentElement.dataset.preview!=null)return;e.preventDefault();if(busy)return;busy=1;go.disabled=true;o.hidden=false;o.textContent='Sending your message.';
 const b=Object.fromEntries(new FormData(f));const ok=await wopLead({topic:f.closest('.bkh')?'Call request':'',...b});
 busy=0;go.disabled=false;o.textContent=ok?`Thank you, ${(b.name||'').split(' ')[0]}. Your message is with us, and we'll reply to ${b.email}.`:"That didn't send. Your text is still here, so please try again, or write to info@webofpicasso.net.";if(ok){track('contact_sent',{topic:b.topic||'Call request'});f.message.value='';try{sessionStorage.removeItem('form:message')}catch(_){}}})});
const cf=$('.cf');if(cf&&D.documentElement.dataset.preview!=null)cf.addEventListener('submit',e=>{e.preventDefault();const o=$('#sent');o.hidden=false;o.textContent='This is a preview, so nothing was sent. On your live site this is emailed to you.'});
/* ---------- cookie notice: one slim line at the bottom, never over the middle of the page. It folds away as soon as someone reads on ---------- */
function cookies(){const cs=$('#cs');if(!window.ck)return;let n;
 const card=(again,small)=>{if(n)n.remove();n=D.createElement('section');n.className='cn'+(small?' min':'');n.setAttribute('aria-label','Cookies');
  const t=again?`Analytics cookies are ${ck.on()?'on':'off'}.`:ck.ask?'May we use cookies to see which pages people read?':'We use cookies to see which pages people read.';
  n.innerHTML=`<button type="button" class="cnp" aria-label="Cookie choice"><i></i><span>Cookies</span></button><div><p>${t} <a href="/Privacy-policy">Privacy</a></p><div class="cnb"><button type="button" data-y="1">${again||ck.ask?'Accept':'OK'}</button><button type="button" data-y="">${again||ck.ask?'Decline':'Turn off'}</button></div></div>`;
  $('.skip').after(n);requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.add('on')));
  $('.cnp',n).onclick=()=>{n.classList.remove('min');$('.cnb button',n).focus()};
  $$('.cnb button',n).forEach(b=>b.onclick=()=>{ck.set(!!b.dataset.y);n.classList.remove('on');const o=n;setTimeout(()=>o.remove(),300);n=null;if(again)cs.focus()});
  if(again)$('.cnb button',n).focus({preventScroll:true});
  else if(!small){const y=scrollY,f=()=>{if(Math.abs(scrollY-y)<innerHeight*.8||!n||n.contains(D.activeElement))return;removeEventListener('scroll',f);try{sessionStorage.cn=1}catch(e){}if(ck.ask)n.classList.add('min');else{n.classList.remove('on');const o=n;setTimeout(()=>o.remove(),300);n=null;try{localStorage.cn=1}catch(e){}}};addEventListener('scroll',f,{passive:true})}};
 if(cs)cs.onclick=()=>card(1);
 let seen=0,told=0;try{seen=sessionStorage.cn;told=localStorage.cn}catch(e){}
 if(!ck.choice&&(ck.ask||!told))setTimeout(()=>{if(!n&&!ck.choice)card(0,ck.ask&&seen)},1400)}
/* ---------- ticker: next message every 5 seconds; it waits while a mouse or the keyboard is on it, and stops only when someone pressed Pause ---------- */
function ticker(){const b=$('.ob'),L=$$('.obi');if(!b||b.hidden||L.length<2)return;let i=0,w=0;
 b.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse')w=1});b.addEventListener('pointerleave',()=>w=0);b.addEventListener('focusin',e=>{try{w=+e.target.matches(':focus-visible')}catch(_){}});b.addEventListener('focusout',()=>w=0);addEventListener('pageshow',()=>w=0);
 const t=setInterval(()=>{if(b.hidden)return clearInterval(t);if(w||off||D.hidden||b.getBoundingClientRect().bottom<0)return;const o=L[i];o.classList.remove('on');o.classList.add('go');setTimeout(()=>o.classList.remove('go'),420);i=(i+1)%L.length;L[i].classList.add('on')},5000)}
/* ---------- banner lines: typed once each, ending on the spots that are left ---------- */
function typed(){
 const e=$('[data-ug=me]'),L=window.ugl;if(!e||!L||L.length<2)return;
 const s=D.createElement('span');s.className='sr';s.textContent=e.textContent;e.before(s);e.setAttribute('aria-hidden','true');e.classList.add('ty');
 let i=0,n=L[0].length,d=-1,hold=0;e.parentNode.onpointerenter=v=>{if(v.pointerType=='mouse')hold=1};e.parentNode.onpointerleave=()=>hold=0;
 const step=()=>{
  if(off){e.textContent=L[i];n=L[i].length;d=-1;return setTimeout(step,500)}
  if(hold||D.hidden)return setTimeout(step,400);
  if(still.matches){if(i<L.length-1)i++;e.textContent=L[i];n=L[i].length;d=-1;return i<L.length-1?setTimeout(step,3200):e.classList.remove('ty')}
  n+=d;e.textContent=L[i].slice(0,n);
  if(n<1){i++;d=1}
  if(d>0&&n>=L[i].length){if(i==L.length-1)return setTimeout(()=>e.classList.remove('ty'),1600);d=-1;return setTimeout(step,2400)}
  setTimeout(step,d>0?42:16)};
 setTimeout(step,2600)}
const go=()=>'requestIdleCallback'in window?requestIdleCallback(start,{timeout:900}):setTimeout(start,200);D.readyState=='complete'?go():addEventListener('load',go);
})();
