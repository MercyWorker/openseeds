#!/usr/bin/env node
// OpenSeeds static site generator. No database, no server: content files in, static HTML out.
// Usage: node build.js   (set "siteUrl" in site.config.json once a real public address exists)
const fs = require('fs');
const path = require('path');
const { marked } = require('marked');
const { esc, icon, logo, treeArt, ecosystemDiagram } = require('./lib/ui');
const C = require('./lib/content');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'dist');
const PRINT = path.join(ROOT, 'build', 'print');
const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));
const SITE = (process.env.SITE_URL || config.siteUrl || '').replace(/\/+$/, '');
const abs = (p) => (SITE ? `${SITE}/${p.replace(/^\/+/, '')}` : null);

// ---------- Load seeds ----------
const seedDir = path.join(ROOT, 'content', 'seeds');
const REQUIRED = ['id', 'slug', 'title', 'shortDescription', 'proposalFile', 'contributor', 'datePublished', 'categories', 'keywords', 'status'];
const seeds = fs.readdirSync(seedDir).filter(f => f.endsWith('.json')).sort().map(f => {
  const s = JSON.parse(fs.readFileSync(path.join(seedDir, f), 'utf8'));
  for (const k of REQUIRED) if (s[k] == null || s[k] === '') throw new Error(`${f}: missing required field "${k}"`);
  if (!config.statuses[s.status]) throw new Error(`${f}: unknown status "${s.status}"`);
  if (!/^\d{3,}$/.test(s.id)) throw new Error(`${f}: id must be digits like "003"`);
  const g = s.gratitude || {};
  // Gratitude details are shown only when a beneficiary is named, verified and evidence is public.
  s.gratitudeActive = Boolean(g.xrpAddress && g.verified && g.beneficiary && g.verificationEvidenceUrl);
  if (g.xrpAddress && !/^r[1-9A-HJ-NP-Za-km-z]{24,34}$/.test(g.xrpAddress)) throw new Error(`${f}: xrpAddress does not look like a classic XRP Ledger address`);
  s.proposalHtml = marked.parse(fs.readFileSync(path.join(seedDir, s.proposalFile), 'utf8'));
  s.url = `seeds/${s.slug}.html`;
  s.pdf = `assets/downloads/openseeds-seed-${s.id}.pdf`;
  s.og = `assets/og/seed-${s.id}.png`;
  s.statusLabel = config.statuses[s.status].label;
  return s;
});
const byId = Object.fromEntries(seeds.map(s => [s.id, s]));
const categories = [...new Set(seeds.flatMap(s => s.categories))].sort();

// ---------- Layout ----------
const NAV = [
  ['index.html', 'Home'], ['start.html', 'Start Here'], ['explore.html', 'Explore Seeds'], ['how-it-works.html', 'How It Works'],
  ['stewardship.html', 'Stewardship'], ['principles.html', 'Founding Principles'], ['about.html', 'About'], ['share.html', 'Share the Vision']
];
const DOWNLOADS = {
  proposal: 'assets/downloads/openseeds-master-concept-proposal.pdf',
  brief: 'assets/downloads/openseeds-philanthropic-concept-brief.pdf'
};

function head({ title, description, pagePath, rel, ogImage, jsonld = [], type = 'website' }) {
  const canonical = abs(pagePath === 'index.html' ? '' : pagePath);
  const img = abs(ogImage) || rel + ogImage;
  return `<!doctype html>
<html lang="${config.language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${canonical ? `<link rel="canonical" href="${esc(canonical)}">` : ''}
<meta name="theme-color" content="#1f3b2d">
<meta property="og:site_name" content="OpenSeeds">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
${canonical ? `<meta property="og:url" content="${esc(canonical)}">` : ''}
<meta property="og:image" content="${esc(img)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(img)}">
<link rel="icon" href="${rel}assets/favicon.svg" type="image/svg+xml">
<link rel="alternate" type="application/atom+xml" title="OpenSeeds — newly published seeds" href="${rel}feed.xml">
<link rel="preconnect" href="https://api.fontshare.com" crossorigin>
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=gambetta@400,401,500,501&display=swap"><link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap">
<link rel="stylesheet" href="${rel}assets/style.css">
<script>(function(){try{if(window.matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.setAttribute('data-theme','dark');else document.documentElement.setAttribute('data-theme','light');}catch(e){}})();</script>
<script src="${rel}assets/qrcode.js" defer></script>
<script src="${rel}assets/site.js" defer></script>
${jsonld.map(j => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
</head>`;
}

function header(rel, current) {
  return `<a class="skip-link" href="#main">Skip to content</a>
<div class="concept-notice" role="note"><div class="wrap"><strong>Open concept proposal.</strong> <span>${esc(C.notice.replace('OpenSeeds is currently an open concept proposal. ', ''))}</span> <a href="${rel}about.html#transparency">Learn more</a></div></div>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="${rel}index.html" aria-label="OpenSeeds home">${logo('')}<span>OpenSeeds</span></a>
    <nav id="site-nav" class="site-nav" aria-label="Primary">
      <ul class="nav-list">${NAV.map(([href, label]) => `<li><a href="${rel}${href}"${current === href ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul>
    </nav>
    <button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-label="Switch theme">${icon('moon', 'i-moon')}${icon('sun', 'i-sun')}</button>
    <button class="icon-btn menu-toggle" type="button" data-menu-toggle aria-controls="site-nav" aria-expanded="false" aria-label="Open menu">${icon('menu')}</button>
  </div>
</header>`;
}

function footer(rel) {
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="closing">
      ${logo('OpenSeeds logo')}
      <p class="closing__statement">${esc(config.foundingStatement)}</p>
      <p class="closing__name">OpenSeeds</p>
      <p class="closing__tagline">${esc(config.tagline)}</p>
    </div>
    <div class="footer-grid">
      <div>
        <h2>About this site</h2>
        <p>${esc(C.notice)}</p>
        <p>Original concept contributor: ${esc(config.originalContributor)}. Concept text released under <a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="license noopener" target="_blank">CC0 1.0</a>. No accounts, no tracking cookies, no analytics.</p>
      </div>
      <div>
        <h2>Explore</h2>
        <ul>${NAV.map(([h, l]) => `<li><a href="${rel}${h}">${l}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h2>Downloads &amp; feeds</h2>
        <ul>
          <li><a href="${rel}${DOWNLOADS.proposal}" download>Master concept proposal (PDF)</a></li>
          <li><a href="${rel}${DOWNLOADS.brief}" download>Philanthropic concept brief (PDF)</a></li>
          <li><a href="${rel}feed.xml">New seeds feed (Atom)</a></li>
          ${SITE ? `<li><a href="${rel}sitemap.xml">Sitemap</a></li>` : ''}
        </ul>
      </div>
    </div>
  </div>
</footer>`;
}

function page({ file, title, description, body, current, ogImage = 'assets/og/openseeds.png', jsonld = [], type }) {
  const depth = file.split('/').length - 1;
  const rel = '../'.repeat(depth);
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [] };
  const html = `${head({ title, description, pagePath: file, rel, ogImage, jsonld, type })}
<body>
${header(rel, current)}
<main id="main">
${body(rel)}
</main>
${footer(rel)}
</body>
</html>`;
  const out = path.join(OUT, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  return crumbs;
}

// ---------- Components ----------
const statusBadge = (s) => `<span class="status" title="${esc(config.statuses[s.status].description)}">${esc(s.statusLabel)}</span>`;
function seedCard(s, rel) {
  return `<article class="seed-card reveal" data-seed-id="${s.id}">
  <span class="seed-card__id">Seed #${s.id}</span>
  <h3><a href="${rel}${s.url}">${esc(s.title)}</a></h3>
  <p>${esc(s.shortDescription)}</p>
  <div class="seed-card__meta">${statusBadge(s)}${s.categories.map(c => `<span class="tag">${esc(c)}</span>`).join('')}</div>
</article>`;
}

function passTheSeed({ rel, url, title, text, qrName, heading = 'Pass the Seed Along', intro = true }) {
  const configured = abs(url) || '';
  return `<section class="pass-seed reveal" aria-labelledby="pass-${qrName}" data-share data-share-title="${esc(title)}" data-share-text="${esc(text)}" data-qr-name="${esc(qrName)}"${configured ? ` data-share-url="${esc(configured)}"` : ''}>
  <div class="pass-seed__grid">
    <div>
      <h2 id="pass-${qrName}">${esc(heading)}</h2>
      ${intro ? `<p>You may not be the person meant to develop this idea, but you may know someone who is.</p>
      <p>Share this seed with someone whose gifts, resources or imagination could help it grow.</p>` : `<p>${esc(text)}</p>`}
      <ul class="share-list" aria-label="Share options">
        <li><a class="btn btn--ghost btn--sm" data-share-link="facebook" href="https://www.facebook.com/sharer/sharer.php" target="_blank" rel="noopener">Facebook</a></li>
        <li><a class="btn btn--ghost btn--sm" data-share-link="linkedin" href="https://www.linkedin.com/sharing/share-offsite/" target="_blank" rel="noopener">LinkedIn</a></li>
        <li><a class="btn btn--ghost btn--sm" data-share-link="x" href="https://x.com/intent/post" target="_blank" rel="noopener">X</a></li>
        <li><a class="btn btn--ghost btn--sm" data-share-link="email" href="mailto:">${icon('mail')}Email</a></li>
        <li><button class="btn btn--ghost btn--sm" type="button" data-copy-link>${icon('link')}Copy link</button></li>
        <li><button class="btn btn--primary btn--sm" type="button" data-native-share hidden>${icon('share-2')}Share…</button></li>
      </ul>
      <div class="field share-url"><label for="share-url-${qrName}">Direct link</label><input id="share-url-${qrName}" type="text" readonly value=""></div>
      <p class="share-status" role="status" aria-live="polite"></p>
    </div>
    <div class="qr" data-qr>
      <div class="qr__code" aria-hidden="false"></div>
      <p>QR code for <span data-qr-url>this page</span></p>
      <div class="actions"><button class="btn btn--ghost btn--sm" type="button" data-qr-png>${icon('download')}PNG</button><button class="btn btn--ghost btn--sm" type="button" data-qr-svg>${icon('download')}SVG</button></div>
    </div>
  </div>
</section>`;
}

function gratitudeBlock(s) {
  const g = s.gratitude || {};
  if (s.gratitudeActive) {
    return `<div class="box"><h3>Optional gratitude</h3>
    <p>${esc(g.beneficiary)} has designated the XRP Ledger address below. Giving is entirely optional and changes nothing about access to this idea.</p>
    <p><code>${esc(g.xrpAddress)}</code>${g.destinationTag ? `<br>Destination tag: <code>${esc(g.destinationTag)}</code>` : ''}</p>
    <p class="small muted">Verification: <a href="${esc(g.verificationEvidenceUrl)}" target="_blank" rel="noopener">public evidence published by the beneficiary</a>. The recipient alone is responsible for applicable financial, tax, charitable-fundraising and legal obligations. OpenSeeds never receives, holds or distributes funds. ${esc(C.givingStatement)}</p></div>`;
  }
  return `<div class="box"><h3>Optional gratitude</h3>
  <p>No receiving address has been designated for this seed. Nothing here accepts or requests money.</p>
  <p class="small muted">If an independent founder or nonprofit someday establishes this project, it may publish its own verified XRP Ledger address here. ${esc(C.givingStatement)} <a href="../how-it-works.html#gratitude">How the gratitude model works</a>.</p></div>`;
}

// ---------- Pages ----------
const site = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'OpenSeeds', description: C.overview, inLanguage: 'en', ...(SITE ? { url: SITE + '/' } : {}) };

// Home
page({
  file: 'index.html', current: 'index.html',
  title: 'OpenSeeds — Open-Source Ideas for Humanity | A Philanthropic Innovation Commons',
  description: 'OpenSeeds is an open concept for a philanthropic innovation commons: ideas freely shared, independently developed and voluntarily supported for the benefit of humanity.',
  jsonld: [site],
  body: (rel) => `
<section class="hero">
  <div class="wrap hero__grid">
    <div>
      <span class="eyebrow">An open concept proposal</span>
      <h1>What if the world’s greatest ideas didn’t have to <em>belong</em> to the people who imagined them?</h1>
      <p class="lede">${esc(C.heroText)}</p>
      <div class="actions">
        <a class="btn btn--primary" href="${rel}explore.html">${icon('sprout')}Explore the Seeds</a>
        <a class="btn btn--ghost" href="${rel}about.html#vision">Read the Vision</a>
        <a class="btn btn--ghost" href="${rel}share.html">${icon('share-2')}Share This Concept</a>
        <a class="btn btn--quiet" href="${rel}${DOWNLOADS.proposal}" download>${icon('download')}Download the Proposal (PDF)</a>
      </div>
      <p class="hero__statement">${esc(config.foundingStatement)}</p>
    </div>
    <div class="hero__art">${treeArt({ seed: 11 })}</div>
  </div>
</section>

<section class="section section--surface" aria-labelledby="problem-h">
  <div class="wrap split split--wide-left">
    <div class="reveal">
      <span class="eyebrow">The problem</span>
      <h2 id="problem-h" style="font-size:var(--text-2xl);margin-bottom:var(--space-6)">Good ideas often stay unplanted.</h2>
      ${C.problem.map(p => `<p>${esc(p)}</p>`).join('')}
    </div>
    <div class="reveal">
      <p class="pull pull--gold">${esc(C.philosophy)}</p>
      <p class="muted" style="margin-top:var(--space-5)">${esc(C.problemAim)}</p>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="eco-h">
  <div class="wrap">
    <div class="section-head reveal">
      <span class="eyebrow">The ecosystem</span>
      <h2 id="eco-h">Five complementary gifts.</h2>
      <p class="lede">${esc(C.overview)}</p>
    </div>
    <div class="eco">
      <div class="reveal">${ecosystemDiagram()}</div>
      <div class="reveal">
        <ol class="roles">${C.roles.map((r, i) => `<li><span class="n">${i + 1}</span><div><h3>${r.name}</h3><p>${esc(r.text)}</p></div></li>`).join('')}</ol>
        <p class="callout">${esc(C.rolesNote)}</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--surface" aria-labelledby="how-h">
  <div class="wrap">
    <div class="section-head reveal"><span class="eyebrow">How it works</span><h2 id="how-h">Plant. Cultivate. Nourish. Harvest.</h2></div>
    ${stagesList()}
    <p class="statement reveal">${esc(C.stagesStatement)}</p>
    <p style="text-align:center;margin-top:var(--space-6)"><a class="btn btn--quiet" href="${rel}how-it-works.html">See how each stage works ${icon('arrow-right')}</a></p>
  </div>
</section>

<section class="section" aria-labelledby="seeds-h">
  <div class="wrap">
    <div class="section-head reveal"><span class="eyebrow">The Seed Library</span><h2 id="seeds-h">The first seeds.</h2><p class="lede">Each seed is a published idea with its own permanent page. Anyone may explore, adapt or build it. No permission required.</p></div>
    <div class="seed-grid">${seeds.map(s => seedCard(s, rel)).join('')}</div>
    <p style="margin-top:var(--space-8)"><a class="btn btn--ghost" href="${rel}explore.html">${icon('search')}Search the Seed Library</a></p>
  </div>
</section>

<section class="section section--forest" aria-labelledby="inv-h">
  <div class="wrap split">
    <div class="reveal">
      <span class="eyebrow">An invitation</span>
      <h2 id="inv-h" style="font-size:var(--text-2xl)">To those who have the resources to grow something meaningful.</h2>
    </div>
    <div class="reveal">
      <p class="lede">OpenSeeds seeks to inspire a new relationship between ideas, human gifts and financial resources. ${esc(C.councilWealth)}</p>
      <p class="muted">No council, foundation or partner exists yet. This is an open invitation to explore establishing one, independently.</p>
      <div class="actions" style="margin-top:var(--space-6)">
        <a class="btn btn--ghost" style="color:#f5ecd5;border-color:rgba(245,236,213,.45)" href="${rel}stewardship.html#invitation">Read the invitation</a>
        <a class="btn btn--quiet" style="color:#f5ecd5" href="${rel}${DOWNLOADS.brief}" download>${icon('download')}Philanthropic brief (PDF)</a>
      </div>
    </div>
  </div>
</section>`
});

function stagesList() {
  return `<ol class="stages">${C.stages.map((s, i) => `<li class="stage reveal"><div class="stage__mark">${icon(s.icon)}</div><div><span class="stage__step">Stage ${i + 1}</span><h3>${s.name}</h3><p>${esc(s.text)}</p></div></li>`).join('')}</ol>`;
}

function pageHero({ eyebrow, title, lede, art = true, seed = 3 }) {
  return `<section class="page-hero"><div class="wrap"><span class="eyebrow">${esc(eyebrow)}</span><h1>${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}</div>${art ? `<div class="page-hero__art" aria-hidden="true">${treeArt({ seed, label: '' }).replace('role="img"', 'aria-hidden="true"')}</div>` : ''}</section>`;
}

// Explore
const seedIndex = Object.fromEntries(seeds.map(s => [s.id, { id: s.id, title: s.title, shortDescription: s.shortDescription, categories: s.categories, keywords: s.keywords, beneficiaries: s.beneficiaries || [], contributor: s.contributor, status: s.status }]));
page({
  file: 'explore.html', current: 'explore.html',
  title: 'Explore Seeds — The OpenSeeds Library of Open Ideas for Social Good',
  description: 'Search the OpenSeeds library of freely shared concepts for technology for social good, responsible AI and philanthropic innovation. Every seed has a permanent page.',
  jsonld: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'The Seed Library', description: 'A searchable directory of openly shared concepts.', hasPart: seeds.map(s => ({ '@type': 'CreativeWork', name: s.title, ...(abs(s.url) ? { url: abs(s.url) } : {}) })) }],
  body: (rel) => `
${pageHero({ eyebrow: 'The Seed Library', title: 'Explore the seeds.', lede: 'A growing directory of ideas released for anyone to explore, develop and support. Every seed has its own permanent, shareable page.', seed: 5 })}
<section class="section--tight section" data-library>
  <div class="wrap">
    <form class="library-tools" role="search" onsubmit="return false">
      <div class="field search-field"><label for="seed-search">Search seeds</label>${icon('search')}<input id="seed-search" type="search" placeholder="Try “ministry”, “AI” or “#002”" autocomplete="off"></div>
      <div class="field"><label for="seed-category">Category</label><select id="seed-category"><option value="">All categories</option>${categories.map(c => `<option>${esc(c)}</option>`).join('')}</select></div>
      <div class="field"><label for="seed-status">Status</label><select id="seed-status"><option value="">All statuses</option>${Object.entries(config.statuses).map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join('')}</select></div>
    </form>
    <p class="library-count" role="status" aria-live="polite">Showing ${seeds.length} seeds</p>
    <div class="seed-grid">${seeds.map(s => seedCard(s, rel)).join('')}</div>
    <div class="empty-state" hidden><p>No seeds match that search yet.</p><button class="btn btn--ghost btn--sm" type="button" data-reset>Clear search</button></div>
    <script type="application/json" id="seed-index">${JSON.stringify(seedIndex).replace(/</g, '\\u003c')}</script>
  </div>
</section>
<section class="section section--surface section--tight" aria-labelledby="status-h">
  <div class="wrap">
    <h2 id="status-h" style="font-size:var(--text-xl);margin-bottom:var(--space-3)">What the statuses mean</h2>
    <p class="muted" style="max-width:40rem">A status is assigned only when public information supports it. Every seed starts as an Open Concept.</p>
    <ul class="status-legend">${Object.values(config.statuses).map(v => `<li><strong>${esc(v.label)}</strong><span class="muted">${esc(v.description)}</span></li>`).join('')}</ul>
  </div>
</section>`
});

// Seed pages
for (const s of seeds) {
  const ld = {
    '@context': 'https://schema.org', '@type': 'CreativeWork', name: `${s.title} — OpenSeeds Seed #${s.id}`, headline: s.title,
    description: s.shortDescription, abstract: s.shortDescription, keywords: s.keywords.join(', '), genre: s.categories.join(', '),
    author: { '@type': 'Person', name: s.contributor }, datePublished: s.datePublished, dateModified: s.dateModified || s.datePublished,
    license: s.license?.url, inLanguage: 'en', isAccessibleForFree: true, creativeWorkStatus: s.statusLabel,
    ...(abs(s.url) ? { url: abs(s.url), image: abs(s.og) } : {}), isPartOf: { '@type': 'WebSite', name: 'OpenSeeds' }
  };
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', ...(abs('') ? { item: abs('') } : {}) },
    { '@type': 'ListItem', position: 2, name: 'Explore Seeds', ...(abs('explore.html') ? { item: abs('explore.html') } : {}) },
    { '@type': 'ListItem', position: 3, name: s.title }] };
  const dash = '<span class="muted">Not yet established</span>';
  page({
    file: s.url, current: 'explore.html', ogImage: s.og, type: 'article', jsonld: [ld, crumbs],
    title: `${s.title} — Seed #${s.id} | OpenSeeds`,
    description: s.shortDescription.length > 158 ? s.shortDescription.slice(0, 155).replace(/\s+\S*$/, '') + '…' : s.shortDescription,
    body: (rel) => `
<article>
  <header class="seed-hero"><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${rel}index.html">Home</a> / <a href="${rel}explore.html">Explore Seeds</a> / <span aria-current="page">Seed #${s.id}</span></nav>
    <span class="eyebrow">Seed #${s.id} · ${s.categories.map(esc).join(' · ')}</span>
    <h1>${esc(s.title)}</h1>
    ${s.subtitle ? `<p class="subtitle">${esc(s.subtitle)}</p>` : ''}
    <p class="lede">${esc(s.shortDescription)}</p>
    <div class="seed-card__meta" style="padding-top:var(--space-5)">${statusBadge(s)}<span class="tag">${esc(s.contributorRole || 'Original idea contributor')}: ${esc(s.contributor)}</span></div>
  </div></header>
  <div class="section section--tight"><div class="wrap seed-layout">
    <div>
      <div class="prose">${s.proposalHtml}</div>
      ${s.workflow === 'ministry' ? ministrySection() : ''}
      ${s.id === '002' ? `<div class="prose" style="margin-top:var(--space-12)"><h2>The principles travel with it</h2><p>Implementations are encouraged, never required, to carry the <a href="${rel}principles.html">twelve Founding Principles</a> forward and to keep the <a href="${rel}stewardship.html">stewardship council</a> independent of any single donor or contributor.</p></div>` : ''}
      <div class="prose" style="margin-top:var(--space-12)">
        <h2>Licensing</h2>
        <p>${esc(s.license.scope)} Dedicated under <a href="${esc(s.license.url)}" rel="license noopener" target="_blank">${esc(s.license.name)}</a>. Attribution is not required; voluntary acknowledgment is welcome. <a href="${rel}principles.html#ip">Ideas versus implementations</a>.</p>
        <h2>If you build on this seed</h2>
        <p>You don’t need to ask, register or report back. If you’d like others to find your work, you may link to this page or mention “OpenSeeds Seed #${s.id}” in your project. <a href="${rel}how-it-works.html#observation">How growth can be noticed</a>.</p>
      </div>
      <div style="margin-top:var(--space-8)">${gratitudeBlock(s)}</div>
      ${passTheSeed({ rel, url: s.url, title: `${s.title} — an open seed from OpenSeeds`, text: s.shortDescription, qrName: `openseeds-seed-${s.id}` })}
      ${s.related?.length ? `<section style="margin-top:var(--space-16)" aria-labelledby="rel-h"><h2 id="rel-h" style="font-size:var(--text-xl);margin-bottom:var(--space-6)">Related seeds</h2><div class="seed-grid">${s.related.map(id => byId[id]).filter(Boolean).map(r => seedCard(r, rel)).join('')}</div></section>` : ''}
    </div>
    <aside class="seed-facts" aria-labelledby="facts-h">
      <h2 id="facts-h">Seed record</h2>
      <dl>
        <dt>Seed number</dt><dd>#${s.id}</dd>
        <dt>Status</dt><dd>${esc(s.statusLabel)}</dd>
        <dt>Original idea contributor</dt><dd>${esc(s.contributor)}</dd>
        <dt>Published</dt><dd><time datetime="${s.datePublished}">${new Date(s.datePublished + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time></dd>
        <dt>Category</dt><dd>${s.categories.map(esc).join(', ')}</dd>
        <dt>Potential beneficiaries</dt><dd>${(s.beneficiaries || []).map(esc).join('; ')}</dd>
        <dt>Proposed social impact</dt><dd>${esc(s.proposedImpact)}</dd>
        <dt>Independent founder</dt><dd>${s.independentFounder ? esc(s.independentFounder) : dash}</dd>
        <dt>Project website</dt><dd>${s.projectWebsite ? `<a href="${esc(s.projectWebsite)}" target="_blank" rel="noopener">${esc(s.projectWebsite)}</a>` : dash}</dd>
        <dt>Source-code repository</dt><dd>${s.repository ? `<a href="${esc(s.repository)}" target="_blank" rel="noopener">${esc(s.repository)}</a>` : dash}</dd>
        <dt>Designated beneficiary</dt><dd>${s.gratitudeActive ? esc(s.gratitude.beneficiary) : '<span class="muted">None designated</span>'}</dd>
        <dt>Concept license</dt><dd><a href="${esc(s.license.url)}" rel="license noopener" target="_blank">${esc(s.license.name)}</a></dd>
        <dt>Keywords</dt><dd>${s.keywords.map(esc).join(', ')}</dd>
      </dl>
      <div class="actions">
        <a class="btn btn--primary btn--sm" href="${rel}${s.pdf}" download>${icon('file-text')}Download proposal (PDF)</a>
        <a class="btn btn--ghost btn--sm" href="${rel}${s.og}" download>${icon('download')}Sharing image (PNG)</a>
      </div>
    </aside>
  </div></div>
</article>`
  });
}

function ministrySection() {
  return `<section class="prose" style="max-width:none;margin-top:var(--space-12)" aria-labelledby="wf-h">
  <div class="core-statement"><p>AI-assisted. <span>Human-delivered.</span> Love-centered.</p></div>
  <h2 id="wf-h">A proposed ministry workflow</h2>
  <p style="max-width:var(--prose)">A conceptual flow, not a working product. People make every decision that matters; the AI only suggests.</p>
  <ol class="workflow">${C.ministryWorkflow.map(w => `<li class="${w.human ? 'is-human' : ''}"><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p><span class="who">${esc(w.who)}</span></li>`).join('')}</ol>
  <div class="workflow-legend" aria-hidden="true"><span class="h">A person decides or acts</span><span>Software assists</span></div>
  <h2 style="margin-top:var(--space-12)">Safeguards</h2>
  <ul class="safeguards">${C.ministrySafeguards.map(t => `<li>${icon('shield-check')}<span>${esc(t)}</span></li>`).join('')}</ul>
</section>`;
}

// How it works
page({
  file: 'how-it-works.html', current: 'how-it-works.html',
  title: 'How OpenSeeds Works — An Open Innovation Ecosystem for Social Impact',
  description: 'How a seed grows in the OpenSeeds concept: plant, cultivate, nourish and harvest. Five voluntary roles, an optional gratitude model and how independent growth can be noticed.',
  body: (rel) => `
${pageHero({ eyebrow: 'How it works', title: 'Nobody has to own the entire process.', lede: 'Four stages, five roles, and no single gatekeeper. Each person contributes what they have and steps back when they choose.', seed: 21 })}
<section class="section" aria-labelledby="stages-h">
  <div class="wrap">
    <h2 id="stages-h" class="visually-hidden">The four stages</h2>
    ${stagesList()}
    <p class="statement reveal">${esc(C.stagesStatement)}</p>
  </div>
</section>
<section class="section section--surface" aria-labelledby="roles-h">
  <div class="wrap eco">
    <div class="reveal">${ecosystemDiagram()}</div>
    <div class="reveal">
      <span class="eyebrow">The roles</span>
      <h2 id="roles-h" style="font-size:var(--text-xl);margin-bottom:var(--space-6)">Complementary, never compulsory.</h2>
      <ol class="roles">${C.roles.map((r, i) => `<li><span class="n">${i + 1}</span><div><h3>${r.name}</h3><p>${esc(r.text)}</p></div></li>`).join('')}</ol>
      <p class="callout">${esc(C.rolesNote)}</p>
    </div>
  </div>
</section>
<section class="section" id="gratitude" aria-labelledby="grat-h">
  <div class="wrap split">
    <div class="reveal">
      <span class="eyebrow">Optional XRP support</span>
      <h2 id="grat-h" style="font-size:var(--text-2xl);margin-bottom:var(--space-6)">A decentralized model for voluntary gratitude.</h2>
      <p class="pull pull--gold">${esc(C.givingStatement)}</p>
    </div>
    <div class="reveal">
      <p>Each independently established project may optionally designate its own verified public XRP Ledger receiving address. The address may belong to an authorized project founder, nonprofit organization or other legitimate designated beneficiary, and is configured per project.</p>
      <p>OpenSeeds does not receive, control, distribute or hold funds. There is no OpenSeeds token, no trading, no exchange, no custody and no payment processing.</p>
      <h3 style="margin:var(--space-6) 0 var(--space-3)">Giving is never required to</h3>
      <ul class="safeguards" style="grid-template-columns:1fr 1fr">${C.givingNeverRequired.map(t => `<li>${icon('check')}<span>${esc(t)}</span></li>`).join('')}</ul>
      <div class="box" style="margin-top:var(--space-6)">
        <h3>No promise of return</h3>
        <p>Gifts are gratitude, not investment. There is no promise of investment returns, financial appreciation, ownership shares or profit participation.</p>
      </div>
      <div class="box">
        <h3>Shown only when verified</h3>
        <p>No address appears on any seed until a legitimate beneficiary has been established, verified and appropriately authorized, with public evidence of that verification. Today, <strong>no seed has a designated address</strong>.</p>
        <p class="small muted">Recipients are independently responsible for applicable financial, tax, charitable-fundraising and legal obligations in their jurisdictions. Only a public receiving address is ever published; private keys and recovery phrases must never be shared with anyone. <a href="https://xrpl.org/docs/concepts/accounts" target="_blank" rel="noopener">About XRP Ledger accounts</a>.</p>
      </div>
    </div>
  </div>
</section>
<section class="section section--surface" id="observation" aria-labelledby="obs-h">
  <div class="wrap">
    <div class="section-head reveal">
      <span class="eyebrow">Passive observation</span>
      <h2 id="obs-h">Watching what grows, without owning it.</h2>
      <p class="lede">The original contributor hopes to see what grows without becoming responsible for its development. Independent projects may optionally reference a seed’s permanent address or repository, which makes public growth discoverable in ordinary ways.</p>
    </div>
    <div class="table-wrap reveal"><table class="compare">
      <thead><tr><th scope="col">Where growth may appear</th><th scope="col">How it can be noticed</th></tr></thead>
      <tbody>${C.discovery.map(d => `<tr><th scope="row">${esc(d.name)}</th><td>${esc(d.text)}${d.name === 'GitHub forks' ? ` <a href="https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/about-forks" target="_blank" rel="noopener">About forks</a>.` : ''}</td></tr>`).join('')}</tbody>
    </table></div>
    <div class="split" style="margin-top:var(--space-10)">
      <div class="box reveal"><h3>No reporting required</h3><p>Projects never need to report their activities to the original contributor. There are no support tickets, moderation queues or mandatory check-ins.</p></div>
      <div class="box reveal"><h3>Not everything can be seen</h3><p>Many implementations will be private, offline or simply unannounced. That is fine. Not every independent implementation can be tracked, and none needs to be.</p></div>
    </div>
    <h3 style="margin:var(--space-10) 0 var(--space-3)">An optional line to include in your project</h3>
    <pre><code>Inspired by OpenSeeds Seed #001, “The Unseen Blessing”${abs(byId['001'].url) ? ` — ${abs(byId['001'].url)}` : ''}</code></pre>
  </div>
</section>`
});

// Stewardship
page({
  file: 'stewardship.html', current: 'stewardship.html',
  title: 'Stewardship — A Proposed Independent Council for Philanthropic Innovation | OpenSeeds',
  description: 'A proposed, not yet established, independent stewardship council for OpenSeeds, and an open invitation to philanthropists and foundation leaders to explore creating it.',
  body: (rel) => `
${pageHero({ eyebrow: 'Independent governance', title: 'A council that could steward what grows.', lede: 'The Stewards would provide transparent governance, ethical oversight and preservation of the founding principles. This council is a proposal. It has not been established and has no members.', seed: 33 })}
<section class="section" aria-labelledby="council-h">
  <div class="wrap">
    <div class="section-head reveal">
      <span class="label-hypo">Hypothetical composition</span>
      <h2 id="council-h">Who a future council could include.</h2>
      <p class="lede">These are categories of perspective, not people. No individual or organization has been invited, approached or committed.</p>
    </div>
    <ul class="council reveal">${C.council.map(c => `<li><strong>${esc(c.name)}</strong><span class="muted">${esc(c.text)}</span></li>`).join('')}</ul>
    <div class="split" style="margin-top:var(--space-12)">
      <div class="reveal"><p class="pull">${esc(C.councilWealth)}</p></div>
      <div class="reveal">
        <h3 style="margin-bottom:var(--space-3)">Principles a council could adopt</h3>
        <ul>
          <li>Seats balanced so that no single donor, sector or contributor holds exclusive authority</li>
          <li>Published conflict-of-interest rules, decisions and finances</li>
          <li>Community representatives with real voting weight</li>
          <li>Independent legal and financial counsel</li>
          <li>Term limits and an open process for renewal</li>
        </ul>
        <div class="box" style="margin-top:var(--space-6)"><h3>The original contributor’s role</h3><p>${esc(C.councilContributor)}</p></div>
      </div>
    </div>
  </div>
</section>
<section class="section section--forest" id="invitation" aria-labelledby="invite-h">
  <div class="wrap">
    <div class="section-head reveal">
      <span class="eyebrow">Philanthropic outreach</span>
      <h2 id="invite-h">An Invitation to Those Who Have the Resources to Grow Something Meaningful</h2>
    </div>
    <div class="split">
      <div class="reveal">
        <p class="lede">OpenSeeds seeks to inspire a new relationship between ideas, human gifts and financial resources.</p>
        <p>If you are a philanthropist, foundation leader, technology innovator or resource provider, you are invited to independently explore the proposed ecosystem: establish a council, fund a seed library, support a cultivator, or build your own version.</p>
        <p>You do not need permission. You would act under your own legal, ethical and fiduciary responsibilities, and you would owe nothing to the original contributor.</p>
      </div>
      <div class="reveal">
        <h3 style="margin-bottom:var(--space-3)">The brief is written for</h3>
        <ul>
          <li>Philanthropic leaders and private foundations</li>
          <li>Technology executives and responsible AI organizations</li>
          <li>Social impact organizations and nonprofit leaders</li>
          <li>Universities and open-source communities</li>
        </ul>
        <p class="small" style="color:#c9c2ad">OpenSeeds has no existing relationship with any of these groups and does not contact anyone automatically. Share the brief only with people you choose.</p>
        <div class="actions" style="margin-top:var(--space-5)"><a class="btn btn--primary" style="background:#f3ead2;color:#1f3b2d" href="${rel}${DOWNLOADS.brief}" download>${icon('download')}Download the philanthropic concept brief</a></div>
      </div>
    </div>
  </div>
</section>`
});

// Principles
page({
  file: 'principles.html', current: 'principles.html',
  title: 'Founding Principles — Human Dignity, Consent and Open Collaboration | OpenSeeds',
  description: 'The twelve founding principles of the OpenSeeds concept, how CC0 applies to shared ideas versus software, and the biblical inspiration behind the original vision.',
  body: (rel) => `
${pageHero({ eyebrow: 'Founding principles', title: 'Twelve commitments.', lede: 'These principles are meant to travel with every implementation. They describe how the ecosystem should behave, not what anyone must believe.', seed: 44 })}
<section class="section" aria-labelledby="pr-h">
  <div class="wrap"><h2 id="pr-h" class="visually-hidden">The principles</h2><ol class="principles">${C.principles.map(p => `<li class="reveal">${esc(p)}</li>`).join('')}</ol></div>
</section>
<section class="section section--surface" id="ip" aria-labelledby="ip-h">
  <div class="wrap">
    <div class="section-head reveal"><span class="eyebrow">Intellectual property</span><h2 id="ip-h">Sharing an idea is not the same as licensing software.</h2>
    <p class="lede">CC0 is the preferred public-domain dedication for original concept materials whose contributors have explicitly authorized their release.</p></div>
    <div class="table-wrap reveal"><table class="compare">
      <thead><tr><th scope="col"></th><th scope="col">An openly shared idea</th><th scope="col">A software implementation</th></tr></thead>
      <tbody>
        <tr><th scope="row">What it is</th><td>A written concept: the problem, the approach, the principles.</td><td>Actual code, designs, artwork and documentation someone creates.</td></tr>
        <tr><th scope="row">Who decides the terms</th><td>The person who wrote the concept, by dedicating it (for example under CC0).</td><td>Whoever writes the software, through their own chosen license.</td></tr>
        <tr><th scope="row">On OpenSeeds</th><td>Seed texts are dedicated under CC0 by their original contributors.</td><td>Not covered by the seed’s CC0 dedication. Each builder licenses their own work.</td></tr>
        <tr><th scope="row">Attribution</th><td>Not required under CC0. Voluntary acknowledgment is welcome.</td><td>Depends on the license the builder chooses.</td></tr>
      </tbody>
    </table></div>
    <div class="split" style="margin-top:var(--space-10)">
      <div class="box reveal"><h3>What OpenSeeds can’t do</h3><p>OpenSeeds cannot release intellectual property belonging to other people. Only the person who holds the rights to a concept can dedicate it. Ideas that include someone else’s protected work are not accepted as seeds.</p></div>
      <div class="box reveal"><h3>Read the dedication</h3><p>The <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">CC0 1.0 summary</a> and the <a href="https://creativecommons.org/publicdomain/zero/1.0/legalcode.en" target="_blank" rel="noopener">full legal code</a> are published by Creative Commons. This page is not legal advice.</p></div>
    </div>
  </div>
</section>
<section class="section" id="inspiration" aria-labelledby="insp-h">
  <div class="wrap split">
    <div class="reveal">
      <span class="eyebrow">Optional reading</span>
      <h2 id="insp-h" style="font-size:var(--text-xl);margin-bottom:var(--space-5)">The Inspiration Behind the Vision</h2>
      <p class="muted">These biblical principles inspire the original contributor’s vision. Participation in OpenSeeds is open to everyone, regardless of religious affiliation, denomination, worldview or background. Religious agreement is never a condition of participation; the values are meant to show up in how the ecosystem behaves.</p>
    </div>
    <ul class="verses reveal">${C.verses.map(v => `<li><cite>${esc(v.ref)}</cite><span>${esc(v.text)}</span></li>`).join('')}</ul>
  </div>
</section>`
});

// About
page({
  file: 'about.html', current: 'about.html',
  title: 'About OpenSeeds — Ideas Are Seeds, Not Possessions',
  description: 'About the OpenSeeds concept and a message from its original idea contributor, Brian Allen Gano, on sharing ideas without controlling what grows from them.',
  jsonld: [{ '@context': 'https://schema.org', '@type': 'AboutPage', name: 'About OpenSeeds', mainEntity: { '@type': 'Person', name: config.originalContributor, description: 'Original concept contributor of OpenSeeds' } }],
  body: (rel) => `
${pageHero({ eyebrow: 'About', title: 'An idea released to grow.', lede: `${esc(C.overview)}`, seed: 55 })}
<section class="section" id="vision" aria-labelledby="vision-h">
  <div class="wrap split split--wide-left">
    <div class="prose reveal">
      <h2 id="vision-h">The vision</h2>
      <p>${esc(C.philosophy)} An idea is not diminished when someone else plants it. Often it is the only way it ever grows.</p>
      ${C.problem.map(p => `<p>${esc(p)}</p>`).join('')}
      <p>${esc(C.problemAim)}</p>
      ${C.contributorIntent.map(p => `<p>${esc(p)}</p>`).join('')}
    </div>
    <div class="reveal">
      <div class="box"><h3>OpenSeeds at a glance</h3>
        <dl class="small" style="margin:0;display:grid;gap:.6rem">
          <div><dt class="muted">Founding statement</dt><dd style="margin:0">${esc(config.foundingStatement)}</dd></div>
          <div><dt class="muted">Original concept contributor</dt><dd style="margin:0">${esc(config.originalContributor)}</dd></div>
          <div><dt class="muted">Current form</dt><dd style="margin:0">A static concept website with two published seeds</dd></div>
          <div><dt class="muted">Organization</dt><dd style="margin:0">None established</dd></div>
        </dl>
      </div>
    </div>
  </div>
</section>
<section class="section section--surface" id="message" aria-labelledby="letter-h">
  <div class="wrap">
    <div class="letter reveal">
      <span class="eyebrow">A message from the original idea contributor</span>
      <h2 id="letter-h">${esc(C.letterTitle)}</h2>
      ${C.letter.map(p => `<p>${esc(p)}</p>`).join('')}
      <div class="verse">${C.letterVerse.map(l => `<p>${esc(l)}</p>`).join('')}</div>
      <p class="sig">— ${esc(config.originalContributor)}</p>
    </div>
  </div>
</section>
<section class="section" id="transparency" aria-labelledby="tr-h">
  <div class="wrap split">
    <div class="reveal">
      <span class="eyebrow">Transparency</span>
      <h2 id="tr-h" style="font-size:var(--text-xl);margin-bottom:var(--space-5)">What OpenSeeds is, and is not, today.</h2>
      <p class="lede">${esc(C.notice)}</p>
    </div>
    <div class="reveal">
      <p>There are no founders, council members, investors, partners, testimonials, financial contributions, wallet addresses, development teams, traffic figures or impact statistics to report, and none are implied anywhere on this site. Anything hypothetical is labeled as such.</p>
      <p>This website is a lightweight static presentation: no accounts, no registration, no database, no analytics, no payments and no collection of personal information. Its original work is dedicated to the public domain under CC0 1.0; third-party icons, scripts and fonts keep their own licenses (<a href="${rel}licenses/THIRD_PARTY_NOTICES.txt">third-party notices</a>).</p>
      ${config.repositoryUrl ? `<p>The website’s source code and seed texts are public on GitHub at <a href="${esc(config.repositoryUrl)}" target="_blank" rel="noopener">${esc(config.repositoryUrl.replace(/^https:\/\//, ''))}</a>. Anyone may copy or fork it.</p>` : ''}
      <div class="box" id="name"><h3>About the name</h3><p class="small">Other, unrelated projects use similar names, including the seed-commons initiative <a href="https://www.opensourceseeds.org/en" target="_blank" rel="noopener">OpenSourceSeeds</a>, the <a href="https://osseeds.org/" target="_blank" rel="noopener">Open Source Seed Initiative</a>, the <a href="https://we-are-ols.org/openseeds/" target="_blank" rel="noopener">Open Seeds</a> mentorship program from OLS, the <a href="https://github.com/openseed-cc" target="_blank" rel="noopener">OpenSeed</a> open-source funding project, and an idea marketplace at <a href="https://openseeds.net/" target="_blank" rel="noopener">openseeds.net</a>. This concept is not affiliated with any of them.</p></div>
    </div>
  </div>
</section>`
});

// Start here (T-012: newcomer introduction; draft PR for review)
page({
  file: 'start.html', current: 'start.html',
  title: 'Start Here — What OpenSeeds Is and How to Use a Seed',
  description: 'A plain-language introduction for newcomers: what OpenSeeds is and is not, what a seed is, and what you can do with a published seed such as Seed #001.',
  body: (rel) => `
${pageHero({ eyebrow: 'Start here', title: 'OpenSeeds is a small website that gives ideas away.', lede: 'Each idea is written up as a “seed”: a short, plain description of something that could help people. Anyone may take a seed and build on it. You don’t need permission, and you don’t have to report back.', seed: 21 })}
<section class="section" aria-labelledby="isnot-h">
  <div class="wrap split">
    <div class="prose reveal">
      <h2 id="isnot-h">What OpenSeeds is, and isn’t</h2>
      <p><strong>It is</strong> a simple concept website with ${seeds.length === 2 ? 'two' : seeds.length} published seeds. It has no accounts, no sign-up, no cookies and no analytics. Its fonts load from an outside font service, and the site is hosted on Vercel, which, like any web host, handles each visit.</p>
      <p><strong>It isn’t</strong> an organization, a nonprofit, a company, a funding or investment platform, or a cryptocurrency service. No council, team or partners exist yet. Some pages describe ideas for those things, and they are labelled as proposals.</p>
    </div>
    <div class="prose reveal">
      <h2>What is a “seed”?</h2>
      <p>A seed is an idea written down so someone else can grow it. Each seed page has:</p>
      <ul>
        <li><strong>What the idea is</strong>, and why it might matter.</li>
        <li><strong>What it must never do</strong>: the safeguards the idea depends on.</li>
        <li><strong>Open questions</strong>, left for whoever explores it.</li>
        <li><strong>A status</strong> that says how far it has got, as far as OpenSeeds knows. OpenSeeds doesn’t track who uses its seeds, so someone could be building one without the site knowing.</li>
      </ul>
      <p>The person who shares a seed isn’t promising to build it, run it or support it.</p>
    </div>
  </div>
</section>
<section class="section section--surface" aria-labelledby="use-h">
  <div class="wrap">
    <div class="prose reveal">
      <h2 id="use-h">What can I do with a seed?</h2>
      <p>Take <a href="${rel}seeds/001-the-unseen-blessing.html">Seed #001, The Unseen Blessing</a>, as an example. It imagines a tool that helps churches, ministries, nonprofits and community groups remember to care for people. The AI only drafts suggestions, and a real person reviews and delivers every message. With a seed like this you could:</p>
      <ol>
        <li><strong>Read it and pass it on.</strong> Every seed has a printable PDF, a QR code and a share link.</li>
        <li><strong>Use the seed itself.</strong> The original seed material is shared under <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">CC0 1.0</a>, a public-domain dedication, so you can copy, adapt or translate it without asking.</li>
        <li><strong>Build something from it.</strong> A developer, a ministry or a student project could design their own version. Whatever they build is theirs, and they choose its licence.</li>
        <li><strong>Consider the safeguards.</strong> We strongly encourage anyone building from this seed to keep its safeguards: informed, revocable consent; data minimisation; human review before anything is delivered; no unsolicited mass messaging; and referral to qualified people in sensitive situations. These are ethical commitments, not conditions of the licence.</li>
        <li><strong>Say where it came from, if you like.</strong> A line such as “Inspired by OpenSeeds Seed #001” is welcome but never required.</li>
      </ol>
    </div>
  </div>
</section>
<section class="section" aria-labelledby="cc0-h">
  <div class="wrap split">
    <div class="prose reveal">
      <h2 id="cc0-h">How CC0 and the safeguards fit together</h2>
      <ul>
        <li><strong>CC0 covers the original seed material.</strong> It applies to what OpenSeeds’ contributor has the rights to dedicate, and it lets anyone use that material for any purpose. It doesn’t cover other people’s work, trademarks, separately licensed items, or software someone builds from a seed. OpenSeeds can’t give away what it doesn’t own.</li>
        <li><strong>The safeguards are ethical commitments, not conditions of the CC0 licence.</strong> OpenSeeds can’t legally require them. They describe what a trustworthy version should do, and they’re part of what makes the idea worth building.</li>
        <li><strong>People stay in charge, by design.</strong> Seed #001 proposes that the AI only drafts and a human decides: nothing would be sent automatically, and people should be able to change their preferences, pause contact or ask for deletion at any time. This describes the idea, not a running OpenSeeds service.</li>
        <li><strong>Giving is never required.</strong> “${esc(C.givingStatement)}”</li>
      </ul>
    </div>
    <div class="reveal">
      <div class="box"><h3>A simple path for newcomers</h3>
        <ol class="small">
          <li><strong>Read one seed.</strong> <a href="${rel}seeds/001-the-unseen-blessing.html">Seed #001</a> is a good start, and it’s a short read.</li>
          <li><strong>Ask yourself one question:</strong> “Who would this help, and what would have to be true for it to be safe?”</li>
          <li><strong>Choose your step,</strong> and stop whenever you like: share it with someone who might care, print the PDF for a conversation, explore one of its open questions, or build your own version.</li>
        </ol>
        <p class="small muted">${esc(C.rolesNote)}</p>
        <p><a class="btn btn--primary btn--sm" href="${rel}explore.html">${icon('sprout')}Explore the Seeds</a></p>
      </div>
    </div>
  </div>
</section>`
});

// Share the vision
page({
  file: 'share.html', current: 'share.html',
  title: 'Share the Vision — Pass OpenSeeds Along | Downloads, QR Codes and Images',
  description: 'Share the OpenSeeds concept with people whose gifts could help it grow. Download the master proposal, the philanthropic brief, seed PDFs, sharing images and QR codes.',
  body: (rel) => `
${pageHero({ eyebrow: 'Share the vision', title: 'Seeds travel when people carry them.', lede: 'OpenSeeds has no marketing budget, mailing list or outreach team, by design. It grows only when someone decides to pass it along.', seed: 66 })}
<section class="section section--tight"><div class="wrap">
  ${passTheSeed({ rel, url: 'index.html', title: 'OpenSeeds — ideas freely planted, possibilities collectively grown', text: C.heroText, qrName: 'openseeds', heading: 'Share OpenSeeds', intro: false })}
</div></section>
<section class="section section--tight" aria-labelledby="dl-h"><div class="wrap">
  <h2 id="dl-h" style="font-size:var(--text-xl);margin-bottom:var(--space-6)">Downloads</h2>
  <ul class="downloads">
    <li><a class="download" href="${rel}${DOWNLOADS.proposal}" download>${icon('file-text')}<strong>Master concept proposal</strong><span>The full OpenSeeds concept, principles and both seeds · PDF</span></a></li>
    <li><a class="download" href="${rel}${DOWNLOADS.brief}" download>${icon('file-text')}<strong>Philanthropic concept brief</strong><span>A short brief for foundations, philanthropists and institutions · PDF</span></a></li>
    ${seeds.map(s => `<li><a class="download" href="${rel}${s.pdf}" download>${icon('file-text')}<strong>Seed #${s.id}: ${esc(s.title)}</strong><span>Printable seed proposal · PDF</span></a></li>`).join('')}
  </ul>
  <h2 style="font-size:var(--text-xl);margin:var(--space-12) 0 var(--space-6)">Sharing images</h2>
  <ul class="downloads">
    <li><a class="download" href="${rel}assets/og/openseeds.png" download><img class="og-preview" src="${rel}assets/og/openseeds.png" alt="OpenSeeds sharing image with the founding statement" width="1200" height="630" loading="lazy" decoding="async"><strong>OpenSeeds</strong><span>1200 × 630 PNG</span></a></li>
    ${seeds.map(s => `<li><a class="download" href="${rel}${s.og}" download><img class="og-preview" src="${rel}${s.og}" alt="Sharing image for Seed #${s.id}, ${esc(s.title)}" width="1200" height="630" loading="lazy" decoding="async"><strong>Seed #${s.id}</strong><span>1200 × 630 PNG</span></a></li>`).join('')}
  </ul>
  <p class="small muted" style="margin-top:var(--space-6)">Every seed page also has its own QR code. QR codes always encode the page’s real address${SITE ? '' : ' as you are viewing it'}.</p>
</div></section>
<section class="section section--surface section--tight" aria-labelledby="seeds2-h"><div class="wrap">
  <h2 id="seeds2-h" style="font-size:var(--text-xl);margin-bottom:var(--space-6)">Share a specific seed</h2>
  <div class="seed-grid">${seeds.map(s => seedCard(s, rel)).join('')}</div>
</div></section>`
});

// 404
page({
  file: '404.html', current: '', title: 'Page not found | OpenSeeds', description: 'This page could not be found on the OpenSeeds concept site.',
  body: (rel) => `${pageHero({ eyebrow: 'Not found', title: 'This seed hasn’t been planted.', lede: `The page you were looking for doesn’t exist. <a href="${rel}explore.html">Explore the seeds</a> or <a href="${rel}index.html">return home</a>.`, art: false })}`
});

// ---------- Static assets ----------
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'src/assets/style.css'), path.join(OUT, 'assets/style.css'));
fs.copyFileSync(path.join(ROOT, 'src/assets/site.js'), path.join(OUT, 'assets/site.js'));
fs.copyFileSync(path.join(ROOT, 'node_modules/qrcode-generator/dist/qrcode.js'), path.join(OUT, 'assets/qrcode.js'));
// Third-party license notices travel with the published site (MIT and ISC require the notice in copies).
fs.mkdirSync(path.join(OUT, 'licenses'), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'THIRD_PARTY_NOTICES.md'), path.join(OUT, 'licenses', 'THIRD_PARTY_NOTICES.txt'));
fs.copyFileSync(path.join(ROOT, 'LICENSE'), path.join(OUT, 'licenses', 'OPENSEEDS-CC0-1.0.txt'));
for (const f of fs.readdirSync(path.join(ROOT, 'licenses'))) fs.copyFileSync(path.join(ROOT, 'licenses', f), path.join(OUT, 'licenses', f));
// PDF fonts (SIL OFL 1.1): the font files and their license texts must stay together (OFL-FAQ 1.7/1.8).
// Every file must exist and match fonts/SHA256SUMS byte for byte (fonts/README.md says where they came from).
{
  const sums = fs.readFileSync(path.join(ROOT, 'fonts', 'SHA256SUMS'), 'utf8').trim().split('\n').map(l => l.match(/^([0-9a-f]{64})\s+\*?(.+)$/));
  if (!sums.length || sums.some(x => !x)) throw new Error('fonts/SHA256SUMS: expected lines of "<sha256>  <file>"');
  const listed = new Set(sums.map(x => x[2]));
  for (const f of fs.readdirSync(path.join(ROOT, 'fonts'))) if (/\.(ttf|otf|txt)$/.test(f) && !listed.has(f)) throw new Error(`fonts/${f} is not listed in fonts/SHA256SUMS`);
  for (const [, hash, f] of sums) {
    const file = path.join(ROOT, 'fonts', f);
    if (!fs.existsSync(file)) throw new Error(`fonts/: missing ${f} (see fonts/README.md)`);
    if (require('crypto').createHash('sha256').update(fs.readFileSync(file)).digest('hex') !== hash) throw new Error(`fonts/${f} does not match fonts/SHA256SUMS`);
  }
}
for (const f of ['SourceSerif4-OFL.txt', 'Figtree-OFL.txt']) fs.copyFileSync(path.join(ROOT, 'fonts', f), path.join(OUT, 'licenses', f));
// Fail the build if a pinned package's bundled license no longer matches the committed copy.
const lucideVer = require(path.join(ROOT, 'node_modules/lucide-static/package.json')).version;
const lucideCopy = path.join(ROOT, 'licenses', `lucide-static-${lucideVer}-LICENSE.txt`);
if (!fs.existsSync(lucideCopy) || fs.readFileSync(lucideCopy, 'utf8') !== fs.readFileSync(path.join(ROOT, 'node_modules/lucide-static/LICENSE'), 'utf8')) throw new Error(`licenses/: add lucide-static-${lucideVer}-LICENSE.txt copied from node_modules/lucide-static/LICENSE`);
const qrVer = require(path.join(ROOT, 'node_modules/qrcode-generator/package.json')).version;
if (!fs.existsSync(path.join(ROOT, 'licenses', `qrcode-generator-${qrVer}-LICENSE.txt`))) throw new Error(`licenses/: add qrcode-generator-${qrVer}-LICENSE.txt from the upstream js${qrVer} tag`);
fs.writeFileSync(path.join(OUT, 'assets/favicon.svg'), logo('OpenSeeds').replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"').replace(/currentColor/g, '#1f3b2d').replace(/var\(--color-bg, #f7f2e7\)/g, '#f7f2e7').replace(/class="logo-node"/g, 'fill="#b08a3e"'));
fs.writeFileSync(path.join(OUT, 'assets/logo.svg'), logo('OpenSeeds').replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480"').replace(/currentColor/g, '#1f3b2d').replace(/var\(--color-bg, #f7f2e7\)/g, '#f7f2e7').replace(/class="logo-node"/g, 'fill="#b08a3e"'));

// ---------- SEO files ----------
const pages = ['index.html', 'start.html', 'explore.html', 'how-it-works.html', 'stewardship.html', 'principles.html', 'about.html', 'share.html', ...seeds.map(s => s.url)];
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /404.html\n${SITE ? `\nSitemap: ${SITE}/sitemap.xml\n` : ''}`);
if (SITE) {
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => {
    const s = seeds.find(x => x.url === p);
    return `  <url><loc>${esc(abs(p === 'index.html' ? '' : p))}</loc><lastmod>${s ? (s.dateModified || s.datePublished) : config.lastUpdated}</lastmod></url>`;
  }).join('\n')}\n</urlset>\n`);
} else if (fs.existsSync(path.join(OUT, 'sitemap.xml'))) fs.unlinkSync(path.join(OUT, 'sitemap.xml'));

const feedUpdated = seeds.map(s => s.dateModified || s.datePublished).sort().pop();
fs.writeFileSync(path.join(OUT, 'feed.xml'), `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom"${SITE ? ` xml:base="${esc(SITE)}/"` : ''}>
  <title>OpenSeeds — newly published seeds</title>
  <subtitle>${esc(config.tagline)}</subtitle>
  <id>${SITE ? esc(SITE + '/') : 'tag:openseeds.concept,2026:feed'}</id>
  <link rel="alternate" href="${SITE ? esc(SITE + '/') : 'index.html'}"/>
  ${SITE ? `<link rel="self" href="${esc(SITE)}/feed.xml"/>` : ''}
  <updated>${feedUpdated}T12:00:00Z</updated>
  <author><name>${esc(config.originalContributor)}</name></author>
${seeds.slice().reverse().map(s => `  <entry>
    <title>Seed #${s.id}: ${esc(s.title)}</title>
    <id>tag:openseeds.concept,${s.datePublished}:seed-${s.id}</id>
    <link rel="alternate" href="${SITE ? esc(abs(s.url)) : s.url}"/>
    <published>${s.datePublished}T12:00:00Z</published>
    <updated>${s.dateModified || s.datePublished}T12:00:00Z</updated>
    <author><name>${esc(s.contributor)}</name></author>
    ${s.categories.map(c => `<category term="${esc(c)}"/>`).join('')}
    <summary>${esc(s.shortDescription)}</summary>
    <rights>${esc(s.license.name)}</rights>
  </entry>`).join('\n')}
</feed>
`);

// ---------- Print sources for PDFs and sharing images (rendered by scripts/render.js) ----------
fs.mkdirSync(PRINT, { recursive: true });
fs.writeFileSync(path.join(PRINT, 'manifest.json'), JSON.stringify({ site: SITE, seeds: seeds.map(s => ({ id: s.id, url: s.url, pdf: s.pdf, og: s.og })), downloads: DOWNLOADS }, null, 2));
require('./lib/print')({ seeds, config, C, SITE, abs, PRINT, logo, esc });

console.log(`Built ${pages.length + 1} pages for ${seeds.length} seeds → dist/ ${SITE ? `(site URL: ${SITE})` : '(no site URL configured: canonical URLs and sitemap omitted)'}`);
