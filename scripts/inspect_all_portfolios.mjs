import fs from 'fs';

const items = JSON.parse(fs.readFileSync('scripts/portfolio_items.json', 'utf8'));

console.log('Total portfolio items:', items.length);
console.log('Sample item structure:\n', JSON.stringify(items[0], null, 2));

// Print all titles and descriptions
items.forEach((it, idx) => {
  console.log(`[${idx+1}] ${it.name}`);
  console.log(`    Slug: ${it.slug}`);
  console.log(`    Description: ${it.description}`);
  console.log(`    Thumbnail: https://cdn.jiro.build/${it.thumbnail}`);
  console.log(`    Categories: ${it.category}, extra: ${JSON.stringify(it.extraCategories)}`);
});
