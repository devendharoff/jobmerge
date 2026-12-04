import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const ALLOWED_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif']);

export async function GET() {
  try {
    const dir = path.join(process.cwd(), 'public', 'portfolio-showcase');
    if (!fs.existsSync(dir)) {
      return NextResponse.json({ images: [] });
    }
    const files = fs
      .readdirSync(dir)
      .filter((file) => ALLOWED_EXTS.has(path.extname(file).toLowerCase()))
      .sort((a, b) => a.localeCompare(b))
      .map((file) => ({
        src: `/portfolio-showcase/${file}`,
        alt: file.replace(/\.[^.]+$/, '').replace(/^\d+-/, '').replace(/[-_]+/g, ' '),
      }));

    return NextResponse.json({ images: files });
  } catch (err) {
    console.error('[portfolio-showcase-images] Failed to read folder:', err);
    return NextResponse.json({ images: [] }, { status: 500 });
  }
}
