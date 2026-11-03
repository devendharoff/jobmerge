import fs from 'fs';

const content = fs.readFileSync('scripts/decoded_rsc.txt', 'utf8');

// Find href="/template or href="/t/ or similar
const hrefMatches = [...content.matchAll(/href["\s:=]+([^\s"'\\]+)/g)].map(m => m[1]);
console.log('Sample hrefs:', [...new Set(hrefMatches)].slice(0, 30));

// Search for onClick or modal triggers on card
const cardMatches = [...content.matchAll(/onClick|modal|preview|selectTemplate/gi)];
console.log('Card handlers:', cardMatches.length);

// Let's search for "slug" in JSX
const slugUsages = [...content.matchAll(/\{[^}]*?"slug"[^}]*?\}/g)].slice(0, 10);
console.log('Slug usages count:', slugUsages.length);
