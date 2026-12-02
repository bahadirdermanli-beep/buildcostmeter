import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.BASE_URL||'http://127.0.0.1:4321';
let ready=false;
for(let i=0;i<30;i++){try{if((await fetch(base)).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,1000));}
assert.ok(ready);
const browser=await chromium.launch();
try{for(const width of [390,1280]){
const page=await browser.newPage({viewport:{width,height:844}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
assert.ok((await page.goto(base+'/contractor-studio/')).ok());
const text=id=>page.locator('#'+id).innerText();
assert.equal(await text('cost'),'$18,055.00');
assert.equal(await text('bid'),'$22,568.75');
assert.equal(await text('profit'),'$4,513.75');
assert.equal(await text('markup'),'25.00%');
assert.match(await text('cash-status'),/2,708.25/);
await page.fill('#deposit','10');assert.match(await text('payment-status'),/must total/);
await page.fill('#deposit','20');
await page.fill('#bid-name','Test bid');await page.fill('#client','Test client');
await page.click('#add-quote');await page.locator('#quotes input').nth(0).fill('Vendor A');await page.locator('#quotes input').nth(2).fill('500');
await page.click('#add-quote');await page.locator('#quotes input').nth(3).fill('Vendor B');await page.locator('#quotes input').nth(5).fill('400');
assert.match(await text('quote-summary'),/Vendor B/);
await page.click('#add-purchase');await page.locator('#purchases input').nth(0).fill('Concrete');await page.locator('#purchases input').nth(2).fill('10');await page.locator('#purchases input').nth(3).fill('25');
assert.match(await text('purchase-total'),/250.00/);
await page.reload();assert.equal(await page.inputValue('#bid-name'),'Test bid');assert.equal(await page.locator('#quotes .entry').count(),2);assert.equal(await page.locator('#purchases .entry').count(),1);
await page.click('#new-bid');assert.equal(await page.locator('#saved-bid option').count(),2);await page.selectOption('#saved-bid',{label:'Test bid'});
assert.equal(await page.locator('#quotes .entry').count(),2);
await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
const report=await page.locator('#bid-report').textContent();assert.match(report,/Test client/);assert.match(report,/22,568.75/);assert.doesNotMatch(report,/4,513.75|18,055.00|Vendor A|Vendor B/);
const pdf=await page.pdf();assert.equal(pdf.subarray(0,4).toString(),'%PDF');assert.ok(pdf.length>1000);
await page.evaluate(()=>localStorage.setItem('bcm-project-studio-v1',JSON.stringify([{name:'Import test',items:[{qty:2,material:100,labor:50}],freight:20,fees:30}])));
await page.reload();await page.selectOption('#source-project',{label:'Import test'});page.once('dialog',d=>d.accept());await page.click('#import-project');
assert.equal(await page.inputValue('#materials'),'200');assert.equal(await page.inputValue('#labor'),'100');assert.equal(await page.inputValue('#other'),'50');
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert.deepEqual(errors,[]);
await page.close();console.log('Contractor Studio passed at '+width+'px');
}}finally{await browser.close();}
