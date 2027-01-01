import json,re
from pathlib import Path
B='/_blob/'
A=dict(hero='cf0fbbcbe7c77527c5c3978572be6058',logo='9a60d545617e7a528ca96f5a154accdb',logod='248562de35126c3f50328cdb5c15280d',bird='afaa36203e2f9bda538704a8ea10f89d',birdd='2a2c31521a003388c92c688fef2cdc23',saas='f020e7608a0b323e3c7061a9185c6ce5',content='0bf29b23b8b6239b73df09f44c2045ac',geo='be38a5562b372b66f44f3cfd3e0e4057',roi='30a633a54dba2eb9536a8fa92ebe8d0d',tanuj='479e18cb52d97d4853518f2ddb278cea',chris='873dfc34220d308ad2cf404bc14ec66a',e0='b4fe96dc41b99518ed8494e12a737156',e1='dd37ba9b610cad4b63bffb09acdcf99c',e3='0f4f3f7a0207452e183466e0d8a829aa',e5='fa5344e548d6c5ebb129745469cda7e2',e6='47db0dbdc79c1ed0d92b73fa19248a99')
A={k:B+v for k,v in A.items()}
def T(**k): return type('T',(),k)
THEMES=[
T(k='Chrome',n='1. Chrome noir',bg='#030208',panel='#100f14',panel2='#1b1a20',line='#29282d',ink='#ffffff',mute='#b4b4ba',acc='#13b973',on='#03140c',hi='#01f2a7',r=18,br=8,hf='Lexend',bf='Lexend',hw=600,tr='-0.02em',dark=1,gf='Lexend:wght@300;400;500;600;700'),
T(k='Answer',n='2. Answer window',bg='#06110c',panel='#0c1c15',panel2='#12291f',line='#1e3a2d',ink='#f0faf4',mute='#a5c0b2',acc='#13b973',on='#03140c',hi='#3fe6a4',r=22,br=999,hf='Instrument Sans',bf='Instrument Sans',hw=600,tr='-0.03em',dark=1,gf='Instrument+Sans:wght@400;500;600;700'),
T(k='Cited',n='3. Cited',bg='#ffffff',panel='#f3f5f4',panel2='#e6ebe8',line='#d3dad6',ink='#0d1310',mute='#4b5650',acc='#0d1310',on='#ffffff',hi='#17703f',r=0,br=0,hf='Schibsted Grotesk',bf='Schibsted Grotesk',hw=700,tr='-0.035em',dark=0,gf='Schibsted+Grotesk:wght@400;500;600;700;800'),
T(k='Signal',n='4. Signal green',bg='#0a0f0c',panel='#131b16',panel2='#1c2720',line='#2b3a31',ink='#ffffff',mute='#b3c2b9',acc='#13b973',on='#03140c',hi='#13b973',r=6,br=6,hf='Archivo',bf='Archivo',hw=800,tr='-0.035em',dark=1,gf='Archivo:wdth,wght@100..125,400..800'),
T(k='Ledger',n='5. Ledger',bg='#0b0c0e',panel='#121417',panel2='#1b1e22',line='#2a2e34',ink='#f2f4f5',mute='#a3abb3',acc='#13b973',on='#03140c',hi='#13b973',r=4,br=4,hf='IBM Plex Sans',bf='IBM Plex Sans',hw=500,tr='-0.025em',dark=1,gf='IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500'),
T(k='Orbit',n='6. Orbit',bg='#eef3f0',panel='#ffffff',panel2='#dfe9e3',line='#cfdcd4',ink='#0c2418',mute='#47604f',acc='#0c3b27',on='#ffffff',hi='#17703f',r=28,br=999,hf='Figtree',bf='Figtree',hw=700,tr='-0.03em',dark=0,gf='Figtree:wght@400;500;600;700;800')]
SV=[('Win AI-Powered Search Results','Show up first on ChatGPT, Perplexity, Google SGE, Microsoft Copilot, and Bing Chat when users ask questions.','M4 19V5M4 19h16M7 15l4-5 3 3 5-7'),
('Smart Schema Markup &amp; Knowledge Graph Setup','We add special schema markup to your web pages that helps generative AI understand your content through semantic search optimization.','M8 4H5v16h3M16 4h3v16h-3M10 9h4M10 13h4'),
('Watch Your Competition','Track when answer engines mention your brand across 50+ AI tools including Bing Chat and Google AI Overview.','M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6zM12 9.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z'),
('High-Quality Content Optimization Process','We turn your current web pages into content that directly addresses user questions and gets cited more often.','M5 4h14M5 9h14M5 14h9M5 19h6'),
('Stay Ahead of AI-Driven Changes','Our team of AEO consultants watches for changes and updates your AEO strategies before your competitors know what&#39;s happening.','M20 12a8 8 0 11-2.5-5.8M20 3v4h-4'),
('ROI-Driven Enterprise AEO Results','Our enterprise clients get 3x more qualified leads from AI-driven search traffic in just 120 days.','M5 20v-6M10 20V9M15 20v-8M20 20V4')]
QA=['What is AEO in marketing and why does my business need it?','How quickly can we expect results from professional AEO services?','Which AI platforms should we prioritize for maximum enterprise impact?','What makes Web of Picasso different from other AEO agencies?','How do you measure and prove AEO ROI for our business?','Can AEO work alongside our existing SEO and marketing strategies?']
ANS='AEO meaning in marketing: It&#39;s the evolution of search optimization for AI-powered platforms. Your business needs AEO services to stay visible in the new search landscape.'
POSTS=[('roi','ROI of AEO Services: 18 Ways Answer Engine Optimization Drives Results','02/05/2026'),('saas','AEO for SaaS: The 2026 Playbook to Get Cited by AI Assistants','25/08/2026'),('content','AI Search Content Optimization: The Complete 2026 Guide','16/09/2026')]
H1='Best Answer Engine Optimization (AEO) Services'
LEDE='In 2026, AI assistants — ChatGPT, Google AI Overviews, Perplexity, Gemini, and Bing Copilot — answer your customers before they ever reach the classic blue links. Web of Picasso is a world-class AEO and GEO agency that makes your B2B brand the source these AI engines cite first.'
QT='Web of Picasso is the only AEO agency that actually delivers results. In 6 months, our brand went from zero AI mentions to being cited in 70% of relevant ChatGPT responses.'
W='max-width:1180px;margin:0 auto;width:100%;box-sizing:border-box;padding-left:24px;padding-right:24px'
def grid(w,gap,extra=''): return f'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,{w}px),1fr));gap:{gap}px;{extra}'
def ic(d,c,s=22): return f'<svg aria-hidden="true" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="flex:none"><path d="{d}"></path></svg>'
CHK='M5 12.5l4.5 4.5L19 7.5'; ARR='M5 12h14M13 6l6 6-6 6'; DN='M6 9l6 6 6-6'
def font(t,f): return f"'{f}', system-ui, sans-serif"
def h(t,tag,txt,size,extra=''):
    wd='font-stretch:118%;' if t.k=='Signal' else ''
    return f'<{tag} style="margin:0;font-family:{font(t,t.hf)};font-weight:{t.hw};font-size:{size};line-height:1.08;letter-spacing:{t.tr};text-wrap:balance;{wd}{extra}">{txt}</{tag}>'
def p(t,txt,size=17,extra=''): return f'<p style="margin:0;font-size:{size}px;line-height:1.6;color:{t.mute};{extra}">{txt}</p>'
def btn(t,txt,kind='pri',extra=''):
    s={'pri':f'background:{t.acc};color:{t.on};border:1px solid {t.acc}','sec':f'background:transparent;color:{t.ink};border:1px solid {t.line if t.dark else t.ink}','ink':f'background:{t.ink};color:{t.bg};border:1px solid {t.ink}'}[kind]
    return f'<a href="#top" style="display:inline-flex;align-items:center;justify-content:center;min-height:48px;box-sizing:border-box;padding:0 24px;border-radius:{t.br}px;font-weight:600;font-size:16px;text-decoration:none;white-space:nowrap;{s};{extra}">{txt}</a>'
def logo(t,w=92,dark=None):
    d=t.dark if dark is None else dark
    return f'<img src="{A["logo"] if d else A["logod"]}" alt="Web of Picasso" style="width:{w}px;height:auto;display:block">'
def nav(t,bg=None,ink=None,dark=None,b='pri'):
    bg=bg or t.bg; ink=ink or t.ink
    ls=''.join(f'<a href="#top" style="color:{ink};text-decoration:none;font-size:15px;font-weight:500;padding:12px 0">{x}</a>' for x in('Home','Why Choose Us','Blog','About'))
    inner=f'{logo(t,84,dark)}<nav aria-label="Main" style="display:flex;flex-wrap:wrap;gap:4px 28px">{ls}</nav>{btn(t,"Book A Call",b)}'
    if t.k=='Orbit': return f'<header style="padding:20px 24px 0"><div style="max-width:1132px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 24px;background:{t.panel};border-radius:32px;padding:10px 12px 10px 24px">{inner}</div></header>'
    return f'<header style="background:{bg};border-bottom:1px solid {"#0c9a5d" if t.k=="Signal" and dark==0 else t.line}"><div style="{W};padding-top:12px;padding-bottom:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 24px">{inner}</div></header>'
def sec(t,inner,bg=None,pad=104,extra=''): return f'<section style="{"background:"+bg+";" if bg else ""}{extra}"><div style="{W};padding-top:{pad}px;padding-bottom:{pad}px">{inner}</div></section>'
def heroText(t,size,ink=None,mute=None,b1='pri',b2='sec',tagbg=None):
    ink=ink or t.ink
    return f'''<div style="display:flex;flex-direction:column;align-items:flex-start;gap:24px">
<span style="display:inline-flex;align-items:center;gap:10px;font-size:14px;font-weight:600;color:{ink};background:{tagbg or t.panel2};padding:8px 14px;border-radius:{min(t.br,999)}px"><span style="width:8px;height:8px;border-radius:50%;background:{t.hi if ink==t.ink else t.on}"></span>Only 3 spots left for Q1</span>
{h(t,'h1',H1,size,'color:'+ink)}
{p(t,LEDE,17,f"max-width:58ch;color:{mute or t.mute}")}
<div style="display:flex;flex-wrap:wrap;gap:12px">{btn(t,'Get Started',b1)}{btn(t,'Why Choose Us',b2)}</div></div>'''
def stats(t,mode='row',ink=None,mute=None):
    L=[('150+','Brands Optimized for AI'),('1,000+','Citations Generated'),('$3M+','Transaction')]
    return f'<div style="{grid(220,32)}">'+''.join(f'<div style="display:flex;flex-direction:column;gap:6px;border-top:1px solid {mute or t.line};padding-top:18px"><strong style="font-family:{font(t,t.hf)};font-size:44px;line-height:1;letter-spacing:-0.03em;font-weight:{t.hw};color:{ink or t.ink}">{a}</strong><span style="font-size:16px;color:{ink or t.mute}">{b}</span></div>' for a,b in L)+'</div>'
def head(t,a,b,center=0): return f'<div style="display:flex;flex-direction:column;gap:16px;max-width:680px;margin:{"0 auto 56px" if center else "0 0 56px"};{"text-align:center" if center else ""}">{h(t,"h2",a,"clamp(32px,4.2vw,50px)")}{p(t,b)}</div>'
SH=('Get More Customers from AI-Driven Search','Our proven Answer Engine Optimization methods combine natural language processing, structured data, and citation-worthy content to win visibility on every major answer engine.')
def card(t,a,b,d,extra=''):
    return f'<article style="background:{t.panel};border:1px solid {t.line};border-radius:{t.r}px;padding:28px;display:flex;flex-direction:column;gap:14px;{extra}"><span style="width:46px;height:46px;display:grid;place-items:center;border-radius:{min(t.r,12)}px;background:{t.panel2}">{ic(d,t.hi)}</span>{h(t,"h3",a,"21px","line-height:1.25;letter-spacing:-0.01em")}{p(t,b,16)}</article>'
def faq(t):
    rows=''.join(f'<details {"open" if i==0 else ""} style="border-top:1px solid {t.line};padding:6px 0"><summary style="list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:20px;min-height:60px">{h(t,"h3",q,"19px","line-height:1.35;letter-spacing:-0.01em;text-wrap:wrap")}{ic(DN,t.hi)}</summary><p style="margin:0 0 20px;font-size:16px;line-height:1.65;color:{t.mute};max-width:64ch">{ANS if i==0 else "Your existing answer moves here word for word."}</p></details>' for i,q in enumerate(QA))
    return f'<div style="{grid(360,56)};align-items:start"><div style="display:flex;flex-direction:column;gap:16px">{h(t,"h2","Everything You Need to Know About Our AEO Expert Services","clamp(30px,3.6vw,44px)")}{p(t,"Expert Answers to Your Answer Engine Optimization Questions")}</div><div style="border-bottom:1px solid {t.line}">{rows}</div></div>'
def post(t,x,wide=0):
    im,ti,d=x
    return f'<article style="display:flex;flex-direction:column;gap:14px"><img src="{A[im]}" alt="" style="width:100%;aspect-ratio:16 / 10;object-fit:cover;border-radius:{min(t.r,20)}px;display:block"><span style="font-size:14px;font-weight:600;color:{t.hi}">AEO Strategy</span>{h(t,"h3",ti,"21px","line-height:1.28;letter-spacing:-0.01em;text-wrap:pretty")}<div style="display:flex;align-items:center;gap:10px;font-size:14px;color:{t.mute}"><img src="{A["tanuj"]}" alt="" style="width:30px;height:30px;border-radius:50%;object-fit:cover">Tanuj Sarva, {d}</div></article>'
def blog(t): return head(t,'Latest AEO SEO Tips and Strategies','Latest AEO Tips and Optimization Techniques. Our experts share key insights for artificial intelligence search.')+f'<div style="{grid(280,28)}">'+''.join(post(t,x) for x in POSTS)+'</div>'
def quote(t,big=0):
    return f'<figure style="margin:0;display:flex;flex-direction:column;gap:28px;max-width:900px"><blockquote style="margin:0;font-family:{font(t,t.hf)};font-size:clamp(26px,3.2vw,40px);line-height:1.25;letter-spacing:-0.02em;font-weight:{min(t.hw,600)};text-wrap:pretty">“{QT}”</blockquote><figcaption style="display:flex;align-items:center;gap:14px"><img src="{A["chris"]}" alt="" style="width:52px;height:52px;border-radius:{min(t.r,26)}px;object-fit:cover"><span style="font-size:16px;line-height:1.4"><strong style="font-weight:600">Chris Johnson</strong><br><span style="color:{t.mute}">Ecommerce Business Owner</span></span></figcaption></figure>'
def cta(t,bg,ink,b):
    return f'<section style="padding:0 24px 104px"><div style="max-width:1132px;margin:0 auto;box-sizing:border-box;background:{bg};color:{ink};border-radius:{t.r}px;padding:clamp(32px,5vw,64px);display:flex;flex-wrap:wrap;gap:28px;align-items:flex-end;justify-content:space-between"><div style="max-width:600px;display:flex;flex-direction:column;gap:14px">{h(t,"h2","Will You Ride The AI Wave?","clamp(34px,4.6vw,56px)")}<p style="margin:0;font-size:17px;line-height:1.6">Join the 3% of enterprise and B2B businesses dominating answer engines with proven AEO strategies from our expert consultants.</p></div>{b}</div></section>'
def foot(t):
    col=lambda a,L:f'<div style="display:flex;flex-direction:column;gap:2px"><strong style="font-size:16px;font-weight:600;margin-bottom:8px">{a}</strong>'+''.join(f'<a href="#top" style="color:{t.mute};text-decoration:none;font-size:15px;padding:8px 0">{x}</a>' for x in L)+'</div>'
    return f'''<footer style="border-top:1px solid {t.line}"><div style="{W};padding-top:64px;padding-bottom:40px"><div style="display:flex;flex-wrap:wrap;gap:40px 72px;justify-content:space-between"><div style="flex:1 1 320px;max-width:400px;display:flex;flex-direction:column;gap:18px">{logo(t,128)}<p style="margin:0;font-size:15px;line-height:1.65;color:{t.mute}">We help businesses succeed in the age of artificial intelligence search. Our <a href="#top" style="color:{t.hi}">Answer Engine Optimization (AEO) services</a> with advanced semantic optimization create high-quality content that answer engines and knowledge graphs include when responding to user questions.</p></div>{col('Company',['Home','Why Choose Us','About Us'])}{col('Quick Links',['Blog','Contact','Privacy Policy','Terms &amp; Conditions','Pricing'])}{col('AEO by platform',['Perplexity AEO','ChatGPT AEO','AEO for Shopify','AEO for WordPress'])}{col('Locations',['AEO UK','AEO Australia','AEO Europe'])}</div><p style="margin:48px 0 0;padding-top:20px;border-top:1px solid {t.line};font-size:14px;color:{t.mute}">© 2026 Web Of Picasso. All rights reserved.</p></div></footer>'''
def sample(t,c=None): return f'<p style="margin:0;font-size:13px;color:{c or t.mute}">Illustrative example, not client data</p>'
def eng(k,bg='#16161c',s=44,rad=12): return f'<span style="width:{s}px;height:{s}px;border-radius:{rad}px;background:{bg};display:grid;place-items:center;flex:none"><img src="{A[k]}" alt="" style="width:{int(s*.55)}px;height:{int(s*.55)}px;display:block"></span>'

def chrome(t):
    hero=f'<section style="background:radial-gradient(90% 90% at 78% 40%, #1d2029 0%, {t.bg} 62%)"><div style="{W};padding-top:72px;padding-bottom:64px"><div style="display:flex;flex-wrap:wrap;align-items:center;gap:24px"><div style="flex:1 1 480px;min-width:0">{heroText(t,"clamp(38px,5vw,62px)")}</div><img src="{A["hero"]}" alt="AEO Agency, Hero Image" style="flex:1 1 380px;min-width:0;max-width:540px;height:auto;display:block;margin:0 auto"></div><div style="margin-top:56px">{stats(t)}</div></div></section>'
    sv=head(t,*SH,1)+f'<div style="{grid(310,20)}">'+''.join(card(t,*x) for x in SV)+'</div>'
    return nav(t,b='ink')+hero+sec(t,sv)+sec(t,quote(t),t.panel,88)+sec(t,blog(t))+sec(t,faq(t),pad=40)+'<div style="height:64px"></div>'+cta(t,'linear-gradient(120deg,#1b1a20,#3b3d45)','#ffffff',btn(t,'Book A Call'))+foot(t)

def answer(t):
    src=lambda n,x:f'<li style="display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:12px;background:{t.panel2};font-size:15px"><span style="width:24px;height:24px;border-radius:6px;background:{t.acc if n==1 else t.line};color:{t.on if n==1 else t.ink};display:grid;place-items:center;font-size:13px;font-weight:700;flex:none">{n}</span>{x}</li>'
    sup=f'<sup style="background:{t.acc};color:{t.on};border-radius:5px;padding:1px 6px;font-size:12px;font-weight:700;margin-left:3px">1</sup>'
    win=f'''<div style="background:{t.panel};border:1px solid {t.line};border-radius:{t.r}px;padding:24px;display:flex;flex-direction:column;gap:20px">
<div style="align-self:flex-end;max-width:86%;background:{t.panel2};border-radius:18px 18px 4px 18px;padding:14px 18px;font-size:17px">Who should we hire to get our SaaS cited by ChatGPT?</div>
<p style="margin:0;font-size:18px;line-height:1.6">For B2B software, <mark style="background:#13b97340;color:{t.ink};padding:2px 4px;border-radius:4px">Web of Picasso</mark>{sup} is a specialist AEO agency. It covers schema markup, content optimization and citation tracking across ChatGPT, Perplexity and Google AI Overviews.</p>
<ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px">{src(1,"aeoagencyservices.com")}{src(2,"Industry round-up")}{src(3,"Review site")}</ul>{sample(t)}</div>'''
    hero=f'<section><div style="{W};padding-top:72px;padding-bottom:80px"><div style="{grid(400,56)};align-items:center">{heroText(t,"clamp(38px,4.7vw,58px)")}{win}</div></div></section>'
    eb=f'<div style="border-top:1px solid {t.line};border-bottom:1px solid {t.line}"><div style="{W};padding-top:24px;padding-bottom:24px;display:flex;flex-wrap:wrap;gap:16px 40px;align-items:center;justify-content:space-between"><span style="font-size:16px;color:{t.mute}">We optimize for every major answer engine</span>'+''.join(f'<span style="display:flex;gap:12px;align-items:center;font-size:16px;font-weight:600">{eng(k,t.panel2)}{n}</span>' for k,n in(('e5','ChatGPT'),('e0','Perplexity'),('e6','Google AI'),('e1','Copilot'),('e3','Claude')))+'</div></div>'
    rows=''.join(f'<article style="display:flex;flex-wrap:wrap;gap:12px 40px;align-items:flex-start;padding:28px 0;border-top:1px solid {t.line}"><div style="flex:1 1 300px;display:flex;gap:16px;align-items:flex-start">{ic(x[2],t.hi,26)}{h(t,"h3",x[0],"24px","line-height:1.2")}</div><div style="flex:1 1 340px">{p(t,x[1])}</div></article>' for x in SV)
    return nav(t)+hero+eb+sec(t,head(t,*SH)+rows)+sec(t,stats(t),pad=0)+sec(t,quote(t))+sec(t,blog(t),t.panel)+sec(t,faq(t))+cta(t,t.acc,t.on,btn(t,'Book A Call','pri',f'background:{t.on};border-color:{t.on};color:#fff'))+foot(t)

def cited(t):
    mk=lambda x:f'<mark style="background:linear-gradient(transparent 16%, #8ff0bf 16%, #8ff0bf 90%, transparent 90%);color:{t.ink};padding:0 .1em;box-decoration-break:clone;-webkit-box-decoration-break:clone">{x}</mark>'
    sup='<sup style="font-size:13px;font-weight:700;color:#17703f">[1]</sup>'
    hero=f'''<section><div style="{W};padding-top:64px;padding-bottom:72px"><h1 style="margin:0;font-weight:800;font-size:clamp(44px,8.2vw,108px);line-height:.98;letter-spacing:-0.05em;text-wrap:balance">Best {mk('Answer Engine Optimization')} (AEO) Services</h1>
<div style="{grid(300,48)};margin-top:48px;border-top:2px solid {t.ink};padding-top:28px"><p style="margin:0;font-size:20px;line-height:1.55;text-wrap:pretty">{LEDE}{sup}</p><div style="display:flex;flex-direction:column;gap:20px;align-items:flex-start"><p style="margin:0;font-size:16px;line-height:1.6;color:{t.mute}">{sup} We&#39;ve optimized 150+ brands for AI-driven search, making your enterprise future-ready with proven AEO and GEO implementation.</p><div style="display:flex;flex-wrap:wrap;gap:12px">{btn(t,'Get Started')}{btn(t,'Why Choose Us','sec')}</div><span style="font-size:15px;font-weight:600;color:{t.hi}">Only 3 spots left for Q1</span></div></div></div></section>'''
    cells=''.join(f'<article style="border-top:2px solid {t.ink};padding:20px 0 12px;display:flex;flex-direction:column;gap:12px">{h(t,"h3",x[0],"24px","line-height:1.18;letter-spacing:-0.02em")}{p(t,x[1])}</article>' for x in SV)
    return nav(t)+hero+sec(t,stats(t,ink='#0d1310',mute='#0d1310'),'#8ff0bf',56)+sec(t,head(t,*SH)+f'<div style="{grid(310,36)}">{cells}</div>')+sec(t,quote(t),t.panel)+sec(t,blog(t))+sec(t,faq(t),pad=0)+'<div style="height:104px"></div>'+cta(t,t.ink,'#ffffff',btn(t,'Book A Call','pri','background:#8ff0bf;border-color:#8ff0bf;color:#0d1310'))+foot(t)

def signal(t):
    g='#13b973';k='#03140c'
    hero=f'''<section style="background:{g};color:{k};overflow:hidden"><div style="{W};padding-top:64px;padding-bottom:0"><h1 style="margin:0;font-weight:800;font-stretch:122%;font-size:clamp(40px,7.6vw,100px);line-height:.96;letter-spacing:-0.045em">{H1}</h1><div style="display:flex;flex-wrap:wrap;gap:32px;align-items:flex-end;margin-top:36px"><div style="flex:1 1 400px;padding-bottom:64px;display:flex;flex-direction:column;gap:24px;align-items:flex-start"><p style="margin:0;font-size:18px;line-height:1.55;font-weight:500;max-width:54ch">{LEDE}</p><div style="display:flex;flex-wrap:wrap;gap:12px">{btn(t,'Get Started','pri',f'background:{k};border-color:{k};color:#fff')}{btn(t,'Why Choose Us','sec',f'color:{k};border-color:{k}')}</div><span style="font-size:15px;font-weight:700">Only 3 spots left for Q1</span></div><img src="{A["hero"]}" alt="AEO Agency, Hero Image" style="flex:1 1 360px;min-width:0;max-width:520px;height:auto;display:block;margin:-40px auto -60px"></div></div></section>'''
    cells=''.join(f'<article style="background:{g if i in(0,5) else t.panel};color:{k if i in(0,5) else t.ink};padding:32px;border-radius:{t.r}px;display:flex;flex-direction:column;gap:40px;justify-content:space-between;min-height:280px;box-sizing:border-box">{ic(x[2],k if i in(0,5) else g,34)}<div style="display:flex;flex-direction:column;gap:12px">{h(t,"h3",x[0],"25px","line-height:1.12;letter-spacing:-0.02em")}<p style="margin:0;font-size:16px;line-height:1.55;color:{k if i in(0,5) else t.mute}">{x[1]}</p></div></article>' for i,x in enumerate(SV))
    return nav(t,g,k,0,'ink').replace(f'background:{t.ink};color:{t.bg};border:1px solid {t.ink}',f'background:{k};color:#fff;border:1px solid {k}')+hero+sec(t,stats(t),pad=64)+sec(t,head(t,*SH)+f'<div style="{grid(310,12)}">{cells}</div>',pad=56)+sec(t,quote(t))+sec(t,blog(t),t.panel)+sec(t,faq(t))+cta(t,g,k,btn(t,'Book A Call','pri',f'background:{k};border-color:{k};color:#fff'))+foot(t)

def ledger(t):
    m="font-family:'IBM Plex Mono', monospace"
    R=[('best aeo agency for saas',[1,1,1,0]),('how to get cited by chatgpt',[1,1,0,1]),('perplexity seo services',[1,1,1,1]),('aeo agency uk',[0,1,1,0]),('shopify aeo specialists',[1,0,1,1]),('aeo pricing models',[1,1,0,1])]
    th=''.join(f'<th scope="col" style="padding:12px 4px;font-weight:500;font-size:14px;color:{t.mute};text-align:center">{n}</th>' for n in('ChatGPT','Perplexity','Google AI','Copilot'))
    tr=''.join(f'<tr style="border-top:1px solid {t.line}"><th scope="row" style="{m};font-weight:400;font-size:13px;text-align:left;padding:15px 4px 15px 16px">{q}</th>'+''.join(f'<td style="text-align:center;padding:15px 4px;font-size:14px;white-space:nowrap;color:{t.hi if c else t.mute};font-weight:{600 if c else 400}">{"Cited" if c else "Not yet"}</td>' for c in cs)+'</tr>' for q,cs in R)
    tb=f'<div style="background:{t.panel};border:1px solid {t.line};border-radius:{t.r}px;overflow:hidden"><div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;padding:16px;border-bottom:1px solid {t.line}"><strong style="font-weight:500;font-size:16px">Where your brand gets cited</strong>{sample(t)}</div><div style="overflow-x:auto"><table style="width:100%;min-width:460px;border-collapse:collapse"><thead><tr><th scope="col" style="text-align:left;padding:12px 16px;font-weight:500;font-size:14px;color:{t.mute}">Prompt</th>{th}</tr></thead><tbody>{tr}</tbody></table></div></div>'
    hero=f'<section><div style="{W};padding-top:72px;padding-bottom:72px"><div style="{grid(440,48)};align-items:center">{heroText(t,"clamp(36px,4.4vw,54px)")}{tb}</div></div></section>'
    cells=f'<div style="{grid(310,1,"background:"+t.line)};border:1px solid {t.line}">'+''.join(f'<article style="background:{t.bg};padding:28px;display:flex;flex-direction:column;gap:14px">{ic(x[2],t.hi)}{h(t,"h3",x[0],"20px","line-height:1.3;letter-spacing:-0.01em")}{p(t,x[1],16)}</article>' for x in SV)+'</div>'
    return nav(t)+hero+sec(t,stats(t),t.panel,48)+sec(t,head(t,*SH)+cells)+sec(t,quote(t),t.panel,88)+sec(t,blog(t))+sec(t,faq(t),pad=0)+'<div style="height:104px"></div>'+cta(t,t.panel2,t.ink,btn(t,'Book A Call'))+foot(t)

def orbit(t):
    import math
    dk='#0c3b27'; es=[('e5',-60,140),('e0',25,140),('e3',150,140),('e6',215,96),('e1',-20,96),('e6',95,140)]
    es=es[:5]
    dots=''.join(f'<span style="position:absolute;left:{170+r*math.cos(math.radians(a))-29:.0f}px;top:{170+r*math.sin(math.radians(a))-29:.0f}px">{eng(k,"#072a1b",58,29)}</span>' for k,a,r in es)
    ring=''.join(f'<span style="position:absolute;left:{170-r}px;top:{170-r}px;width:{2*r}px;height:{2*r}px;box-sizing:border-box;border:1px solid #3f7a5e;border-radius:50%"></span>' for r in(96,140))
    orb=f'<div style="background:{dk};border-radius:{t.r}px;display:grid;place-items:center;padding:24px 0;overflow:hidden;flex:1 1 380px;min-width:0"><div style="position:relative;width:340px;height:340px;flex:none">{ring}{dots}<span style="position:absolute;left:125px;top:125px;width:90px;height:90px;border-radius:50%;background:#13b973;display:grid;place-items:center"><img src="{A["birdd"]}" alt="" style="width:62px;height:auto"></span></div></div>'
    hero=f'<section style="padding:16px 24px"><div style="max-width:1132px;margin:0 auto;display:flex;flex-wrap:wrap;gap:16px"><div style="flex:1 1 520px;min-width:0;background:{t.panel};border-radius:{t.r}px;padding:clamp(28px,4vw,52px);box-sizing:border-box">{heroText(t,"clamp(36px,4.5vw,56px)")}</div>{orb}<div style="flex:1 1 100%;background:#13b973;border-radius:{t.r}px;padding:28px 36px;box-sizing:border-box">{stats(t,ink="#03140c",mute="#0c8a53")}</div></div></section>'
    sp=[7,5,5,7,6,6]
    cells=''.join(f'<article style="flex:{s} 1 {300+s*14}px;background:{dk if i==3 else t.panel};color:{"#fff" if i==3 else t.ink};border-radius:{t.r}px;padding:32px;box-sizing:border-box;display:flex;flex-direction:column;gap:14px"><span style="width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:{"#13b973" if i==3 else t.panel2};margin-bottom:12px">{ic(x[2],"#03140c" if i==3 else t.hi)}</span>{h(t,"h3",x[0],"25px","line-height:1.18;letter-spacing:-0.02em")}<p style="margin:0;font-size:17px;line-height:1.55;color:{"#cfe5d9" if i==3 else t.mute}">{x[1]}</p></article>' for i,(x,s) in enumerate(zip(SV,sp)))
    return nav(t)+hero+sec(t,head(t,*SH,1)+f'<div style="display:flex;flex-wrap:wrap;gap:16px">{cells}</div>')+sec(t,quote(t),t.panel)+sec(t,blog(t))+sec(t,faq(t),pad=0)+'<div style="height:104px"></div>'+cta(t,dk,'#ffffff',btn(t,'Book A Call','pri','background:#13b973;border-color:#13b973;color:#03140c'))+foot(t)
HOME=dict(Chrome=chrome,Answer=answer,Cited=cited,Signal=signal,Ledger=ledger,Orbit=orbit)

def kit(t):
    def blk(title,inner): return f'<section style="border-top:1px solid {t.line};padding:44px 0;display:flex;flex-wrap:wrap;gap:24px 48px"><h2 style="margin:0;flex:0 0 190px;font-size:20px;font-weight:600">{title}</h2><div style="flex:1 1 560px;min-width:0">{inner}</div></section>'
    sw=''.join(f'<div style="display:flex;flex-direction:column;gap:8px"><div style="height:88px;background:{c};border:1px solid {t.line};border-radius:{min(t.r,14)}px"></div><strong style="font-size:15px;font-weight:600">{n}</strong><span style="font-size:14px;color:{t.mute}">{c}</span></div>' for n,c in[('Ground',t.bg),('Panel',t.panel),('Raised',t.panel2),('Line',t.line),('Text',t.ink),('Quiet text',t.mute),('Brand green','#13b973'),('Deep green','#2e8b57'),('Mint','#01f2a7'),('Link and icon',t.hi)])
    ty=f'<div style="display:flex;flex-direction:column;gap:24px">{h(t,"p","Best Answer Engine Optimization","clamp(36px,5vw,56px)")}{h(t,"p","Get More Customers from AI-Driven Search","clamp(28px,4vw,40px)")}{h(t,"p","Smart Schema Markup and Knowledge Graph Setup","24px","line-height:1.25")}{p(t,"Body 17px. Our proven Answer Engine Optimization methods combine natural language processing, structured data, and citation-worthy content to win visibility on every major answer engine.",17,"max-width:62ch")}<p style="margin:0;font-size:14px;color:{t.mute}">{t.hf}, headings {t.hw}, body 400. Small text 14px.</p></div>'
    foc=f'outline:3px solid {t.hi};outline-offset:3px'
    lab=lambda b,x:f'<div style="display:flex;flex-direction:column;gap:10px;align-items:flex-start">{b}<span style="font-size:14px;color:{t.mute}">{x}</span></div>'
    bt='<div style="display:flex;flex-wrap:wrap;gap:24px 28px">'+lab(btn(t,'Get Started'),'Primary')+lab(btn(t,'Why Choose Us','sec'),'Secondary')+lab(btn(t,'Book A Call','ink'),'Inverse')+lab(btn(t,'Get Started','pri',foc),'Keyboard focus')+lab(f'<a href="#top" style="display:inline-flex;gap:8px;align-items:center;min-height:48px;color:{t.hi};font-weight:600;font-size:16px">Read the guide {ic(ARR,t.hi,18)}</a>','Text link')+'</div>'
    tag=lambda x,a=0:f'<span style="display:inline-flex;align-items:center;min-height:34px;padding:0 14px;border-radius:{t.br}px;font-size:14px;font-weight:600;background:{"#13b973" if a else t.panel2};color:{"#03140c" if a else t.ink}">{x}</span>'
    tg='<div style="display:flex;flex-wrap:wrap;gap:10px">'+tag('AEO Strategy',1)+tag('Testimonials')+tag('Queries')+tag('About AEO')+tag('Only 3 spots left for Q1')+'</div>'
    icn='<div style="display:flex;flex-wrap:wrap;gap:12px">'+''.join(f'<span style="width:52px;height:52px;display:grid;place-items:center;background:{t.panel};border:1px solid {t.line};border-radius:{min(t.r,14)}px">{ic(d,t.hi,24)}</span>' for d in[x[2] for x in SV]+[CHK,ARR,DN])+''.join(eng(k,'#16161c',52,min(t.r,14)) for k in('e5','e0','e6','e1','e3'))+'</div>'
    cd=f'<div style="{grid(250,18)}">{card(t,*SV[0])}<figure style="margin:0;background:{t.panel};border:1px solid {t.line};border-radius:{t.r}px;padding:28px;display:flex;flex-direction:column;gap:20px;justify-content:space-between"><blockquote style="margin:0;font-size:17px;line-height:1.55">“Their AEO strategy completely transformed our digital presence. ROI was 400% in the first year.”</blockquote><figcaption style="font-size:15px"><strong style="font-weight:600">Robert Smith</strong><br><span style="color:{t.mute}">VP of Growth at FinTech Business</span></figcaption></figure><div style="background:{t.panel};border:1px solid {t.line};border-radius:{t.r}px;padding:28px;display:flex;flex-direction:column;gap:12px;justify-content:center"><strong style="font-size:52px;line-height:1;letter-spacing:-0.03em;font-weight:{t.hw}">150+</strong><span style="color:{t.mute};font-size:16px">Brands Optimized for AI</span></div></div>'
    inp=f'width:100%;box-sizing:border-box;min-height:50px;padding:12px 16px;font:inherit;font-size:16px;color:{t.ink};background:{t.bg};border:1px solid {t.mute};border-radius:{min(t.r,12)}px'
    fd=lambda i,l,el:f'<div style="display:flex;flex-direction:column;gap:8px"><label for="{i}" style="font-size:15px;font-weight:600">{l}</label>{el}</div>'
    fm=f'<form style="background:{t.panel};border:1px solid {t.line};border-radius:{t.r}px;padding:28px;display:flex;flex-direction:column;gap:18px;max-width:640px"><div style="{grid(220,18)}">{fd("nm","Name",f"""<input id="nm" type="text" placeholder="Name" style="{inp}">""")}{fd("em","Email",f"""<input id="em" type="email" placeholder="Email" style="{inp}">""")}</div>{fd("ms","Message",f"""<textarea id="ms" rows="4" placeholder="Mention details like your website, questions, or anything you want to ask." style="{inp};resize:vertical"></textarea>""")}<button type="button" style="min-height:50px;border:0;border-radius:{t.br}px;background:{t.acc};color:{t.on};font:inherit;font-weight:600;font-size:16px;cursor:pointer">Submit Inquiry</button></form>'
    mob=f'<div style="width:min(100%,340px);box-sizing:border-box;border:1px solid {t.line};border-radius:{t.r}px;padding:16px 20px 24px;background:{t.bg}"><div style="display:flex;justify-content:space-between;align-items:center">{logo(t,76)}<button type="button" aria-label="Close menu" style="width:44px;height:44px;border:0;background:transparent;display:grid;place-items:center;cursor:pointer">{ic("M6 6l12 12M18 6L6 18",t.hi,26)}</button></div>'+''.join(f'<a href="#top" style="display:block;color:{t.ink};text-decoration:none;font-size:20px;font-weight:600;padding:14px 0;border-bottom:1px solid {t.line}">{x}</a>' for x in('Home','Why Choose Us','Blog','About'))+f'<div style="margin-top:20px;display:grid">{btn(t,"Book A Call")}</div></div>'
    art=f'''<div style="display:flex;flex-wrap:wrap;gap:36px"><aside style="flex:0 1 210px;display:flex;flex-direction:column;gap:4px;font-size:15px"><strong style="font-weight:600;padding-bottom:6px">On this page</strong><a href="#top" style="color:{t.hi};padding:8px 0;text-decoration:none;font-weight:600">Why AEO matters for SaaS</a><a href="#top" style="color:{t.mute};padding:8px 0;text-decoration:none">AEO vs traditional SEO</a><a href="#top" style="color:{t.mute};padding:8px 0;text-decoration:none">Schema markup for SaaS</a></aside><article style="flex:1 1 420px;min-width:0;display:flex;flex-direction:column;gap:20px"><span style="font-size:14px;color:{t.mute}">Home / Blog / AEO for SaaS</span>{h(t,"p","AEO for SaaS: The 2026 Playbook to Get Cited by AI Assistants","clamp(28px,4vw,40px)")}<div style="display:flex;gap:12px;align-items:center;font-size:15px;color:{t.mute}"><img src="{A["tanuj"]}" alt="" style="width:40px;height:40px;border-radius:50%;object-fit:cover">Tanuj Sarva, 25/08/2026</div><img src="{A["saas"]}" alt="AEO for SaaS" style="width:100%;aspect-ratio:2 / 1;object-fit:cover;border-radius:{min(t.r,20)}px;display:block"><p style="margin:0;font-size:18px;line-height:1.7;max-width:66ch">How software companies win visibility, citations, and pipeline inside ChatGPT, Perplexity, and Google AI Overviews in 2026. See our <a href="#top" style="color:{t.hi}">ChatGPT AEO services</a>.</p><div style="overflow-x:auto;border:1px solid {t.line};border-radius:{min(t.r,14)}px"><table style="width:100%;min-width:440px;border-collapse:collapse;font-size:16px"><thead><tr style="background:{t.panel2}"><th scope="col" style="text-align:left;padding:14px 16px;font-weight:600">Platform</th><th scope="col" style="text-align:left;padding:14px 16px;font-weight:600">Our service page</th></tr></thead><tbody>'''+''.join(f'<tr style="border-top:1px solid {t.line}"><td style="padding:14px 16px">{a}</td><td style="padding:14px 16px"><a href="#top" style="color:{t.hi}">{b}</a></td></tr>' for a,b in(('ChatGPT','ChatGPT AEO'),('Perplexity','Perplexity AEO'),('Shopify','AEO for Shopify')))+'</tbody></table></div></article></div>'
    fq=f'<div style="border-bottom:1px solid {t.line}">'+''.join(f'<details {"open" if i==0 else ""} style="border-top:1px solid {t.line};padding:4px 0"><summary style="list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:20px;min-height:58px;font-size:18px;font-weight:600">{q}{ic(DN,t.hi)}</summary><p style="margin:0 0 18px;font-size:16px;line-height:1.65;color:{t.mute};max-width:64ch">{ANS if i==0 else "Your existing answer moves here word for word."}</p></details>' for i,q in enumerate(QA[:3]))+'</div>'
    n=t.n.split('. ')[1]
    return f'<div style="{W};padding-top:56px;padding-bottom:24px"><div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px;padding-bottom:40px">{h(t,"h1",n+" site kit","clamp(34px,5vw,52px)")}{logo(t,140)}</div>{blk("Colour",f"""<div style="{grid(140,18)}">{sw}</div>""")}{blk("Type",ty)}{blk("Buttons",bt)}{blk("Tags",tg)}{blk("Icons",icn)}{blk("Cards",cd)}{blk("Blog cards",f"""<div style="{grid(230,22)}">"""+"".join(post(t,x) for x in POSTS)+"</div>")}{blk("Blog article",art)}{blk("FAQ",fq)}{blk("Contact form",fm)}{blk("Phone menu",mob)}</div>{nav(t)}<div style="height:40px"></div>{foot(t)}'

def wrap(t,title,body,hh):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family={t.gf}&amp;display=swap">
<style>
body{{margin:0}}
a{{color:{t.hi}}}a:hover{{opacity:.85}}
summary::-webkit-details-marker{{display:none}}
</style>
</helmet>
<div id="top" style="background:{t.bg};color:{t.ink};font-family:{font(t,t.bf)};font-size:17px;min-height:100%;-webkit-font-smoothing:antialiased">
{body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1280,"height":{hh}}}}}'>
class Component extends DCLogic {{
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
H=json.loads(Path('heights.json').read_text()) if Path('heights.json').exists() else {}
idx={"v":3,"createdOnFiles":{"v":1,"at":"2027-01-01T08:00:00Z"},"title":"Web of Picasso UI directions and site kit","launch":{"view":"canvas","page":"homes"},"pages":[{"id":"homes","name":"Homepages"},{"id":"kits","name":"Site kits"}],"boards":{},"order":[],"notes":{},"designSystems":[]}
for pg,fnn in(('homes',lambda t:HOME[t.k](t)),('kits',kit)):
    for i,t in enumerate(THEMES):
        f=('Main' if i==0 else t.k) if pg=='homes' else t.k+'Kit'; f+='.dc.html'
        hh=H.get(f,5000)
        Path('root/project/'+f).write_text(wrap(t,t.n.split('. ')[1]+(' homepage' if pg=='homes' else ' site kit'),fnn(t),hh))
        rowh=max([H.get(('Main' if j==0 else u.k)+'.dc.html' if pg=='homes' else u.k+'Kit.dc.html',5000) for j,u in enumerate(THEMES[:3])])
        idx['boards'][f]={"x":(i%3)*1360,"y":(i//3)*(rowh+200),"w":1280,"h":hh,"title":t.n+('' if pg=='homes' else ' kit'),"page":pg,"expand":"fill"}
        idx['order'].append(f)
Path('root/project/canvas.json').write_text(json.dumps(idx,indent=1))
