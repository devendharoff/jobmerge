import fs from 'fs';

const html = fs.readFileSync('sample_detail.html', 'utf8');

// Search for /api/
const apiMatches = [...html.matchAll(/\/api\/[a-zA-Z0-9_\-\/]+/g)].map(m => m[0]);
console.log('API routes found:', [...new Set(apiMatches)]);

// Search for supabase or database calls
const supabaseMatches = [...html.matchAll(/https:\/\/[a-z0-9]+\.supabase\.co/g)].map(m => m[0]);
console.log('Supabase endpoints:', [...new Set(supabaseMatches)]);
