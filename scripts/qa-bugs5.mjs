import { chromium } from 'playwright';
const b=await chromium.connectOverCDP('http://127.0.0.1:9222'); const p=await b.contexts()[0].newPage();
const out={};
const disable=async()=>p.evaluate(()=>{let st=document.getElementById('__qa'); if(!st){st=document.createElement('style');st.id='__qa';st.textContent='*,*::before,*::after{transition:none!important;animation:none!important}';document.head.appendChild(st);} document.querySelectorAll('[data-reveal-up]').forEach(e=>{e.style.opacity='1';e.style.transform='none';});});
for(const [w,h] of [[2560,1440],[1440,900]]){
 await p.setViewportSize({width:w,height:h});
 await p.goto('http://127.0.0.1:4321/industries/',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(200); await disable();
 out['industries_'+w]=await p.evaluate(()=>({directAnswer:(document.body.innerText.match(/SkyTel Industries — Direct Answer/g)||[]).length, h1:document.querySelector('h1')?.textContent?.trim(), overflow:document.documentElement.scrollWidth-window.innerWidth}));
 for(const r of ['/products/phone-numbers/','/products/cc-routes/']){
  await p.goto('http://127.0.0.1:4321'+r,{waitUntil:'domcontentloaded'}); await p.waitForTimeout(200); await disable();
  out[r+'_'+w]=await p.evaluate(()=>{
   const h1=document.querySelector('h1'); const svgs=[...document.querySelectorAll('main svg')].filter(s=>s.getBoundingClientRect().width>120).map(s=>{const r=s.getBoundingClientRect(); return {w:Math.round(r.width),h:Math.round(r.height)}});
   return {h1Left:Math.round(h1.getBoundingClientRect().left), h1Right:Math.round(h1.getBoundingClientRect().right), maxSvgH:Math.max(0,...svgs.map(s=>s.h)), svgs, overflow:document.documentElement.scrollWidth-window.innerWidth};
  });
 }
 // voice api contrast dark/light
 await p.goto('http://127.0.0.1:4321/products/voice-api/',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(200); await disable();
 for(const dark of [false,true]){
  await p.evaluate(d=>document.documentElement.classList.toggle('dark',d),dark); await p.waitForTimeout(80);
  out['voiceapi_'+w+'_'+(dark?'dark':'light')]=await p.evaluate(()=>{
   const cv=document.createElement('canvas'); cv.width=1; cv.height=1; const cx=cv.getContext('2d',{willReadFrequently:true});
   function parse(c){ cx.clearRect(0,0,1,1); cx.fillStyle='#000000'; cx.fillStyle=c; cx.fillRect(0,0,1,1); const d=cx.getImageData(0,0,1,1).data; return {r:d[0],g:d[1],b:d[2],a:d[3]/255}; }
   function lum(c){const s=[c.r,c.g,c.b].map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*s[0]+.7152*s[1]+.0722*s[2];}
   const h=[...document.querySelectorAll('h3')].find(e=>e.textContent.trim()==='Call Control'); const card=h.closest('div'); const cs=getComputedStyle(card), hs=getComputedStyle(h), ps=getComputedStyle(h.nextElementSibling);
   const bgRaw=parse(cs.backgroundColor), fg=parse(hs.color), pfg=parse(ps.color);
   // composite card alpha over nearest solid ancestor background
   let anc=card.parentElement, solidBg={r:255,g:255,b:255,a:1};
   while(anc){ const c=parse(getComputedStyle(anc).backgroundColor); if(c.a>=0.99){solidBg=c;break;} anc=anc.parentElement; }
   const bg={r:bgRaw.r*bgRaw.a+solidBg.r*(1-bgRaw.a), g:bgRaw.g*bgRaw.a+solidBg.g*(1-bgRaw.a), b:bgRaw.b*bgRaw.a+solidBg.b*(1-bgRaw.a), a:1};
   const ratio=(a,b)=>{const l1=lum(a),l2=lum(b);return (Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05)};
   return {bg:cs.backgroundColor,cardClass:card.className,headingRatio:+ratio(fg,bg).toFixed(2),bodyRatio:+ratio(pfg,bg).toFixed(2)};
  });
 }
 await p.evaluate(()=>document.documentElement.classList.remove('dark'));
 // footer
 await p.goto('http://127.0.0.1:4321/',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(200); await disable();
 out['footer_'+w]=await p.evaluate(()=>{
  const f=document.querySelector('footer'); const grid=f.querySelector('.grid'); const hs=[...grid.querySelectorAll(':scope > div > h3')].map(h=>Math.round(h.getBoundingClientRect().top));
  return {height:Math.round(f.getBoundingClientRect().height), columns:getComputedStyle(grid).gridTemplateColumns.split(' ').length, headingsSameRow:new Set(hs).size===1, cols:getComputedStyle(grid).gridTemplateColumns};
 });
}
console.log(JSON.stringify(out,null,1));
await p.close(); process.exit(0);
