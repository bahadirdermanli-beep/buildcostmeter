export function gravelEstimate(v){
 const length={ft:0.3048,in:0.0254,yd:0.9144,m:1,cm:0.01};
 const areaUnits={ft2:0.09290304,yd2:0.83612736,m2:1};
 const a=v.shape==='area'?v.a*areaUnits[v.areaUnit]:v.shape==='circle'?Math.PI*(v.a*length[v.lengthUnit]/2)**2:v.a*v.b*length[v.lengthUnit]**2*(v.shape==='triangle'?0.5:1);
 const net=a*v.d*length[v.depthUnit], volume=net*(1+(v.compaction||0)/100)*(1+v.w/100), kg=volume*v.density*(v.densityUnit==='lbft3'?16.01846337396:1);
 const yd=volume/0.764554857984, tons=kg/907.18474, lb=kg/0.45359237;
 const bags=Math.ceil(kg/(v.bagWeight*(v.bagUnit==='lb'?0.45359237:1))-1e-10);
 const qty={yd3:yd,m3:volume,ton:tons,tonne:kg/1000,lb,kg,bag:bags}[v.priceUnit];
 const material=v.price===''?null:Number(v.price)*qty;
 const total=material===null?null:(material+v.delivery)*(1+v.tax/100);
 const loads=v.payload>0?Math.ceil(tons/v.payload):null;
 return {a,net,volume,yd,kg,tons,lb,bags,material,total,loads};
}
