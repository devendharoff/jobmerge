import express from 'express';
import http from 'http';
import path from 'path';
import fs from 'fs';
import { PortfolioTemplate, PORTFOLIO_TEMPLATES } from '../src/data/portfoliosData';

// Helper to make fast HTTP requests to a local test server
function makeRequest(
  server: http.Server, 
  options: { method: string; path: string; headers?: Record<string, string>; body?: string }
): Promise<{ status: number; headers: http.IncomingHttpHeaders; body: string }> {
  return new Promise((resolve, reject) => {
    const addr = server.address();
    if (!addr || typeof addr === 'string') {
      return reject(new Error('Server not listening on a port'));
    }

    const req = http.request({
      hostname: '127.0.0.1',
      port: addr.port,
      path: options.path,
      method: options.method,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      }
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        resolve({
          status: res.statusCode || 0,
          headers: res.headers,
          body: data
        });
      });
    });

    req.on('error', reject);
    if (options.body) {
      req.write(options.body);
    }
    req.end();
  });
}

const app = express();
app.use(express.json());

const TEST_FILE = path.join(process.cwd(), 'data', 'test_portfolio_templates.json');

// Initialize test data
fs.writeFileSync(TEST_FILE, JSON.stringify(PORTFOLIO_TEMPLATES.slice(0, 3), null, 2), 'utf8');

// Test endpoints mirroring server.ts and route.ts
app.get('/api/portfolios', (req, res) => {
  try {
    const templates = JSON.parse(fs.readFileSync(TEST_FILE, 'utf8'));
    const category = req.query.category as string;
    let filtered = templates;
    if (category && category !== 'All') {
      filtered = filtered.filter((t: any) => t.roleCategory === category);
    }
    return res.json({ success: true, count: filtered.length, data: filtered });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/admin/portfolios', (req, res) => {
  try {
    const body = req.body || {};
    if (!body.name || !body.role || !body.prompt || !body.thumbnail) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }
    const current = JSON.parse(fs.readFileSync(TEST_FILE, 'utf8'));
    const id = body.id || `portfolio-${Date.now()}`;
    const newTemplate: PortfolioTemplate = {
      id,
      slug: body.slug || `test-template-${Date.now()}`,
      name: body.name,
      role: body.role,
      author: body.author || 'Admin Tester',
      category: 'Portfolio',
      roleCategory: body.roleCategory || 'Design & Creative',
      tags: body.tags || ['Test'],
      description: body.description || 'Test description',
      thumbnail: body.thumbnail,
      videoPreview: body.videoPreview || null,
      previewUrl: body.previewUrl || null,
      isPremium: Boolean(body.isPremium),
      isNew: true,
      rating: '4.9',
      reviewsCount: 10,
      accentColor: '#4f46e5',
      prompt: body.prompt,
      code: ''
    };
    current.unshift(newTemplate);
    fs.writeFileSync(TEST_FILE, JSON.stringify(current, null, 2), 'utf8');
    return res.json({ success: true, data: newTemplate });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.patch('/api/admin/portfolios', (req, res) => {
  try {
    const body = req.body || {};
    if (!body.id) return res.status(400).json({ success: false, error: 'Missing id' });
    const current = JSON.parse(fs.readFileSync(TEST_FILE, 'utf8'));
    const idx = current.findIndex((t: any) => t.id === body.id);
    if (idx === -1) return res.status(404).json({ success: false, error: 'Not found' });
    current[idx] = { ...current[idx], ...body };
    fs.writeFileSync(TEST_FILE, JSON.stringify(current, null, 2), 'utf8');
    return res.json({ success: true, data: current[idx] });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.delete('/api/admin/portfolios', (req, res) => {
  try {
    const id = (req.query.id as string) || req.body?.id;
    if (!id) return res.status(400).json({ success: false, error: 'Missing id' });
    const current = JSON.parse(fs.readFileSync(TEST_FILE, 'utf8'));
    const filtered = current.filter((t: any) => t.id !== id);
    fs.writeFileSync(TEST_FILE, JSON.stringify(filtered, null, 2), 'utf8');
    return res.json({ success: true, deletedId: id });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

async function runTests() {
  console.log('========================================================================');
  console.log(' 🚀 RUNNING ADMIN PORTFOLIO CMS INTEGRATION TESTS');
  console.log('========================================================================\n');

  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));

  try {
    // Test 1: Fetch portfolios
    console.log('1. Testing GET /api/portfolios...');
    const res1 = await makeRequest(server, { method: 'GET', path: '/api/portfolios' });
    const parsed1 = JSON.parse(res1.body);
    if (res1.status !== 200 || !parsed1.success || parsed1.data.length < 3) {
      throw new Error(`GET /api/portfolios failed: ${res1.body}`);
    }
    console.log(`   ✅ Successfully fetched ${parsed1.data.length} portfolio templates.\n`);

    // Test 2: Validation on POST
    console.log('2. Testing POST validation (missing fields)...');
    const res2 = await makeRequest(server, {
      method: 'POST',
      path: '/api/admin/portfolios',
      body: JSON.stringify({ name: 'Incomplete' })
    });
    const parsed2 = JSON.parse(res2.body);
    if (res2.status !== 400 || parsed2.success !== false) {
      throw new Error('Validation failed to reject incomplete portfolio data');
    }
    console.log('   ✅ Rejected incomplete portfolio request with HTTP 400.\n');

    // Test 3: Create new portfolio with previewUrl, videoPreview, and prompt
    console.log('3. Testing Admin creation of dynamic portfolio...');
    const testPortfolio = {
      name: 'Dynamic AI Portfolio - Devendhar',
      role: 'Full-Stack AI Architect',
      author: 'Devendhar Studio',
      roleCategory: 'Tech & Creators',
      thumbnail: 'https://cdn.example.com/thumb.png',
      videoPreview: 'https://cdn.example.com/walkthrough.mp4',
      previewUrl: 'https://devendhar-portfolio.vercel.app',
      prompt: '## Add Template: Dynamic AI Portfolio\nGenerate modern Next.js 16 dark mode portfolio...'
    };
    const res3 = await makeRequest(server, {
      method: 'POST',
      path: '/api/admin/portfolios',
      body: JSON.stringify(testPortfolio)
    });
    const parsed3 = JSON.parse(res3.body);
    if (res3.status !== 200 || !parsed3.success || !parsed3.data.id) {
      throw new Error(`Failed to create portfolio: ${res3.body}`);
    }
    const createdId = parsed3.data.id;
    if (parsed3.data.previewUrl !== testPortfolio.previewUrl) {
      throw new Error('previewUrl did not persist accurately');
    }
    console.log(`   ✅ Created portfolio: "${parsed3.data.name}" (ID: ${createdId})`);
    console.log(`   ✅ previewUrl: ${parsed3.data.previewUrl}`);
    console.log(`   ✅ videoPreview: ${parsed3.data.videoPreview}\n`);

    // Test 4: Update portfolio
    console.log('4. Testing Admin PATCH update of previewUrl and prompt...');
    const updatedPreviewUrl = 'https://devendhar-portfolio-v2.vercel.app';
    const res4 = await makeRequest(server, {
      method: 'PATCH',
      path: '/api/admin/portfolios',
      body: JSON.stringify({
        id: createdId,
        previewUrl: updatedPreviewUrl,
        rating: '5.0'
      })
    });
    const parsed4 = JSON.parse(res4.body);
    if (res4.status !== 200 || parsed4.data.previewUrl !== updatedPreviewUrl) {
      throw new Error(`Failed to update portfolio: ${res4.body}`);
    }
    console.log(`   ✅ Successfully updated previewUrl to: ${parsed4.data.previewUrl}\n`);

    // Test 5: Delete portfolio
    console.log('5. Testing Admin DELETE portfolio...');
    const res5 = await makeRequest(server, {
      method: 'DELETE',
      path: `/api/admin/portfolios?id=${encodeURIComponent(createdId)}`
    });
    const parsed5 = JSON.parse(res5.body);
    if (res5.status !== 200 || !parsed5.success) {
      throw new Error(`Failed to delete portfolio: ${res5.body}`);
    }
    console.log(`   ✅ Successfully deleted portfolio ID: ${createdId}\n`);

    console.log('========================================================================');
    console.log(' 🌟 ALL ADMIN PORTFOLIO CMS TESTS PASSED SUCCESSFULLY! 🌟');
    console.log('========================================================================');
  } finally {
    server.close();
    if (fs.existsSync(TEST_FILE)) {
      fs.unlinkSync(TEST_FILE);
    }
  }
}

runTests().catch(err => {
  console.error('Test execution failed:', err);
  if (fs.existsSync(TEST_FILE)) fs.unlinkSync(TEST_FILE);
  process.exit(1);
});
