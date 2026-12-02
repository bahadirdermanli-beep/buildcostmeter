import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import fs from 'node:fs';
const wages=JSON.parse(fs.readFileSync('src/data/bls-wages.json','utf8'));
assert.equal(wages.records.length,510);
assert.equal(new Set(wages.records.map(r=>r.state+'|'+r.code)).size,510);
assert.equal(new Set(wages.records.map(r=>r.state)).size,51);
const base=process.env.BASE_URL||'http://127.0.0.1:4321';
let ready=false;
for(let i=0;i<30;i++){try{if((await fetch(base)).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,1000));}
assert.ok(ready,'Site not ready');
const browser=await chromium.launch();
const money=v=>v.toLocaleString('en-US',{style:'currency',currency:'USD'});
try{
for(const width of [390,1280]){
 const page=await browser.newPage({viewport:{width,height:844}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 assert.ok((await page.goto(base+'/project-studio/')).ok());
 await page.locator('#rows fieldset input').nth(4).fill('10000');
 await page.locator('#rows fieldset input').nth(5).fill('5000');
 await page.fill('#freight','450');await page.fill('#fees','250');await page.fill('#tax-rate','8');await page.fill('#reserve','10');await page.fill('#budget','20000');
 for(const [mode,tax] of [['materials',800],['materials-freight',836],['all',1236]]){
  await page.selectOption('#tax-base',mode);
  assert.equal(await page.locator('#tax-total').innerText(),money(tax));
  assert.equal(await page.locator('#total').innerText(),money((15700+tax)*1.1));
 }
 await page.reload();
 assert.equal(await page.inputValue('#freight'),'450');
 assert.equal(await page.inputValue('#tax-base'),'all');
 await page.locator('#studio-wages summary').click();
 const row=wages.records.find(r=>r.median>0);
 await page.selectOption('#wage-state',row.state);await page.selectOption('#wage-trade',row.code);
 await page.fill('#wage-hours','8');await page.fill('#wage-workers','2');await page.fill('#wage-burden','20');await page.fill('#wage-markup','15');
 const labor=row.median*16*1.2*1.15;
 assert.equal(await page.locator('#wage-total').innerText(),money(labor));
 await page.click('#wage-send');assert.ok(await page.locator('#pending-transfer').isVisible());
 await page.click('#accept-transfer');assert.equal(await page.locator('#rows fieldset').count(),2);
 assert.equal(await page.locator('#labor').innerText(),money(5000+Math.round(labor*100)/100));
 await page.reload();assert.equal(await page.locator('#rows fieldset').count(),2);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow');
 assert.deepEqual(errors,[]);
 await page.close();
 console.log('Project Studio browser checks passed at '+width+'px');
}
}finally{await browser.close();}
