import fs from 'fs';

const content = fs.readFileSync('scripts/decoded_rsc.txt', 'utf8');

// Find prompts anywhere in decoded_rsc.txt
// Let's search for phrases like "Create a modern", "Build a", "Role:", "You are an expert", "Design and build", "Tailwind CSS", "prompt"
const matches = [...content.matchAll(/("prompt"[^,]+)/g)];
console.log('prompt keys:', matches.length);

// Search for any occurrence of 'prompt'
let pos = 0;
let promptContexts = [];
while ((pos = content.indexOf('prompt', pos)) !== -1) {
  promptContexts.push(content.slice(Math.max(0, pos - 50), pos + 100));
  pos += 6;
  if (promptContexts.length > 20) break;
}
console.log('Sample prompt contexts:', promptContexts);
