// Renders a seed card for the Seed Library page.
// Usage: node render-card.js seed-900.json > card.html
'use strict';
const fs = require('fs');

const STATUS_LABELS = {
  'open-concept': 'Open Concept',
  'active-project': 'Active Project',
};

function renderCard(seed) {
  const label = STATUS_LABELS[seed.status] || 'Open Concept';
  return `<article class="seed-card">
  <img src="../assets/seeds/${encodeURIComponent(seed.id)}.png" width="320" height="180">
  <p class="seed-card__status">${label}</p>
  <h3 class="seed-card__title"><a href="seeds/${encodeURIComponent(seed.slug)}.html">${seed.title}</a></h3>
  <p class="seed-card__summary">${seed.shortDescription}</p>
</article>`;
}

if (require.main === module) {
  const seed = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  process.stdout.write(renderCard(seed) + '\n');
}

module.exports = { renderCard };
