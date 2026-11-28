import {calculate} from './calculators.mjs';
const up=n=>Math.ceil(n-Number.EPSILON*Math.max(1,Math.abs(n))*4);
export function projectEstimate(slug,input){
 const v={...input};const rows=[];const add=(label,value,unit='')=>rows.push({label,value,unit});
 if(v.a!==undefined||v.mode===1||v.mode===2){if(v.mode===1)v.a=v.projectLength*v.projectWidth-v.excluded;if(v.mode===2)v.a=Math.PI*(v.diameter/2)**2-v.excluded;if(!(v.a>0))return null;add('Net project area',v.a,'sq ft');if(v.w!==undefined)add('Area including allowance',v.a*(1+v.w/100),'sq ft');}
 if(v.d!==undefined&&v.a!==undefined){const net=v.a*v.d/324;add('Net volume',net,'cu yd');add('Order volume',net*(1+(v.w||0)/100),'cu yd');add('Order volume',net*(1+(v.w||0)/100)*27,'cu ft');}
 let result=calculate(slug,v);
 if(slug==='deck-board-calculator'){const rows=up((v.s*12+v.g)/(v.x+v.g));const feet=rows*v.r*(1+v.w/100);result=up(feet/v.stockLength);add('Board rows',rows);add('Linear footage including allowance',feet,'ft');add('Stock length',v.stockLength,'ft');}
 if(slug==='deck-board-spacing-calculator'){const used=result?result*v.x+(result-1)*v.g:0;add('Width occupied',used,'in');add('Remaining width',Math.max(0,v.s*12-used),'in');}
 if(slug==='tile-layout-calculator'){add('Columns',up((v.r*12+v.g)/(v.x+v.g)));add('Rows',up((v.s*12+v.g)/(v.y+v.g)));}
 if(slug==='ready-mix-vs-bagged-concrete-calculator'){const bags=up(v.q*27/v.v);const ready=v.q*v.p+v.f;const bagged=bags*v.b;add('Whole bags',bags);add('Ready-mix cost',ready,'USD');add('Bagged cost',bagged,'USD');add('Break-even bag price',ready/bags,'USD');}
 if(slug==='wood-vs-composite-deck-calculator'){const wood=v.a*v.p,composite=v.a*v.b;add('Wood initial cost',wood,'USD');add('Composite initial cost',composite,'USD');add('Wood scenario total',wood+v.years*v.woodAnnual,'USD');add('Composite scenario total',composite+v.years*v.compositeAnnual,'USD');add('Scenario difference',composite-wood+v.years*(v.compositeAnnual-v.woodAnnual),'USD');}
 if(['flooring-cost-calculator','composite-decking-cost-calculator','deck-material-cost-calculator'].includes(slug)){let area=v.a*(1+v.w/100);if(v.carton>0){const cartons=up(area/v.carton);area=cartons*v.carton;add('Whole packages',cartons);add('Purchased area',area,'sq ft');}const materials=area*v.p;const labor=v.a*(v.l||0);result=materials+labor+(v.f||0);add('Material cost',materials,'USD');add('Labor cost',labor,'USD');}
 if(slug==='concrete-slab-cost-calculator'){add('Concrete material cost',v.a*v.d/324*(1+v.w/100)*v.p,'USD');add('Labor cost',v.a*v.l,'USD');}
 if(slug==='concrete-delivery-cost-calculator'){const ordered=Math.max(v.q,v.minimum);result=ordered*v.p+v.f;add('Billable volume',ordered,'cu yd');add('Material cost',ordered*v.p,'USD');add('Quoted fees',v.f,'USD');}
 if(v.packSize>0){const packs=up(result/v.packSize);add('Whole purchase packages',packs);add('Purchased quantity',packs*v.packSize);if(v.packPrice>0)add('Purchase cost',packs*v.packPrice,'USD');}
 if(v.extra!==undefined){add('Additional quoted costs',v.extra,'USD');add('Total including entered tax',(result+v.extra)*(1+v.tax/100),'USD');}
 return Number.isFinite(result)&&rows.every(r=>Number.isFinite(r.value))?{result,rows,values:v}:null;
}
