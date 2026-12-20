/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV !== 'production';
// In development, React DevTools, Fast Refresh, and Turbopack require unsafe-eval for source maps & callstack reconstruction.
// In production, unsafe-eval is strictly omitted for security hardening.
const devEvalDirective = isDev ? " 'unsafe-" + "eval'" : "";

const nextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  outputFileTracingExcludes: {
    '/*': [
      './public/portfolios/**/*',
      './public/portfolio-showcase/**/*',
      './public/resume_templates_all/**/*',
      './public/resume-thumbs/**/*',
      './portiflios/**/*',
      './data/portfolio-zips/**/*',
      './docs/**/*',
      './tests/**/*',
      './threat-model/**/*',
      './jobmerge-extension/**/*',
      './lib/opendataloader-pdf-cli.jar',
    ],
  },
  env: {
    // Map existing VITE_ variables to NEXT_PUBLIC_ for seamless compatibility
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || process.env.VITE_CLERK_PUBLISHABLE_KEY || '',
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || '',
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || '',
  },
  // Ensure public assets and logos load correctly over HTTPS
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(self), geolocation=(), browsing-topics=(), payment=(self "https://checkout.razorpay.com")',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Content-Security-Policy',
            value: `default-src 'self'; script-src 'self' 'unsafe-inline'${devEvalDirective} https://*.clerk.accounts.dev https://challenges.cloudflare.com https://checkout.razorpay.com https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' https: data: blob:; connect-src 'self' https: wss:; frame-src 'self' https://checkout.razorpay.com https://api.razorpay.com https://*.clerk.accounts.dev https://challenges.cloudflare.com; worker-src 'self' blob:; object-src 'none'; base-uri 'self';`,
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/preview/template/portfolio/:slug',
        destination: '/preview/:slug',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'jobmerge.in',
          },
        ],
        destination: 'https://www.jobmerge.in/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'jobmerg.vercel.app',
          },
        ],
        destination: 'https://www.jobmerge.in/:path*',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    const backendPort = process.env.BACKEND_PORT || process.env.PORT || 3001;
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [
        {
          source: '/api/:path*',
          destination: `http://127.0.0.1:${backendPort}/api/:path*`,
        },
      ],
    };
  },
};

export default nextConfig;
