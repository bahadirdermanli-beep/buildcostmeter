import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.BASE_URL||'http://127.0.0.1:4321';
let ready=false;for(let i=0;i<30;i++){try{if((await fetch(base)).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,1000));}assert.ok(ready);
const browser=await chromium.launch();
try{for(const width of [390,1280]){
const page=await browser.newPage({viewport:{width,height:844},acceptDownloads:true});const errors=[];page.on('pageerror',e=>errors.push(e.message));
assert.ok((await page.goto(base+'/procurement-studio/')).ok());
const t=id=>page.locator('#'+id).innerText();
assert.equal(await t('gross'),'110');assert.equal(await t('net'),'95');assert.match(await t('best'),/Supplier B.*1,437.90/);
await page.fill('#actual','1400');assert.match(await t('variance'),/37.90/);
await page.click('#new-line');await page.fill('#material','Paint');await page.fill('#required','20');assert.match(await t('plan-summary'),/quote needed/);
await page.reload();assert.equal(await page.inputValue('#material'),'Paint');await page.selectOption('#lines','0');assert.equal(await page.inputValue('#actual'),'1400');
await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));assert.match(await page.locator('#procurement-report').textContent(),/Drywall/);const pdf=await page.pdf();assert.equal(pdf.subarray(0,4).toString(),'%PDF');
const download=page.waitForEvent('download');await page.click('#export');assert.equal((await download).suggestedFilename(),'procurement-plan.csv');
await page.evaluate(()=>{localStorage.setItem('bcm-project-studio-v1',JSON.stringify([{name:'Test',items:[{description:'Tile',unit:'sq ft',qty:20,material:5}]}]));localStorage.setItem('bcm-contractor-studio-v1',JSON.stringify({bids:[{values:{'bid-name':'Bid'},purchases:[{name:'Wood',detail:'board',qty:12,rate:5}]}]}));});
await page.reload();await page.selectOption('#sources','0');page.once('dialog',d=>d.accept());await page.click('#import');assert.equal(await page.inputValue('#material'),'Tile');assert.equal(await page.inputValue('#unit'),'sq ft');
await page.selectOption('#sources','1');page.once('dialog',d=>d.accept());await page.click('#import');assert.equal(await page.inputValue('#material'),'Wood');assert.equal(await page.locator('#lines option').count(),4);
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert.deepEqual(errors,[]);await page.close();console.log('Procurement passed '+width);
}}finally{await browser.close();}
