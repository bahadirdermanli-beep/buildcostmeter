import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
const root=path.resolve(import.meta.dirname,'..');
const original=JSON.parse(fs.readFileSync(path.join(root,'src/data/material-prices.json'),'utf8'));
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'bcm-price-test-'));
try{
 fs.mkdirSync(path.join(dir,'src/data'),{recursive:true});
 fs.writeFileSync(path.join(dir,'package.json'),JSON.stringify({type:'module'}));
 const catalog=structuredClone(original);
 const m=catalog.find(x=>x.id==='ready-mix');
 m.planningVersion='2020.01';m.observedAt='2020-01-01';
 const file=path.join(dir,'src/data/material-prices.json');
 const hist=path.join(dir,'src/data/material-price-history.json');
 const snapshot=path.join(dir,'hammerio-source-snapshot.json');
 const base={creator:{name:'HammerIO'},license:'https://creativecommons.org/licenses/by/4.0/',version:'2021.01',dateModified:'2021-01-01',records:1,data:[{slug:m.planningSlug,unit:'cubic yard',unitPrice:m.planningPrice*1.1,priceRange:{low:m.planningPrice*.8,high:m.planningPrice*1.2}}]};
 function run(data,apply=true){fs.writeFileSync(snapshot,JSON.stringify(data));execFileSync(process.execPath,[path.join(root,'scripts/hammerio-price-import.mjs'),...(apply?['--apply']:[])],{cwd:dir,stdio:'inherit'});}
 function reset(){fs.writeFileSync(file,JSON.stringify(catalog));fs.writeFileSync(hist,'[]');}
 const current=()=>JSON.parse(fs.readFileSync(file)).find(x=>x.id===m.id);
 reset();run(base,false);assert.equal(current().planningPrice,m.planningPrice);
 run(base);assert.equal(current().planningPrice,base.data[0].unitPrice);assert.equal(JSON.parse(fs.readFileSync(hist)).length,1);
 run(base);assert.equal(JSON.parse(fs.readFileSync(hist)).length,1);
 for(const patch of [{unit:'lb'},{unitPrice:m.planningPrice*2,priceRange:{low:1,high:m.planningPrice*3}},{unitPrice:0}]){
 reset();const d=structuredClone(base);Object.assign(d.data[0],patch);run(d);assert.equal(current().planningPrice,m.planningPrice);assert.equal(JSON.parse(fs.readFileSync(hist)).length,0);}
 reset();const old=structuredClone(base);old.version='2019.01';run(old);assert.equal(current().planningPrice,m.planningPrice);
 console.log('7 isolated update scenarios passed');
}finally{fs.rmSync(dir,{recursive:true,force:true});}
