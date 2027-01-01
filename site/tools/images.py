# builds blog covers, share images and people photos into public/img
import json,random,math,subprocess,os,sys
from PIL import Image
R='/home/user/aeoagencyservices';S=json.load(open(R+'/site/content/shapes.json'));O=R+'/site/public/img/';T=sys.argv[1]
P=['#0f2b1f','#124030','#146044','#138157','#13a067','#13b973','#4fdba0','#c9f7e1']
posts=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import{POSTS}from'%s/site/content/posts.mjs';console.log(JSON.stringify(POSTS))"%R]))
def px(k,x0,y0,c,sc=1):
    s=S[k];b={}
    for i,ch in enumerate(s['d']):
        if ch=='.':continue
        l=int(ch) if ch.isdigit() else ord(ch)-97;b.setdefault(l,[]).append(f'M{x0+i%s["w"]*c:.1f} {y0+i//s["w"]*c:.1f}h{c*.84:.1f}v{c*.84:.1f}h-{c*.84:.1f}z')
    return ''.join(f'<path fill="{P[l]}" d="{"".join(v)}"/>' for l,v in b.items())
logo=open(O+'logo-light.svg').read()
def card(i,t,cat,k,w,h,big=0):
    random.seed(t);s=S[k];c=min(470/s['w'],470/s['h'],15);cx,cy=w-300,h/2;x0,y0=cx-s['w']*c/2,cy-s['h']*c/2;am=''
    for _ in range(190):
        x,y=random.randrange(int(w*.42),w,14),random.randrange(0,h,14)
        if x0-8<x<x0+s['w']*c and y0-8<y<y0+s['h']*c:continue
        am+=f'<rect x="{x}" y="{y}" width="10" height="10" fill="{P[random.choice([0,0,1,1,2,3])]}"/>'
    fs=92 if len(t)<16 else 80 if len(t)<25 else 70
    return f'<div class="c" id="i{i}" style="width:{w}px;height:{h}px"><svg width="{w}" height="{h}" viewBox="0 0 {w} {h}">{am}{px(k,x0,y0,c)}</svg><span>{cat}</span><b style="font-size:{fs}px">{t}</b><div class="l">{logo.replace("b0","q%s0"%i) if 0 else logo}</div></div>'
H='<meta charset=utf-8><style>@font-face{font-family:G;src:url(file://'+R+'/site/public/f/geist.woff2);font-weight:400 600}body{margin:0}.c{position:relative;background:#06130d;color:#fff;font-family:G;padding:58px 60px;box-sizing:border-box;overflow:hidden;display:flex;flex-direction:column}.c>svg{position:absolute;inset:0}span{position:relative;font-size:27px;color:#8fe9bf}b{position:relative;font-weight:500;letter-spacing:-.045em;line-height:1.02;max-width:590px;margin:auto 0;text-wrap:balance}.l{position:relative}.l svg{height:46px;width:auto;display:block}</style>'
J=[(p[0],p[4],p[6],p[5],1200,675) for p in posts]+[('share','Best Answer Engine Optimization (AEO) Services','','bird',1200,630)]
# page, words on the card, picture
J+=[('share-'+k,t,'',s,1200,630) for k,t,s in [('why','Why Choose Web of Picasso','shield'),('about','About Web of Picasso','palette'),('pricing','AEO Plans and Pricing','bars'),('report','See Who AI Names When Buyers Ask','lens'),('blog','AEO Guides and Insights','book'),('contact','Talk to Web of Picasso','env'),('call','Book a Free AI Visibility Call','cal'),('agents','For AI Agents','bot'),('services','All AEO Services','hub'),('author','Tanuj Sarva, Founder of Web of Picasso','nib'),('how','How We Write Our Guides','doc')]]
SV=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import{SERVICE_PAGES as P}from'%s/site/content/services/index.mjs';console.log(JSON.stringify(P.map(c=>[c.path,({core:c.name,assistants:c.name+' AEO Services',platforms:'AEO for '+c.name,markets:'AEO Agency '+(c.short||c.name),industries:'AEO for '+c.name})[c.group],c.shape])))"%R]))
J+=[('share-'+p,t.replace('&','&amp;'),'',s,1200,630) for p,t,s in SV]
open(T+'/cov.html','w').write(H+''.join(card(i,j[1],j[2],j[3],j[4],j[5]) for i,j in enumerate(J)))
open(T+'/cov.cjs','w').write("const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();const N=%d;await Promise.all([0,1,2,3].map(async k=>{const g=await b.newPage({viewport:{width:1200,height:700}});await g.goto('file://%s/cov.html');await g.waitForTimeout(400);for(let i=k;i<N;i+=4)await g.locator('#i'+i).screenshot({path:'%s/c'+i+'.png'})}));await b.close()})()"%(len(J),T,T))
subprocess.run(['node',T+'/cov.cjs'],check=True)
for i,j in enumerate(J):
    im=Image.open(f'{T}/c{i}.png').convert('RGB')
    if j[0].startswith('share'): im.save(O+j[0]+'.jpg',quality=84,optimize=True,progressive=True);continue
    im.crop((0,22,1200,652)).save(O+'c-'+j[0]+'.jpg',quality=82,optimize=True,progressive=True)
    im.save(O+'c-'+j[0]+'.webp',quality=78,method=6);im.resize((640,360),Image.LANCZOS).save(O+'c-'+j[0]+'-s.webp',quality=74,method=6)
A=R+'/backup/framer-2026-10-09/assets/images/'
def crop(f,o,w,h,top=0,z=1):
    i=Image.open(A+f).convert('RGB');W,Hh=i.size
    if z<1: m=(1-z)/2;i=i.crop((int(W*m),int(Hh*m),int(W*(1-m)),int(Hh*(1-m))));W,Hh=i.size
    r=max(w/W,h/Hh);i=i.resize((round(W*r),round(Hh*r)),Image.LANCZOS);x=(i.width-w)//2;y=int((i.height-h)*top);i.crop((x,y,x+w,y+h)).save(O+o+'.webp',quality=80,method=6)
crop('Y5Pks5KiZPOCGXgvVi57JIbh3eA.png','chris',96,96,z=.72);crop('717pjEEyARVT6RVX8DPgscRSTKA.jpg','robert',96,96,z=.69);crop('SpjzJpqKFQXBNuKbU7xaAxaloxY.jpg','david',96,96,z=.69)
crop('H7RSVvPWEcnsgaQT3VIzivAB40.jpg','tanuj',96,96,top=.1,z=.8);crop('H7RSVvPWEcnsgaQT3VIzivAB40.jpg','tanuj-full',600,750);crop('kwDsXAalZLisl6MR7H0ZDsFfwA.jpg','pritesh',600,750)
