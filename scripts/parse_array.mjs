import fs from 'fs';

const fullPayload = fs.readFileSync('scripts/decoded_rsc.txt', 'utf8');

// Find all items where category === 'portfolio' or extraCategories includes 'portfolio'
// Let's locate the array
// We can find all occurrences of objects with "slug" and "category"
let templates = [];

// Try to find the large array JSON
const arrayStart = fullPayload.indexOf('[{"name":');
if (arrayStart !== -1) {
  // Find closing bracket
  // Since there might be nested brackets, let's parse greedily or find where it ends
  let depth = 0;
  let inString = false;
  let escape = false;
  let end = -1;
  for (let i = arrayStart; i < fullPayload.length; i++) {
    const c = fullPayload[i];
    if (inString) {
      if (escape) escape = false;
      else if (c === '\\') escape = true;
      else if (c === '"') inString = false;
    } else {
      if (c === '"') inString = true;
      else if (c === '[') depth++;
      else if (c === ']') {
        depth--;
        if (depth === 0) {
          end = i;
          break;
        }
      }
    }
  }
  if (end !== -1) {
    console.log('Found complete array from', arrayStart, 'to', end);
    const jsonStr = fullPayload.slice(arrayStart, end + 1);
    try {
      const allItems = JSON.parse(jsonStr);
      console.log('Total items in array:', allItems.length);
      const portfolioItems = allItems.filter(item => 
        item.category === 'portfolio' || 
        (item.extraCategories && item.extraCategories.includes('portfolio'))
      );
      console.log('Portfolio items count:', portfolioItems.length);
      fs.writeFileSync('scripts/portfolio_items.json', JSON.stringify(portfolioItems, null, 2));
      console.log('First portfolio item keys:', Object.keys(portfolioItems[0] || {}));
      console.log('Sample portfolio item:', portfolioItems[0]);
    } catch (e) {
      console.error('Failed to parse JSON:', e.message);
    }
  }
}
