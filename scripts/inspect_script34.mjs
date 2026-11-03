import fs from 'fs';

const content = fs.readFileSync('scripts/script_34.txt', 'utf8');

// Let's search for template records. How are they structured?
// Let's find occurrences of words like 'Elias', 'Kinetix', 'Anderson', 'Miles', 'Arcfield', 'Morrison', 'Olea', 'Dymas'
const eliasIdx = content.indexOf('Elias');
console.log('Elias index:', eliasIdx);
if (eliasIdx !== -1) {
  console.log('Context around Elias:', content.slice(Math.max(0, eliasIdx - 200), eliasIdx + 400));
}

// Let's find template URLs or paths like /templates/
const templatePaths = [...content.matchAll(/templates\/[a-zA-Z0-9_\-\/]+/g)].map(m => m[0]);
console.log('Unique template paths:', [...new Set(templatePaths)].slice(0, 30));
