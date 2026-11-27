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
