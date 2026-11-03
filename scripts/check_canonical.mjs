import fs from 'fs';

const html = fs.readFileSync('sample_detail.html', 'utf8');
const t = html.match(/<title>([^<]*)<\/title>/);
const c = html.match(/<link rel="canonical" href="([^"]*)"/);
console.log('Title:', t ? t[1] : null);
console.log('Canonical:', c ? c[1] : null);
