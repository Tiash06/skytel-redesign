import { chromium } from 'playwright';
import { readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
const DIST=join(process.cwd(),'dist');
const routes=[];
async function walk(d){for(const e of await readdir(d,{withFileTypes:true})){const p=join(d,e.name); if(e.isDirectory())await walk(p); else if(e.name==='index.html'){const r='/'+relative(DIST,d).replace(/\\/g,'/')+'/'; if(!r.startsWith('/admin'))routes.push(r);}}}
await walk(DIST);
const b=await chromium.connectOverCDP('http://127.0.0.1:9222'); const ctx=b.contexts()[0]; const p=await ctx.newPage();
await p.goto('http://127.0.0.1:4321/',{waitUntil:'domcontentloaded'}); await p.evaluate(()=>localStorage.clear());
const bad=[]; const errors=[];
p.on('pageerror',e=>errors.push(e.message));
for(const r of routes){
 await p.goto('http://127.0.0.1:4321'+r,{waitUntil:'domcontentloaded',timeout:20000}).catch(()=>{});
 await p.waitForTimeout(40);
 for(const dark of [false,true]){
  await p.evaluate(d=>document.documentElement.classList.toggle('dark',d),dark);
  for(const w of [390,1440]){
   await p.setViewportSize({width:w,height:900});
   const sw=await p.evaluate(()=>document.documentElement.scrollWidth);
   if(sw>w+1) bad.push({r,w,dark,sw});
  }
 }
}
console.log(JSON.stringify({routes:routes.length,bad,errors:[...new Set(errors)].slice(0,10)},null,1));
await p.close(); process.exit(0);
