export function iconFor(s){
const paths=[
[/mud|thinset|sand/,'M6 9h12l-2 12H8z M5 9h14 M8 9V5h8v4 M10 14h4'],
[/screw/,'M5 4l4-2 3 3-2 4-4 2z M10 8l10 10-2 2L8 10 M12 10l-3 3 M15 13l-3 3 M18 16l-3 3'],
[/tape/,'M12 3a9 9 0 1 0 0 18h9v-5h-9a4 4 0 1 1 4-4 M12 7a5 5 0 0 0 0 10'],
[/bag/,'M8 3h8l-2 4 5 7 1 7H4l1-7 5-7z M8 15h8 M10 18h4'],
[/delivery/,'M2 6h13v12H2z M15 10h4l3 4v4h-7 M5 18a2 2 0 1 0 4 0 M16 18a2 2 0 1 0 4 0'],
[/vs/,'M12 3v18 M4 6h16 M6 6l-4 9h8z M18 6l-4 9h8z M8 21h8'],
[/cost|labor/,'M5 3h14v18H5z M8 6h8v4H8z M8 13h2 M14 13h2 M8 17h2 M14 17h2'],
[/spacing/,'M3 4h6v16H3z M15 4h6v16h-6z M10 12h4 M10 12l2-2 M10 12l2 2'],
[/deck/,'M3 4h18v16H3z M7 4v16 M12 4v16 M17 4v16'],
[/gravel/,'M3 18l3-6 5 2 3-7 7 11z M6 18l4-4 M14 18l3-4'],
[/base/,'M3 6h18v4H3z M3 12h18v4H3z M3 18h18v3H3z'],
[/block|wall|drywall/,'M3 4h18v16H3z M3 12h18 M10 4v8 M15 12v8'],
[/tile|paver|flooring/,'M3 3h18v18H3z M9 3v18 M15 3v18 M3 9h18 M3 15h18'],
[/concrete/,'M3 8l9-5 9 5v9l-9 5-9-5z M3 8l9 5 9-5 M12 13v9']];
return (paths.find(([r])=>r.test(s))||paths[paths.length-1])[1];
}
export function drawPreview(svg,slug,values,result){
const n=(k,f=0)=>Number.isFinite(values[k])?values[k]:f;
const esc=s=>String(s).replace(/[^a-zA-Z0-9 .,%$+:/-]/g,'');
const fmt=v=>Number(v).toLocaleString('en-US',{maximumFractionDigits:2});
const area=n('area',n('a',n('r',12)*n('s',10)));
const length=n('r',Math.sqrt(Math.max(area,1)));
const width=n('s',area/Math.max(length,0.01));
const scale=170/Math.max(length,width,1), a=Math.max(12,length*scale),b=Math.max(8,width*scale*.55);
const depth=n('d',4),h=Math.min(65,Math.max(3,depth*3));
const volume=/concrete|gravel|paver-base/.test(slug)&&('d' in values);
const grid=/tile|paver|deck|drywall|block|wall|flooring/.test(slug);
let art='';
if(volume){art='<g transform="translate('+ (170-(a+b*.65)/2)+' 55)"><path d="M0 '+b+' H'+a+' L'+(a+b*.65)+' 0 H'+(b*.65)+'Z" fill="#cbd5dc"/><path d="M0 '+b+' H'+a+' V'+(b+h)+' H0Z" fill="#879ba9"/><path d="M'+a+' '+b+' L'+(a+b*.65)+' 0 V'+h+' L'+a+' '+(b+h)+'Z" fill="#607d8e"/><text x="'+a/2+'" y="'+(b+h+20)+'" text-anchor="middle" fill="#ffc477">'+fmt(area)+' sq ft</text><text x="'+(a+b*.65+8)+'" y="'+(h+10)+'" fill="#ffc477">'+fmt(depth)+' in</text></g>';}
else if(grid){const cols=Math.min(18,Math.max(1,Math.ceil(length*12/n('x',n('width',4)*12)))),rows=Math.min(12,Math.max(1,Math.ceil(width*12/n('y',n('length',8)*12))));const ww=220,hh=Math.min(125,Math.max(35,220*width/Math.max(length,1)));let cells='';for(let i=0;i<rows;i++)for(let j=0;j<cols;j++)cells+='<rect x="'+(60+j*ww/cols)+'" y="'+(38+i*hh/rows)+'" width="'+Math.max(1,ww/cols-1.5)+'" height="'+Math.max(1,hh/rows-1.5)+'" rx="1" fill="'+((i+j)%2?'#b8c9d3':'#d8e3e9')+'"/>';art=cells+'<text x="170" y="'+(hh+57)+'" text-anchor="middle" fill="#ffc477">'+fmt(area)+' sq ft · schematic layout</text>';}
else{const count=Math.min(12,Math.max(1,Math.ceil(Math.log2(Math.abs(Number(result)||1)+1))));for(let i=0;i<count;i++)art+='<g transform="translate('+(48+i%6*43)+' '+(48+Math.floor(i/6)*48)+') scale(1.4)" fill="none" stroke="#cbdce6" stroke-width="1.4"><path d="'+iconFor(slug)+'"/></g>';art+='<text x="170" y="172" text-anchor="middle" fill="#ffc477">Illustrative quantity / cost</text>';}
svg.innerHTML='<defs><pattern id="preview-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#355269" stroke-width=".6"/></pattern></defs><rect width="340" height="220" rx="8" fill="#142d43"/><rect width="340" height="220" fill="url(#preview-grid)"/><text x="12" y="18" fill="#a9c0d1" font-size="9" letter-spacing="1">LIVE PROJECT PREVIEW</text><g font-size="11" font-family="system-ui">'+art+'</g><text x="170" y="208" text-anchor="middle" fill="#a9c0d1" font-size="9">SCHEMATIC · NOT A CONSTRUCTION DRAWING</text>';
}
