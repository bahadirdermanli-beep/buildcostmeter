import fs from 'node:fs/promises';
import path from 'node:path';
const origin='https://buildcostmeter.com';
const key=process.env.INDEXNOW_KEY;
if(!/^[a-f0-9]{32}$/.test(key||''))throw Error('Invalid IndexNow key');
const xml=await fs.readFile('dist/sitemap.xml','utf8');
const urls=[...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]))];
if(!urls.length)throw Error('Empty sitemap');
const changed=[];
for(const url of urls){
 const u=new URL(url);
 if(u.origin!==origin||u.search||u.hash||!u.pathname.endsWith('/'))throw Error('Unexpected sitemap URL '+url);
 const file=path.join(u.pathname.slice(1),'index.html');
 const current=await fs.readFile(path.join('dist',file));
 let previous;
 if(process.env.BASELINE)try{previous=await fs.readFile(path.join('/tmp/bcm-previous/dist',file));}catch(e){if(e.code!=='ENOENT')throw e;}
 if(!previous||!current.equals(previous))changed.push(url);
}
if(!changed.length){console.log('No changed HTML pages');process.exit(0);}
const keyLocation=origin+'/'+key+'.txt';
let verified=false;
for(let i=0;i<12;i++){
 try{const res=await fetch(keyLocation,{redirect:'error',signal:AbortSignal.timeout(15000)});if(res.ok&&(await res.text()).trim()===key){verified=true;break;}}catch{}
 await new Promise(resolve=>setTimeout(resolve,15000));
}
if(!verified)throw Error('Published IndexNow key not verified');
for(const url of changed){
 const res=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(20000)});
 if(!res.ok)throw Error('Published page unavailable: '+url);
 await res.body?.cancel();
}
for(let i=0;i<changed.length;i+=1000){
 const urlList=changed.slice(i,i+1000);
 const res=await fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify({host:'buildcostmeter.com',key,keyLocation,urlList}),signal:AbortSignal.timeout(30000)});
 if(![200,202].includes(res.status))throw Error('IndexNow HTTP '+res.status+' '+(await res.text()).slice(0,500));
 console.log('IndexNow HTTP '+res.status+'; submitted '+urlList.length+' URLs');
}
