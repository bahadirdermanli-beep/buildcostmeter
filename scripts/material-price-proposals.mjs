import {pathToFileURL} from 'node:url';
import fs from 'node:fs';
import assert from 'node:assert/strict';
export function compare(catalog, incoming, checkedAt){
 const seen=new Set();
 return incoming.map(p=>{
  assert.ok(typeof p.id==='string'&&!seen.has(p.id),'Duplicate or invalid ID');seen.add(p.id);
  const old=catalog.find(r=>r.id===p.id);
  const reasons=[];
  if(!old)reasons.push('Unknown material');
  if(old&&p.unit!==old.unit)reasons.push('Unit mismatch');
  if(old&&p.source!==old.planningSource)reasons.push('Source mismatch');
  if(p.currency!=='USD')reasons.push('Currency mismatch');
  if(!Number.isFinite(p.price)||p.price<=0)reasons.push('Invalid price');
  if(!p.observedAt||!Number.isFinite(Date.parse(p.observedAt))||Date.parse(p.observedAt)>Date.parse(checkedAt))reasons.push('Invalid observation date');
  if(typeof p.evidence!=='string'||!p.evidence.trim())reasons.push('Missing evidence');
  if(old?.planningSlug&&p.slug!==old.planningSlug)reasons.push('Source identifier mismatch');
  const change=old&&Number.isFinite(p.price)?(p.price-old.planningPrice)/old.planningPrice*100:null;
  if(change!==null&&Math.abs(change)>25)reasons.push('Change exceeds 25%; review required');
  return {id:p.id,unit:p.unit,source:p.source,previousPrice:old?.planningPrice??null,proposedPrice:p.price,changePercent:change,observedAt:p.observedAt,evidence:p.evidence,status:reasons.length?'rejected':'pending-review',reasons};
 });
}
if(process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href){
if(process.argv.includes('--self-test')){
 const old=[{id:'a',unit:'each',planningPrice:10,planningSource:'https://example.com',planningSlug:'a'}];
 const p={id:'a',unit:'each',price:11,currency:'USD',source:'https://example.com',slug:'a',observedAt:'2026-01-01',evidence:'fixture'};
 const date='2026-12-02';
 assert.equal(compare(old,[p],date)[0].status,'pending-review');
 for(const bad of [{unit:'lb'},{price:0},{price:100},{currency:'EUR'},{slug:'b'},{source:'https://other.example'},{observedAt:'invalid'},{evidence:''}])assert.equal(compare(old,[{...p,...bad}],date)[0].status,'rejected');
 assert.throws(()=>compare(old,[p,p],date));
 console.log('10 validation tests passed');
}else if(process.argv[2]){
 const catalog=JSON.parse(fs.readFileSync('src/data/material-prices.json','utf8'));
 const incoming=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
 const checkedAt=new Date().toISOString();
 const results=compare(catalog,incoming,checkedAt);
 fs.writeFileSync('material-price-proposals.json',JSON.stringify({checkedAt,results},null,2)+'\n');
 console.log('Proposal report generated; catalog unchanged');
}

}
