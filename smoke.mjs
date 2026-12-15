import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium',args:['--no-sandbox']});
try {
 const p=await b.newPage({offline:true,viewport:{width:320,height:900}});
 const external=[];p.on('request',req=>{if(/^https?:/.test(req.url()))external.push(req.url());});
 await p.goto(pathToFileURL(resolve('dist/index.html')).href);
 await p.getByRole('button',{name:'نمونهٔ سالم'}).click();
 await p.waitForFunction(()=>document.querySelector('[data-testid=result0]')?.getAttribute('data-state')==='match');
 const canvas=p.locator('canvas');await p.waitForFunction(()=>{const c=document.querySelector('canvas');return c?.width>300&&c.getContext('2d').getImageData(52,104,300,75).data.some((v,i)=>i%4!==3 && v<200)});
 const before=await canvas.evaluate(c=>c.toDataURL());
 await p.getByRole('button',{name:'نمونهٔ معکوس'}).click();
 await p.waitForFunction(()=>document.querySelector('[data-testid=result0]')?.getAttribute('data-state')==='reversed');
 await p.waitForFunction(d=>document.querySelector('canvas')?.toDataURL()===d,before);
 await p.getByLabel('فایل PDF خودت (تا ۲۵ مگابایت)').setInputFiles('fixtures/third.pdf');
 await p.waitForFunction(()=>document.querySelector('[data-testid=extract]')?.textContent?.includes('456123'));
 await p.getByLabel('عبارت ۲').fill('٤٥٦١٢٣');
 await p.waitForFunction(()=>document.querySelector('[data-testid=result1]')?.getAttribute('data-state')==='match');
 assert.equal(await p.getByTestId('result0').getAttribute('data-state'),'missing');
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),320);
 assert.deepEqual(external,[]);
 console.log('Offline Chromium: matching PDF, reversed PDF, identical canvas pixels, local file, Arabic-Indic digits, 320px, zero HTTP requests.');
}finally{await b.close()}
