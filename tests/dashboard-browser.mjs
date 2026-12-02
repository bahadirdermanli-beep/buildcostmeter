import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.BASE_URL||'http://127.0.0.1:4321';
let ready=false;for(let i=0;i<30;i++){try{if((await fetch(base)).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,1000));}assert.ok(ready);
const browser=await chromium.launch();
try{for(const width of [390,1280]){
const page=await browser.newPage({viewport:{width,height:844},acceptDownloads:true});const errors=[];page.on('pageerror',e=>errors.push(e.message));
const records={'bcm-project-studio-v1':JSON.stringify([{id:'p',name:'Test project',budget:100,actual:120,items:[]}]),'bcm-contractor-studio-v1':JSON.stringify({bids:[{id:'b',values:{'bid-name':'Test bid'},quotes:[],purchases:[]}]}),'bcm-procurement-v1':JSON.stringify({lines:[{name:'Paint',actual:25}]}),'bcm-management-v1':JSON.stringify({project:'Test schedule',tasks:[{start:'2020-01-01',end:'2020-01-02',progress:50,budget:100,actual:60}]})};
assert.ok((await page.goto(base+'/dashboard/')).ok());await page.evaluate(r=>{for(const [k,v] of Object.entries(r))localStorage.setItem(k,v);},records);await page.click('#refresh');
assert.match(await page.locator('#projects').innerText(),/Over budget/);assert.match(await page.locator('#schedule').innerText(),/1 overdue/);
await page.selectOption('#project-select','p');await page.selectOption('#bid-select','b');await page.check('#include-purchases');await page.check('#include-schedule');await page.reload();
assert.equal(await page.inputValue('#project-select'),'p');assert.equal(await page.inputValue('#bid-select'),'b');assert.equal(await page.locator('#workspace progress').count(),4);assert.match(await page.locator('#workspace').innerText(),/must not be added together/);
await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));assert.match(await page.locator('#dashboard-report').innerText(),/Test project/);assert.equal((await page.pdf()).subarray(0,4).toString(),'%PDF');
const pending=page.waitForEvent('download');await page.click('#backup');assert.equal((await pending).suggestedFilename(),'buildcostmeter-backup.json');
assert.deepEqual(await page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),Object.keys(records)),records);
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert.deepEqual(errors,[]);await page.close();
}}finally{await browser.close();}
