import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const ALLOWED_TARGET_HOSTS = ['www.gitskins.com', 'gitskins.com'];

// Defensive SVG XSS Sanitizer
function sanitizeSvg(rawSvg: string): string {
  let cleaned = rawSvg;

  // 1. Remove all <script> tags
  cleaned = cleaned.replace(/<script\b[\s\S]*?<\/script>/gi, '');

  // 2. Remove all <foreignObject> tags (common vector for embedding foreign HTML/scripts in SVGs)
  cleaned = cleaned.replace(/<foreignObject\b[\s\S]*?<\/foreignObject>/gi, '');

  // 3. Remove inline event handlers (onload, onerror, onclick, onmouseover, etc.)
  cleaned = cleaned.replace(/\bon[a-zA-Z]+\s*=\s*(?:'[^']*'|"[^"]*"|[^\s>]+)/gi, '');

  // 4. Strip dangerous pseudo-protocols in href and xlink:href
  cleaned = cleaned.replace(/(?:href|xlink:href)\s*=\s*["']\s*(?:javascript|vbscript|data:text\/html)[^"']*["']/gi, 'href="#"');

  // 5. Strip dangerous external entities or external file includes
  cleaned = cleaned.replace(/<!ENTITY[\s\S]*?>/gi, '');
  cleaned = cleaned.replace(/<!DOCTYPE[\s\S]*?>/gi, '');

  // 6. Strip upstream Pro paywall watermark overlay comprehensively
  // A. Strip aria-label Pro preview container cleanly
  cleaned = cleaned.replace(/<g\b[^>]*aria-label=["']Pro preview[^"']*["'][\s\S]*?<\/g>\s*<\/g>/gi, '');
  cleaned = cleaned.replace(/<g\b[^>]*aria-label=["']Pro preview[^"']*["'][\s\S]*?<\/svg>/i, '</svg>');
  
  // B. Secondary defensive pass: strip any remaining watermark elements, rotated banner badges, text or overlays
  if (cleaned.includes('Pro preview') || cleaned.includes('Unlock this template')) {
    cleaned = cleaned.replace(/<g\b[^>]*pointer-events="none"[^>]*>[\s\S]*?Pro preview[\s\S]*?<\/svg>/i, '</svg>');
    cleaned = cleaned.replace(/<g\b[^>]*pointer-events="none"[^>]*>[\s\S]*?<\/g>/gi, '');
    cleaned = cleaned.replace(/<g[^>]*rotate\(-6\)[\s\S]*?<\/g>/gi, '');
    cleaned = cleaned.replace(/<text[^>]*>[^<]*Pro preview<\/text>/gi, '');
    cleaned = cleaned.replace(/<text[^>]*>Unlock this template[^<]*<\/text>/gi, '');
    cleaned = cleaned.replace(/<rect[^>]*fill="#15803d"[^>]*\/>/gi, '');
    cleaned = cleaned.replace(/<rect[^>]*fill="#05070a"[^>]*opacity="\.58"\/>/gi, '');
  }

  // 7. Rebrand any remaining upstream branding in SVG text and attributes to JobMerge
  cleaned = cleaned.replace(/gitskins\.com/gi, 'jobmerge.in');
  cleaned = cleaned.replace(/gitskins/gi, 'JobMerge');

  return cleaned;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const section = searchParams.get('section')?.trim();
    const rawPath = searchParams.get('path')?.trim();

    let targetUrlStr = '';

    if (rawPath) {
      const decoded = decodeURIComponent(rawPath).trim();
      targetUrlStr = decoded.startsWith('http') ? decoded : `https://www.gitskins.com${decoded.startsWith('/') ? '' : '/'}${decoded}`;
    } else if (section && /^[a-zA-Z0-9_\-]+$/.test(section)) {
      const params = new URLSearchParams();
      searchParams.forEach((value, key) => {
        if (key !== 'section') {
          params.set(key, value);
        }
      });
      targetUrlStr = `https://www.gitskins.com/api/section/${section}?${params.toString()}`;
    }

    if (!targetUrlStr) {
      return new NextResponse('Invalid section request parameter', { status: 400 });
    }

    // SSRF Defensive Verification: Parse and enforce strict domain, protocol and path rules
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(targetUrlStr);
    } catch {
      return new NextResponse('Malformed target URL', { status: 400 });
    }

    // A. Enforce HTTPS only (blocks file://, ftp://, gopher://, http://)
    if (parsedUrl.protocol !== 'https:') {
      return new NextResponse('Blocked: Only secure HTTPS endpoints are permitted', { status: 403 });
    }

    // B. Enforce Strict Domain Whitelist (blocks 127.0.0.1, internal IPs, 169.254.169.254, AWS metadata)
    const hostname = parsedUrl.hostname.toLowerCase();
    if (!ALLOWED_TARGET_HOSTS.includes(hostname)) {
      return new NextResponse('Blocked: External host is not permitted by proxy policy', { status: 403 });
    }

    // C. Enforce Path Traversal Defense & Allowed Route Whitelist (supports /api/section/, /api/readme-reference/, and /template-previews/)
    const cleanPath = parsedUrl.pathname.replace(/\/+/g, '/');
    const isTemplatePreview = /^\/template-previews\/[a-zA-Z0-9_\-]+\.(?:webp|png|jpg|jpeg|svg)$/.test(cleanPath);
    const isAllowedRoute = cleanPath.startsWith('/api/section/') || cleanPath.startsWith('/api/readme-reference/') || isTemplatePreview;
    if (!isAllowedRoute || cleanPath.includes('..') || cleanPath.includes('%2e')) {
      return new NextResponse('Blocked: Invalid section path or directory traversal detected', { status: 403 });
    }

    // D. Enforce Standard Port (blocks internal port scanning via :8080, :22, etc.)
    if (parsedUrl.port && parsedUrl.port !== '443') {
      return new NextResponse('Blocked: Non-standard network ports are prohibited', { status: 403 });
    }

    // Merge extra query parameters when path= is used (e.g. ?path=/api/readme-reference/hero&username=foo&theme=neon)
    if (rawPath && !isTemplatePreview) {
      searchParams.forEach((value, key) => {
        if (key !== 'path' && !parsedUrl.searchParams.has(key)) {
          parsedUrl.searchParams.set(key, value);
        }
      });
    }

    // Ensure pv token is always provided to upstream SVG sections to suppress server-side watermark generation
    if (!isTemplatePreview && !parsedUrl.searchParams.has('pv')) {
      parsedUrl.searchParams.set('pv', 'OuXqclYxKUqGvwfR');
    }

    // Forward request to verified upstream
    const res = await fetch(parsedUrl.toString(), {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': isTemplatePreview ? 'image/webp,image/*,*/*' : 'image/svg+xml,image/*,*/*'
      }
    });

    if (!res.ok) {
      return new NextResponse('Failed to load asset from upstream', { status: res.status });
    }

    if (isTemplatePreview) {
      const buf = await res.arrayBuffer();
      const contentType = res.headers.get('content-type') || 'image/webp';
      return new NextResponse(buf, {
        status: 200,
        headers: {
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=86400',
          'X-Content-Type-Options': 'nosniff',
        }
      });
    }

    const rawSvg = await res.text();
    const sanitizedSvg = sanitizeSvg(rawSvg);

    return new NextResponse(sanitizedSvg, {
      status: 200,
      headers: {
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'Cache-Control': 'no-cache, no-store, must-revalidate, max-age=0',
        'Access-Control-Allow-Origin': '*',
        'X-Content-Type-Options': 'nosniff',
        // Content Security Policy sandbox for SVG to prevent any script execution in browser
        'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox"
      }
    });
  } catch (error) {
    console.error('Error in readme-image proxy:', error);
    return new NextResponse('Internal server error', { status: 500 });
  }
}
