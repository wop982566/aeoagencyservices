# compares every built page with the original Framer capture: H1, title, canonical, robots, headings, internal links, schema, dashes, stale years
import re,sys,json,os
from bs4 import BeautifulSoup
R='/home/user/aeoagencyservices/';C=sys.argv[1]
P={'':'index','perplexity-seo-aeo':0,'aeo-uk':0,'why-choose-us':0,'About-page':0,'Pricing-page':0,'Blog-Page':0,'Contact-Page':0,'book-a-call':0,'404-page':0,'Privacy-policy':0,'Terms-&-conditions':0,'Blog-Page/aeo-for-saas':0}
n=lambda t:re.sub(r'\s+',' ',t).strip()
def links(s,base=''):
    o=set()
    for a in s.find_all('a',href=True):
        h=a['href'].replace('https://aeoagencyservices.com','')
        if h.startswith(('#','tel:','mailto:')) or (h.startswith('http')): 
            if h.startswith('http'): o.add(h.split('?')[0])
            continue
        h=h.split('#')[0].split('?')[0]
        if h.startswith('./') or h.startswith('../') or not h.startswith('/'):
            h=('/Blog-Page/'+h[2:] if base and h.startswith('./') else '/'+h.replace('../','').replace('./',''))
        o.add(h or '/')
    return o
for p in P:
    f=R+'backup/framer-2026-10-09/pages/'+(p.replace('/','__') or 'index')+'.html';raw=BeautifulSoup(open(f).read(),'lxml');new=BeautifulSoup(open(R+'site/dist/'+(p or 'index')+'.html').read(),'lxml')
    cap=f'{C}/{p or "index"}.html';old=BeautifulSoup(open(cap).read(),'lxml') if os.path.exists(cap) else raw
    h=lambda s,t:[n(x.get_text(' ')) for x in s.find_all(t)]
    a=h(old,'h1');b=h(new,'h1');m=lambda s,**k:(s.find('meta',attrs=k) or {}).get('content')
    e=[]
    if b!=a[:1]: e.append(('H1',a[:1],b))
    if new.title.text!=raw.title.text: e.append(('title',raw.title.text,new.title.text))
    if new.find('link',rel='canonical')['href']!=raw.find('link',rel='canonical')['href']: e.append(('canonical',raw.find('link',rel='canonical')['href'],new.find('link',rel='canonical')['href']))
    if m(raw,name='robots')!=m(new,name='robots'): e.append(('robots',m(raw,name='robots'),m(new,name='robots')))
    L=links(raw,p.startswith('Blog-Page/'))-links(new)
    if L: e.append(('links not carried over',sorted(L)))
    t=new.body.get_text(' ');d=re.findall(r'.{25}[—–].{15}',t);y=re.findall(r'.{28}\b202[0-6]\b.{12}',t)
    s=[x for x in new.find_all('script',type='application/ld+json')];[json.loads(x.string) for x in s]
    print(f'/{p}',f'h2 {len(h(old,"h2"))}->{len(h(new,"h2"))} h3 {len(h(old,"h3"))}->{len(h(new,"h3"))} schema {len(s)} dashes {len(d)} years {len(y)}',*['\n    '+str(x) for x in e],'\n    yrs '+str(y[:6]) if y and p!='Blog-Page' else '')
