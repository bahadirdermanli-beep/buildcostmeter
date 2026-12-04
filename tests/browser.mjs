import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const base=process.env.SITE_URL||'http://localhost:4321';
const browser=await chromium.launch({headless:true});
try{
const response=await fetch(base+'/sitemap.xml');assert.ok(response.ok);
const xml=await response.text();const paths=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname);assert.ok(paths.length>=34);assert.equal(new Set(paths).size,paths.length);assert.equal(paths.filter(p=>/^(?:\/tools\/|\/projects\/|\/finish\/|\/exterior\/|\/insulation\/|\/garden\/|\/contractor\/|\/measurement\/|\/plumbing\/|\/interior\/|\/drywall).*calculator\/$/.test(p)).length,101);
for(const width of [390,1440]){
const page=await browser.newPage({viewport:{width,height:900}});
await page.goto(base+'/');
const menu=page.locator('.bcm-toggle');
const nav=page.locator('#bcm-nav');
assert.equal(await nav.locator('a').count(),14,'All navigation links retained');
if(width<=900){
 assert.equal(await menu.isVisible(),true);
 assert.equal(await nav.isVisible(),false);
 await menu.click();
 assert.equal(await menu.getAttribute('aria-expanded'),'true');
 assert.equal(await nav.isVisible(),true);
}else{
 assert.equal(await menu.isVisible(),false);
 assert.equal(await nav.isVisible(),true);
}
for(const label of ['Studios','Cost Guides','Resources']){
 const group=nav.locator('details').filter({has:page.locator('summary').filter({hasText:label})});
 await group.locator('summary').click();
 assert.equal(await group.getAttribute('open'),'');
 assert.ok(await group.locator('a').first().isVisible());
 await page.keyboard.press('Escape');
 assert.equal(await group.getAttribute('open'),null);
}
if(width<=900){
 await page.keyboard.press('Escape');
 assert.equal(await menu.getAttribute('aria-expanded'),'false');
 assert.equal(await nav.isVisible(),false);
}
await page.goto(base+'/embed-calculators/');
await page.locator('#tool-search').fill('gravel');
assert.ok(await page.locator('details[data-tool]:visible').count()>0);
assert.ok(await page.locator('details[data-tool]:visible').count()<101);
await page.locator('details[data-tool]:visible summary').first().click();
await page.locator('details[data-tool]:visible button[data-preview]').first().click();
assert.match(await page.locator('.preview iframe').getAttribute('src'),/\?embed=1$/);
for(const path of paths){
const errors=[];const listener=e=>errors.push(e.message);page.on('pageerror',listener);
const res=await page.goto(base+path);assert.ok(res?.ok(),path);assert.ok(await page.locator('h1').count(),path);
assert.equal(await page.locator('header.bcm-header .bcm-brand svg').count(),1,'Missing shared logo '+path);
for(const [href,label] of [['/#calculators','Calculators'],['/blog/','Blog'],['/about/','About'],['/contact/','Contact']]){
const link=page.locator('header.bcm-header nav a[href="'+href+'"]');
assert.equal(await link.count(),1,path+' navigation link '+href);
assert.equal((await link.textContent()).trim(),label,path);
}
for(const href of ['/about/','/privacy/','/contact/'])assert.equal(await page.locator('footer.bcm-footer a[href="'+href+'"]').count(),1,path);
const overflow=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,elements:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth+2&&r.width>0}).slice(0,12).map(e=>({tag:e.tagName,cls:e.getAttribute('class'),right:e.getBoundingClientRect().right,width:e.getBoundingClientRect().width}))}));assert.ok(overflow.scroll<=width+2,'Overflow '+path+' '+width+' '+JSON.stringify(overflow));
if(path==='/tools/precast-foundation-wall-cost-calculator/'){
await page.locator('[name=rate]').fill('20');
await page.locator('[name=delivery]').fill('1500');
await page.locator('[name=crane]').fill('2000');
await page.locator('[name=install]').fill('3000');
assert.equal(await page.locator('#total').innerText(),'$25,700.00');
await page.locator('[name=openings]').fill('960');
assert.ok(await page.locator('#studio').isDisabled());
await page.locator('[name=openings]').fill('0');
assert.equal(await page.locator('#total').innerText(),'$25,700.00');
}else if(path.startsWith('/projects/')){await page.locator('[data-material]').first().fill('10');assert.notEqual(await page.locator('output').innerText(),'$0.00',path);}else if(/^(?:\/tools\/|\/finish\/|\/exterior\/|\/insulation\/|\/garden\/|\/contractor\/|\/measurement\/|\/plumbing\/|\/interior\/|\/drywall).*calculator\/$/.test(path)){
const out=page.locator('output');await out.waitFor();assert.ok((await out.innerText()).trim(),path);
const svg=page.locator('#live-preview');assert.ok((await svg.innerHTML()).length>100,path);
const before=await out.innerText();const input=page.locator('form input:visible:enabled').first();const old=Number(await input.inputValue());await input.fill(String(old*2+1));await page.waitForTimeout(100);if(!path.startsWith('/finish/'))assert.notEqual(await out.innerText(),before,path);
if(path.startsWith('/finish/')){
const expected={'paint-calculator':2.51,'paint-cost-calculator':920,'primer-calculator':1.47,'wallpaper-calculator':10,'wallpaper-cost-calculator':1650,'wall-panel-calculator':28,'ceiling-paint-calculator':1.26,'paint-coverage-calculator':350};
const slug=path.split('/')[2];const read=async()=>Number((await out.innerText()).replace(/,/g,'').match(/^-?[0-9.]+/)?.[0]);
await page.locator('form button[type=reset]').click();await page.waitForTimeout(100);
assert.equal(await read(),expected[slug],path+' default reference');
await page.locator('form select[name=system]').selectOption('metric');
await page.waitForTimeout(100);
const factor=slug==='paint-coverage-calculator'?0.09290304:['paint-calculator','primer-calculator','ceiling-paint-calculator'].includes(slug)?3.785411784:1;
const exact={'paint-calculator':88/35,'primer-calculator':22/15,'ceiling-paint-calculator':44/35}[slug]??expected[slug];
assert.ok(Math.abs(await read()-exact*factor)<=0.011,path+' metric reference');
await page.locator('form select[name=system]').selectOption('us');await page.waitForTimeout(100);
assert.equal(await read(),expected[slug],path+' round trip');
const field=page.locator('form input[type=number]').first();await field.fill('-1');assert.equal(await out.innerText(),'Enter valid values',path+' invalid input');
await page.locator('form button[type=reset]').click();await page.waitForTimeout(100);assert.equal(await read(),expected[slug],path+' reset');
}

}
assert.deepEqual(errors,[],path);page.off('pageerror',listener);
}
// Verify the transfer workflow for every calculator at both viewport widths.
const calculatorPaths=paths.filter(p=>/^(?:\/tools\/|\/projects\/|\/finish\/|\/exterior\/|\/insulation\/|\/garden\/|\/contractor\/|\/measurement\/|\/plumbing\/|\/interior\/|\/drywall).*calculator\/$/.test(p));
await page.goto(base+'/project-studio/');
await page.evaluate(()=>{localStorage.removeItem('bcm-project-studio-v1');sessionStorage.removeItem('bcm-studio-transfer');});
for(const path of calculatorPaths){
 await page.goto(base+path);
 if(path==='/tools/precast-foundation-wall-cost-calculator/'){
 await page.locator('[name=rate]').fill('20');
 await page.locator('#studio').click();
 await page.waitForURL('**/project-studio/');
 await page.locator('#pending-room').fill('Test room');
 await page.locator('#accept-transfer').click();
 const item=await page.evaluate(()=>JSON.parse(localStorage.getItem('bcm-project-studio-v1'))[0].items.at(-1));
 assert.equal(item.qty,1);assert.equal(item.material,19200);assert.equal(item.labor,0);
 await page.reload();
 assert.equal(await page.locator('#pending-transfer').isVisible(),false);
 continue;
 }
 const transfer=page.locator('.studio-transfer');
 assert.equal(await transfer.count(),1,path+' transfer control');
 await transfer.locator('[data-qty]').fill('2');
 await transfer.locator('[data-unit]').fill('test unit');
 await transfer.locator('[data-material]').fill('3');
 await transfer.locator('[data-labor]').fill('4');
 await transfer.locator('[data-transfer]').click();
 await page.waitForURL('**/project-studio/');
 await page.locator('#pending-room').fill('Test room');
 await page.locator('#accept-transfer').click();
 assert.equal(await page.locator('#pending-transfer').isVisible(),false,path+' import accepted');
 const item=await page.evaluate(()=>JSON.parse(localStorage.getItem('bcm-project-studio-v1'))[0].items.at(-1));
 assert.equal(item.room,'Test room',path);assert.equal(item.qty,2,path);assert.equal(item.unit,'test unit',path);assert.equal(item.material,3,path);assert.equal(item.labor,4,path);
 await page.reload();
 assert.equal(await page.locator('#pending-transfer').isVisible(),false,path+' no duplicate pending import');
}
await page.goto(base+'/finish/paint-cost-calculator/');
await page.locator('[data-read-result]').click();
assert.equal(await page.locator('.studio-transfer [data-material]').inputValue(),'920');
assert.equal(await page.locator('.studio-transfer [data-qty]').inputValue(),'1');
assert.equal(await page.locator('.studio-transfer [data-labor]').inputValue(),'0');
await page.locator('[data-transfer]').click();
await page.waitForURL('**/project-studio/');
await page.locator('#accept-transfer').click();
assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('bcm-project-studio-v1'))[0].items.at(-1).material),920);
await page.goto(base+'/finish/paint-calculator/');
await page.locator('[data-read-result]').click();
assert.equal(await page.locator('.studio-transfer [data-qty]').inputValue(),'2.51');
assert.equal(await page.locator('.studio-transfer [data-material]').inputValue(),'0');
await page.goto(base+'/room-planner/');
await page.evaluate(()=>localStorage.removeItem('bcm-room-planner-v1'));
await page.reload();
assert.match(await page.locator('#totals').textContent(),/Floor: 180.*Net walls: 411.*Baseboard: 51/);
assert.equal(await page.locator('#plan rect').count(),1);
await page.locator('#system').selectOption('metric');
assert.match(await page.locator('#totals').textContent(),/Floor: 16.72/);
await page.locator('#system').selectOption('us');
await page.locator('#add-room').click();
assert.equal(await page.locator('#plan rect').count(),2);
await page.reload();
assert.equal(await page.locator('#plan rect').count(),2);
// Extended planner interactions.
const firstRoom=page.locator('#rooms fieldset').first();
const secondRoom=page.locator('#rooms fieldset').nth(1);
await firstRoom.getByLabel('Corner cutout width').fill('3');
await firstRoom.getByLabel('Corner cutout length').fill('4');
assert.match(await page.locator('#totals').textContent(),/Floor: 348/);
await firstRoom.getByLabel('Corner cutout width').fill('0');
await firstRoom.getByLabel('Corner cutout length').fill('0');
await secondRoom.getByLabel('Position X').fill('0');
assert.match(await page.locator('#overlap').textContent(),/overlap/);
await secondRoom.getByLabel('Position X').fill('12');
assert.equal(await page.locator('#overlap').textContent(),'');
await firstRoom.getByLabel('Room name').fill('Kitchen');
await firstRoom.getByLabel('Room color').fill('#aaccee');
assert.equal(await page.locator('#plan rect').first().getAttribute('fill'),'#aaccee');
await firstRoom.getByLabel('Visual window width').fill('4');
assert.equal(await page.locator('#plan line[stroke="#2478ad"]').count(),1);
assert.equal(await page.locator('#plan path[stroke="#a85b08"]').count(),2);
const lineCount=await page.locator('#plan line').count();
await page.locator('#pattern').selectOption('tile');
assert.ok(await page.locator('#plan line').count()>lineCount);
await page.locator('#zoom').fill('2');
assert.equal(await page.locator('#plan').getAttribute('viewBox'),'0 0 400 200');
await page.locator('#zoom').fill('1');
const downloadPromise=page.waitForEvent('download');
await page.locator('#csv').click();
assert.equal((await downloadPromise).suggestedFilename(),'room-material-takeoff.csv');
await page.reload();
assert.equal(await firstRoom.getByLabel('Room name').inputValue(),'Kitchen');
assert.equal(await firstRoom.getByLabel('Room color').inputValue(),'#aaccee');
assert.equal(await firstRoom.getByLabel('Visual window width').inputValue(),'4');
console.log('Extended room planner interaction checks passed at width '+width);
await page.locator('#transfer-room').selectOption('0');
await page.locator('#transfer').click();
await page.waitForURL('**/project-studio/');
await page.locator('#accept-transfer').click();
assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('bcm-project-studio-v1'))[0].items.at(-1).qty),180);
await page.goto(base+'/material-costs/');
const materialChoice = page.locator('#material-select');
assert.equal(await materialChoice.locator('option').count(), 50);
await materialChoice.selectOption('ready-mix');
await page.locator('#quantity').fill('2');
await page.locator('#waste').fill('10');
await page.locator('#use-planning').click();
assert.equal(await page.locator('#total').innerText(), '$308.00');
await materialChoice.selectOption('cement');
assert.equal(await page.locator('#price').inputValue(), '');
assert.ok(await page.locator('#send').isDisabled());
await page.locator('#use-planning').click();
assert.match(await page.locator('#planning').innerText(), /Retail reference/);
await page.locator('#price').fill('20.25');
assert.equal(await page.locator('#total').innerText(), '$44.55');
await page.locator('#send').click();
await page.locator('#accept-transfer').click();
await page.reload();
const materialItem = await page.evaluate(() =>
  JSON.parse(localStorage.getItem('bcm-project-studio-v1'))[0].items.at(-1)
);
assert.equal(materialItem.material, 20.25);
assert.equal(materialItem.qty, 2.2);
assert.equal(materialItem.unit, 'bag (94 lb)');
assert.match(materialItem.description, /user supplier quote/);
await page.goto(base+'/regional-costs/');
assert.equal(await page.locator('#state option').count(),51);
await page.locator('#state').selectOption('California');
assert.equal(await page.locator('#m').textContent(),(10000*106.098/99.6).toLocaleString('en-US',{style:'currency',currency:'USD'}));
assert.equal(await page.locator('#l').textContent(),(5000*102.591/100.1).toLocaleString('en-US',{style:'currency',currency:'USD'}));
await page.locator('#material').fill('-1');
assert.equal(await page.locator('#total').textContent(),'Check inputs');
await page.locator('#material').fill('10000');
await page.locator('#send').click();
await page.waitForURL('**/project-studio/');
await page.locator('#accept-transfer').click();
const regionalItem=await page.evaluate(()=>JSON.parse(localStorage.getItem('bcm-project-studio-v1'))[0].items.at(-1));
assert.equal(regionalItem.material,Math.round(10000*106.098/99.6*100)/100);
assert.equal(regionalItem.labor,Math.round(5000*102.591/100.1*100)/100);
console.log('Regional scenario and Studio transfer checks passed at width '+width);
console.log('Automatic USD and quantity transfer checks passed at width '+width);
console.log('101 calculator transfer and persistence checks passed at width '+width);
await page.close();
}
}finally{await browser.close()}
console.log('Browser checks passed for all sitemap pages at two viewport widths');