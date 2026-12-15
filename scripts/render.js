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
    // Fail rather than silently falling back to system fonts.
    const loaded = await page.evaluate(async () => { await document.fonts.ready; return [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/["']/g, '')); });
    for (const fam of ['Source Serif 4', 'Figtree']) if (!loaded.includes(fam)) throw new Error(`${src}: font "${fam}" did not load (loaded: ${loaded.join(', ') || 'none'})`);
    // Page footers are CSS @page margin boxes, so they use the page's embedded Figtree instead of the machine's sans-serif font.
    const q = (t) => JSON.stringify(String(t));
    const box = "font-family: 'Figtree', sans-serif; font-size: 7.5pt; color: #7a7668;";
    await page.addStyleTag({ content: `@page { @bottom-left { content: ${q(title)}; ${box} } @bottom-right { content: "Open concept proposal · " counter(page) "/" counter(pages); ${box} } }` });
    await page.pdf({ path: path.join(OUT, dest), format: 'Letter', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
    // Inventory the embedded fonts: only the OFL PDF fonts are allowed.
    const names = [...new Set([...fs.readFileSync(path.join(OUT, dest)).toString('latin1').matchAll(/\/FontName\s*\/(?:[A-Z]{6}\+)?([A-Za-z0-9-]+)/g)].map(x => x[1]))];
    const bad = names.filter(n => !/^(SourceSerif4|Figtree)/.test(n));
    if (bad.length || !names.some(n => n.startsWith('SourceSerif4')) || !names.some(n => n.startsWith('Figtree'))) throw new Error(`${dest}: unexpected embedded fonts: ${names.join(', ')}`);
    console.log('pdf', dest, '·', names.join(', '));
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
