const { chromium } = require('playwright'); const fs=require('fs');
const B='http://localhost:8099/';
function lum(rgb){const c=rgb.map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return +((Math.max(x,y)+.05)/(Math.min(x,y)+.05)).toFixed(2)};
(async()=>{const b=await chromium.launch(); const res=[];
for(const theme of ['light','dark']){const p=await b.newPage({viewport:{width:1280,height:800},colorScheme:theme,reducedMotion:'reduce'});
 for(const pg of ['index.html','stewardship.html','how-it-works.html']){await p.goto(B+pg); await p.evaluate(t=>document.documentElement.setAttribute('data-theme',t),theme);
  const n=await p.$$eval('a,button,[tabindex]',e=>e.length);
  for(let i=0;i<n+2;i++){await p.keyboard.press('Tab'); const d=await p.evaluate(()=>{const e=document.activeElement; if(!e||e===document.body) return null; const s=getComputedStyle(e);
    const parse=c=>c.match(/[\d.]+/g).slice(0,4).map(Number);
    let el=e.parentElement, bg=null; while(el){const c=parse(getComputedStyle(el).backgroundColor); if(c.length<4||c[3]>0.5){bg=c.slice(0,3);break} el=el.parentElement} if(!bg) bg=[255,255,255];
    return {t:(e.textContent.trim()||e.getAttribute('aria-label')||e.tagName).replace(/\s+/g,' ').slice(0,30),oc:parse(s.outlineColor).slice(0,3),ow:s.outlineWidth,os:s.outlineStyle,bg,zone:e.closest('.site-footer')?'footer':e.closest('.section--forest,.core-statement')?'forest':'main'}});
   if(!d) continue; d.ratio=ratio(d.oc,d.bg); res.push({theme,pg,...d});}
  // active nav underline
  const u=await p.evaluate(()=>{const a=document.querySelector('.nav-list a[aria-current="page"]'); return a?getComputedStyle(a).boxShadow:null}); res.push({theme,pg,activeNavShadow:u});}
 await p.close();}
const f=res.filter(r=>r.ratio!==undefined); const min={}; for(const r of f){const k=r.theme+'/'+r.zone; if(!min[k]||r.ratio<min[k].ratio) min[k]=r;}
fs.writeFileSync('/tmp/ev/focus-contrast.json',JSON.stringify({minByThemeZone:min,activeNav:res.filter(r=>r.activeNavShadow!==undefined),all:f},null,1));
console.log('stops measured',f.length); for(const k in min) console.log(k,min[k].ratio,min[k].t,'outline',min[k].oc,'on',min[k].bg,min[k].ow,min[k].os);
console.log(res.filter(r=>r.activeNavShadow!==undefined).map(r=>r.theme+' '+r.pg+' '+r.activeNavShadow).join('\n'));
// screenshot focus on header and footer link, light
const p=await b.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'}); await p.goto(B+'index.html');
for(let i=0;i<4;i++) await p.keyboard.press('Tab'); await p.screenshot({path:'/tmp/ev/keyboard-focus-light-nav.png',clip:{x:0,y:0,width:1280,height:160}});
await p.locator('.site-footer a').first().focus(); await p.keyboard.press('Tab'); await p.keyboard.press('Shift+Tab'); const bx=await p.evaluate(()=>{const r=document.activeElement.getBoundingClientRect();return {y:r.y}});
await p.screenshot({path:'/tmp/ev/keyboard-focus-light-footer.png',clip:{x:0,y:Math.max(0,bx.y-80),width:1280,height:200}});
await b.close();})();
