import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

test('JobMerge Dashboard Real Data Enforcement & Direct Tab Redirection', async (t) => {
  const autoApplyBotPath = path.resolve('src/components/AutoApplyBot.tsx');
  const autoApplyOverviewPath = path.resolve('src/components/autoapply/AutoApplyOverview.tsx');
  const unifiedDashboardHubPath = path.resolve('src/components/dashboard/UnifiedDashboardHub.tsx');
  const popupJsPath = path.resolve('jobmerge-extension/popup.js');
  const backgroundJsPath = path.resolve('jobmerge-extension/background.js');

  await t.test('verifies all fake demo feed items and mock company fallbacks are removed from AutoApplyOverview', () => {
    assert.ok(fs.existsSync(autoApplyOverviewPath), 'AutoApplyOverview.tsx must exist');
    const code = fs.readFileSync(autoApplyOverviewPath, 'utf8');

    // Asserts no hardcoded fake activity feed array with Google/Microsoft/Amazon
    assert.doesNotMatch(code, /company:\s*'Google',\s*portal:\s*'LinkedIn'/i, 'Must not contain hardcoded Google mock feed item');
    assert.doesNotMatch(code, /company:\s*'Microsoft',\s*portal:\s*'LinkedIn'/i, 'Must not contain hardcoded Microsoft mock feed item');
    assert.doesNotMatch(code, /company:\s*'Amazon',\s*portal:\s*'LinkedIn'/i, 'Must not contain hardcoded Amazon mock feed item');
    assert.doesNotMatch(code, /currentJob\?\.company\s*\|\|\s*'Google'/i, 'Must not fallback to Google as current company');
  });

  await t.test('verifies UnifiedDashboardHub removed hardcoded milestone goals', () => {
    assert.ok(fs.existsSync(unifiedDashboardHubPath), 'UnifiedDashboardHub.tsx must exist');
    const code = fs.readFileSync(unifiedDashboardHubPath, 'utf8');

    assert.doesNotMatch(code, /candidateGoalCurrent\s*=\s*3420/i, 'Must not hardcode 3420 candidate goal');
    assert.doesNotMatch(code, /candidateGoalTarget\s*=\s*5000/i, 'Must not hardcode 5000 candidate target');
  });

  await t.test('verifies AutoApplyBot.tsx triggers immediate portal tab redirect on start without false lockouts', () => {
    assert.ok(fs.existsSync(autoApplyBotPath), 'AutoApplyBot.tsx must exist');
    const code = fs.readFileSync(autoApplyBotPath, 'utf8');

    // Build portal URL & window.open
    assert.match(code, /buildPortalSearchUrl/, 'Must contain buildPortalSearchUrl function');
    assert.match(code, /window\.open\(targetUrl,\s*'_blank'\)/, 'Must open target portal in next tab immediately upon start');
    assert.match(code, /JOBMERGE_START_BOT/, 'Must dispatch JOBMERGE_START_BOT custom event');

    // No false width lockout (< 768) blocking desktop users
    assert.doesNotMatch(code, /window\.innerWidth\s*<\s*768/i, 'Must not block desktop split-screen windows under 768px');
  });

  await t.test('verifies extension popup and background worker create active target tabs on start', () => {
    assert.ok(fs.existsSync(popupJsPath), 'popup.js must exist');
    const popupCode = fs.readFileSync(popupJsPath, 'utf8');
    assert.match(popupCode, /chrome\.tabs\.create\(\{\s*url:\s*targetUrl,\s*active:\s*true/i, 'Popup must directly create and focus active tab');

    assert.ok(fs.existsSync(backgroundJsPath), 'background.js must exist');
    const bgCode = fs.readFileSync(backgroundJsPath, 'utf8');
    assert.match(bgCode, /chrome\.tabs\.create\(\{\s*url:\s*targetUrl,\s*active:\s*true/i, 'Background worker must create active target tab on START_BOT');
  });
});
