import fs from 'fs';
import path from 'path';
import os from 'os';
import { execSync } from 'child_process';
import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, 'portiflios');
const OUT_DIR = path.join(ROOT, 'data', 'portfolio-zips');
const BUCKET_NAME = 'portfolio-source-zips';

const SKIP_NAMES = new Set([
  'node_modules',
  'dist',
  '.next',
  '.git',
  'package-lock.json',
]);

function copyClean(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (SKIP_NAMES.has(entry)) continue;
      copyClean(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

function packageTemplate(slug) {
  const srcFolder = path.join(SOURCE_DIR, slug);
  if (!fs.existsSync(srcFolder) || !fs.statSync(srcFolder).isDirectory()) {
    console.warn(`⚠️  Skipping missing folder: ${slug}`);
    return null;
  }

  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
  const zipPath = path.join(OUT_DIR, `${slug}.zip`);
  if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);

  const tmpStage = fs.mkdtempSync(path.join(os.tmpdir(), `jm-zip-${slug}-`));
  const stageRoot = path.join(tmpStage, slug);

  try {
    copyClean(srcFolder, stageRoot);
    const psCmd = `Compress-Archive -Path '${stageRoot}' -DestinationPath '${zipPath}' -CompressionLevel Optimal -Force`;
    execSync(`powershell -NoProfile -Command "${psCmd}"`, { stdio: 'inherit' });
    const sizeMb = (fs.statSync(zipPath).size / (1024 * 1024)).toFixed(2);
    console.log(`📦 Packaged ${slug}.zip (${sizeMb} MB, no node_modules)`);
    return zipPath;
  } finally {
    fs.rmSync(tmpStage, { recursive: true, force: true });
  }
}

async function uploadToSupabase(slug, zipPath) {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required for --upload');
  }

  const supabase = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const buffer = fs.readFileSync(zipPath);
  const objectPath = `${slug}.zip`;

  const { error: upErr } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(objectPath, buffer, {
      contentType: 'application/zip',
      upsert: true,
    });

  if (upErr) {
    throw new Error(`Upload failed for ${slug}: ${upErr.message}`);
  }

  await supabase
    .from('portfolio_templates')
    .update({ source_zip_path: objectPath })
    .eq('slug', slug);

  console.log(`☁️  Uploaded ${objectPath} -> Supabase (${BUCKET_NAME})`);
}

async function main() {
  const args = process.argv.slice(2);
  const shouldUpload = args.includes('--upload');
  const requested = args.filter((a) => !a.startsWith('--'));

  if (!fs.existsSync(SOURCE_DIR)) {
    console.error('❌ portiflios/ folder not found.');
    process.exit(1);
  }

  const folders =
    requested.length > 0
      ? requested
      : fs
          .readdirSync(SOURCE_DIR)
          .filter((n) => !n.startsWith('.') && fs.statSync(path.join(SOURCE_DIR, n)).isDirectory() && !n.endsWith('-exact'));

  for (const slug of folders) {
    const zipPath = packageTemplate(slug);
    if (zipPath && shouldUpload) {
      await uploadToSupabase(slug, zipPath);
    }
  }
}

main().catch((err) => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
