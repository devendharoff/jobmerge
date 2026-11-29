import fs from 'node:fs';
import path from 'node:path';

console.log('=== JOBMERGE SEO PRE-FLIGHT VALIDATION ===\n');

// 1. Verify Homepage index.html
const indexHtmlPath = path.resolve('.next/server/app/index.html');
if (fs.existsSync(indexHtmlPath)) {
  const html = fs.readFileSync(indexHtmlPath, 'utf8');

  // Title
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  console.log('1. Homepage <title>:', titleMatch ? titleMatch[1] : 'MISSING');

  // Meta Description
  const descMatch = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i);
  console.log('2. Homepage Meta Description:', descMatch ? descMatch[1] : 'MISSING');

  // Canonical Tag
  const canonicalMatch = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i);
  console.log('3. Homepage Canonical URL:', canonicalMatch ? canonicalMatch[1] : 'MISSING');

  // Primary H1
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const cleanH1 = h1Match ? h1Match[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : 'MISSING';
  console.log('4. Homepage H1 Heading:', cleanH1);

  // External Fonts link check
  const fontLink = html.includes('fonts.googleapis.com');
  console.log('5. External Google Fonts Link in HTML:', fontLink ? 'PRESENT (FAILED)' : 'NONE (PASSED)');

  // Razorpay global script check
  const razorpayScript = html.includes('checkout.razorpay.com');
  console.log('6. Global Razorpay Script in HTML:', razorpayScript ? 'PRESENT (FAILED)' : 'NONE (PASSED)');

  // JSON-LD scripts
  const ldJsonMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  console.log(`7. JSON-LD Blocks Found: ${ldJsonMatches.length}`);
  ldJsonMatches.forEach((match, idx) => {
    try {
      const parsed = JSON.parse(match[1]);
      if (Array.isArray(parsed)) {
        console.log(`   Block ${idx + 1} Array Types:`, parsed.map(p => p['@type']));
      } else {
        console.log(`   Block ${idx + 1} Object Type:`, parsed['@type']);
      }
    } catch (e) {
      console.error(`   Block ${idx + 1} JSON Parse Error:`, e.message);
    }
  });
} else {
  console.error('index.html does not exist in .next/server/app');
}

// 2. Verify all other prerendered pages
const pages = [
  'job-search',
  'resume',
  'portfolios',
  'readme',
  'auto-apply',
  'contact',
  'privacy',
  'terms',
  'cookies',
  'refund-policy'
];

console.log('\n=== PUBLIC PAGE-LEVEL CANONICAL & TITLE CHECKS ===\n');
for (const p of pages) {
  const filePath = path.resolve(`.next/server/app/${p}.html`);
  if (fs.existsSync(filePath)) {
    const html = fs.readFileSync(filePath, 'utf8');
    const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || 'MISSING';
    const canonical = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i)?.[1] || 'MISSING';
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() || 'NONE';
    console.log(`/${p}:`);
    console.log(`   Title:     ${title}`);
    console.log(`   Canonical: ${canonical}`);
    console.log(`   H1:        ${h1.slice(0, 60)}...`);
  } else {
    console.log(`/${p}: HTML FILE NOT FOUND`);
  }
}

// 3. Verify sitemap.xml
console.log('\n=== SITEMAP.XML CHECK ===\n');
const sitemapPath = path.resolve('.next/server/app/sitemap.xml.body');
if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  console.log(`Total URLs in sitemap: ${locs.length}`);
  locs.forEach(u => console.log('   -', u));
  const hasPreviews = locs.some(u => u.includes('/preview/'));
  const hasLlms = locs.some(u => u.includes('llms'));
  console.log(`Contains thin /preview/ URLs: ${hasPreviews}`);
  console.log(`Contains llms.txt non-HTML URLs: ${hasLlms}`);
} else {
  console.log('sitemap.xml.body not found at .next/server/app/sitemap.xml.body');
}

// 4. Verify robots.txt
console.log('\n=== ROBOTS.TXT CHECK ===\n');
const robotsPath = path.resolve('.next/server/app/robots.txt.body');
if (fs.existsSync(robotsPath)) {
  const txt = fs.readFileSync(robotsPath, 'utf8');
  console.log(txt.trim());
} else {
  console.log('robots.txt.body not found');
}
