import fs from 'fs';

const html = fs.readFileSync('sample_detail.html', 'utf8');

// Let's search for "Copy" or "Prompt" case insensitive in the HTML
const copyMatches = [...html.matchAll(/(.{0,50}(?:copy|prompt|vibe|agent).{0,50})/gi)].map(m => m[0]);
console.log('Copy/prompt occurrences count:', copyMatches.length);
console.log('Sample occurrences:', copyMatches.slice(0, 15));
