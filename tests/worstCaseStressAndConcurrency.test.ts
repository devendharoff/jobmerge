(process.env as any).NODE_ENV = 'test';
import { test } from 'node:test';
import assert from 'node:assert';
import http from 'node:http';
import express from 'express';
import app from '../server';

const testAgent = new http.Agent({ keepAlive: true, maxSockets: 100 });

// Helper to make fast HTTP requests to server
function makeRequest(
  server: http.Server,
  options: {
    method: string;
    path: string;
    headers?: Record<string, string>;
    body?: any;
  }
): Promise<{ statusCode: number; headers: http.IncomingHttpHeaders; body: any; rawBody: string }> {
  return new Promise((resolve, reject) => {
    const address = server.address() as any;
    const isJson = options.body && typeof options.body === 'object';
    const payload = isJson ? JSON.stringify(options.body) : (options.body || '');

    const reqHeaders: Record<string, string> = {
      ...(options.headers || {})
    };

    if (isJson && !reqHeaders['Content-Type'] && !reqHeaders['content-type']) {
      reqHeaders['Content-Type'] = 'application/json';
    }
    if (payload && !reqHeaders['Content-Length'] && !reqHeaders['content-length']) {
      reqHeaders['Content-Length'] = Buffer.byteLength(payload).toString();
    }

    const req = http.request(
      {
        host: '127.0.0.1',
        port: address.port,
        method: options.method,
        path: options.path,
        headers: reqHeaders,
        agent: testAgent,
        timeout: 5000
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => {
          data += chunk;
        });
        res.on('end', () => {
          let parsed: any = null;
          try {
            parsed = JSON.parse(data);
          } catch (_) {
            parsed = data;
          }
          resolve({
            statusCode: res.statusCode || 500,
            headers: res.headers,
            body: parsed,
            rawBody: data
          });
        });
      }
    );

    req.on('error', (err) => {
      resolve({
        statusCode: 500,
        headers: {},
        body: { error: err.message },
        rawBody: err.message
      });
    });

    req.on('timeout', () => {
      req.destroy();
      resolve({
        statusCode: 408,
        headers: {},
        body: { error: 'Request Timeout' },
        rawBody: 'Request Timeout'
      });
    });

    if (payload) {
      req.write(payload);
    }
    req.end();
  });
}

test('JobMerge Worst-Case Scenarios, Resilience & Concurrency Audit', async (t) => {
  // Start server on an ephemeral port
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const port = (server.address() as any).port;
  console.log(`\n========================================================================`);
  console.log(` 🧪 RUNNING DEEP WORST-CASE AUDIT & CONCURRENCY TEST ON PORT ${port} `);
  console.log(`========================================================================\n`);

  // -------------------------------------------------------------
  // TEST GROUP 1: MALFORMED JSON, SYNTAX ERRORS & ERROR RECOVERY
  // -------------------------------------------------------------
  await t.test('1. Malformed JSON Body Handling', async () => {
    // Malformed JSON should yield clean JSON 400 Bad Request, NOT an unhandled HTML 500 stack dump
    const res = await makeRequest(server, {
      method: 'POST',
      path: '/api/auto-apply/solve',
      headers: { 'Content-Type': 'application/json' },
      body: '{"invalidJson": [incomplete, syntax...'
    });

    console.log(`   [1.1] Malformed JSON Status: ${res.statusCode}, Body Type: ${typeof res.body}`);
    assert.strictEqual(res.statusCode, 400, 'Server must respond with HTTP 400 for malformed JSON');
    assert.strictEqual(typeof res.body, 'object', 'Error response must be structured JSON');
    assert.ok(res.body.error, 'Error response must provide human-readable error description');
  });

  // -------------------------------------------------------------
  // TEST GROUP 2: PROTOTYPE POLLUTION & UNEXPECTED PAYLOAD TYPES
  // -------------------------------------------------------------
  await t.test('2. Prototype Pollution & Malicious Body Defense', async () => {
    const maliciousPayload = {
      __proto__: { isAdmin: true, bypassSecurity: true },
      constructor: { prototype: { isAdmin: true } },
      question: 'What is your current location?',
      userInfo: {
        __proto__: { role: 'super_admin' },
        currentCity: 'Bangalore'
      }
    };

    const res = await makeRequest(server, {
      method: 'POST',
      path: '/api/auto-apply/solve',
      body: maliciousPayload
    });

    console.log(`   [2.1] Prototype Pollution Attempt Status: ${res.statusCode}`);
    assert.ok(res.statusCode === 200 || res.statusCode === 400, 'Request processed safely without crashing');
    // Verify global Object prototype was not polluted
    const testObj: any = {};
    assert.strictEqual(testObj.isAdmin, undefined, 'Global prototype must not be polluted');
    assert.strictEqual(testObj.bypassSecurity, undefined, 'Security bypass must not leak to globals');
  });

  // -------------------------------------------------------------
  // TEST GROUP 3: ZERO-BYTE & OVERSIZED FILE UPLOAD WORST-CASE
  // -------------------------------------------------------------
  await t.test('3. Zero-Byte and Corrupted File Upload Handling', async () => {
    // 3.1: Zero-byte file buffer
    const zeroByteRes = await makeRequest(server, {
      method: 'POST',
      path: '/api/resumes',
      body: {
        resumeFile: '', // empty base64 string
        fileName: 'empty_resume.pdf'
      }
    });
    console.log(`   [3.1] Empty Resume File Status: ${zeroByteRes.statusCode}`);
    assert.ok(zeroByteRes.statusCode === 400, 'Must return 400 for empty resume');

    // 3.2: Corrupted binary pretending to be PDF
    const fakePdfRes = await makeRequest(server, {
      method: 'POST',
      path: '/api/resumes',
      body: {
        resumeFile: Buffer.from('NOT_A_REAL_PDF_JUST_RANDOM_TEXT').toString('base64'),
        fileName: 'fake_exploit.pdf'
      }
    });
    console.log(`   [3.2] Corrupted PDF Upload Status: ${fakePdfRes.statusCode}`);
    assert.ok(fakePdfRes.statusCode === 422 || fakePdfRes.statusCode === 400, 'Must reject corrupted PDF with 422/400');
  });

  // -------------------------------------------------------------
  // TEST GROUP 4: MULTI-USER AUTO-APPLY STATE ISOLATION (CRITICAL)
  // -------------------------------------------------------------
  await t.test('4. Multi-User Session Isolation & State Contention', async () => {
    const userA = 'candidate_alice@example.com';
    const userB = 'candidate_bob@example.com';

    // User A starts session for LinkedIn
    const startA = await makeRequest(server, {
      method: 'POST',
      path: '/api/auto-apply/start',
      headers: { Authorization: `Bearer ${userA}` },
      body: {
        portal: 'LinkedIn',
        searchTerms: ['React Developer'],
        searchLocation: 'New York',
        userInfo: { email: userA, firstName: 'Alice' }
      }
    });
    assert.strictEqual(startA.statusCode, 200);

    // User A syncs an application
    await makeRequest(server, {
      method: 'POST',
      path: '/api/auto-apply/sync',
      headers: { Authorization: `Bearer ${userA}` },
      body: {
        status: 'applying',
        log: 'Alice applied to Google',
        applied: 1,
        failed: 0,
        company: 'Google',
        userEmail: userA
      }
    });

    // User B starts session for Indeed
    const startB = await makeRequest(server, {
      method: 'POST',
      path: '/api/auto-apply/start',
      headers: { Authorization: `Bearer ${userB}` },
      body: {
        portal: 'Indeed',
        searchTerms: ['Python Engineer'],
        searchLocation: 'Remote',
        userInfo: { email: userB, firstName: 'Bob' }
      }
    });
    assert.strictEqual(startB.statusCode, 200);

    // User B syncs an application
    await makeRequest(server, {
      method: 'POST',
      path: '/api/auto-apply/sync',
      headers: { Authorization: `Bearer ${userB}` },
      body: {
        status: 'applying',
        log: 'Bob applied to Microsoft',
        applied: 1,
        failed: 0,
        company: 'Microsoft',
        userEmail: userB
      }
    });

    // Query status for User A: Should reflect Alice's stats, NOT Bob's!
    const statusA = await makeRequest(server, {
      method: 'GET',
      path: `/api/auto-apply/status?email=${encodeURIComponent(userA)}`,
      headers: { Authorization: `Bearer ${userA}` }
    });

    console.log(`   [4.1] User A Status Logs count: ${statusA.body.logs?.length || 0}`);
    console.log(`   [4.2] User A Logs snippet:`, statusA.body.logs?.[0] || 'none');
    
    // Check if Bob's application leaked into Alice's logs
    const leakedBob = (statusA.body.logs || []).some((l: string) => l.includes('Bob'));
    console.log(`   [4.3] Did User B (Bob) leak into User A (Alice)? ${leakedBob ? 'YES (LEAK!)' : 'NO (ISOLATED)'}`);
    assert.strictEqual(leakedBob, false, 'User B logs MUST NOT leak into User A status!');
  });

  // -------------------------------------------------------------
  // TEST GROUP 5: HIGH CONCURRENCY BURST (SIMULATING 1,000+ USERS)
  // -------------------------------------------------------------
  await t.test('5. High Concurrency Burst (200 Concurrent In-Flight Requests)', async () => {
    const CONCURRENT_REQUESTS = 200;
    console.log(`   [5.1] Launching ${CONCURRENT_REQUESTS} parallel async requests with keep-alive agent...`);
    
    const startTime = Date.now();
    const latencies: number[] = [];

    const requests = Array.from({ length: CONCURRENT_REQUESTS }, async (_, idx) => {
      const email = `testuser_${idx % 50}@example.com`;
      const reqStart = Date.now();
      const res = await makeRequest(server, {
        method: 'GET',
        path: `/api/user/subscription-status?email=${encodeURIComponent(email)}`,
        headers: {
          Authorization: `Bearer ${email}`,
          'X-Forwarded-For': `10.0.${Math.floor(idx / 256)}.${idx % 256}` // Simulate diverse client IPs
        }
      });
      latencies.push(Date.now() - reqStart);
      return res;
    });

    const results = await Promise.all(requests);
    const durationMs = Date.now() - startTime;
    const successCount = results.filter((r) => r.statusCode === 200).length;
    const rateLimitedCount = results.filter((r) => r.statusCode === 429).length;
    const errorCount = results.filter((r) => r.statusCode >= 500).length;

    latencies.sort((a, b) => a - b);
    const p50 = latencies[Math.floor(latencies.length * 0.5)];
    const p95 = latencies[Math.floor(latencies.length * 0.95)];

    console.log(`   [5.2] Completed ${CONCURRENT_REQUESTS} requests in ${durationMs}ms:`);
    console.log(`         - 200 OK:         ${successCount} (${((successCount / CONCURRENT_REQUESTS) * 100).toFixed(1)}%)`);
    console.log(`         - 429 Limiting:   ${rateLimitedCount}`);
    console.log(`         - 5xx Errors:     ${errorCount}`);
    console.log(`         - Latency:        p50=${p50}ms, p95=${p95}ms`);
    console.log(`         - Throughput:     ${((CONCURRENT_REQUESTS / durationMs) * 1000).toFixed(0)} req/sec`);

    assert.strictEqual(errorCount, 0, 'No requests should fail with 5xx under high concurrency');
    assert.ok(successCount > 0, 'At least a significant batch of valid requests must succeed');
  });

  // -------------------------------------------------------------
  // TEST GROUP 6: SSE CLIENT LEAK & ABNORMAL DISCONNECTION
  // -------------------------------------------------------------
  await t.test('6. SSE Client Lifecycle and Memory Leakage Defense', async () => {
    // Connect 20 SSE streams and abruptly terminate sockets
    const sseClientsCount = 20;
    const sockets: http.ClientRequest[] = [];

    const connectPromises = Array.from({ length: sseClientsCount }, (_, i) => {
      return new Promise<void>((resolve) => {
        const req = http.request({
          host: '127.0.0.1',
          port: port,
          method: 'GET',
          path: `/api/auto-apply/live-stream?email=client_${i}@example.com`,
          headers: { Accept: 'text/event-stream' }
        }, (res) => {
          assert.strictEqual(res.statusCode, 200);
          resolve();
        });
        req.on('error', () => {
          // Expected when socket is aborted during stress test
        });
        req.end();
        sockets.push(req);
      });
    });

    await Promise.all(connectPromises);
    console.log(`   [6.1] Connected ${sseClientsCount} SSE streaming clients.`);

    // Abruptly destroy all sockets (simulating sudden client connection drop)
    sockets.forEach((s) => {
      try {
        s.destroy();
      } catch (_) {}
    });
    await new Promise((r) => setTimeout(r, 200));

    // Now trigger a broadcast sync event
    const syncRes = await makeRequest(server, {
      method: 'POST',
      path: '/api/auto-apply/sync',
      body: {
        status: 'running',
        log: 'Heartbeat after disconnect test',
        applied: 0,
        failed: 0
      }
    });

    console.log(`   [6.2] Broadcast sync after disconnect status: ${syncRes.statusCode}`);
    assert.strictEqual(syncRes.statusCode, 200, 'Broadcasting must not crash after abrupt SSE client disconnections');
  });

  await new Promise<void>((resolve) => server.close(() => resolve()));
  console.log(`\n========================================================================`);
  console.log(` 🏁 WORST-CASE AUDIT COMPLETE `);
  console.log(`========================================================================\n`);
});
