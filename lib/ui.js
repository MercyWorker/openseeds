// Shared UI helpers: escaping, icons, logo, illustrations.
const fs = require('fs');
const path = require('path');

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const iconCache = {};
function icon(name, cls = '') {
  if (!iconCache[name]) {
    const file = path.join(__dirname, '..', 'node_modules', 'lucide-static', 'icons', name + '.svg');
    let svg = fs.readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->/g, '').trim();
    svg = svg.replace(/\s(width|height)="24"/g, '').replace(/class="[^"]*"/, '');
    iconCache[name] = svg.replace(/\s+/g, ' ').replace('> <', '><');
  }
  return iconCache[name].replace('<svg', `<svg aria-hidden="true" focusable="false"${cls ? ` class="${cls}"` : ''}`);
}
// inner paths only (for nesting inside diagrams)
function iconInner(name) {
  const s = icon(name);
  return s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
}

// Logo: a seed whose sprout opens into three connected possibilities.
function logo(label = 'OpenSeeds') {
  return `<svg viewBox="0 0 48 48" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true" focusable="false"'} fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
  <path d="M24 45.5c-5.6 0-9-3.6-9-8 0-4.7 4.2-9.2 9-11.5 4.8 2.3 9 6.8 9 11.5 0 4.4-3.4 8-9 8z" fill="currentColor" stroke="none"/>
  <path d="M24 30.5c-1.6 3.2-1.6 8.6 0 12.5" stroke="var(--color-bg, #f7f2e7)" stroke-width="1.3" opacity=".55"/>
  <path d="M24 27V15.5"/>
  <path d="M24 21.5c-3.6-.6-6.6-3-8.3-7.2"/>
  <path d="M24 18.8c3.6-.8 6.4-3.6 8-8"/>
  <path d="M15.4 13.6 24 6.4l8.4 3.8" stroke-width="1.1" opacity=".6"/>
  <circle class="logo-node" cx="15.4" cy="13.6" r="2.9" stroke="none"/>
  <circle class="logo-node" cx="32.4" cy="10.2" r="2.9" stroke="none"/>
  <circle class="logo-node" cx="24" cy="6.4" r="2.9" stroke="none"/>
</svg>`;
}

// Deterministic tree with roots and a network canopy.
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function treeArt({ seed = 7, width = 600, height = 640, groundY = 430, label = 'Illustration: a seed growing into a tree whose branches end in connected points of light, with roots spreading below' } = {}) {
  const rnd = mulberry32(seed);
  const branches = [], roots = [], leaves = [];
  const f = (n) => n.toFixed(1);
  function grow(list, x, y, ang, len, depth, w, maxDepth, isRoot) {
    const ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len;
    const bend = (rnd() - .5) * len * .35;
    const cx = (x + ex) / 2 + Math.cos(ang + Math.PI / 2) * bend, cy = (y + ey) / 2 + Math.sin(ang + Math.PI / 2) * bend;
    const lenApprox = Math.hypot(ex - x, ey - y) * 1.12 + 2;
    const level = maxDepth - depth;
    list.push({ d: `M${f(x)} ${f(y)}Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}`, w, len: lenApprox, level });
    if (depth === 0) { if (!isRoot) leaves.push({ x: ex, y: ey, level }); return; }
    const kids = rnd() < .35 ? 3 : 2;
    for (let i = 0; i < kids; i++) {
      const spread = isRoot ? .75 : .62;
      const a = ang + (kids === 2 ? (i ? 1 : -1) * (spread * (.6 + rnd() * .6)) : (i - 1) * spread * (.8 + rnd() * .5));
      grow(list, ex, ey, a, len * (.7 + rnd() * .12), depth - 1, Math.max(w * .68, .9), maxDepth, isRoot);
    }
  }
  const cx = width / 2;
  grow(branches, cx, groundY, -Math.PI / 2, 120, 5, 5.5, 5, false);
  grow(roots, cx, groundY + 2, Math.PI / 2, 46, 3, 3.2, 3, true);
  grow(roots, cx, groundY + 2, Math.PI / 2 - .9, 40, 3, 2.4, 3, true);
  grow(roots, cx, groundY + 2, Math.PI / 2 + .9, 40, 3, 2.4, 3, true);
  // network links between nearby canopy points
  const links = [];
  for (let i = 0; i < leaves.length; i++) for (let j = i + 1; j < leaves.length; j++) {
    const d = Math.hypot(leaves[i].x - leaves[j].x, leaves[i].y - leaves[j].y);
    if (d > 18 && d < 62 && rnd() < .55) links.push([leaves[i], leaves[j]]);
  }
  const pathEl = (b, cls, base) => `<path class="${cls}" d="${b.d}" stroke-width="${f(b.w)}" style="--len:${Math.ceil(b.len)};--d:${(base + b.level * .32).toFixed(2)}s"/>`;
  const minY = Math.min(...leaves.map(l => l.y)) - 20;
  const vbY = Math.max(0, Math.floor(minY));
  return `<svg class="tree-art" viewBox="0 ${vbY} ${width} ${height - vbY}" role="img" aria-label="${esc(label)}">
  <line class="ground" x1="${width * .12}" x2="${width * .88}" y1="${groundY}" y2="${groundY}"/>
  ${roots.map(r => pathEl(r, 'root', .2)).join('')}
  ${branches.map(b => pathEl(b, 'branch', .35)).join('')}
  ${links.map(([a, b], i) => `<line class="link" x1="${f(a.x)}" y1="${f(a.y)}" x2="${f(b.x)}" y2="${f(b.y)}" style="--d:${(1.9 + (i % 9) * .06).toFixed(2)}s"/>`).join('')}
  ${leaves.map((l, i) => `<circle class="node${i % 4 === 0 ? ' node--soft' : ''}" cx="${f(l.x)}" cy="${f(l.y)}" r="${i % 4 === 0 ? 4.2 : 3.2}" style="--d:${(1.6 + (i % 11) * .07).toFixed(2)}s"/>`).join('')}
  <ellipse class="seed" cx="${cx}" cy="${groundY + 4}" rx="7" ry="10"/>
</svg>`;
}

// Ecosystem diagram: four roles in a cycle, held inside a stewardship ring.
function ecosystemDiagram() {
  const C = 300, R = 168;
  const pt = (deg, r = R) => [C + Math.cos(deg * Math.PI / 180) * r, C + Math.sin(deg * Math.PI / 180) * r];
  const nodes = [
    { deg: 180, title: 'Seed Planters', sub: 'share ideas', icon: 'bean' },
    { deg: 270, title: 'Cultivators', sub: 'develop them', icon: 'sprout' },
    { deg: 0, title: 'Nourishers', sub: 'support them', icon: 'droplets' },
    { deg: 90, title: 'Communities', sub: 'benefit', icon: 'users' }
  ];
  const arcs = [[180, 270, 'ideas'], [270, 360, 'effort'], [0, 90, 'support'], [90, 180, 'new needs']];
  const arcPath = (a, b) => { const g1 = a === 0 ? 42 : 26, g2 = b === 180 ? 42 : 26; const [x1, y1] = pt(a + g1); const [x2, y2] = pt(b - g2); return `M${x1.toFixed(1)} ${y1.toFixed(1)}A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`; };
  return `<svg class="eco-diagram" viewBox="0 0 600 600" role="img" aria-labelledby="eco-title eco-desc">
  <title id="eco-title">The OpenSeeds ecosystem</title>
  <desc id="eco-desc">Four roles form a cycle: Seed Planters share ideas with Cultivators, Cultivators' efforts are supported by Nourishers, that support helps what grows reach Communities, and the needs of Communities inspire new seeds. An outer ring of Stewards protects the founding principles around the whole cycle.</desc>
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1l7 4-7 4" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".7"/></marker>
    <path id="ring-path" d="M 300 300 m -272 0 a 272 272 0 1 1 544 0 a 272 272 0 1 1 -544 0"/>
  </defs>
  <circle class="ring" cx="300" cy="300" r="272"/>
  <text class="ring-label"><textPath href="#ring-path" startOffset="37%" text-anchor="middle">Stewards · guarding the principles</textPath></text>
  ${arcs.map(([a, b]) => `<path class="flow" d="${arcPath(a, b)}" marker-end="url(#arrow)"/>`).join('')}
  ${arcs.map(([a, b, t]) => { const [x, y] = pt((a + b) / 2, R + 44); return `<text class="flow-label" x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="middle">${t}</text>`; }).join('')}
  <circle class="core" cx="300" cy="300" r="62"/>
  <text class="core-text" x="300" y="295" text-anchor="middle">a shared</text>
  <text class="core-text" x="300" y="318" text-anchor="middle">commons</text>
  ${nodes.map(n => { const [x, y] = pt(n.deg); const below = n.deg === 90 ? -1 : 1; const ty = n.deg === 90 ? y + 70 : y + 70; return `<g>
    <circle class="role-circle" cx="${x}" cy="${y}" r="36"/>
    <svg class="icon" x="${x - 15}" y="${y - 15}" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconInner(n.icon)}</svg>
    <text class="role-title" x="${x}" y="${n.deg === 270 ? y - 66 : ty - 6}" text-anchor="middle">${n.title}</text>
    <text class="role-sub" x="${x}" y="${n.deg === 270 ? y - 46 : ty + 14}" text-anchor="middle">${n.sub}</text>
  </g>`; }).join('')}
</svg>`;
}

module.exports = { esc, icon, logo, treeArt, ecosystemDiagram };
