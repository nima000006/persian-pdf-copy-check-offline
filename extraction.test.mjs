import {readFile} from 'node:fs/promises';
import {getDocument} from 'pdfjs-dist/legacy/build/pdf.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
for(const [file,expected] of [['normal','123456'],['contrast','654321'],['third','456123']]) {
 test(`PDF.js reads ${expected} from ${file}`, async()=>{
  const task=getDocument({data:new Uint8Array(await readFile(new URL(`./fixtures/${file}.pdf`,import.meta.url))),useWasm:false,standardFontDataUrl:new URL('./node_modules/pdfjs-dist/standard_fonts/',import.meta.url).pathname});
  try {const page=await (await task.promise).getPage(1);const text=(await page.getTextContent()).items.map(x=>x.str).join(' ');assert.match(text,new RegExp(`Tracking ID: *${expected}`));}
  finally {await task.destroy();}
 });
}
