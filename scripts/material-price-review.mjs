import fs from 'node:fs';
const rows=JSON.parse(fs.readFileSync('src/data/material-prices.json','utf8'));
const results=[];
for(const url of new Set(rows.map(r=>r.planningSource))){
 let status=null,error=null;
 try {if(new URL(url).protocol!=='https:')throw Error('Non-HTTPS source');const response=await fetch(url,{signal:AbortSignal.timeout(20000)});status=response.status;await response.body?.cancel();}catch(e){error=String(e);}
 for(const r of rows.filter(r=>r.planningSource===url)){
 const observed=r.observedAt||null;
 const age=observed?Math.floor((Date.now()-Date.parse(observed))/86400000):null;
 results.push({id:r.id,unit:r.unit,price:r.planningPrice,source:url,httpStatus:status,error,observedAt:observed,ageDays:age,reviewRequired:true,reason:status===200?'Price and unit require verification': 'Source unavailable or restricted'});
 }
}
const report={checkedAt:new Date().toISOString(),count:results.length,results};
fs.writeFileSync('material-price-review.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
if(results.length!==50)process.exitCode=1;
