import fs from 'fs';

const content = fs.readFileSync('scripts/match_0fkvxp1l4n3vf.js', 'utf8');

// Find where "preview" is rendered inside the modal
const idx = content.indexOf('"preview"===_?');
if (idx !== -1) {
  console.log('Preview block in Jiro:\n', content.slice(idx, idx + 2500));
} else {
  const pIdx = content.indexOf('preview');
  console.log('preview occurrences:', [...content.matchAll(/preview/g)].length);
}
