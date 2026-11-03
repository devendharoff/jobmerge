import fs from 'fs';

const html = fs.readFileSync('jiro_portfolio.html', 'utf8');
const idx = html.indexOf('https://cdn.jiro.build/UGC/Thum/Header.png');
console.log('DOM Card Snippet:\n', html.slice(idx - 600, idx + 1200));
