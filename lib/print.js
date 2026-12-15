// Print templates: PDFs (master proposal, philanthropic brief, one per seed) and 1200x630 sharing images.
const fs = require('fs');
const path = require('path');
const { treeArt } = require('./ui');

module.exports = function ({ seeds, config, C, SITE, abs, PRINT, logo, esc }) {
  const fonts = `<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=gambetta@400,401,500,501&display=swap"><link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap">`;
  // PDFs use SIL Open Font License fonts from ./fonts (OFL-FAQ 1.12 allows embedding them in documents, in full or as a subset).
  // Sharing images (PNG) keep the website's Fontshare fonts: they contain pictures of text, not font files.
  // Static (non-variable) files: Chromium embeds variable fonts as Type 3 fonts, but static ones as standard TrueType.
  // Only the weights the PDFs use are included; headings (weight 500) use Source Serif 4 Regular.
  const PDF_FONTS = [
    ['Source Serif 4', 'normal', 400, 'SourceSerif4-Regular.ttf'],
    ['Source Serif 4', 'italic', 400, 'SourceSerif4-It.ttf'],
    ['Figtree', 'normal', 400, 'Figtree-Regular.ttf'],
    ['Figtree', 'italic', 400, 'Figtree-Italic.ttf'],
    ['Figtree', 'normal', 600, 'Figtree-SemiBold.ttf'],
    ['Figtree', 'normal', 700, 'Figtree-Bold.ttf'],
  ];
  fs.mkdirSync(path.join(PRINT, 'fonts'), { recursive: true });
  for (const [, , , file] of PDF_FONTS) fs.copyFileSync(path.join(__dirname, '..', 'fonts', file), path.join(PRINT, 'fonts', file));
  const pdfFonts = `<style>${PDF_FONTS.map(([fam, style, weight, file]) => `@font-face{font-family:'${fam}';font-style:${style};font-weight:${weight};font-display:block;src:url('fonts/${file}') format('truetype')}`).join('')}</style>`;
  const mark = (color = '#1f3b2d', bg = '#f7f2e7') => logo('OpenSeeds').replace(/currentColor/g, color).replace(/var\(--color-bg, #f7f2e7\)/g, bg).replace(/class="logo-node"/g, 'fill="#b08a3e"');
  const webLine = (p) => SITE
    ? `<a href="${esc(abs(p))}">${esc(abs(p))}</a>`
    : `Published on the OpenSeeds concept website. (This copy was generated before a permanent public address was set, so no web address is printed.)`;

  const css = `
  @page { size: Letter; margin: 0.85in 0.9in 0.9in; }
  * { box-sizing: border-box; }
  body { font-family: 'Figtree', system-ui, sans-serif; color: #252621; font-size: 10.5pt; line-height: 1.55; margin: 0; font-kerning: normal; text-rendering: geometricPrecision; }
  h1, h2 { font-family: 'Source Serif 4', Georgia, serif; font-weight: 500; color: #1f3b2d; line-height: 1.15; margin: 0; }
  h1 { font-size: 30pt; margin-bottom: 10pt; }
  h2 { font-size: 17pt; margin: 22pt 0 8pt; break-after: avoid; }
  h3 { font-size: 11pt; color: #1f3b2d; margin: 14pt 0 4pt; break-after: avoid; }
  p { margin: 0 0 8pt; }
  ul, ol { margin: 0 0 8pt; padding-left: 16pt; } li { margin-bottom: 3pt; } li::marker { color: #b08a3e; }
  a { color: #1f3b2d; }
  .eyebrow { font-size: 8pt; letter-spacing: .16em; text-transform: uppercase; font-weight: 600; color: #7c5d1c; margin-bottom: 8pt; display: block; }
  .lede { font-size: 12.5pt; color: #4d4c44; }
  .cover { height: 9.1in; display: flex; flex-direction: column; justify-content: space-between; break-after: page; }
  .cover svg { width: 64pt; height: 64pt; }
  .cover h1 { font-size: 40pt; margin-top: 24pt; }
  .cover .tag { font-family: 'Source Serif 4', Georgia, serif; font-style: italic; font-size: 14pt; color: #7c5d1c; }
  .cover .foot { font-size: 9pt; color: #5b5a50; border-top: 1px solid #d8cfba; padding-top: 10pt; }
  .notice { background: #efe4c8; padding: 10pt 12pt; border-radius: 6pt; font-size: 9.5pt; margin: 12pt 0; }
  .pull { font-family: 'Source Serif 4', Georgia, serif; font-size: 15pt; color: #1f3b2d; line-height: 1.35; margin: 14pt 0; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 6pt 18pt; }
  .card { border: 1px solid #ddd3bd; border-radius: 6pt; padding: 9pt 11pt; break-inside: avoid; }
  .card strong { color: #1f3b2d; display: block; }
  .principles { counter-reset: p; list-style: none; padding: 0; columns: 2; column-gap: 20pt; }
  .principles li { counter-increment: p; break-inside: avoid; padding: 5pt 0 5pt 22pt; position: relative; border-top: 1px solid #e3dac6; font-family: 'Source Serif 4', Georgia, serif; font-size: 11pt; color: #1f3b2d; }
  .principles li::before { content: counter(p, decimal-leading-zero); position: absolute; left: 0; font-family: 'Figtree', system-ui, sans-serif; font-size: 8pt; font-weight: 600; color: #7c5d1c; top: 7pt; }
  .letter p { font-family: 'Source Serif 4', Georgia, serif; font-size: 11.5pt; }
  .verse { border-left: 1px solid #b08a3e; padding-left: 12pt; font-style: italic; }
  .verse p { margin: 0 0 2pt; }
  .core { background: #1f3b2d; color: #f5ecd5; text-align: center; padding: 14pt; border-radius: 8pt; font-family: 'Source Serif 4', Georgia, serif; font-size: 16pt; margin: 14pt 0; }
  .flow { counter-reset: f; list-style: none; padding: 0; display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6pt; }
  .flow li { counter-increment: f; border: 1px solid #ddd3bd; border-radius: 6pt; padding: 8pt; font-size: 9pt; break-inside: avoid; }
  .flow li.h { background: #f4ecd9; border-color: #c9ad6e; }
  .flow li::before { content: counter(f, decimal-leading-zero); font-family: 'Source Serif 4', Georgia, serif; color: #7c5d1c; font-size: 12pt; display: block; }
  .flow b { display: block; color: #1f3b2d; }
  .flow i { display: block; margin-top: 3pt; font-style: normal; font-size: 7.5pt; letter-spacing: .08em; text-transform: uppercase; color: #1f3b2d; font-weight: 600; }
  table { width: 100%; border-collapse: collapse; font-size: 9.5pt; } td, th { text-align: left; vertical-align: top; padding: 5pt 6pt; border-bottom: 1px solid #e3dac6; } th { color: #1f3b2d; }
  .web { margin-top: 20pt; padding-top: 10pt; border-top: 1px solid #d8cfba; font-size: 9.5pt; color: #4d4c44; break-inside: avoid; }
  .closing { text-align: center; margin-top: 30pt; break-inside: avoid; }
  .closing p:first-child { font-family: 'Source Serif 4', Georgia, serif; font-size: 17pt; color: #1f3b2d; }
  .page-break { break-before: page; }
  `;
  const doc = (title, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title>${pdfFonts}<style>${css}</style></head><body>${body}</body></html>`;
  const cover = (eyebrow, title, sub, extra = '') => `<section class="cover"><div>${mark()}<h1>${esc(title)}</h1><p class="tag">${esc(sub)}</p>${extra}</div>
    <div class="foot"><span class="eyebrow">${esc(eyebrow)}</span>${esc(C.notice)}<br>Original concept contributor: ${esc(config.originalContributor)} · Concept text dedicated under CC0 1.0 Universal · ${new Date(config.lastUpdated + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div></section>`;
  const principlesBlock = () => `<h2>Founding principles</h2><ol class="principles">${C.principles.map(p => `<li>${esc(p)}</li>`).join('')}</ol>`;
  const rolesBlock = () => `<div class="grid2">${C.roles.map(r => `<div class="card"><strong>${r.name}</strong>${esc(r.text)}</div>`).join('')}<div class="card" style="background:#f4ecd9"><strong>Nobody needs every role</strong>${esc(C.rolesNote)}</div></div>`;
  const stagesBlock = () => `<table><tbody>${C.stages.map((s, i) => `<tr><th style="width:22%">${i + 1}. ${s.name}</th><td>${esc(s.text)}</td></tr>`).join('')}</tbody></table><p class="pull">${esc(C.stagesStatement)}</p>`;
  const gratitudeBlock = () => `<p>Each independently established project may optionally designate its own verified public XRP Ledger receiving address, belonging to an authorized founder, nonprofit or other legitimate beneficiary. OpenSeeds does not receive, control, distribute or hold funds, and has no token, trading, exchange, custody or payment processing.</p>
    <p>Giving is never required to ${C.givingNeverRequired.map(s => s.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' or $1')}. There is no promise of investment returns, financial appreciation, ownership shares or profit participation. Recipients are independently responsible for applicable financial, tax, charitable-fundraising and legal obligations. No addresses have been designated for any seed.</p>
    <p class="pull">${esc(C.givingStatement)}</p>`;
  const closing = () => `<div class="closing"><p>${esc(config.foundingStatement)}</p><p><b>OpenSeeds</b><br>${esc(config.tagline)}</p></div>`;
  const seedBody = (s) => `<span class="eyebrow">Seed #${s.id} · ${s.categories.map(esc).join(' · ')} · Status: ${esc(s.statusLabel)}</span>
    <h2 style="margin-top:0;font-size:22pt">${esc(s.title)}</h2>
    <p class="lede">${esc(s.shortDescription)}</p>
    ${s.proposalHtml.replace(/<h2>/g, '<h3>').replace(/<\/h2>/g, '</h3>')}
    ${s.workflow === 'ministry' ? `<div class="core">AI-assisted. Human-delivered. Love-centered.</div><h3>Proposed ministry workflow</h3><ol class="flow">${C.ministryWorkflow.map(w => `<li class="${w.human ? 'h' : ''}"><b>${esc(w.title)}</b>${esc(w.text)}<i>${esc(w.who)}</i></li>`).join('')}</ol><h3>Safeguards</h3><ul class="grid2" style="padding-left:14pt">${C.ministrySafeguards.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
    <h3>Seed record</h3><table><tbody>
      <tr><th>Original idea contributor</th><td>${esc(s.contributor)}</td></tr>
      <tr><th>Published</th><td>${esc(s.datePublished)}</td></tr>
      <tr><th>Potential beneficiaries</th><td>${(s.beneficiaries || []).map(esc).join('; ')}</td></tr>
      <tr><th>Proposed social impact</th><td>${esc(s.proposedImpact)}</td></tr>
      <tr><th>Independent founder / website / repository</th><td>${[s.independentFounder, s.projectWebsite, s.repository].filter(Boolean).map(esc).join(' · ') || 'Not yet established'}</td></tr>
      <tr><th>Concept license</th><td>${esc(s.license.name)} — ${esc(s.license.scope)}</td></tr>
    </tbody></table>`;

  // Seed PDFs
  for (const s of seeds) {
    fs.writeFileSync(path.join(PRINT, `seed-${s.id}.html`), doc(`${s.title} — OpenSeeds Seed #${s.id}`, `
      ${cover(`OpenSeeds · Seed #${s.id}`, s.title, s.subtitle || config.tagline, `<p class="lede" style="margin-top:14pt;max-width:5in">${esc(s.shortDescription)}</p>`)}
      ${seedBody(s)}
      <h2>An open invitation</h2><p>Anyone may explore, adapt or build this concept. No permission from the original contributor is required and no report back is expected. If you would like others to find your work, you may reference “OpenSeeds Seed #${s.id}”.</p>
      <div class="page-break"></div>${principlesBlock()}
      <div class="web"><b>Web address:</b> ${webLine(s.url)}</div>${closing()}`));
  }

  // Master proposal
  fs.writeFileSync(path.join(PRINT, 'master.html'), doc('OpenSeeds — Master Concept Proposal', `
    ${cover('Master concept proposal', 'OpenSeeds', 'A Commons for Human Possibility', `<p class="lede" style="margin-top:14pt;max-width:5in">${esc(config.tagline)}</p><p class="pull" style="max-width:5in">${esc(config.foundingStatement)}</p>`)}
    <span class="eyebrow">Overview</span>
    <h2 style="margin-top:0">${esc(C.heroHeadline)}</h2>
    <p class="lede">${esc(C.heroText)}</p>
    <div class="notice">${esc(C.notice)} Nothing in this document describes existing founders, council members, partners, funding or results; all such elements are proposals.</div>
    <p>${esc(C.overview)}</p>${C.contributorIntent.map(p => `<p>${esc(p)}</p>`).join('')}
    <p class="pull">${esc(C.philosophy)}</p>
    <h2>The problem</h2>${C.problem.map(p => `<p>${esc(p)}</p>`).join('')}<p>${esc(C.problemAim)}</p>
    <h2>The ecosystem</h2>${rolesBlock()}
    <h2>How it works</h2>${stagesBlock()}
    <h2>Independent governance</h2>
    <p>A proposed, not yet established, stewardship council could eventually include: ${C.council.map(c => c.name.toLowerCase()).join(', ')}. No one has been invited, approached or committed.</p>
    <p class="pull">${esc(C.councilWealth)}</p><p>${esc(C.councilContributor)}</p>
    <h2>The Seed Library</h2>
    <p>Ideas are published as numbered seeds, each with a permanent web page, a printable proposal and a structured record: title, description, full proposal, contributor, date, category, keywords, beneficiaries, proposed impact, status, independent founder, project website, repository, license, optional verified receiving address, designated beneficiary and related seeds. Statuses are Open Concept, Seeking Independent Exploration, Independently Adopted, In Development and Operational, and are assigned only when public information supports them.</p>
    <div class="page-break"></div>
    ${seeds.map(s => `<div style="margin-bottom:18pt">${seedBody(s)}<p style="font-size:9.5pt"><b>Seed page:</b> ${webLine(s.url)}</p></div>`).join('<div class="page-break"></div>')}
    <div class="page-break"></div>
    <h2 style="margin-top:0">Optional XRP support: voluntary gratitude</h2>${gratitudeBlock()}
    ${principlesBlock()}
    <h2>Intellectual property</h2>
    <p>CC0 1.0 Universal is the preferred public-domain dedication for original concept materials whose contributors have explicitly authorized their release. Independently developed software, artwork and other materials may carry separate licenses chosen by their creators. OpenSeeds cannot release intellectual property belonging to other people. Attribution is not required for CC0 material; voluntary acknowledgment is welcome.</p>
    <p><b>Sharing an idea vs. licensing software:</b> a seed is a written concept dedicated by its author. A software implementation is new work, and its author decides its license. The CC0 dedication of a seed does not cover anyone’s code.</p>
    <h2>Passive observation</h2>
    <p>Independent implementations may optionally reference a seed’s public address or repository. Public growth may become visible through ${C.discovery.map(d => d.name.toLowerCase()).join(', ')}. No project is required to report to the original contributor, and not every implementation can or needs to be tracked.</p>
    <h2>The inspiration behind the vision</h2>
    <p>These biblical principles inspire the original contributor’s vision. Participation is open to everyone regardless of religious affiliation, denomination, worldview or background, and religious agreement is never a condition of participation.</p>
    <table><tbody>${C.verses.map(v => `<tr><th style="width:30%">${esc(v.ref)}</th><td><i>${esc(v.text)}</i></td></tr>`).join('')}</tbody></table>
    <div class="page-break"></div>
    <section class="letter"><span class="eyebrow">A message from the original idea contributor</span><h2 style="margin-top:0">${esc(C.letterTitle)}</h2>
    ${C.letter.map(p => `<p>${esc(p)}</p>`).join('')}<div class="verse">${C.letterVerse.map(l => `<p>${esc(l)}</p>`).join('')}</div><p><i>— ${esc(config.originalContributor)}</i></p></section>
    <div class="web"><b>Website:</b> ${webLine('')}</div>${closing()}`));

  // Philanthropic brief
  fs.writeFileSync(path.join(PRINT, 'brief.html'), doc('OpenSeeds — Philanthropic Concept Brief', `
    ${cover('Philanthropic concept brief', 'An Invitation to Those Who Have the Resources to Grow Something Meaningful', 'OpenSeeds · A Commons for Human Possibility', `<p class="lede" style="margin-top:14pt;max-width:5.2in">For philanthropic leaders, private foundations, technology executives, social impact organizations, universities, open-source communities, nonprofit leaders and responsible AI organizations.</p>`)}
    <div class="notice">${esc(C.notice)} OpenSeeds has no existing relationship with any philanthropist, foundation, company or institution, and this brief does not claim one. It is shared by individuals who choose to pass it along.</div>
    <h2 style="margin-top:6pt">The opportunity</h2>${C.problem.map(p => `<p>${esc(p)}</p>`).join('')}
    <p>OpenSeeds seeks to inspire a new relationship between ideas, human gifts and financial resources. ${esc(C.problemAim)}</p>
    <p class="pull">${esc(C.councilWealth)}</p>
    <h2>The model in brief</h2>${rolesBlock()}${stagesBlock()}
    <h2>What you could independently explore</h2>
    <ul><li><b>Establish the stewardship council</b> as an independent body with balanced seats, published conflict-of-interest rules and community representation.</li>
    <li><b>Host a seed library</b> where anyone can contribute concepts under clear, voluntary licensing.</li>
    <li><b>Support cultivators</b> exploring specific seeds, such as Seed #001, The Unseen Blessing.</li>
    <li><b>Build your own implementation</b> of OpenSeeds itself (Seed #002) under your own legal, ethical and fiduciary responsibility.</li></ul>
    <p>No permission is required, and nothing is owed to the original contributor. ${esc(C.councilContributor)}</p>
    <h2>Proposed council perspectives</h2><p style="font-size:9pt;color:#7c5d1c;text-transform:uppercase;letter-spacing:.1em;font-weight:600">Hypothetical · no members</p>
    <div class="grid2">${C.council.map(c => `<div class="card"><strong>${esc(c.name)}</strong>${esc(c.text)}</div>`).join('')}</div>
    <h2>Guardrails on money</h2>${gratitudeBlock()}
    <h2>The first seeds</h2><table><tbody>${seeds.map(s => `<tr><th style="width:32%">#${s.id} ${esc(s.title)}</th><td>${esc(s.shortDescription)}<br><span style="font-size:9pt">${webLine(s.url)}</span></td></tr>`).join('')}</tbody></table>
    ${principlesBlock()}
    <div class="web"><b>Website:</b> ${webLine('')}</div>${closing()}`));

  // Sharing images (1200x630)
  const og = (eyebrow, title, sub) => `<!doctype html><html><head><meta charset="utf-8">${fonts}<style>
    html,body{margin:0;width:1200px;height:630px;overflow:hidden}
    body{background:#1f3b2d;color:#f5ecd5;font-family:'Satoshi',sans-serif;position:relative}
    .in{position:absolute;inset:64px 72px;display:flex;flex-direction:column}
    .top{display:flex;align-items:center;gap:16px;font-family:'Gambetta',serif;font-size:34px}
    .top svg{width:56px;height:56px}
    .eb{margin-top:auto;font-size:20px;letter-spacing:.18em;text-transform:uppercase;color:#d9bd7a;font-weight:600}
    h1{font-family:'Gambetta',serif;font-weight:500;font-size:${title.length > 40 ? 62 : 80}px;line-height:1.04;margin:14px 0 18px;max-width:880px;color:#f8f0da}
    .sub{font-family:'Gambetta',serif;font-style:italic;font-size:30px;color:#d9cfb5;max-width:860px}
    .foot{margin-top:28px;font-size:18px;color:#b9b29c;border-top:1px solid rgba(245,236,213,.2);padding-top:18px}
    .art{position:absolute;right:-40px;bottom:-30px;width:460px;opacity:.28}
    .art .branch,.art .root{fill:none;stroke:#d9bd7a;stroke-linecap:round}.art .node{fill:#d9bd7a}.art .node--soft{fill:#1f3b2d;stroke:#d9bd7a}.art .link{stroke:#d9bd7a;opacity:.6}.art .ground{stroke:#d9bd7a}.art .seed{fill:#d9bd7a}
  </style></head><body><div class="art">${treeArt({ seed: 11 })}</div><div class="in"><div class="top">${mark('#f5ecd5', '#1f3b2d')}OpenSeeds</div>
  <div class="eb">${esc(eyebrow)}</div><h1>${esc(title)}</h1><div class="sub">${esc(sub)}</div>
  <div class="foot">An open concept proposal · Ideas freely planted. Possibilities collectively grown.</div></div></body></html>`;
  fs.writeFileSync(path.join(PRINT, 'og-openseeds.html'), og('A commons for human possibility', config.foundingStatement, 'Ideas are seeds, not possessions.'));
  for (const s of seeds) fs.writeFileSync(path.join(PRINT, `og-seed-${s.id}.html`), og(`Seed #${s.id} · ${s.categories.join(' · ')}`, s.title, s.subtitle || ''));
};
