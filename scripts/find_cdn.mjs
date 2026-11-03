import fs from 'fs';

const html = fs.readFileSync('jiro_portfolio.html', 'utf8');
const idx = html.indexOf('https://cdn.jiro.build/UGC/Thum/Header.png');
console.log('cdn.jiro.build index in html:', idx);
console.log('Snippet:\n', html.slice(idx - 200, idx + 400));
