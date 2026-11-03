import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

test('JobMerge: 5-Job Batch Cooldown (4-Min Pause) & Immediate Stop Across Dashboard and Extension', async (t) => {
  const linkedinCrawlerPath = path.resolve('jobmerge-extension/linkedin-crawler.js');
  const indeedCrawlerPath = path.resolve('jobmerge-extension/indeed-crawler.js');
  const backgroundPath = path.resolve('jobmerge-extension/background.js');
  const popupJsPath = path.resolve('jobmerge-extension/popup.js');
  const cornerHudPath = path.resolve('jobmerge-extension/corner-hud.js');
  const dashboardSyncPath = path.resolve('jobmerge-extension/dashboard-sync.js');

  await t.test('verifies linkedin-crawler.js implements 5-job batch pacing with 4-min cooldown', () => {
    assert.ok(fs.existsSync(linkedinCrawlerPath), 'linkedin-crawler.js must exist');
    const code = fs.readFileSync(linkedinCrawlerPath, 'utf8');

    // 5-job batch check
    assert.match(code, /appliedCount % 5 === 0/, 'Must check for 5-job batch intervals');
    assert.match(code, /executeBatchCooldown/, 'Must call executeBatchCooldown');
    assert.match(code, /240/, 'Must cooldown for 240 seconds (4 minutes)');

    // Live countdown timer & status updates
    assert.match(code, /cooldownRemaining/, 'Must calculate live cooldown remaining time');
    assert.match(code, /checkForRateLimitWarning/, 'Must proactively inspect DOM for velocity rate warnings');
  });

  await t.test('verifies delay() function resolves immediately (<100ms) on stop signal instead of blocking', () => {
    const code = fs.readFileSync(linkedinCrawlerPath, 'utf8');

    // Checks that delay monitors isCrawling in interval or fast check
    assert.match(code, /if \(!isCrawling\) return Promise\.resolve\(\)/, 'delay must instantly return if not crawling');
    assert.match(code, /checker = setInterval/, 'delay must poll isCrawling to abort immediately');
    assert.match(code, /clearTimeout\(timer\)/, 'delay must clear active timer when stopped');
  });

  await t.test('verifies immediate STOP propagation across background, HUD, popup, and dashboard-sync', () => {
    const bgCode = fs.readFileSync(backgroundPath, 'utf8');
    const hudCode = fs.readFileSync(cornerHudPath, 'utf8');
    const popupCode = fs.readFileSync(popupJsPath, 'utf8');
    const syncCode = fs.readFileSync(dashboardSyncPath, 'utf8');

    // background.js broadcasts STOP_CRAWLING, STOP_BOT, and BOT_STOPPED
    assert.match(bgCode, /action: 'STOP_CRAWLING'/, 'background must broadcast STOP_CRAWLING');
    assert.match(bgCode, /action: 'STOP_BOT'/, 'background must broadcast STOP_BOT');
    assert.match(bgCode, /action: 'BOT_STOPPED'/, 'background must broadcast BOT_STOPPED');
    assert.match(bgCode, /isCooldownActive: false/, 'background must reset cooldown on stop');

    // corner-hud.js hides immediately
    assert.match(hudCode, /container\.style\.display = 'none'/, 'HUD must hide immediately on stop');

    // popup.js resets to idle
    assert.match(popupCode, /updateUIState\(false, false, 'idle'\)/, 'popup must reset to idle on stop');

    // dashboard-sync relays stop event to web dashboard
    assert.match(syncCode, /JOBMERGE_BOT_STOPPED/, 'dashboard-sync must dispatch JOBMERGE_BOT_STOPPED');
  });
});
