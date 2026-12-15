const { chromium } = require('playwright'); const fs=require('fs'); const B='http://localhost:'+process.env.PORT+'/'; const out={};
(async()=>{const b=await chromium.launch(); const p=await b.newPage({viewport:{width:375,height:812},reducedMotion:'reduce'});
await p.goto(B+'index.html'); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
out.skipActive=await p.evaluate(()=>document.activeElement.tagName+'#'+document.activeElement.id);
out.mainOutline=await p.evaluate(()=>getComputedStyle(document.querySelector('main')).outlineStyle);
await p.keyboard.press('Tab'); out.nextTabAfterSkip=await p.evaluate(()=>{const e=document.activeElement;return {text:(e.textContent||'').trim().replace(/\s+/g,' ').slice(0,40),insideMain:!!e.closest('main')}});
out.brandName=await p.evaluate(()=>{const a=document.querySelector('.brand');return {aria:a.getAttribute('aria-label'),svg:a.querySelector('svg').outerHTML.slice(0,90)}});
const snap=await p.locator('header .brand').ariaSnapshot().catch(e=>'n/a '+e.message); out.brandAriaSnapshot=snap;
out.footerLogo=await p.evaluate(()=>{const s=document.querySelector('.closing svg, footer svg[role="img"]');return s?s.getAttribute('role')+' '+s.getAttribute('aria-label'):null});
for(const pg of ['principles.html','how-it-works.html']){await p.goto(B+pg); await p.evaluate(()=>document.querySelectorAll('.reveal').forEach(e=>e.classList.add('is-visible')));
 const tw=await p.evaluate(()=>[...document.querySelectorAll('.table-wrap')].map(t=>({tab:t.tabIndex,role:t.getAttribute('role'),label:t.getAttribute('aria-label'),scrolls:t.scrollWidth>t.clientWidth})));
 const pre=await p.evaluate(()=>[...document.querySelectorAll('pre')].map(e=>({scrolls:e.scrollWidth>e.clientWidth,ws:getComputedStyle(e).whiteSpace})));
 let arrow=null; const sc=p.locator('.table-wrap').first(); if(await p.evaluate(()=>{const t=document.querySelector('.table-wrap');return t&&t.scrollWidth>t.clientWidth})){await sc.focus(); const before=await sc.evaluate(e=>e.scrollLeft); for(let i=0;i<5;i++) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300); const after=await sc.evaluate(e=>e.scrollLeft); arrow={before,after,focusOutline:await sc.evaluate(e=>getComputedStyle(e).outlineStyle+' '+getComputedStyle(e).outlineColor)};
  await sc.scrollIntoViewIfNeeded(); await p.screenshot({path:process.env.OUT+'/'+pg.replace('.html','')+'-mobile-table-focus.png'});}
 if(pg==='how-it-works.html'){await p.locator('pre').first().scrollIntoViewIfNeeded(); await p.screenshot({path:process.env.OUT+'/how-it-works-mobile-pre-wrap.png'});}
 out[pg]={tables:tw,pre,arrowScroll:arrow};}
fs.writeFileSync(process.env.OUT+'/t019-checks.json',JSON.stringify(out,null,1)); console.log(JSON.stringify(out,null,1)); await b.close();})();
