import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {getDocument,GlobalWorkerOptions,type PDFDocumentProxy} from 'pdfjs-dist';
import worker from 'pdfjs-dist/build/pdf.worker.min.mjs?raw';
import normal from './fixtures/normal.pdf?url';
import contrast from './fixtures/contrast.pdf?url';
import {compare} from './compare';
import './style.css';
GlobalWorkerOptions.workerSrc=URL.createObjectURL(new Blob([worker],{type:'text/javascript'}));
const names={match:'پیدا شد',missing:'پیدا نشد',reversed:'ترتیب معکوس پیدا شد',blank:'عبارتی وارد نشده'};
function App(){
 const [doc,S]=useState<PDFDocumentProxy|null>(null),[page,P]=useState(1),[text,T]=useState(''),[status,U]=useState('آماده'),[fields,F]=useState(['۱۲۳۴۵۶','','']);
 const canvas=useRef<HTMLCanvasElement>(null), active=useRef(0), opened=useRef<ReturnType<typeof getDocument>|null>(null);
 async function load(bytes:Promise<ArrayBuffer>){
   const current=++active.current; S(null); T(''); U('در حال باز کردن فایل…'); P(1);
   void opened.current?.destroy().catch(()=>{}); opened.current=null;
   try{const b=await bytes;if(current!==active.current)return;if(b.byteLength>25*1024*1024)throw new Error('size');
   const task=getDocument({data:new Uint8Array(b),useSystemFonts:true,disableFontFace:true,useWasm:false}); opened.current=task; const next=await task.promise;
   if(current!==active.current){void task.destroy().catch(()=>{});return;} S(next);
   }catch(e){if(current===active.current)U((e as Error).message==='size'?'حجم فایل باید کمتر از ۲۵ مگابایت باشد.':'فایل باز نشد؛ PDF خراب یا رمزدار پشتیبانی نمی‌شود.');}
 }
 useEffect(()=>{
  if(!doc)return;
  let alive=true; let render: ReturnType<Awaited<ReturnType<PDFDocumentProxy['getPage']>>['render']>|undefined;
  U('در حال استخراج…');T('');
  (async()=>{try{const p=await doc.getPage(page); if(!alive)return;
    const c=canvas.current, viewport=p.getViewport({scale:Math.min(1.3,800/p.getViewport({scale:1}).width)});
    if(c){c.width=viewport.width;c.height=viewport.height;render=p.render({canvas:c,viewport});void render.promise.catch(()=>{});}
    const x=await p.getTextContent();
    if(!alive)return;
    const value=x.items.flatMap(i=>'str' in i?[i.str+(i.hasEOL?'\n':' ')]:[]).join('').trim();
    T(value);U(value?'متن استخراج شد':'این صفحه لایهٔ متنی قابل استخراج ندارد. OCR انجام نمی‌شود.');
  }catch{if(alive)U('استخراج این صفحه ناموفق بود.');}})();
  return()=>{alive=false;render?.cancel();};
 },[doc,page]);
 return <main><header><span>ابزار آزمایشی · آفلاین</span><h1>آزمون کپی PDF فارسی</h1><p>ظاهر صفحه را با متنی که از همان صفحه استخراج می‌شود مقایسه کن.</p></header>
 <section aria-label="انتخاب فایل"><label htmlFor="file">فایل PDF خودت (تا ۲۵ مگابایت)</label><input id="file" type="file" accept=".pdf,application/pdf" onChange={e=>{const f=e.currentTarget.files?.[0];if(f)void load(f.size>25*1024*1024?Promise.reject(new Error('size')):f.arrayBuffer());}}/><div className="actions"><button onClick={()=>void load(fetch(normal).then(r=>r.arrayBuffer()))}>نمونهٔ سالم</button><button onClick={()=>void load(fetch(contrast).then(r=>r.arrayBuffer()))}>نمونهٔ معکوس</button></div>
 {doc&&<label>صفحه<select value={page} onChange={e=>P(+e.target.value)}>{Array.from({length:doc.numPages},(_,i)=><option key={i} value={i+1}>{i+1}</option>)}</select></label>}<p role="status">{status}</p></section>
 <div className="grid"><section><h2>نمای PDF</h2>{doc?<canvas ref={canvas} aria-label="پیش‌نمایش تصویری صفحه"/>:<p>هنوز صفحه‌ای باز نیست.</p>}</section>
 <section><h2>متن استخراج‌شده</h2><pre dir="auto" data-testid="extract">{text||'—'}</pre>
 <h2>عبارت‌های مورد انتظار</h2>{fields.map((f,i)=>{const s=compare(text,f);return <div className="field" key={i}><label htmlFor={'expect'+i}>عبارت {(i+1).toLocaleString('fa-IR')}</label><input id={'expect'+i} value={f} onChange={e=>F(fields.map((x,j)=>i===j?e.target.value:x))}/><output htmlFor={'expect'+i} data-testid={'result'+i} data-state={s}>{text?names[s]:'—'}</output></div>;})}</section></div>
 <footer>مقایسه فقط روی خروجی PDF.js انجام می‌شود؛ نتیجهٔ PDFخوان‌های دیگر ممکن است متفاوت باشد. هیچ فایلی ارسال نمی‌شود. این ابزار PDF را تغییر نمی‌دهد.</footer></main>;
}
createRoot(document.getElementById('root')!).render(<App/>);
