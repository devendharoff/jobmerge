import fs from 'fs';

const content = fs.readFileSync('scripts/script_34.txt', 'utf8');

// In Next.js RSC payload, strings are JSON-encoded inside self.__next_f.push([1, "..."])
// Let's decode RSC chunks or extract all JSON objects
// Let's look for `{"name":` objects
const templateMatches = [...content.matchAll(/\{"name":"([^"]+)","slug":"([^"]+)"[\s\S]*?\}(?=(?:,\{|\]))/g)];
console.log('Matches found with regex:', templateMatches.length);

// Alternatively, let's assemble the RSC text
const chunks = [];
const pushRegex = /self\.__next_f\.push\(\[1,"([\s\S]*?)"\]\)/g;
let chunkMatch;
while ((chunkMatch = pushRegex.exec(content)) !== null) {
  try {
    // Unescape JavaScript string literal
    const decoded = JSON.parse(`"${chunkMatch[1]}"`);
    chunks.push(decoded);
  } catch (e) {
    // try fallback
    chunks.push(chunkMatch[1].replace(/\\"/g, '"').replace(/\\\\/g, '\\'));
  }
}
const fullPayload = chunks.join('');
fs.writeFileSync('scripts/decoded_rsc.txt', fullPayload);
console.log('Decoded payload length:', fullPayload.length);

// Let's search in fullPayload for portfolio templates
const pRegex = /\{"name":"([^"]+)","slug":"([^"]+)"[^}]+?"category":"portfolio"[^}]*?\}/g;
// Or let's find the array of items
const itemsMatch = fullPayload.match(/\[\{"name":[\s\S]*?\}\]/);
console.log('Items array found?', !!itemsMatch);
