import assert from 'node:assert/strict';
import {calculators,calculate} from '../src/lib/calculators.mjs';
assert.equal(calculators.length,24);
for(const t of calculators){const inputs=Object.fromEntries(t.fields.map(([k,l,v])=>[k,v]));assert.ok(Number.isFinite(calculate(t.slug,inputs)),t.slug);}
assert.equal(calculate('flooring-labor-cost-calculator',{a:200,l:2}),400);
assert.equal(calculate('concrete-bag-calculator',{a:81,d:4,w:0,v:0.5}),54);
assert.equal(calculate('gravel-calculator',{a:81,d:4,w:0}),1);
assert.equal(calculate('tile-calculator',{a:100,x:12,y:12,w:10}),110);
console.log('Calculator smoke and reference tests passed');
const expected=[1500,400,220,120,220,5,807.4074074074074,123,216,550,5,530,25,1500,21,352,1200,600,220,5,2.7160493827160495,2.7160493827160495,123,220];
calculators.forEach((t,i)=>assert.ok(Math.abs(calculate(t.slug,Object.fromEntries(t.fields.map(([k,l,v])=>[k,v])))-expected[i])<1e-8,t.slug));

import {drywall} from '../src/lib/drywall.mjs';
const v={"area":400,"width":4,"length":8,"waste":10,"coverage":32,"price":16,"labor":2};
assert.equal(drywall('sheets',v).quantity,14);
assert.equal(drywall('mud',{...v,coverage:300}).quantity,2);
assert.equal(drywall('screws',v).screws,448);
assert.equal(drywall('tape',{...v,area:120,coverage:250}).quantity,1);
for(const kind of ['ceiling','installation']){const r=drywall('cost',v);assert.equal(r.materials+r.labor,1024,kind);}

import {gravelEstimate} from '../src/lib/gravel.mjs';
const gv={shape:'area',a:81,b:9,areaUnit:'ft2',lengthUnit:'ft',d:4,depthUnit:'in',w:0,density:1600,densityUnit:'kgm3',bagWeight:50,bagUnit:'lb',price:'100',priceUnit:'yd3',delivery:20,tax:10};
const gr=gravelEstimate(gv);assert.ok(Math.abs(gr.yd-1)<1e-9);assert.ok(Math.abs(gr.total-132)<1e-8);assert.equal(gr.bags,54);
assert.ok(Math.abs(gravelEstimate({...gv,shape:'rectangle',a:9,b:9}).yd-1)<1e-9);
assert.ok(Math.abs(gravelEstimate({...gv,shape:'triangle',a:18,b:9}).yd-1)<1e-9);
assert.ok(Math.abs(gravelEstimate({...gv,shape:'circle',a:Math.sqrt(324/Math.PI)}).yd-1)<1e-9);
assert.equal(gravelEstimate({...gv,price:''}).total,null);

import {fieldUnit,resultUnit} from '../src/lib/metricUnits.mjs';
import {roofTools,roofEstimate} from '../src/lib/roofTools.mjs';
import {insulationTools,insulationEstimate} from '../src/lib/insulationTools.mjs';
import {gardenTools,gardenEstimate} from '../src/lib/gardenTools.mjs';
import {groupTools as interior,groupEstimate as interiorEstimate} from '../src/lib/interiorTools.mjs';
import {groupTools as plumbing,groupEstimate as plumbingEstimate} from '../src/lib/plumbingTools.mjs';
import {groupTools as measurement,groupEstimate as measurementEstimate} from '../src/lib/measurementTools.mjs';
import {groupTools as contractor,groupEstimate as contractorEstimate} from '../src/lib/contractorTools.mjs';
for(const [specs,estimate] of [[roofTools,roofEstimate],[insulationTools,insulationEstimate],[gardenTools,gardenEstimate],[interior,interiorEstimate],[plumbing,plumbingEstimate],[measurement,measurementEstimate],[contractor,contractorEstimate]])for(const t of specs){const us=Object.fromEntries(t.fields.map(([k,l,v])=>[k,v]));const metric=Object.fromEntries(t.fields.map(([k,l,v])=>[k,v*fieldUnit(l)[0]]));const back=Object.fromEntries(t.fields.map(([k,l])=>[k,metric[k]/fieldUnit(l)[0]]));const expected=estimate(t.slug,us),actual=estimate(t.slug,back);if(!Number.isFinite(expected)||Math.abs(expected-actual)>1e-7*Math.max(1,Math.abs(expected)))throw Error('Metric round trip '+t.slug);}
if(Math.abs(fieldUnit('Material per sq ft ($)')[0]*0.09290304-1)>1e-12)throw Error('Area rate conversion');
if(Math.abs(resultUnit('US gallons')[0]-3.785411784)>1e-12)throw Error('Gallon conversion');
console.log('54 new calculator default and metric round-trip checks passed');

function reference(fn,slug,inputs,expected){const actual=fn(slug,inputs);assert.ok(Number.isFinite(actual)&&Math.abs(actual-expected)<1e-8*Math.max(1,Math.abs(expected)),slug+': '+actual+' != '+expected);}
for(const [fn,specs,answers] of [
 [interiorEstimate,interior,[960,2750,14,12,25,3400,4000,13.75]],
 [plumbingEstimate,plumbing,[6,600*Math.PI/924,2.5,80,1100,500,900,1600]],
 [measurementEstimate,measurement,[200,200/81,80,9.290304,96,3.82277428992]],
 [contractorEstimate,contractor,[2000,20,25,10000,42,960,30,50000/3]]
]){assert.equal(specs.length,answers.length);specs.forEach((t,i)=>reference(fn,t.slug,Object.fromEntries(t.fields.map(([k,l,v])=>[k,v])),answers[i]));}
reference(contractorEstimate,'contractor-profit-calculator',{revenue:500,cost:700},-200);
reference(contractorEstimate,'profit-margin-calculator',{revenue:500,cost:700},-40);
reference(contractorEstimate,'markup-calculator',{revenue:500,cost:1000},-50);
reference(interiorEstimate,'baseboard-calculator',{length:80,stock:8,waste:0},10);
reference(plumbingEstimate,'pipe-length-calculator',{length:80,stock:8,waste:0},10);
reference(measurementEstimate,'board-foot-calculator',{length:12,width:1,depth:1,count:1},1);
console.log('30 independent reference cases and 6 boundary/loss cases passed');

for(const [fn,specs,answers] of [
 [roofEstimate,roofTools,[660*Math.sqrt(5),10720,26.56505117707799,600*Math.sqrt(5),47,4,11,7900,11,8.8]],
 [insulationEstimate,insulationTools,[7,1325,17,1650,18,21]],
 [gardenEstimate,gardenTools,[55/18,550/81,32,105,5,13,3000,72000/231]]
]){assert.equal(specs.length,answers.length);specs.forEach((t,i)=>reference(fn,t.slug,Object.fromEntries(t.fields.map(([k,l,v])=>[k,v])),answers[i]));}
reference(roofEstimate,'roof-area-calculator',{area:100,pitch:0},100);
reference(roofEstimate,'roof-pitch-calculator',{rise:12,run:12},45);
reference(insulationEstimate,'spray-foam-calculator',{area:100,depth:1,waste:0},100);
reference(gardenEstimate,'mulch-calculator',{area:81,depth:4,waste:0},1);
import {projects,estimateProject} from '../src/lib/projects.mjs';
assert.equal(projects.length,8);
for(const p of projects){const rows=p.lines.map((l,i)=>({qty:i===0?2:0,material:100,labor:50}));const r=estimateProject(rows,10,500,100);assert.deepEqual(r,{materials:200,labor:100,subtotal:300,contingency:30,total:330,perArea:3.3,balance:170},p.slug);}
assert.equal(estimateProject([],10,100,0).total,0);
console.log('24 roof/insulation/garden reference cases, 8 project cases and 5 boundary cases passed');

const alternateCases=[
[{a:100,w:5,p:4,l:3},720],[{a:75,l:4},300],[{a:100,x:6,y:12,w:5},210],[{r:5,s:4,x:12,y:12,g:0},20],[{a:80,w:25},100],[{a:90,c:30,w:0},3],
[{a:81,d:4,w:0,p:150,l:2},312],[{a:81,d:4,w:0,v:0.5},54],[{a:100,x:7.5,y:15.5,g:0.5,w:0},113],[{q:2,p:150,f:75},375],[{a:80,t:600},7.5],[{q:1,p:150,f:50,v:0.5,b:5},70],
[{r:12,s:5,x:6,g:0,w:0},10],[{a:100,w:5,p:4,l:3},720],[{s:5,x:6,g:0},10],[{n:10,j:5,k:2,w:5},105],[{a:100,w:5,p:4,f:80},500],[{a:100,p:8,b:5},-300],
[{a:100,x:6,y:12,w:5},210],[{a:90,c:30,w:0},3],[{a:81,d:4,w:0},1],[{a:81,d:4,w:0},1],[{a:81,d:4,v:0.5,w:0},54],[{a:100,x:6,y:12,w:5},210]];
assert.equal(alternateCases.length,calculators.length);
calculators.forEach((t,i)=>reference(calculate,t.slug,...alternateCases[i]));
import {drywallProject} from '../src/lib/drywall.mjs';
const room={mode:1,surface:0,roomLength:12,roomWidth:10,roomHeight:8,openings:32,layers:2,width:4,length:8,waste:0,coverage:32,price:10,labor:2,packSize:1,packPrice:10,extras:20,tax:10};
const dr=drywallProject('sheets',room);assert.equal(dr.net,320);assert.equal(dr.area,640);assert.equal(dr.quantity,20);
assert.equal(drywallProject('screws',room).screws,640);
assert.equal(drywallProject('mud',{...room,coverage:100}).quantity,4);
assert.equal(drywallProject('tape',{...room,coverage:100}).quantity,4);
assert.ok(Math.abs(drywallProject('cost',room).total-1650)<1e-8);
assert.equal(drywallProject('cost',{...room,surface:1,openings:0,layers:1}).quantity,4);
assert.equal(drywallProject('sheets',{...room,openings:400}),null);
console.log('24 alternate legacy reference cases and 7 drywall room cases passed');

// Siding purchases must not gain a package solely through a unit conversion.
const sidingSpec=roofTools.find(t=>t.slug==='siding-calculator');
const sidingBoundaryCases=[
 [{area:1500,waste:0,coverage:100},15],
 [{area:1500.001,waste:0,coverage:100},16],
 [{area:1499.999,waste:0,coverage:100},15],
 [{area:1000,waste:10,coverage:100},11],
 [{area:1200,waste:10,coverage:200},7],
 [{area:2000,waste:10,coverage:100},22],
 [{area:1000,waste:10,coverage:200},6],
 [{area:0.01,waste:0,coverage:100},1],
 [{area:0.000001,waste:0,coverage:1e12},1],
 [{area:0,waste:0,coverage:100},0]
];
for(const [inputs,expected] of sidingBoundaryCases){
 const asUS=Object.fromEntries(sidingSpec.fields.map(([k,l])=>[k,inputs[k]]));
 const metric=Object.fromEntries(sidingSpec.fields.map(([k,l])=>[k,asUS[k]*fieldUnit(l)[0]]));
 const back=Object.fromEntries(sidingSpec.fields.map(([k,l])=>[k,metric[k]/fieldUnit(l)[0]]));
 const toggled=Object.fromEntries(sidingSpec.fields.map(([k,l])=>[k,metric[k]*(1/fieldUnit(l)[0])]));
 const metricAgain=Object.fromEntries(sidingSpec.fields.map(([k,l])=>[k,toggled[k]*fieldUnit(l)[0]/fieldUnit(l)[0]]));
 for(const [name,values] of [['US',asUS],['metric',back],['round trip',metricAgain]]){
  assert.equal(roofEstimate('siding-calculator',values),expected,name+' siding: '+JSON.stringify(inputs));
 }
}
console.log('10 siding package boundaries passed in US, metric and repeat conversion');
