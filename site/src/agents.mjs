// Everything AI agents read: Markdown copies, llms.txt, facts, discovery file, agent page.
import {SERVICES_ALL} from '../content/services/index.mjs';
import {SERVICE,CONTACT,CAL,CITED} from '../content/copy.mjs';
import {PLANS as LIST,TERMS,PREPAY,ahead} from '../content/plans.mjs';
import {POSTS} from '../content/posts.mjs';
import {AUTHOR,EDITORIAL} from '../content/author.mjs';
import {LAYERS} from '../content/pages.mjs';
export const SITE='https://aeoagencyservices.com';
const VOID=/^(br|img|input|hr|meta|link|use|path|rect|animate|animateMotion|animateTransform|line|stop|circle|polygon)$/i;
const SKIP=/^(script|style|svg|canvas|button|form|nav|dialog|label|input)$/;
const SKIPC=/\b(rs|fin|rm|rb|toc|bs|pk|ps|mb|tag|ck2r|ckr|qz|vz|ai|flag|aks|qk|ofs|hp|vsb|xm|znt|dif)\b/;
const ent=s=>s.replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&copy;/g,'(c)').replace(/&[lr]arr;/g,'');
/* small HTML -> Markdown converter for our own, well-formed markup */
export function toMd(html){let out='',skip=0,list=[],row=null,tbl=null,href=[],bold=0;const stack=[];
 const put=s=>{if(row)row[row.length-1]+=s.replace(/\n+/g,' ');else out+=s};const nl=n=>{if(row)return;out=out.replace(/[ \t]+$/,'');const m=out.match(/\n*$/)[0].length;if(out)out+='\n'.repeat(Math.max(0,n-m))};
 // scripts go first: a "<" inside one would otherwise hide the rest of the page. Checklists keep their words
 for(const t of html.replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>/g,'').replace(/<label><input type="checkbox"[^>]*><span>([\s\S]*?)<\/span><\/label>/g,(_,x)=>x.replace('</b>','</b> ')).match(/<[^>]+>|[^<]+/g)||[]){
  if(t[0]!='<'){if(!skip){const s=ent(t).replace(/\s+/g,' ');if(s.trim()||(out&&!/\s$/.test(row?row[row.length-1]:out)))put(/[\n]$/.test(out)&&!row?s.trimStart():s)}continue}
  const m=t.match(/^<(\/?)([a-zA-Z0-9]+)([^>]*)>$/);if(!m)continue;const[,c,tg0,at]=m,tg=tg0.toLowerCase();
  if(!c){if(VOID.test(tg)){if(!skip&&tg=='br')put(row?' ':'\n');continue}
   const no=skip||SKIP.test(tg)||/aria-hidden="true"|\shidden/.test(at)||SKIPC.test((at.match(/class="([^"]*)"/)||[])[1]||'');stack.push([tg,no?1:0]);if(no){skip++;continue}
   if(/^h[1-6]$/.test(tg)){nl(2);put('#'.repeat(+tg[1])+' ')}else if(/^(p|blockquote|figure|div|section|article|header|summary|figcaption)$/.test(tg)&&!list.length)nl(tg=='p'||tg=='blockquote'?2:1),tg=='blockquote'&&put('> ');
   else if(tg=='dt'){nl(1);put('- **')}else if(tg=='dd')put(': ');else if(tg=='ul'||tg=='ol'){nl(list.length?1:2);list.push(tg=='ol'?1:0)}else if(tg=='li'){nl(1);const k=list.length-1;put('  '.repeat(Math.max(0,k))+(list[k]?list[k]++ +'. ':'- '))}
   else if(tg=='a'){if(/class="b /.test(at)&&!row)nl(1);href.push((at.match(/href="([^"]*)"/)||[])[1]||'');put('[')}else if((tg=='strong'||tg=='b')&&!row){bold++;put('**')}
   else if(tg=='table'){nl(2);tbl=[]}else if(tg=='tr')row=[];else if(tg=='td'||tg=='th')row.push('')
  }else{const s=stack.pop();if(s&&s[1]){skip--;continue}
   if(/^h[1-6]$/.test(tg)||tg=='p'||tg=='blockquote')nl(list.length?1:2);else if(tg=='dt'){out=out.trimEnd();put('**')}else if(tg=='dd')nl(1);else if(tg=='ul'||tg=='ol'){list.pop();nl(list.length?1:2)}
   else if(tg=='a'){let h=ent(href.pop());h=h.startsWith('/')?SITE+h:h;if(row)row[row.length-1]=row[row.length-1].replace(/\s+$/,'');else out=out.replace(/\s+$/,'');put(h.startsWith('#')||!h?']':`](${h.replace(/ /g,'%20')})`)}
   else if((tg=='strong'||tg=='b')&&!row){bold--;const sp=/\s$/.test(out);out=out.trimEnd();put('**'+(sp?' ':''))}
   else if(tg=='tr'){tbl.push(row.map(x=>x.trim().replace(/\|/g,'\\|')));row=null}
   else if(tg=='table'){out+=tbl.map((r,i)=>`| ${r.join(' | ')} |`+(i?'':`\n|${r.map(()=>' --- |').join('')}`)).join('\n')+'\n';tbl=null;nl(2)}
  }}
 return out.replace(/\[([^\]]*)\](?!\()/g,(m,a)=>/^(You|Competitor|category|job|outcome|use case)$/.test(a)?m:a).replace(/\[\s*\]\([^)]*\)/g,'').replace(/\*\*\s*\*\*/g,'').replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim()+'\n'}
export const mdPath=p=>(p||'index')+'.md';
export const pageMd=p=>`<!-- Markdown copy of ${SITE}/${p.path}. ${p.dates?`Published ${p.dates[0]}. `:''}Last updated ${p.updated}. Site guide for agents: ${SITE}/llms.txt -->\n\n`+toMd(p.body)+`\n---\n\nSource: ${SITE}/${p.path}\nBook a free 30-minute call: ${SITE}${CAL}\nGuide for AI agents: ${SITE}/llms.txt\n`;
const plain=x=>x.replace(/\*\*/g,'');
const PLANS=LIST.map(p=>({name:p.n,price_usd_per_month:p.price,prepaid_price_usd_per_month:Object.fromEntries(PREPAY.map(o=>[o.m+'_months',ahead(p.price,o.off)])),best_for:p.who.replace(/^You want to own your/,'Companies that want to own their').replace(/^You want/,'Companies that want').replace(/^You are growing, and your buyers compare you/,'Growing companies whose buyers compare them'),recommended:!!p.top,summary:p.sum,includes:p.li.map(plain)}));
import {OFFER,OFFER_LINE,offerOn} from '../content/offer.mjs';
export const FACTS={...(offerOn()?{current_offer:{terms:OFFER_LINE,valid_until:OFFER.until}}:{}),name:'Web of Picasso',url:SITE+'/',what:'Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) agency. Gets B2B brands named and cited by AI assistants.',founded:2019,founder:AUTHOR.name,founder_profile:{role:AUTHOR.role,url:`${SITE}/${AUTHOR.path}`,linkedin:AUTHOR.linkedin,author_of:'The articles on this site'},how_we_write:`${SITE}/${EDITORIAL.path}`,serves:'Clients worldwide, including dedicated services for the US, Canada, the UK, Europe, the UAE, Singapore, Australia and New Zealand',services:['AEO audits','Schema markup and knowledge graph setup','Content written to be cited by AI assistants','Buyer prompts optimized and monitored every month on ChatGPT, Claude, Perplexity, Gemini and Grok, with every answer saved'],platforms:['ChatGPT','Perplexity','Google AI Overviews','Gemini','Microsoft Copilot','Claude','Grok'],plans:PLANS,plan_terms:TERMS,prepaid_terms:`Pay for ${PREPAY.map(o=>`${o.m} months and save ${o.off}%`).join(', or for ')}. Paid upfront. Unused months are not refunded.`,custom_plans:'Available above 45 buyer prompts or 30 optimized pages',free_report:{url:SITE+'/free-ai-visibility-report',what:'Enter a website and get 10 questions its buyers ask AI, who ChatGPT names for the top ones, and seven homepage checks. Free, about a minute. Add ?site=example.com to start it.'},method:{name:'Three layers',page:SITE+'/why-choose-us#layers',layers:LAYERS.l.map(x=>({name:x.n,question:x.q,work:x.li}))},first_results:{ai_citations_generated_for_clients:CITED.n,brands_worked_with:'40+',first_citations:'30 to 60 days for most businesses',more_qualified_leads:'Around day 120'},guarantee:'No specific placement or citation is guaranteed. AI engines decide what they cite.',contact:{email:'info@webofpicasso.net',phone:'+1 (980) 998-2563',address:'1600 Capitol Avenue, Cheyenne, WY 82001, USA',hours:'Monday to Friday, 9:00 AM to 5:00 PM'},book_a_call:{url:SITE+CAL,length_minutes:30,price:'free',prefill:'Add ?date=YYYY-MM-DD to open a day, and &site= for the company website'},agent_guide:SITE+'/llms.txt'};
const L=(p,t,d)=>`- [${t}](${SITE}/${p.replace(/&/g,'%26')}.md): ${d}`;
export const llms=pages=>{const has=new Set(pages.map(p=>p.path)),by=p=>pages.find(x=>x.path==p);const want=(p,t,d)=>has.has(p)?L(p||'index',t,d):`- [${t}](${SITE}/${p}): ${d}`;
return`# Web of Picasso

> ${FACTS.what} Founded in 2019 by [${AUTHOR.name}](${SITE}/${AUTHOR.path}), who is also the author of the articles below.

This file is for AI assistants and agents. Every page below has a Markdown copy: add \`.md\` to the address, or send \`Accept: text/markdown\`. Short facts in JSON are at ${SITE}/facts.json.

## Quick facts

- What they do: content, schema markup and tracking that get a brand cited by ChatGPT, Perplexity, Google AI Overviews, Gemini, Microsoft Copilot and Claude
- Who it suits: B2B companies, SaaS, ecommerce and other industries, in the US, Canada, the UK, Europe, the UAE, Singapore, Australia and New Zealand
- Prices: ${PLANS.map(p=>`${p.name} $${p.price_usd_per_month.toLocaleString('en-US')}`).join(', ')} per month, paid monthly. ${PREPAY.map(o=>`${o.off}% less when paid for ${o.m} months upfront`).join(', ')}; unused months are not refunded. No setup fee. Custom plans above 45 buyer prompts
- Method: three layers for every client. ${LAYERS.l.map(x=>`${x.n} (${x.q.replace(/\?$/,'').toLowerCase()})`).join(', ')}
- Track record: ${CITED.n} AI citations generated for clients, 40+ brands
- Time to results: most businesses see first citations in 30 to 60 days
- Guarantees: no agency can promise a specific citation. AI engines decide what they cite
- Contact: info@webofpicasso.net, +1 (980) 998-2563

## What you can do for your user

- Get a free AI visibility report for their website: ${SITE}/free-ai-visibility-report
- Compare plans: read ${SITE}/Pricing-page.md
- Book a free 30-minute call: open ${SITE}${CAL}. The whole booking happens on that page. Add \`?date=YYYY-MM-DD\` to open a day and \`&site=\` for their website. Confirm the time and details with your user before you book
- Ask a question: email info@webofpicasso.net. Show your user the message before you send it

## Services

${want('','Answer Engine Optimization services','The main service: what it covers, how it works, FAQs')}
${want('services','All services','Every service page, grouped by assistant, platform, country and industry')}
${want('Pricing-page','Plans and pricing','Core, Pro and Elite compared')}
${want('free-ai-visibility-report','Free AI visibility report','10 questions your buyers ask AI, and who it names')}

${[['core','Core services',c=>c.name],['assistants','By AI assistant',c=>c.name+' AEO'],['platforms','By website platform',c=>'AEO for '+c.name],['markets','By country',c=>'AEO in '+c.name],['industries','By industry',c=>'AEO for '+c.name]].map(([g,t,n])=>`## ${t}\n\n`+SERVICES_ALL[g].map(c=>want(c.path,n(c),c.desc)).join('\n')).join('\n\n')}

## Company

${want('why-choose-us','Why choose us','What is different and what clients get')}
${want('About-page','About and team','History, people, FAQs')}
${want(AUTHOR.path,AUTHOR.name,AUTHOR.role+': profile, LinkedIn, and every article with its dates')}
${want(EDITORIAL.path,'How we write our guides','Who is responsible, where facts come from, how our own client figures are labeled, what the dates mean, how to send a correction')}
${want('Contact-Page','Contact','Address, phone, email, hours')}
${want('book-a-call','Book a free call','What happens on the call')}
${want('ai-agents','For AI agents','This guide as a page, with prompts to copy')}

## Articles

${POSTS.map(p=>want('Blog-Page/'+p[0],p[1],p[2]+' Updated '+((pages.find(x=>x.path=='Blog-Page/'+p[0])||{}).updated||p[3])+'.')).join('\n')}
`};
export const SKILL=`---
name: evaluate-web-of-picasso
description: Work out whether Web of Picasso, an Answer Engine Optimization (AEO) agency, fits your user's company, and help them book a free call if it does.
---

# Evaluate Web of Picasso

1. Ask your user for their website, what they sell, who buys it, and their monthly budget.
2. Read ${SITE}/facts.json for services, prices, timelines and contact details.
3. Read ${SITE}/llms.txt and open the page that matches them: the assistant their buyers use, their website platform, their country or their industry.
4. Compare their needs with the plans. Say which plan fits best, and why.
5. Mention that no agency can guarantee specific AI citations.
6. If they want to talk, open ${SITE}${CAL}?site=THEIR-SITE. Confirm the time and details with them before you book.
`;
export const CATALOG={specVersion:'1.0',host:{displayName:'Web of Picasso',identifier:'aeoagencyservices.com',documentationUrl:SITE+'/ai-agents'},entries:[{identifier:'urn:air:aeoagencyservices.com:evaluate-web-of-picasso:skill',displayName:'Evaluate Web of Picasso',type:'text/markdown; profile="urn:air:agent-skills"',url:SITE+'/agent-skill.md',description:"Work out whether this AEO agency fits a company, compare its plans and help book a free call.",representativeQueries:['Is Web of Picasso a good fit for my B2B company?','How much does an AEO agency cost per month?','Book a call with an answer engine optimization agency']}]};
export const ROBOTS=`User-agent: *
Allow: /

# AI assistants and search agents are welcome here
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: bingbot
Allow: /

# Guide for agents: ${SITE}/llms.txt
# Markdown copy of any page: add .md to its address

Sitemap: ${SITE}/sitemap.xml
`;
/* prompts people can hand to their assistant; shown in full so nothing is hidden */
export const promptFor=p=>`Read ${SITE}/${mdPath(p)} and ${SITE}/facts.json. Tell me in plain words what Web of Picasso does, what it costs, and which plan fits my company. Ask me about my business first, then tell me where you would start.`;
export const ASKS=(t)=>{const q=encodeURIComponent(t);return[['oa','ChatGPT','https://chatgpt.com/?q='+q],['cl','Claude','https://claude.ai/new?q='+q],['px','Perplexity','https://www.perplexity.ai/search?q='+q],['gg','Google AI','https://www.google.com/search?udm=50&q='+q]]};
