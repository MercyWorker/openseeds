const { chromium } = require('playwright'); const fs=require('fs');
const axe=fs.readFileSync('/tmp/tools/node_modules/axe-core/axe.min.js','utf8');
const B='http://localhost:8099/'; const pages=['index.html','explore.html','how-it-works.html','about.html','principles.html','stewardship.html','share.html','seeds/001-the-unseen-blessing.html','seeds/002-openseeds.html','404.html'];
const out={axe:[],overflow:[],console:[],links:{},keyboard:{},menu:{}};
(async()=>{const b=await chromium.launch();
for (const theme of ['light','dark']) for (const [vn,vp] of [['desktop',{width:1280,height:800}],['mobile',{width:375,height:812}]]){
 const ctx=await b.newContext({viewport:vp,colorScheme:theme,reducedMotion:'reduce'});
 for (const pg of pages){const p=await ctx.newPage(); p.on('console',m=>{if(m.type()==='error')out.console.push([theme,vn,pg,m.text()])}); p.on('pageerror',e=>out.console.push([theme,vn,pg,e.message]));
  await p.goto(B+pg,{waitUntil:'networkidle'});
  await p.evaluate(t=>{document.documentElement.setAttribute('data-theme',t);document.querySelectorAll('.reveal').forEach(e=>e.classList.add('is-visible'))},theme);
  await p.waitForTimeout(150);
  if(await p.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth)) out.overflow.push([theme,vn,pg]);
  await p.addScriptTag({content:axe}); const r=await p.evaluate(async()=>{const r=await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']});return r.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,ex:v.nodes.slice(0,3).map(n=>n.target.join(' ')+' :: '+(n.any[0]?.message||''))}))});
  out.axe.push({theme,vp:vn,page:pg,violations:r});
  if(!fs.existsSync(`/tmp/ev/${pg.replace(/\//g,'_').replace('.html','')}-${vn}-${theme}.png`)) await p.screenshot({path:`/tmp/ev/${pg.replace(/\//g,'_').replace('.html','')}-${vn}-${theme}.png`,fullPage:true});
  await p.close();}
 await ctx.close();}
const p=await b.newPage(); const seen=new Set();
for(const pg of pages){await p.goto(B+pg); const hs=await p.$$eval('a[href]',as=>as.map(a=>a.href)); hs.filter(h=>h.startsWith(B)).forEach(h=>seen.add(h.split('#')[0]));}
for(const h of seen){const r=await p.request.get(h); out.links[h.replace(B,'/')]=r.status();}
await p.setViewportSize({width:1280,height:800}); await p.goto(B+'index.html');
const seq=[]; for(let i=0;i<12;i++){await p.keyboard.press('Tab'); seq.push(await p.evaluate(()=>{const e=document.activeElement; const s=getComputedStyle(e); return (e.textContent.trim()||e.getAttribute('aria-label')||e.tagName).replace(/\s+/g,' ').slice(0,40)+' | outline '+s.outlineStyle+' '+s.outlineWidth+' '+s.outlineColor}));}
out.keyboard.sequence=seq;
await p.goto(B+'index.html'); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(300); out.keyboard.skipLink=await p.evaluate(()=>location.hash+' focus='+(document.activeElement.id||document.activeElement.tagName));
await p.setViewportSize({width:375,height:812}); await p.goto(B+'index.html');
const btn=p.locator('[data-menu-toggle]'); out.menu.before=await btn.getAttribute('aria-expanded');
await btn.focus(); await p.keyboard.press('Enter'); out.menu.afterEnter=await btn.getAttribute('aria-expanded'); out.menu.navVisible=await p.locator('.nav-list').first().isVisible();
await p.screenshot({path:'/tmp/ev/mobile-menu-open-light.png'});
await p.keyboard.press('Escape'); out.menu.afterEscape=await btn.getAttribute('aria-expanded'); out.menu.focusReturned=await p.evaluate(()=>document.activeElement.hasAttribute('data-menu-toggle'));
await p.goto(B+'index.html'); const tt=p.locator('[data-theme-toggle]'); out.themeToggleCount=await tt.count(); if(out.themeToggleCount){const a=await p.evaluate(()=>document.documentElement.dataset.theme); await tt.first().click(); out.themeToggle=a+' -> '+await p.evaluate(()=>document.documentElement.dataset.theme);}
fs.writeFileSync('/tmp/ev/results.json',JSON.stringify(out,null,1)); await b.close();})();
