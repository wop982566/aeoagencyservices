// node build.mjs            -> dist/     the live site (clean URLs, as they are today)
// node build.mjs --preview  -> preview/  same pages with relative links, for reviewing offline
import fs from 'node:fs';import path from 'node:path';
import {PAGES,page,INDEX} from './src/templates.mjs';
const root=new URL('.',import.meta.url).pathname,pv=process.argv.includes('--preview'),out=root+(pv?'preview/':'dist/');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const rd=f=>fs.readFileSync(root+f,'utf8');
const posts=Object.fromEntries(fs.readdirSync(root+'content/posts').map(f=>[f.replace('.html',''),rd('content/posts/'+f)]));
const pages=PAGES({legal:JSON.parse(rd('content/legal.json')),posts});
const have=new Set(pages.map(p=>p.path));const fn=p=>(p||'home').replace('&','and')+'.html';
for(const p of pages){let h=page({...p,preview:pv});
 if(pv){const up='../'.repeat(p.path.split('/').length-1);h=h.replace(/(href|src|action)="\/([^"]*)"/g,(m,a,u)=>{u=u.replace('&amp;','&');if(/^(img|f)\/|^(app|post)\.js/.test(u))return`${a}="${up}${u}"`;const[q,hs]=u.split('#');return`${a}="${up}${have.has(q)?fn(q):'not-in-sample.html'}${hs?'#'+hs:''}"`}).replace(/ srcset="[^"]+" sizes="[^"]+"/g,'').replace('url(/f/',`url(${up}f/`).replace(/<script type="speculationrules">.*?<\/script>/,'')}
 const f=out+(pv?fn(p.path):(p.path||'index')+'.html');fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,h)}
fs.cpSync(root+'public',out,{recursive:true});for(const f of['app.js','post.js'])fs.copyFileSync(root+'src/'+f,out+f);
fs.writeFileSync(out+'search.json',JSON.stringify(INDEX().map(([u,t,k])=>[pv?(have.has(u)?fn(u):'not-in-sample.html'):'/'+u,t,k])));
if(pv){/* short image names keep the review copy easy to handle */let k=0;const ren=new Map(fs.readdirSync(out+'img').filter(f=>/^c-/.test(f)).map(f=>[f,`p${++k}.webp`]));for(const f of fs.readdirSync(out,{recursive:true}).filter(f=>f.endsWith('.html')&&f!='index.html')){let h=fs.readFileSync(out+f,'utf8');h=h.replace(/img\/(c-[\w-]+\.webp)"/g,(m,a)=>`img/${ren.get(a)||a}"`);fs.writeFileSync(out+f,h)}for(const[a,b]of ren)fs.renameSync(out+'img/'+a,out+'img/'+b);/* ship only the images the sample uses */const html=fs.readdirSync(out,{recursive:true}).filter(f=>f.endsWith('.html')).map(f=>fs.readFileSync(out+f,'utf8')).join('');for(const f of fs.readdirSync(out+'img'))if(!new RegExp('(src|href)="(\\.\\./)?img/'+f.replace(/\./g,'\\.')).test(html))fs.rmSync(out+'img/'+f);fs.copyFileSync(root+'tools/shell.html',out+'index.html');fs.rmSync(out+'_headers',{force:true});const g=pages.map(p=>`<li><a href="${fn(p.path)}">${p.title.split('|')[0]}</a></li>`).join('');fs.writeFileSync(out+'not-in-sample.html',page({path:'x',title:'Not in this sample yet',desc:'',preview:1,body:`<section class="s nt"><div class="w"><div class="in"><div class="hd2"><p class="tag">Preview</p><h1>This page isn't in the sample yet</h1><p>It uses the same design as the pages below. I'll build it once you approve the style.</p></div><ul class="ck">${g}</ul></div></div></section>`}).replace(/(href|src)="\/(img|f|app)/g,'$1="$2').replace('url(/f/','url(f/').replace(/href="\/([^"]*)"/g,(m,u)=>{u=u.replace('&amp;','&');return`href="${have.has(u)?fn(u):'not-in-sample.html'}"`}))}
else{fs.copyFileSync(root+'public/_headers',out+'_headers');const S='https://aeoagencyservices.com';
 fs.writeFileSync(out+'robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${S}/sitemap.xml\n`);
 fs.writeFileSync(out+'sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(p=>p.robots!='noindex').map(p=>`<url><loc>${S}/${p.path.replace('&','&amp;')}</loc></url>`).join('\n')}\n</urlset>\n`)}
console.log(pages.length,'pages ->',out);
