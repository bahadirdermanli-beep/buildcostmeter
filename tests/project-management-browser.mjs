import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.BASE_URL||'http://127.0.0.1:4321';
let ready=false;for(let i=0;i<30;i++){try{if((await fetch(base)).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,1000));}assert.ok(ready);
const browser=await chromium.launch();
try{for(const width of [390,1280]){
const page=await browser.newPage({viewport:{width,height:844},acceptDownloads:true});const errors=[];page.on('pageerror',e=>errors.push(e.message));
assert.ok((await page.goto(base+'/project-management-studio/')).ok());
const row=i=>page.locator('#tasks .fields').nth(i);
const fill=(i,n,v)=>row(i).locator('input').nth(n).fill(v);
await fill(0,0,'Foundation');await fill(0,1,'2025-01-01');await fill(0,2,'2025-01-03');await fill(0,3,'100');await fill(0,4,'4');await fill(0,5,'100');await fill(0,6,'120');
await page.click('#add');await fill(1,0,'Framing');await fill(1,1,'2025-01-02');await fill(1,2,'2025-01-04');await fill(1,4,'4');
assert.match(await page.locator('#resources').innerText(),/Capacity exceeded by 3/);assert.match(await page.locator('#budget').innerText(),/Over budget by \$20.00/);
await row(1).locator('select').selectOption({index:1});assert.match(await page.locator('#dependency-status').innerText(),/1 tasks/);
await row(0).locator('select').selectOption({index:1});assert.match(await page.locator('#dependency-status').innerText(),/Circular/);await row(0).locator('select').selectOption('');
page.once('dialog',d=>d.accept());await page.click('#schedule');assert.equal(await row(1).locator('input').nth(1).inputValue(),'2025-01-04');assert.equal(await row(1).locator('input').nth(2).inputValue(),'2025-01-06');assert.match(await page.locator('#summary').innerText(),/50.0%/);
await page.reload();assert.equal(await row(1).locator('input').nth(1).inputValue(),'2025-01-04');
await page.evaluate(()=>{localStorage.setItem('bcm-project-studio-v1',JSON.stringify([{name:'P',items:[{description:'Tile'}]}]));localStorage.setItem('bcm-contractor-studio-v1',JSON.stringify({bids:[{values:{'bid-name':'B'},purchases:[{name:'Wood'}]}]}));localStorage.setItem('bcm-procurement-v1',JSON.stringify({lines:[{name:'Paint'}]}));});await page.reload();
for(let i=0;i<3;i++){await page.selectOption('#sources',String(i));page.once('dialog',d=>d.accept());await page.click('#import');}assert.equal(await page.locator('#tasks .fields').count(),5);
await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));assert.match(await page.locator('#management-report').textContent(),/Procure: Paint/);assert.equal((await page.pdf()).subarray(0,4).toString(),'%PDF');
const download=page.waitForEvent('download');await page.click('#csv');assert.equal((await download).suggestedFilename(),'construction-schedule.csv');
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert.deepEqual(errors,[]);await page.close();console.log('Management passed '+width);
}}finally{await browser.close();}
