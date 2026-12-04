import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, 'portiflios');
const TARGET_DIR = path.join(ROOT, 'public', 'portfolios');
const BRIDGE_TAG = '<script src="/portfolios/portfolio-bridge.js"></script>';

const SKIP_NAMES = new Set([
  'node_modules',
  '.git',
  'package.json',
  'package-lock.json',
  'vite.config.js',
  'vite.config.ts',
  'tsconfig.json',
  '.gitignore',
]);

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (SKIP_NAMES.has(entry)) continue;
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

function rewriteRootRelativePaths(dir) {
  const exts = new Set(['.html', '.css', '.js', '.mjs']);
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      rewriteRootRelativePaths(full);
      continue;
    }
    const ext = path.extname(entry).toLowerCase();
    if (!exts.has(ext)) continue;

    let content = fs.readFileSync(full, 'utf8');
    const updated = content
      .replace(/(["'(\s])\/assets\//g, '$1./assets/')
      .replace(/(["'(\s])\/images\//g, '$1./images/')
      .replace(/(["'(\s])\/media\//g, '$1./media/')
      .replace(/(["'(\s])\/videos\//g, '$1./videos/')
      .replace(/(["'(\s])\/fonts\//g, '$1./fonts/');

    if (updated !== content) {
      fs.writeFileSync(full, updated, 'utf8');
    }
  }
}

function injectBridge(indexHtmlPath) {
  if (!fs.existsSync(indexHtmlPath)) return;
  let html = fs.readFileSync(indexHtmlPath, 'utf8');
  if (html.includes('/portfolios/portfolio-bridge.js')) return;

  if (html.includes('</body>')) {
    html = html.replace('</body>', `  ${BRIDGE_TAG}\n</body>`);
  } else {
    html += `\n${BRIDGE_TAG}\n`;
  }
  fs.writeFileSync(indexHtmlPath, html, 'utf8');
}

function syncTemplate(slug) {
  const srcFolder = path.join(SOURCE_DIR, slug);
  if (!fs.existsSync(srcFolder) || !fs.statSync(srcFolder).isDirectory()) {
    console.warn(`⚠️  Skipping missing folder: ${slug}`);
    return;
  }

  const destFolder = path.join(TARGET_DIR, slug);
  if (fs.existsSync(destFolder)) {
    fs.rmSync(destFolder, { recursive: true, force: true });
  }
  fs.mkdirSync(destFolder, { recursive: true });

  const hasSrc = fs.existsSync(path.join(srcFolder, 'src'));
  const hasPkg = fs.existsSync(path.join(srcFolder, 'package.json'));

  if (hasSrc && hasPkg) {
    console.log(`🔨 Building Vite template: ${slug} (with --base=./)...`);
    const hasNm = fs.existsSync(path.join(srcFolder, 'node_modules'));
    if (!hasNm) {
      console.log(`   Installing dependencies in ${slug}...`);
      execSync('npm install --no-audit --no-fund', { cwd: srcFolder, stdio: 'inherit' });
    }
    execSync('npx vite build --base=./', { cwd: srcFolder, stdio: 'inherit' });
    const distDir = path.join(srcFolder, 'dist');
    if (!fs.existsSync(distDir)) {
      throw new Error(`dist/ not produced for ${slug}`);
    }
    copyRecursive(distDir, destFolder);
  } else {
    console.log(`📦 Copying static template: ${slug}...`);
    copyRecursive(srcFolder, destFolder);
    const nestedPublic = path.join(srcFolder, 'public');
    if (fs.existsSync(nestedPublic) && fs.statSync(nestedPublic).isDirectory()) {
      copyRecursive(nestedPublic, destFolder);
    }
  }

  rewriteRootRelativePaths(destFolder);
  injectBridge(path.join(destFolder, 'index.html'));
  console.log(`✅ Synced ${slug} -> public/portfolios/${slug}/`);
}

function main() {
  if (!fs.existsSync(SOURCE_DIR)) {
    console.error('❌ portiflios/ folder not found in workspace root.');
    process.exit(1);
  }

  const requested = process.argv.slice(2).filter(Boolean);
  const folders = requested.length > 0
    ? requested
    : fs
        .readdirSync(SOURCE_DIR)
        .filter((name) => fs.statSync(path.join(SOURCE_DIR, name)).isDirectory());

  for (const slug of folders) {
    syncTemplate(slug);
  }
}

main();
