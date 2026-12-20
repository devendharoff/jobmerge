import { NextResponse } from 'next/server';

const SHOWCASE_FILES = [
  '01-devendhar-animated.png',
  '02-devendhar-cinematic.png',
  '03-devendhar-minimal.jpg',
  '05-video-portfolio.png',
  'dad-animated-preview.png',
  'dg_live_clone_1440_v4.png',
  'mons-hero.png',
  'porteix_clone_1440.png',
  'portfolio-architect-areesh.png',
  'portfolio-eldominico.png',
  'portfolio-real-estate-anderson.png',
  'viper-clone-v2-top.png',
];

export async function GET() {
  const images = SHOWCASE_FILES.map((file) => ({
    src: `/portfolio-showcase/${file}`,
    alt: file.replace(/\.[^.]+$/, '').replace(/^\d+-/, '').replace(/[-_]+/g, ' '),
  }));

  return NextResponse.json({ images });
}
