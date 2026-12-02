import fs from 'node:fs';
import assert from 'node:assert/strict';
import {compare} from './material-price-proposals.mjs';
const path='src/data/material-prices.json';
const catalog=JSON.parse(fs.readFileSync(path,'utf8'));
const source=JSON.parse(fs.readFileSync('hammerio-source-snapshot.json','utf8'));
assert.equal(source.creator?.name,'HammerIO');
assert.equal(source.license,'https://creativecommons.org/licenses/by/4.0/');
assert.ok(/^\d{4}\.\d{2}$/.test(source.version));
assert.ok(Number.isFinite(Date.parse(source.dateModified)));
assert.ok(Array.isArray(source.data)&&source.records===source.data.length);
assert.equal(new Set(source.data.map(x=>x.slug)).size,source.data.length);
const aliases={'yd³':'cubic yard','bag (80 lb)':'80-lb bag','bag (50 lb)':'50-lb bag','bag (25 lb)':'25-lb bag','linear ft':'linear foot','US gal':'gallon','roofing square (100 sq ft)':'square (100 sq ft)'};
assert.ok(Date.parse(source.dateModified)<=Date.now(),'Future dataset date');
const allowed=new Set(['ready-mix','concrete-mix','block','paint','primer','tile','porcelain','thinset','laminate','vinyl','shingle','siding','gutter','paver','wire']);
const incoming=[],held=[];
for(const m of catalog.filter(x=>x.planningSlug)){
 const x=source.data.find(x=>x.slug===m.planningSlug);
 if(!allowed.has(m.id)||!x||x.unit!==(aliases[m.unit]||m.unit)||!Number.isFinite(x.unitPrice)||x.unitPrice<=0||!Number.isFinite(x.priceRange?.low)||!Number.isFinite(x.priceRange?.high)||x.priceRange.low<=0||x.priceRange.low>x.unitPrice||x.priceRange.high<x.unitPrice){held.push({id:m.id,reason:'Specification, unit or price requires manual review'});continue;}
 incoming.push({id:m.id,unit:m.unit,price:x.unitPrice,currency:'USD',source:m.planningSource,slug:x.slug,observedAt:source.dateModified,evidence:'HammerIO '+source.version+' / '+x.slug});
}
const checkedAt=new Date().toISOString();
const results=compare(catalog,incoming,checkedAt);
assert.equal(catalog.length,50);
assert.equal(new Set(catalog.map(x=>x.id)).size,50);
fs.writeFileSync('material-price-proposals.json',JSON.stringify({checkedAt,version:source.version,results,held},null,2)+'\n');
const historyPath='src/data/material-price-history.json';
const history=fs.existsSync(historyPath)?JSON.parse(fs.readFileSync(historyPath,'utf8')):[];
assert.ok(Array.isArray(history));
let changes=0;
for(const p of results.filter(p=>p.status==='pending-review')){
 const m=catalog.find(m=>m.id===p.id);
 const x=source.data.find(x=>x.slug===m.planningSlug);
 if(!/^\d{4}\.\d{2}$/.test(m.planningVersion||'')||source.version<=m.planningVersion)continue;
 if(m.observedAt&&Date.parse(source.dateModified)<=Date.parse(m.observedAt))continue;
 history.push({id:m.id,unit:m.unit,source:m.planningSource,previousPrice:m.planningPrice,newPrice:p.proposedPrice,previousVersion:m.planningVersion,version:source.version,observedAt:source.dateModified,recordedAt:checkedAt});
 Object.assign(m,{planningPrice:p.proposedPrice,planningLow:x.priceRange.low,planningHigh:x.priceRange.high,planningVersion:source.version,observedAt:source.dateModified});
 changes++;
}
if(process.argv.includes('--apply')&&changes){
 fs.writeFileSync(path,JSON.stringify(catalog,null,2)+'\n');
 fs.writeFileSync(historyPath,JSON.stringify(history,null,2)+'\n');
}
console.log('Matched '+results.length+'; held '+held.length+'; eligible newer records '+changes);
