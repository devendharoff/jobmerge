import fs from 'fs';

const items = JSON.parse(fs.readFileSync('scripts/portfolio_items.json', 'utf8'));
console.log('--- ALL 22 PORTFOLIO TEMPLATES ---');
items.forEach((item, i) => {
  console.log(`${i + 1}. [${item.slug}] ${item.name}`);
  console.log(`   Thumbnail: https://cdn.jiro.build/${item.thumbnail}`);
  console.log(`   Video: ${item.videoPreview ? 'https://cdn.jiro.build/' + item.videoPreview : 'none'}`);
});
