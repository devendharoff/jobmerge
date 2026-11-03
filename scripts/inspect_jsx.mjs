import fs from 'fs';

const content = fs.readFileSync('scripts/decoded_rsc.txt', 'utf8');

// Find where thumbnail is used in JSX
const thumbIdx = content.indexOf('.thumbnail');
console.log('thumbnail property access:', thumbIdx);
if (thumbIdx !== -1) {
  console.log(content.slice(thumbIdx - 100, thumbIdx + 300));
} else {
  // search for "cdn.jiro.build"
  const cdnIdx = content.indexOf('cdn.jiro.build');
  console.log('cdn.jiro.build at:', cdnIdx);
  if (cdnIdx !== -1) {
    console.log(content.slice(cdnIdx - 100, cdnIdx + 300));
  }
}
