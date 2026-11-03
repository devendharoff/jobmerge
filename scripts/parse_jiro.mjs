import fs from 'fs';

const html = fs.readFileSync('jiro_portfolio.html', 'utf8');

// Search for any JSON objects or array of templates
// In Next.js App Router (which uses self.__next_f), data strings are embedded in script tags.
const regex = /"name":"([^"]+)"/g;
let match;
const names = new Set();
while ((match = regex.exec(html)) !== null) {
  names.add(match[1]);
}
console.log('Names found:', [...names].slice(0, 50));

// Let's search for template-related objects: title, slug, description, prompt, thumbnail, tags, category
// Let's find occurrences of cdn.jiro.build
const cdnMatches = [...html.matchAll(/(https:\/\/cdn\.jiro\.build\/[^"'\s\\]+)/g)].map(m => m[1]);
console.log('Unique cdn assets:', [...new Set(cdnMatches)]);

// Let's search for template cards or JSON structures containing 'prompt' or 'template'
const jsonSnippets = [];
const scriptTags = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)];
console.log('Total script tags:', scriptTags.length);

for (let i = 0; i < scriptTags.length; i++) {
  const content = scriptTags[i][1];
  if (content.includes('portfolio') || content.includes('cdn.jiro.build') || content.includes('templates')) {
    console.log(`Script ${i} length: ${content.length}`);
    fs.writeFileSync(`scripts/script_${i}.txt`, content);
  }
}
