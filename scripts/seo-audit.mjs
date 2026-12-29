import fs from 'node:fs/promises';
import path from 'node:path';
const origin='https://buildcostmeter.com';
const sitemap=await fs.readFile('dist/sitemap.xml','utf8');
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const titles=new Map(),descriptions=new Map(),issues=[];
const attr=(tag,name)=>tag.match(new RegExp('(?:^|\\s)'+name+'=["\x27]([^"\x27]*)["\x27]','i'))?.[1];
for(const url of urls){
 const u=new URL(url);
 if(u.origin!==origin)throw Error('Unexpected sitemap origin');
 const html=await fs.readFile(path.join('dist',u.pathname.slice(1),'index.html'),'utf8');
 const title=html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim();
 const meta=[...html.matchAll(/<meta\b[^>]*>/gi)].map(m=>m[0]).find(t=>attr(t,'name')==='description');
 const description=meta&&attr(meta,'content');
 const canonical=[...html.matchAll(/<link\b[^>]*>/gi)].map(m=>m[0]).find(t=>attr(t,'rel')==='canonical');
 if(!title)issues.push({url,issue:'Missing title'});
 if(!description)issues.push({url,issue:'Missing description'});
 if(!canonical||attr(canonical,'href')!==url)issues.push({url,issue:'Canonical mismatch'});
 for(const [value,map,label] of [[title,titles,'title'],[description,descriptions,'description']]){
  if(!value)continue;
  const normalized=value.toLowerCase().replace(/\s+/g,' ').trim();
  if(map.has(normalized))issues.push({url,issue:'Duplicate '+label,other:map.get(normalized)});
  else map.set(normalized,url);
 }
 for(const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){
  try{JSON.parse(m[1]);}catch{issues.push({url,issue:'Invalid JSON-LD'});}
 }
}
// Report blog URLs omitted from the sitemap without blocking publication.
try {
 const {articles}=await import('../src/lib/blogArticles.mjs');
 const registered=articles.map(([slug])=>origin+'/blog/'+slug+'/');
 const index=await fs.readFile('dist/blog/index.html','utf8');
 const linked=[...index.matchAll(/<a\b[^>]*>/gi)].map(m=>attr(m[0],'href')).filter(Boolean).flatMap(href=>{
  const u=new URL(href,origin+'/blog/');
  return u.origin===origin&&/^\/blog\/[^/]+\/$/.test(u.pathname)?[origin+u.pathname]:[];
 });
 const expected=new Set([...registered,...linked]);
 const included=new Set(urls);
 for(const url of expected)if(!included.has(url))issues.push({url,issue:'Blog URL missing from sitemap'});
 for(const url of new Set(registered.filter((url,i)=>registered.indexOf(url)!==i)))issues.push({url,issue:'Duplicate blog registry URL'});
 for(const url of new Set(urls.filter((url,i)=>urls.indexOf(url)!==i)))issues.push({url,issue:'Duplicate sitemap URL'});
 console.log('Blog sitemap coverage: '+[...expected].filter(url=>included.has(url)).length+'/'+expected.size);
} catch(error) {
 issues.push({url:origin+'/blog/',issue:'Blog sitemap coverage check unavailable',detail: String(error.message)});
}
console.log(JSON.stringify({pages:urls.length,uniqueTitles:titles.size,uniqueDescriptions:descriptions.size,issues},null,2));
await fs.writeFile('seo-audit.json',JSON.stringify({pages:urls.length,issues},null,2));
if(issues.length)console.log('::warning::SEO audit identified '+issues.length+' items for review');
