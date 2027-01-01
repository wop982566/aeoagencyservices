import random,math,base64,json
from PIL import Image
def b64(p,m): return f'data:{m};base64,'+base64.b64encode(open(p,'rb').read()).decode()
def paths(cells,c,ox,oy,fill,gap=.18):
    # cells: (x,y,level 0..1)
    by={}
    for x,y,l in cells:
        k=min(7,max(0,int(l*8)));s=c*(1-gap)*(0.45+0.55*min(1,l+.35))
        px=ox+x*c+(c-s)/2;py=oy+y*c+(c-s)/2
        by.setdefault(k,[]).append(f'M{px:.1f} {py:.1f}h{s:.1f}v{s:.1f}h-{s:.1f}z')
    return ''.join(f'<path fill="{fill[k]}" d="{"".join(v)}"/>' for k,v in sorted(by.items()))
RAMP=['#0f2b1f','#124030','#146044','#138157','#13a067','#13b973','#4fdba0','#c9f7e1']
def bird(n):
    i=Image.open('assets/raw_bird').convert('RGBA');h=int(n*i.height/i.width);i=i.resize((n,h),Image.LANCZOS)
    L=[]
    for y in range(h):
        for x in range(n):
            r,g,b,a=i.getpixel((x,y))
            if a>110: L.append((x,y,.2+.8*max(0,min(1,(r/255-.35)/.6))))
    return L,h
random.seed(7)
b,bh=bird(47)
W,H,c=1232,640,10.5
ox,oy=W-47*c-34,104
occ={(x,y) for x,y,_ in b}
amb=[]
for gy in range(int(H/c)):
    for gx in range(int(W/c)):
        px,py=gx*c,gy*c
        bx,by=(px-ox)/c,(py-oy)/c
        if (round(bx),round(by)) in occ: continue
        d=math.hypot(bx-23,(by-19)*1.05)
        v=.9*math.exp(-((d-20)/17)**2)*(px/W)**1.5+ .25*(py/H)**4*(px/W)
        if px<640: v*=max(0,(px-480)/160)*.5
        if random.random()<v*.55: amb.append((gx,gy,random.random()**2*.42))
hero=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">{paths(amb,c,0,0,RAMP)}{paths(b,c,ox,oy,RAMP)}</svg>'
open('new/hero-pixel.svg','w').write(hero);print('hero',len(hero))
# section texture (light)
random.seed(3);LR=['#dcebe3','#d3e6dc','#cbe1d5','#c2dccd','#b9d7c6','#b0d2bf','#a7cdb8','#9ec8b0']
t=[(x,y,random.random()) for x in range(40) for y in range(28) if random.random()<.75*(max(abs(x-20)/20,abs(y-14)/14))**3]
open('new/tex.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 392" width="560" height="392" preserveAspectRatio="xMidYMid slice">{paths(t,14,0,0,LR,.12)}</svg>')
# cover motifs on 30x30
def grid(f):
    return [(x,y,v) for x in range(30) for y in range(30) for v in [f(x,y)] if v]
def bars(x,y):
    k=x//5; return 0 if x%5==4 else ((.3+.13*k) if y>=25-k*4 and y<29 else 0)
def target(x,y):
    d=math.hypot(x-14.5,y-14.5); return .95 if d<3 else .7 if 5.5<d<8 else .4 if 10.5<d<13 else 0
def book(x,y):
    if not 5<y<26: return 0
    e=abs(x-14.5); top=7+ (0 if e<1 else max(0,2-e*.25)); 
    if e<.9 or e>13 or y<top or y>23-(max(0,2-e*.25)): return 0
    return .9 if (y%4==2 and 3<e<11) else .35+.02*e
def cloud(x,y):
    i=any(math.hypot(x-a,y-b_)<r for a,b_,r in((9,17,6),(15,12,7.5),(21,16.5,6))) or (8<x<22 and 14<y<23); 
    return 0 if not i or y>22 else .25+.75*max(0,(22-y)/18)
def doc(x,y):
    if not(6<=x<=23 and 2<=y<=27): return 0
    if x>17 and y<8 and (x-17)>(y-2)+0: return 0
    return .95 if y in(10,11) and 9<=x<=20 else .6 if y in(14,17,20,23) and 9<=x<=(20 if y!=23 else 15) else .22
def star(x,y):
    a,b_=x-14.5,y-14.5; d=math.hypot(a,b_)
    if d>13.5: return 0
    th=math.atan2(b_,a); w=min(abs(math.sin(th-k*math.pi/4))*d for k in range(4))
    return max(.3,1-d/15) if w<1.5 else 0
C=[('roi','ROI of AEO Services','AEO strategy',bars),('strategies','AEO Strategies for AI Products','AEO strategy',target),('guide','Complete Guide to AEO','AEO strategy',book),('saas','AEO for SaaS','AEO strategy',cloud),('content','AI Search Content Optimization','AEO strategy',doc),('perplexity','Best Perplexity SEO Agencies','Agency guides',star)]
logo=b64('assets/logo.png','image/png')
def cover(title,cat,f,w=1200,h=675,sz=None):
    random.seed(title);g=grid(f);S=16.5;oxx=w-30*S-64;oyy=(h-30*S)/2
    oc={(x,y) for x,y,_ in g}
    am=[(x,y,random.random()*.3) for x in range(-6,35) for y in range(-6,37) if (x,y) not in oc and random.random()<.10*min(1,(x+8)/20)]
    return f'''<div class="c" style="width:{w}px;height:{h}px"><svg viewBox="0 0 {w} {h}" width="{w}" height="{h}" style="position:absolute;inset:0">{paths(am,S,oxx,oyy,RAMP)}{paths(g,S,oxx,oyy,RAMP)}</svg><span class="k">{cat}</span><b style="font-size:{sz or (76 if len(title)<22 else 66)}px">{title}</b><img src="{logo}"></div>'''
html='<meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&display=swap" rel=stylesheet><style>body{margin:0}.c{position:relative;background:#06130d;color:#fff;font-family:Geist;box-sizing:border-box;padding:56px 60px;display:flex;flex-direction:column;overflow:hidden}.k{position:relative;font-size:25px;color:#8fe9bf}.c b{position:relative;font-weight:500;letter-spacing:-.04em;line-height:1.04;max-width:590px;margin-top:auto;margin-bottom:auto;text-wrap:balance}.c img{position:relative;width:128px}</style>'
html+=''.join(f'<div id="{k}">{cover(t,c_,f)}</div>' for k,t,c_,f in C)
# share card
bb,_=bird(44)
html+=f'<div id="share"><div class="c" style="width:1200px;height:630px"><svg viewBox="0 0 1200 630" width="1200" height="630" style="position:absolute;inset:0">{paths(bb,11.5,650,95,RAMP)}</svg><b style="font-size:68px;max-width:610px">Best Answer Engine Optimization (AEO) Services</b><img src="{logo}"></div></div>'
open('new/covers.html','w').write(html)
