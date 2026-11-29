import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { checkRateLimit, RATE_LIMIT_PROFILES } from './utils/rateLimiter';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Identify Client Identity using platform-trusted IP headers (prevent X-Forwarded-For & Bearer spoofing)
  const cfIp = request.headers.get('cf-connecting-ip');
  const realIp = request.headers.get('x-real-ip');
  const forwardedFor = request.headers.get('x-forwarded-for');
  const clientIp = (cfIp || realIp || (forwardedFor ? forwardedFor.split(',')[0].trim() : '') || '127.0.0.1').trim();
  const userIdentifier = clientIp;

  // 2. Handle Rate Limiting for API Routes
  let rateLimitResult = null;
  const skipRateLimit = pathname === '/api/health' || pathname === '/api/ping' || pathname.startsWith('/api/readme-image');

  if (pathname.startsWith('/api/') && !skipRateLimit) {

    // Determine Rate Limit Profile by endpoint sensitivity
    let profile: { windowMs: number; max: number } = RATE_LIMIT_PROFILES.api;
    let rateKey = `api:${userIdentifier}`;

    if (pathname.includes('/auth') || pathname.includes('/login') || pathname.includes('/signup')) {
      profile = RATE_LIMIT_PROFILES.auth;
      rateKey = `auth:${clientIp}`;
    } else if (pathname.includes('/ai') || pathname.includes('/readme') || pathname.includes('/resume') || pathname.includes('/scan')) {
      profile = RATE_LIMIT_PROFILES.ai;
      rateKey = `ai:${userIdentifier}`;
    } else if (pathname.includes('/payment') || pathname.includes('/razorpay') || pathname.includes('/order') || pathname.includes('/subscription')) {
      profile = RATE_LIMIT_PROFILES.payment;
      rateKey = `payment:${userIdentifier}`;
    }

    rateLimitResult = checkRateLimit(rateKey, profile);

    // If rate limit exceeded, return HTTP 429 Too Many Requests immediately
    if (!rateLimitResult.success) {
      return new NextResponse(
        JSON.stringify({
          success: false,
          error: 'Rate limit exceeded. Too many requests, please slow down.',
          retryAfterSeconds: rateLimitResult.retryAfterSeconds,
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': String(rateLimitResult.retryAfterSeconds),
            'X-RateLimit-Limit': String(rateLimitResult.limit),
            'X-RateLimit-Remaining': String(rateLimitResult.remaining),
            'X-RateLimit-Reset': String(rateLimitResult.resetSeconds),
            'Cache-Control': 'no-store, no-cache, must-revalidate',
          },
        }
      );
    }
  }

  // Pre-launch waitlist branch mode: all web page routes redirect to the waitlist at '/'
  if (
    pathname !== '/' &&
    !pathname.startsWith('/api') &&
    !pathname.startsWith('/_next') &&
    !pathname.includes('.')
  ) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // 3. Continue Request and Apply Global Security Headers
  const response = NextResponse.next();

  // A. Strict Transport Security (HSTS) - Enforce HTTPS for 2 years
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');

  // B. MIME-Type Sniffing Protection
  response.headers.set('X-Content-Type-Options', 'nosniff');

  // C. Clickjacking Defense - Allow only own origin framing (for preview iframe support)
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');

  // D. Referrer Policy - Protect user privacy across external navigation
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  // E. Permissions Policy - Restrict unauthorized hardware device access while allowing microphone for AI Voice Interview
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(self), geolocation=(), browsing-topics=(), payment=(self "https://checkout.razorpay.com")'
  );

  // F. XSS Filter Guard
  response.headers.set('X-XSS-Protection', '1; mode=block');

  // G. DNS Prefetch Control
  response.headers.set('X-DNS-Prefetch-Control', 'on');

  // If this was an API request, attach rate limit informational headers
  if (rateLimitResult) {
    response.headers.set('X-RateLimit-Limit', String(rateLimitResult.limit));
    response.headers.set('X-RateLimit-Remaining', String(rateLimitResult.remaining));
    response.headers.set('X-RateLimit-Reset', String(rateLimitResult.resetSeconds));
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt, llms.txt, llms-full.txt
     * - public assets directly (/portfolios/...)
     */
    '/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|llms.txt|llms-full.txt|portfolios/).*)',
  ],
};
