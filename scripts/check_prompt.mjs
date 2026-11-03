import fs from 'fs';

const content = fs.readFileSync('scripts/decoded_rsc.txt', 'utf8');
const sampleSlug = 'writer-portfolio-landing-page-elias-ward';
const idx = content.indexOf(sampleSlug);
console.log('Sample slug found at:', idx);

// Check if 'prompt' exists near this slug
const snippet = content.slice(idx, idx + 2000);
console.log('Snippet after slug:\n', snippet);
