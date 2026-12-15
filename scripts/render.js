// Renders PDFs and sharing images from build/print using headless Chromium (Playwright).
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const PRINT = path.join(ROOT, 'build', 'print');
const OUT = path.join(ROOT, 'dist');
const m = JSON.parse(fs.readFileSync(path.join(PRINT, 'manifest.json'), 'utf8'));
(async () => {
  const fallback = require('fs').existsSync(process.env.HOME + '/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome') ? process.env.HOME + '/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome' : undefined;
  let browser; try { browser = await chromium.launch(); } catch (e) { browser = await chromium.launch({ executablePath: fallback }); }
  const page = await browser.newPage();
  fs.mkdirSync(path.join(OUT, 'assets/downloads'), { recursive: true });
  fs.mkdirSync(path.join(OUT, 'assets/og'), { recursive: true });
  const pdf = async (src, dest, title) => {
    await page.goto('file://' + path.join(PRINT, src), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: path.join(OUT, dest), format: 'Letter', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true,
      displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;font-size:7.5pt;color:#7a7668;padding:0 0.9in;display:flex;justify-content:space-between;font-family:sans-serif"><span>${title}</span><span>Open concept proposal · <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>` });
    console.log('pdf', dest);
  };
  await pdf('master.html', m.downloads.proposal, 'OpenSeeds — Master Concept Proposal');
  await pdf('brief.html', m.downloads.brief, 'OpenSeeds — Philanthropic Concept Brief');
  for (const s of m.seeds) await pdf(`seed-${s.id}.html`, s.pdf, `OpenSeeds — Seed #${s.id}`);
  await page.setViewportSize({ width: 1200, height: 630 });
  const shot = async (src, dest) => {
    await page.goto('file://' + path.join(PRINT, src), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(OUT, dest), clip: { x: 0, y: 0, width: 1200, height: 630 } });
    console.log('png', dest);
  };
  await shot('og-openseeds.html', 'assets/og/openseeds.png');
  for (const s of m.seeds) await shot(`og-seed-${s.id}.html`, s.og);
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
