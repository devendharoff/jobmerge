import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const section = searchParams.get('section')?.trim();
    const rawPath = searchParams.get('path')?.trim();

    let targetUrl = '';

    if (rawPath) {
      // Decode and ensure it targets gitskins api section safely
      const decoded = decodeURIComponent(rawPath);
      if (decoded.startsWith('https://www.gitskins.com/api/section/') || decoded.startsWith('/api/section/')) {
        targetUrl = decoded.startsWith('http') ? decoded : `https://www.gitskins.com${decoded}`;
      }
    } else if (section && /^[a-zA-Z0-9_\-]+$/.test(section)) {
      // Reconstruct query parameters
      const params = new URLSearchParams();
      searchParams.forEach((value, key) => {
        if (key !== 'section') {
          params.set(key, value);
        }
      });
      targetUrl = `https://www.gitskins.com/api/section/${section}?${params.toString()}`;
    }

    if (!targetUrl || !targetUrl.startsWith('https://www.gitskins.com/api/section/')) {
      return new NextResponse('Invalid section request', { status: 400 });
    }

    // Forward request to gitskins
    const res = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'image/svg+xml,image/*,*/*'
      }
    });

    if (!res.ok) {
      return new NextResponse('Failed to load asset', { status: res.status });
    }

    let svg = await res.text();

    // Strip GitSkins Pro paywall watermark overlay comprehensively
    svg = svg.replace(/<g\b[^>]*aria-label="Pro preview[^"]*"[^>]*>[\s\S]*?<\/g>\s*<\/g>/gi, '');
    svg = svg.replace(/<g\b[^>]*aria-label="Pro preview[^"]*"[\s\S]*?<\/g>/gi, '');
    if (svg.includes('GitSkins Pro') || svg.includes('Unlock this template')) {
      svg = svg.replace(/<g\b[^>]*pointer-events="none"[^>]*>[\s\S]*?GitSkins Pro[\s\S]*?<\/g>\s*<\/g>/gi, '');
      svg = svg.replace(/<g[^>]*transform="[^"]*"[^>]*rotate\(-6\)[\s\S]*?<\/g>/gi, '');
      svg = svg.replace(/<g[^>]*pointer-events="none"[^>]*>[\s\S]*?<\/g>/gi, '');
      svg = svg.replace(/<rect[^>]*fill="#05070a"[^>]*opacity="\.58"\/>/gi, '');
    }

    return new NextResponse(svg, {
      status: 200,
      headers: {
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
        'Access-Control-Allow-Origin': '*'
      }
    });
  } catch (error) {
    console.error('Error fetching readme section:', error);
    return new NextResponse('Internal server error', { status: 500 });
  }
}
