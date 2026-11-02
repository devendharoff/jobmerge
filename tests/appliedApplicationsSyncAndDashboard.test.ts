import { describe, it } from 'node:test';
import assert from 'node:assert';
import path from 'path';
import fs from 'fs';
import { createClient } from '@supabase/supabase-js';

const rootDir = process.cwd();

describe('JobMerge End-to-End Applied Applications Sync & Dashboard Verification', () => {
  const envPath = path.resolve(rootDir, '.env');
  const dotenv = fs.readFileSync(envPath, 'utf8');
  const url = dotenv.match(/SUPABASE_URL=["']([^"']+)["']/)?.[1] || '';
  const serviceKey = dotenv.match(/SUPABASE_SERVICE_ROLE_KEY=["']([^"']+)["']/)?.[1] || '';

  it('verifies Supabase database connection and applications table structure', async () => {
    assert.ok(url && serviceKey, 'Supabase URL and Service Key must exist in .env');
    const supabase = createClient(url, serviceKey);

    const testAppId = `test-e2e-${Date.now()}`;
    // Fetch a verified existing profile or use null
    const { data: profs } = await supabase.from('profiles').select('email').limit(1);
    const testEmail = profs && profs.length > 0 ? profs[0].email : null;

    // 1. Insert test application
    const payload: any = {
      id: testAppId,
      job_id: testAppId,
      job_title: 'Full Stack Engineer (E2E Test)',
      company: 'JobMerge Verification Corp',
      applied_date: new Date().toISOString().split('T')[0],
      status: 'Applied',
      notes: 'Auto-applied on LinkedIn via JobMerge Chrome Extension [E2E Test]',
      logo_url: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png'
    };
    if (testEmail) {
      payload.user_email = testEmail;
    }

    const { error: insErr } = await supabase.from('applications').insert([payload]);

    assert.strictEqual(insErr, null, 'Application insertion into Supabase must succeed');

    // 2. Query test application
    const { data: qData, error: qErr } = await supabase
      .from('applications')
      .select('*')
      .eq('id', testAppId)
      .single();

    assert.strictEqual(qErr, null, 'Must query back inserted application');
    assert.strictEqual(qData.job_title, 'Full Stack Engineer (E2E Test)');
    if (testEmail) {
      assert.strictEqual(qData.user_email, testEmail);
    }
    assert.strictEqual(qData.status, 'Applied');

    // 3. Cleanup
    await supabase.from('applications').delete().eq('id', testAppId);
  });

  it('verifies server.ts provides GET /api/applications and POST /api/applications endpoints', () => {
    const serverPath = path.join(rootDir, 'server.ts');
    const content = fs.readFileSync(serverPath, 'utf8');

    assert.ok(content.includes('app.get("/api/applications"'), 'Must have GET /api/applications endpoint');
    assert.ok(content.includes('app.post("/api/applications"'), 'Must have POST /api/applications endpoint');
    assert.ok(content.includes('app.get("/api/auto-apply/history"'), 'Must have GET /api/auto-apply/history endpoint');
    assert.ok(content.includes('insertPayload.user_email = targetEmail'), 'Must bind user_email to Supabase records');
  });

  it('verifies UnifiedDashboardHub renders Applied Applications table and count badge', () => {
    const hubPath = path.join(rootDir, 'src', 'components', 'dashboard', 'UnifiedDashboardHub.tsx');
    const content = fs.readFileSync(hubPath, 'utf8');

    assert.ok(content.includes('Applied Applications'), 'Must display Applied Applications section');
    assert.ok(content.includes('applications.length'), 'Must display synced count badge');
    assert.ok(content.includes('View Full Tracker'), 'Must provide navigation to full application tracker');
    assert.ok(content.includes('onNavigateToApplications'), 'Must accept onNavigateToApplications prop');
  });

  it('verifies App.tsx renders ApplicationTracker and maintains global DOM sync bridge', () => {
    const appPath = path.join(rootDir, 'src', 'App.tsx');
    const content = fs.readFileSync(appPath, 'utf8');

    assert.ok(content.includes('<ApplicationTracker'), 'Must mount ApplicationTracker view');
    assert.ok(content.includes('id="jobmerge-sync-auth"'), 'Must have global jobmerge-sync-auth DOM element');
    assert.ok(content.includes('data-user-email'), 'Must expose data-user-email on DOM bridge');
    assert.ok(content.includes('setActiveDashboardTab(\'Applications\')'), 'Must have navigation action for Applications');
  });

  it('verifies extension dashboard-sync relays applied jobs to localStorage and DOM events', () => {
    const syncPath = path.join(rootDir, 'jobmerge-extension', 'dashboard-sync.js');
    const content = fs.readFileSync(syncPath, 'utf8');

    assert.ok(content.includes('JOB_APPLIED'), 'dashboard-sync must handle JOB_APPLIED event');
    assert.ok(content.includes('jobmerge_auto_apply_history'), 'dashboard-sync must write to localStorage');
    assert.ok(content.includes('JOBMERGE_JOB_APPLIED'), 'dashboard-sync must dispatch JOBMERGE_JOB_APPLIED DOM event');
  });
});
