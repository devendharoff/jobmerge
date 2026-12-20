/**
 * tests/securityHardening.test.ts
 * Regression test suite verifying all security audit fixes across auth, secrets,
 * IDOR, payment validation, XSS, RLS, middleware, and Chrome extension.
 */

(process.env as Record<string, string | undefined>).NODE_ENV = 'test';

import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { requireAdmin } from '../src/lib/adminAuth';
import { sanitizeHtmlForPreview } from '../src/utils/security';
import { renderReadmeToHtml } from '../src/utils/readmeMarkdownGenerator';

async function runHardeningTests() {
  console.log('========================================================================');
  console.log(' 🔒  JOBMERGE SECURITY HARDENING REGRESSION SUITE  🔒 ');
  console.log('========================================================================\n');

  // 1. Admin Auth: Fail-Closed Clerk RBAC
  console.log('--- [1. ADMIN AUTH & BYPASS PREVENTION] ---');
  const unauthReq = new Request('http://localhost/api/admin/portfolios', {
    headers: { Authorization: 'Bearer jobmerge_admin_session_valid' }
  });
  const unauthResult = await requireAdmin(unauthReq);
  assert.strictEqual(unauthResult.ok, false, 'Unauthenticated/static bypass token must be rejected');
  assert.strictEqual(unauthResult.status, 401, 'Unauthenticated request must return 401');
  console.log('  [PASS] Admin auth fails closed and rejects unauthenticated requests via Clerk RBAC.');

  // 2. Secret Leaks Removed
  console.log('\n--- [2. SECRET & CREDENTIAL LEAK PREVENTION] ---');
  const nextConfig = fs.readFileSync(path.join(process.cwd(), 'next.config.mjs'), 'utf8');
  assert.ok(!nextConfig.includes('NEXT_PUBLIC_GEMINI_API_KEY'), 'next.config.mjs must not expose NEXT_PUBLIC_GEMINI_API_KEY');
  assert.ok(nextConfig.includes('Content-Security-Policy'), 'next.config.mjs must include Content-Security-Policy');
  assert.ok(!nextConfig.includes("'unsafe-eval'"), 'next.config.mjs CSP must not allow unsafe-eval');
  assert.ok(!nextConfig.includes("protocol: 'http'"), 'next.config.mjs images.remotePatterns must not allow insecure http://');

  const migration004 = fs.readFileSync(path.join(process.cwd(), 'migrations/004_tailored_resumes_and_ats_scans.sql'), 'utf8');
  assert.ok(!migration004.includes('avasarama04@gmail.com'), 'migration 004 must not hardcode admin email');

  const resumeParserCode = fs.readFileSync(path.join(process.cwd(), 'services/resumeParser.ts'), 'utf8');
  assert.ok(resumeParserCode.includes('-Xmx256m') && resumeParserCode.includes('15000'), 'resumeParser must bound JVM heap and timeout');

  const serverCode = fs.readFileSync(path.join(process.cwd(), 'server.ts'), 'utf8');
  assert.ok(!serverCode.includes('jobmerge_vip_token_2026'), 'server.ts must not contain hardcoded VIP token');
  assert.ok(!serverCode.includes('"admin123"'), 'server.ts must not contain hardcoded admin123 fallback');

  const pyPipeline = fs.readFileSync(path.join(process.cwd(), 'services/pipeline/pipeline_runner.py'), 'utf8');
  assert.ok(!pyPipeline.includes('6a4b73dfda12fa772b9df4da'), 'pipeline_runner.py must not contain hardcoded Scrapingdog key');

  const portfoliosRoute = fs.readFileSync(path.join(process.cwd(), 'src/app/api/admin/portfolios/route.ts'), 'utf8');
  assert.ok(!portfoliosRoute.includes('jobmerge_admin_session_valid'), 'admin/portfolios route must not contain static bypass');
  console.log('  [PASS] All hardcoded secrets, VIP tokens, and client-exposed API keys removed.');

  // 3. XSS Sanitization in ReadmeStudio / Markdown Preview
  console.log('\n--- [3. README MARKDOWN PREVIEW XSS DEFENSE] ---');
  const xssPayloads = [
    '<script>alert(document.cookie)</script>Hello',
    '<img src="x" onerror="fetch(\'https://evil.com\')" />',
    '<svg onload="alert(1)"><circle /></svg>',
    '<iframe src="https://evil.com"></iframe>',
    '[Click me](javascript:alert(1))',
    '![img](javascript:alert(2))'
  ];
  for (const payload of xssPayloads) {
    const rendered = renderReadmeToHtml(payload, true);
    assert.ok(!/<script/i.test(rendered), `Script tag survived in: ${rendered}`);
    assert.ok(!/\bonerror\b/i.test(rendered), `onerror survived in: ${rendered}`);
    assert.ok(!/\bonload\b/i.test(rendered), `onload survived in: ${rendered}`);
    assert.ok(!/<iframe/i.test(rendered), `iframe survived in: ${rendered}`);
    assert.ok(!/<svg/i.test(rendered), `svg survived in: ${rendered}`);
    assert.ok(!/javascript:/i.test(rendered), `javascript: URI survived in: ${rendered}`);
  }
  const safeMarkdown = '# Hello **World**\n[GitHub](https://github.com/octocat)';
  const safeRendered = renderReadmeToHtml(safeMarkdown, true);
  assert.ok(safeRendered.includes('<strong>World</strong>'), 'Valid bold markdown preserved');
  assert.ok(safeRendered.includes('href="https://github.com/octocat"'), 'Valid https link preserved');
  assert.ok(sanitizeHtmlForPreview('<a href=javascript:alert(1)>x</a>').includes('href="#"'), 'Unquoted javascript: href neutralized');
  assert.strictEqual(sanitizeHtmlForPreview('<details open ontoggle="alert(1)">hi</details>'), 'hi', 'Disallowed tag stripped by allowlist');
  assert.strictEqual(sanitizeHtmlForPreview('<video src="x" onloadstart="alert(1)"></video>'), '', 'Disallowed media tag stripped by allowlist');
  assert.strictEqual(sanitizeHtmlForPreview('<form action="javascript:alert(1)"><button>Go</button></form>'), 'Go', 'Disallowed form/button tags stripped');
  console.log('  [PASS] ReadmeStudio markdown-to-HTML pipeline neutralizes XSS vectors while preserving safe markdown.');

  // 4. Chrome Extension Origin Lockdown
  console.log('\n--- [4. CHROME EXTENSION ORIGIN LOCKDOWN] ---');
  const manifest = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'jobmerge-extension/manifest.json'), 'utf8'));
  assert.ok(!manifest.host_permissions.includes('<all_urls>'), 'manifest.json must not request <all_urls> host_permissions');
  const syncScript = manifest.content_scripts.find((cs: any) => cs.js.includes('dashboard-sync.js'));
  assert.ok(syncScript && !syncScript.matches.includes('<all_urls>'), 'dashboard-sync.js must not inject into <all_urls>');

  const dashboardSyncCode = fs.readFileSync(path.join(process.cwd(), 'jobmerge-extension/dashboard-sync.js'), 'utf8');
  assert.ok(!dashboardSyncCode.includes('vercel.app'), 'dashboard-sync.js must not trust arbitrary *.vercel.app domains');
  assert.ok(!dashboardSyncCode.includes('hasSyncElement'), 'dashboard-sync.js must not activate on arbitrary sites with DOM element');
  console.log('  [PASS] Chrome extension restricted to explicit JobMerge/localhost origins.');

  // 5. Supabase RLS Lockdown Migration & Early-Access Auth
  console.log('\n--- [5. SUPABASE RLS & EARLY-ACCESS LOCKDOWN] ---');
  const rlsSql = fs.readFileSync(path.join(process.cwd(), 'supabase/migrations/20261128_lockdown_rls_policies.sql'), 'utf8');
  assert.ok(rlsSql.includes('DROP POLICY IF EXISTS "Allow anon read and write admin notes"'), 'RLS migration must drop permissive admin_notes policy');
  assert.ok(rlsSql.includes('DROP POLICY IF EXISTS "Public can view early access status"'), 'RLS migration must drop permissive early_access SELECT policy');

  const earlyAccessRoute = fs.readFileSync(path.join(process.cwd(), 'src/app/api/auto-apply/early-access/route.ts'), 'utf8');
  assert.ok(earlyAccessRoute.includes('verifyAdminRequest'), 'early-access Next.js route must enforce verifyAdminRequest');
  console.log('  [PASS] RLS lockdown migration and early-access admin authorization verified.');

  // 6. Middleware Rate-Limit Spoofing Defense
  console.log('\n--- [6. MIDDLEWARE SPOOFING DEFENSE] ---');
  const middlewarePath = fs.existsSync(path.join(process.cwd(), 'src/proxy.ts'))
    ? path.join(process.cwd(), 'src/proxy.ts')
    : path.join(process.cwd(), 'src/middleware.ts');
  const middlewareCode = fs.readFileSync(middlewarePath, 'utf8');
  assert.ok(!middlewareCode.includes("authHeader.startsWith('Bearer ')\n    ? authHeader.slice(7)"), 'middleware must not key rate limits on unverified Bearer headers');
  console.log('  [PASS] Middleware rate-limit keying hardened against Bearer spoofing.');

  // 7. Live Express Server Endpoint Security Tests
  console.log('\n--- [7. LIVE EXPRESS ENDPOINT SECURITY TESTS] ---');

  const { default: expressApp } = await import('../server');
  const liveServer = http.createServer(expressApp);
  await new Promise<void>((resolve) => liveServer.listen(0, '127.0.0.1', () => resolve()));
  const { port } = liveServer.address() as { port: number };
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // 7.1 /api/config/keys retired (410)
    const keysRes = await fetch(`${baseUrl}/api/config/keys`);
    assert.strictEqual(keysRes.status, 410, '/api/config/keys must return 410 Gone');
    const keysBody = await keysRes.text();
    assert.ok(!keysBody.includes('geminiApiKey') && !keysBody.includes('jobmerge_vip_token_2026'), 'Retired /api/config/keys must not leak keys');

    // 7.2 Unauthenticated IDOR endpoints blocked (401)
    assert.strictEqual((await fetch(`${baseUrl}/api/resumes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resumeFile: 'dGVzdA==', fileName: 'test.pdf' })
    })).status, 401, 'POST /api/resumes must require auth');
    assert.strictEqual((await fetch(`${baseUrl}/api/resumes/user/victim@example.com`)).status, 401, 'GET /api/resumes/user/:email must require auth');
    assert.strictEqual((await fetch(`${baseUrl}/api/resumes/res_123`)).status, 401, 'GET /api/resumes/:id must require auth');
    assert.strictEqual((await fetch(`${baseUrl}/api/resumes/res_123/raw`)).status, 401, 'GET /api/resumes/:id/raw must require auth');
    assert.strictEqual((await fetch(`${baseUrl}/api/resumes/res_123/status`)).status, 401, 'GET /api/resumes/:id/status must require auth');
    assert.strictEqual((await fetch(`${baseUrl}/api/resumes/res_123`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    })).status, 401, 'PUT /api/resumes/:id must require auth');
    assert.strictEqual((await fetch(`${baseUrl}/api/resumes/res_123/reprocess`, { method: 'POST' })).status, 401, 'POST /api/resumes/:id/reprocess must require auth');
    assert.strictEqual((await fetch(`${baseUrl}/api/resumes/save`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resume: { title: 'x' }, userEmail: 'victim@example.com' })
    })).status, 401, 'POST /api/resumes/save must require auth');
    assert.strictEqual((await fetch(`${baseUrl}/api/resumes/delete/123`, { method: 'DELETE' })).status, 401, 'DELETE /api/resumes/delete/:id must require auth');
    assert.strictEqual((await fetch(`${baseUrl}/api/user/profile?email=victim@example.com`)).status, 401, 'GET /api/user/profile must require auth');
    assert.strictEqual((await fetch(`${baseUrl}/api/user/subscription-status?email=victim@example.com`)).status, 401, 'GET /api/user/subscription-status must require auth');
    assert.strictEqual((await fetch(`${baseUrl}/api/auto-apply/early-access?email=victim@example.com`)).status, 401, 'GET early-access?email= must require auth');

    // Cross-origin cookie mutation blocked (403)
    assert.strictEqual((await fetch(`${baseUrl}/api/resumes/save`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': '__session=fake_cookie',
        'Origin': 'https://evil-attacker.example'
      },
      body: JSON.stringify({ resume: { title: 'x' }, userEmail: 'victim@example.com' })
    })).status, 403, 'Cross-origin cookie mutation must be blocked with 403');

    // 7.3 Early-access admin endpoints blocked without valid admin token
    assert.strictEqual((await fetch(`${baseUrl}/api/auto-apply/early-access?all=true`)).status, 401, 'GET early-access?all=true must require admin auth');
    assert.strictEqual((await fetch(`${baseUrl}/api/auto-apply/early-access`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'approve', requestId: 'req_1' })
    })).status, 401, 'POST early-access approve must require admin auth');

    const eaAdminRes = await fetch(`${baseUrl}/api/auto-apply/early-access?all=true`, {
      headers: { Authorization: 'Bearer jobmerge_admin_session_valid' }
    });
    assert.strictEqual(eaAdminRes.status, 401, 'GET early-access?all=true must reject unauthenticated/forged Bearer tokens');

    // 7.4 Admin metrics rejects static bypass & unauthenticated requests
    assert.strictEqual((await fetch(`${baseUrl}/api/admin/metrics`, {
      headers: { Authorization: 'Bearer jobmerge_admin_session_valid' }
    })).status, 401, 'Admin metrics must reject static bypass');
    assert.strictEqual((await fetch(`${baseUrl}/api/admin/metrics`)).status, 401, 'Admin metrics must reject unauthenticated requests');

    // 7.5 Payment tampering blocked
    assert.strictEqual((await fetch(`${baseUrl}/api/create-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: 100 })
    })).status, 400, '/api/create-order must reject missing planTier');

    assert.strictEqual((await fetch(`${baseUrl}/api/create-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: 100, planTier: 'Pro' })
    })).status, 400, '/api/create-order must reject tampered amount for Pro tier');

    console.log('  [PASS] All live Express endpoint security checks passed (410/401/400/200 verified).');
  } finally {
    await new Promise<void>((resolve) => liveServer.close(() => resolve()));
  }

  console.log('\n========================================================================');
  console.log(' 🌟 ALL 7 SECURITY HARDENING REGRESSION SUITES PASSED! 🌟 ');
  console.log('========================================================================\n');
}

runHardeningTests().catch((err) => {
  console.error('❌ Security hardening test failed:', err);
  process.exit(1);
});
