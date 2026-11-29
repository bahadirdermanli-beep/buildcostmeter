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
