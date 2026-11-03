import fs from 'fs';

const html = fs.readFileSync('sample_detail.html', 'utf8');

// Find script tags with push
const pushRegex = /self\.__next_f\.push\(\[1,"([\s\S]*?)"\]\)/g;
let chunkMatch;
const chunks = [];
while ((chunkMatch = pushRegex.exec(html)) !== null) {
  try {
    const decoded = JSON.parse(`"${chunkMatch[1]}"`);
    chunks.push(decoded);
  } catch (e) {
    chunks.push(chunkMatch[1].replace(/\\"/g, '"').replace(/\\\\/g, '\\'));
  }
}
const fullPayload = chunks.join('');
console.log('Detail payload length:', fullPayload.length);

// Search for 'prompt' or prompt text
const promptIdx = fullPayload.indexOf('prompt');
console.log('prompt occurrences count:', [...fullPayload.matchAll(/"prompt":/g)].length);

// Let's find "prompt": "..."
const promptMatch = fullPayload.match(/"prompt":\s*"(.*?)(?<!\\)"/s);
if (promptMatch) {
  console.log('Found prompt!\n', promptMatch[1].slice(0, 500));
} else {
  // Let's search for "code" or "content" or "systemPrompt" or similar
  const keysMatch = fullPayload.match(/"(prompt|systemPrompt|templatePrompt|markdown|instructions|vibePrompt)":/g);
  console.log('Key matches:', keysMatch);
  
  // Find where writer-portfolio-landing-page-elias-ward appears
  const slugIdx = fullPayload.indexOf('writer-portfolio-landing-page-elias-ward');
  console.log('Context around slug:\n', fullPayload.slice(slugIdx, slugIdx + 1500));
}
