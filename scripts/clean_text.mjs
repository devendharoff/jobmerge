import fs from 'fs';

const html = fs.readFileSync('sample_detail.html', 'utf8');

// Strip HTML tags and find interesting text chunks
const clean = html.replace(/<script[\s\S]*?<\/script>/gi, '')
                  .replace(/<style[\s\S]*?<\/style>/gi, '')
                  .replace(/<[^>]+>/g, ' ')
                  .replace(/\s+/g, ' ');

// Look for Elias Ward text
const idx = clean.indexOf('Elias Ward');
if (idx !== -1) {
  console.log('Text around Elias Ward:\n', clean.slice(idx - 100, idx + 1000));
} else {
  console.log('Elias Ward not in clean text');
}
