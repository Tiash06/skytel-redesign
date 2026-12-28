import { chromium } from 'playwright';
const b=await chromium.connectOverCDP('http://127.0.0.1:9222'); const p=await b.contexts()[0].newPage();
const routes=['/use-cases/ai-voice-whatsapp-agents/','/use-cases/outbound-contact-centers/','/use-cases/number-masking/','/use-cases/omnichannel-verification/','/use-cases/enterprise-sip-migration/'];
const out={diagrams:{},errors:[],forms:{}};
for(const w of [1440,390]){
 await p.setViewportSize({width:w,height:w===1440?900:844});
 for(const r of routes){
  await p.goto('http://127.0.0.1:4321'+r,{waitUntil:'domcontentloaded'}); await p.waitForTimeout(250);
  const x=await p.evaluate(()=>{
    const svg=document.querySelector('.im-frame svg');
    const txt=svg?svg.textContent.replace(/\s+/g,' ').trim():'';
    const bodyText=document.body.innerText;
    const rawCode=/&lt;code|<code class=/.test(bodyText);
    const svgRect=svg?svg.getBoundingClientRect():null;
    return {h1:document.querySelector('h1')?.textContent?.trim(),diagramText:txt,hasEscapedCode:rawCode,svgW:svgRect?Math.round(svgRect.width):0,svgH:svgRect?Math.round(svgRect.height):0,overflow:document.documentElement.scrollWidth-innerWidth};
  });
  out.diagrams[r+'_'+w]=x;
  if(x.hasEscapedCode) out.errors.push('raw code text on '+r);
 }
 // lead form on omnichannel page
 await p.goto('http://127.0.0.1:4321/use-cases/omnichannel-verification/',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(250);
 out.forms[w]=await p.evaluate(()=>{
   const form=document.querySelector('.lead-form');
   const email=form?.querySelector('input[name="work_email"]');
   const vol=form?.querySelector('select[name="monthly_volume"]');
   const turn=form?.querySelector('.cf-turnstile');
   const btn=form?.querySelector('button[type="submit"]');
   const rect=e=>e?e.getBoundingClientRect():null;
   const er=rect(email), vr=rect(vol), tr=rect(turn), br=rect(btn), fr=rect(form);
   return {formW:Math.round(fr?.width||0), emailW:Math.round(er?.width||0), volW:Math.round(vr?.width||0), emailBottom:Math.round(er?.bottom||0), volTop:Math.round(vr?.top||0), volBottom:Math.round(vr?.bottom||0), turnTop:Math.round(tr?.top||0), turnH:Math.round(tr?.height||0), btnW:Math.round(br?.width||0), stacked: !!(er&&vr&&er.bottom<=vr.top+1), clipped: vol?vol.scrollWidth>vol.clientWidth+1:null, overflow:document.documentElement.scrollWidth-innerWidth};
 });
}
console.log(JSON.stringify(out,null,1));
await p.close(); process.exit(0);
