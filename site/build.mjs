// node build.mjs            -> dist/     the live site (clean URLs, as they are today)
// node build.mjs --preview  -> preview/  same pages with relative links, for reviewing offline
import fs from 'node:fs';import {createHash} from 'node:crypto';import path from 'node:path';
import {PAGES,page,INDEX,MENU,SPRITE} from './src/templates.mjs';
import {freshness} from './tools/freshness.mjs';
import {POSTS} from './content/posts.mjs';
import {SERVICES_ALL,LABEL} from './content/services/index.mjs';
import {AUTHOR} from './content/author.mjs';
import {pageMd,toMd,mdPath,llms,FACTS,SKILL,CATALOG,ROBOTS} from './src/agents.mjs';
const root=new URL('.',import.meta.url).pathname,pv=process.argv.includes('--preview'),out=root+(pv?'preview/':'dist/');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const rd=f=>fs.readFileSync(root+f,'utf8'),rd_=f=>fs.readFileSync(f,'utf8');
const posts=Object.fromEntries(fs.readdirSync(root+'content/posts').map(f=>[f.replace('.html',''),rd('content/posts/'+f)]));
// dates move only when the words do: see tools/freshness.mjs
const fresh=freshness(root+'content/updates.json',{stamp:process.argv.includes('--stamp')});
const updated=Object.fromEntries(POSTS.filter(p=>posts[p[0]]).map(p=>[p[0],fresh.date('Blog-Page/'+p[0],`<p>${p[1]}</p><p>${p[2]}</p>`+posts[p[0]],p[3])]));
const pages=PAGES({legal:JSON.parse(rd('content/legal.json')),posts,updated});
for(const p of pages)p.updated=p.dates?p.dates[1]:fresh.date(p.path||'index',p.body);
fresh.save();
const have=new Set(pages.map(p=>p.path));const fn=p=>(p||'home').replace('&','and')+'.html';
for(const p of pages){let h=page({...p,preview:pv});
 if(pv){const up='../'.repeat(p.path.split('/').length-1);h=h.replace(/(href|src|action)="\/([^"]*)"/g,(m,a,u)=>{u=u.replace('&amp;','&');if(/^(img|f)\/|^favicon\.ico|^icons\.svg|^(app|post|pages|report|book)\.js/.test(u))return`${a}="${up}${u}"`;if(u=='feed.xml')return`${a}="${up}llms.txt"`;if(/^(llms(-full)?\.txt|facts\.json|agent-skill\.md)$/.test(u))return`${a}="${up}${u}"`;if(/\.md$/.test(u)){const k=u.replace(/\.md$/,'').replace(/^index$/,'');return`${a}="${up}${'llms.txt'}"`}if(u.startsWith('.well-known'))return`${a}="${up}llms.txt"`;const[q0,hs]=u.split('#'),[q,qs]=q0.split('?');return`${a}="${up}${have.has(q)?fn(q):'not-in-sample.html'}${qs?'?'+qs:''}${hs?'#'+hs:''}"`}).replace(/ srcset="[^"]+" sizes="[^"]+"/g,'').replace('url(/f/',`url(${up}f/`).replace(/<script type="speculationrules">.*?<\/script>/,'')}
 const f=out+(pv?fn(p.path):(p.path||'index')+'.html');fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,h)}
// plain-text twins and guides for AI agents
const mds=pages.map(p=>[p,pageMd(p)]);for(const[p,m]of pv?[]:mds){const f=out+(pv?fn(p.path).replace('.html','.md'):mdPath(p.path));fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,m)}
// what hosts serve, with a real 404 status, for any address that doesn't exist
if(!pv)fs.writeFileSync(out+'404.html',fs.readFileSync(out+'404-page.html','utf8').replace(/<link rel="(canonical|alternate" type="text\/markdown)"[^>]*>\n?/g,''));
fs.writeFileSync(out+'llms.txt',llms(pages));fs.writeFileSync(out+'llms-full.txt','# Web of Picasso: the whole site in one file\n\n'+mds.filter(([p])=>!/^(404|Privacy|Terms)/.test(p.path)).map(([,m])=>m).join('\n\n'));
fs.writeFileSync(out+'facts.json',JSON.stringify(FACTS,null,1));fs.writeFileSync(out+'agent-skill.md',SKILL);
fs.cpSync(root+'public',out,{recursive:true});for(const f of['app.js','post.js','pages.js','report.js','book.js','search.js','track.js'])fs.copyFileSync(root+'src/'+f,out+f);
fs.writeFileSync(out+'menu.json',JSON.stringify(MENU()));fs.writeFileSync(out+'icons.svg',SPRITE());fs.writeFileSync(out+'search.json',JSON.stringify(INDEX().map(([u,...r])=>[pv?(have.has(u)?fn(u):'not-in-sample.html'):'/'+u,...r])));
if(pv){/* short image names keep the review copy easy to handle */let k=0;const ren=new Map(fs.readdirSync(out+'img').filter(f=>/^c-/.test(f)).map(f=>[f,`p${++k}.webp`]));for(const f of fs.readdirSync(out,{recursive:true}).filter(f=>f.endsWith('.html')&&f!='index.html')){let h=fs.readFileSync(out+f,'utf8');h=h.replace(/img\/(c-[\w-]+\.webp)"/g,(m,a)=>`img/${ren.get(a)||a}"`);fs.writeFileSync(out+f,h)}for(const[a,b]of ren)fs.renameSync(out+'img/'+a,out+'img/'+b);/* ship only the images the sample uses */const html=fs.readdirSync(out,{recursive:true}).filter(f=>f.endsWith('.html')).map(f=>fs.readFileSync(out+f,'utf8')).join('');for(const f of fs.readdirSync(out+'img'))if(!new RegExp('(src|href)="(\\.\\./)?img/'+f.replace(/\./g,'\\.')).test(html))fs.rmSync(out+'img/'+f);fs.writeFileSync(out+'index.html',rd('tools/shell.html').replace('<!--services-->',Object.entries(SERVICES_ALL).map(([g,L])=>`<optgroup label="${LABEL[g]}">${L.map(c=>`<option value="${fn(c.path)}">${c.name}</option>`).join('')}</optgroup>`).join('')).replace('<!--posts-->',pages.filter(p=>p.path.startsWith('Blog-Page/')).map(p=>`<option value="${fn(p.path)}">${p.title.replace(' - Web Of Picasso','').replace(/&/g,'&amp;')}</option>`).join('')));fs.rmSync(out+'_headers',{force:true});const g=pages.map(p=>`<li><a href="${fn(p.path)}">${p.title.split('|')[0]}</a></li>`).join('');fs.writeFileSync(out+'not-in-sample.html',page({path:'x',title:'Not in this sample yet',desc:'',preview:1,body:`<section class="s nt"><div class="w"><div class="in"><div class="hd2"><p class="tag">Preview</p><h1>This page isn't in the sample yet</h1><p>It uses the same design as the pages below. I'll build it once you approve the style.</p></div><ul class="ck">${g}</ul></div></div></section>`}).replace(/(href|src)="\/(img|f|app)/g,'$1="$2').replace('url(/f/','url(f/').replace(/href="\/([^"]*)"/g,(m,u)=>{u=u.replace('&amp;','&');return`href="${have.has(u)?fn(u):'not-in-sample.html'}"`}))}
else{fs.mkdirSync(out+'.well-known',{recursive:true});fs.writeFileSync(out+'.well-known/ai-catalog.json',JSON.stringify(CATALOG,null,1));
 fs.writeFileSync(out+'_headers',rd('public/_headers')+pages.map(p=>`/${mdPath(p.path)}\n  Content-Type: text/markdown; charset=utf-8\n  Vary: Accept\n  Link: <https://aeoagencyservices.com/${p.path}>; rel="canonical"\n`).join(''));const S='https://aeoagencyservices.com';
 fs.writeFileSync(out+'robots.txt',ROBOTS);
 fs.writeFileSync(out+'sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(p=>p.robots!='noindex').map(p=>`<url><loc>${S}/${p.path.replace('&','&amp;')}</loc><lastmod>${p.updated}</lastmod></url>`).join('\n')}\n</urlset>\n`)}
if(!pv){const S='https://aeoagencyservices.com',X=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;'),A=pages.filter(p=>p.dates).sort((a,b)=>b.updated.localeCompare(a.updated)||b.dates[0].localeCompare(a.dates[0])),K='b7c41f0e9a5d4e6c8f2a1d3b5e7f9a0c';
 // feed for readers and crawlers that follow updates
 fs.writeFileSync(out+'feed.xml',`<?xml version="1.0" encoding="utf-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom"><title>Web of Picasso</title><subtitle>New and updated articles on Answer Engine Optimization</subtitle><id>${S}/</id><link href="${S}/Blog-Page"/><link rel="self" href="${S}/feed.xml"/><updated>${A[0].updated}T12:00:00Z</updated><author><name>${AUTHOR.name}</name><uri>${S}/${AUTHOR.path}</uri></author>\n${A.map(p=>`<entry><title>${X(p.title.replace(' - Web Of Picasso',''))}</title><id>${S}/${p.path}</id><link href="${S}/${p.path}"/><published>${p.dates[0]}T09:00:00Z</published><updated>${p.updated}T12:00:00Z</updated><summary>${X(p.desc)}</summary></entry>`).join('\n')}\n</feed>\n`);
 // list of pages and dates: read by functions/on-deploy.mjs, which announces changes to IndexNow
 fs.writeFileSync(out+'updates.json',JSON.stringify(pages.filter(p=>!/noindex/.test(p.robots||'')&&p.path!='404-page').map(p=>({url:`${S}/${p.path}`,updated:p.updated})),null,1));fs.writeFileSync(out+K+'.txt',K);
 fs.appendFileSync(out+'_headers',pages.map(p=>`/${p.path}\n  Last-Modified: ${new Date(p.updated+'T12:00:00Z').toUTCString()}\n  Link: </${mdPath(p.path)}>; rel="alternate"; type="text/markdown"\n`).join(''))}
/* one version for all scripts and the data they load: browsers keep them for a year, and fetch new ones the moment anything changes */
if(!pv){const H=createHash('sha256');for(const f of['app.js','post.js','pages.js','report.js','book.js','search.js','track.js','menu.json','search.json','icons.svg'])H.update(fs.readFileSync(out+f));const V='?v='+H.digest('hex').slice(0,10);
 for(const f of fs.readdirSync(out,{recursive:true}).filter(f=>f.endsWith('.html'))){const h=rd_(out+f),n=h.replace(/src="\/(app|post|pages|report|book|search)\.js"/g,`src="/$1.js${V}"`).replace(/\/icons\.svg#/g,`/icons.svg${V}#`);if(n!=h)fs.writeFileSync(out+f,n)}}
/* On Netlify, pages with capitals in their address move to /_p/ in lowercase; edge/keep-case.mjs serves them at the real address. Copies at a netlify.app address are kept out of Google by edge/hide-copies.mjs. */
if(!pv&&(process.env.NETLIFY||process.argv.includes('--netlify'))){const low=p=>'_p/'+p.toLowerCase().replace('&','and');
 for(const f of fs.readdirSync(out,{recursive:true}).filter(f=>/[A-Z]/.test(f)&&/\.(html|md)$/.test(f))){fs.mkdirSync(path.dirname(out+low(f)),{recursive:true});fs.renameSync(out+f,out+low(f))}
 fs.rmSync(out+'Blog-Page',{recursive:true,force:true});
 fs.writeFileSync(out+'_headers',rd_(out+'_headers').replace(/^\/(.*[A-Z].*)$/gm,(m,p)=>'/'+low(p)))}
if(process.env.NETLIFY&&process.env.CONTEXT=='production'&&process.env.URL=='https://aeoagencyservices.com'){
 fs.rmSync(root+'edge/hide-copies.mjs',{force:true});fs.appendFileSync(out+'_redirects',`\nhttps://${process.env.SITE_NAME}.netlify.app/* https://aeoagencyservices.com/:splat 301!\n`);console.log('live domain: the netlify.app address now redirects to it')}
/* classes that scripts put on <html> reach every element on the page, so they must never double as the class of something else (one once squeezed every button) */
{const css=fs.readdirSync(root+'src').filter(f=>f.endsWith('.css')).map(f=>rd('src/'+f)).join('\n'),js=fs.readdirSync(root+'src').filter(f=>/\.m?js$/.test(f)).map(f=>rd('src/'+f)).join('\n');
 for(const[,c]of js.matchAll(/documentElement\.classList\.(?:add|toggle)\('([\w-]+)'/g)){const bare=new RegExp(`(?<!html|html:not\\()\\.${c}(?![\\w-])`),mark=new RegExp(`class="([^"]* )?${c}[ "]`);
  if(bare.test(css)||pages.some(p=>mark.test(p.body)))throw new Error(`"${c}" is a class on <html>: write it as html.${c} in the styles, and give anything else another name.`)}}
console.log(pages.length,'pages ->',out);
