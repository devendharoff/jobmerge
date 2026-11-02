import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'fs';
import path from 'path';

test('JobMerge Extension Top Motion Graphics Island HUD & 35s Anti-Hang Watchdogs', async (t) => {
  const hudPath = path.resolve('jobmerge-extension/corner-hud.js');
  const linkedinPath = path.resolve('jobmerge-extension/linkedin-crawler.js');
  const indeedPath = path.resolve('jobmerge-extension/indeed-crawler.js');
  const naukriPath = path.resolve('jobmerge-extension/naukri-crawler.js');
  const unstopPath = path.resolve('jobmerge-extension/unstop-crawler.js');

  await t.test('verifies corner-hud.js is positioned at top-center and uses web app motion graphics', () => {
    assert.ok(fs.existsSync(hudPath), 'corner-hud.js must exist');
    const hudCode = fs.readFileSync(hudPath, 'utf8');

    // Verify top-center positioning (island HUD)
    assert.match(hudCode, /top:\s*14px/i, 'HUD must be anchored at the top of the viewport');
    assert.match(hudCode, /left:\s*50%/i, 'HUD must be centered horizontally at 50%');
    assert.match(hudCode, /transform:\s*translateX\(-50%\)/i, 'HUD must use translateX(-50%) centering');

    // Verify motion graphics styling matching JobMerge brand
    assert.match(hudCode, /jm-shimmer-sweep/i, 'HUD must feature shimmer sweep animation');
    assert.match(hudCode, /jm-glow-pulse/i, 'HUD must feature glowing pulse animation');
    assert.match(hudCode, /#4f46e5|#635ba9/i, 'HUD must use JobMerge indigo theme gradient colors');

    // Verify motion stage sequences
    assert.match(hudCode, /Scanning Opportunities/i, 'HUD must display Scanning stage');
    assert.match(hudCode, /Analyzing ATS Keywords/i, 'HUD must display ATS Keywords stage');
    assert.match(hudCode, /Generating Tailored Resume/i, 'HUD must display Resume Tailoring stage');
    assert.match(hudCode, /Auto-Filling/i, 'HUD must display Auto-Filling stage');
    assert.match(hudCode, /Syncing to Dashboard/i, 'HUD must display Syncing to Dashboard stage');

    // Verify controls & API
    assert.match(hudCode, /window\.JobMergeHUD\s*=/i, 'HUD must expose window.JobMergeHUD API');
    assert.match(hudCode, /updateState/i, 'HUD must expose updateState method');
  });

  await t.test('verifies linkedin-crawler.js implements hard 35s watchdog & fast abort timeouts', () => {
    assert.ok(fs.existsSync(linkedinPath), 'linkedin-crawler.js must exist');
    const code = fs.readFileSync(linkedinPath, 'utf8');

    // 35s hard watchdog
    assert.match(code, /35000/, 'Must have a 35s hard timeout ceiling per job');
    assert.match(code, /Promise\.race/, 'Must use Promise.race against watchdog timer');
    assert.match(code, /timed_out/, 'Must handle timed_out outcome without hanging');

    // Fetch timeout helper
    assert.match(code, /fetchWithTimeout/, 'Must use fetchWithTimeout on network requests');
    assert.match(code, /AbortController/, 'Must use AbortController for fetch cancellations');

    // Step loop bounds
    assert.match(code, /while\s*\(\s*attempts\s*<\s*7\s*\)/, 'Must limit stepper loops to maximum 7 attempts');
    assert.match(code, /stuckCount\s*>=\s*2/, 'Must detect stuck steps and break immediately');
  });

  await t.test('verifies indeed-crawler.js implements 35s watchdog & fetch timeouts', () => {
    assert.ok(fs.existsSync(indeedPath), 'indeed-crawler.js must exist');
    const code = fs.readFileSync(indeedPath, 'utf8');

    assert.match(code, /35000/, 'Indeed crawler must feature 35s watchdog');
    assert.match(code, /Promise\.race/, 'Indeed crawler must race job cards against watchdog');
    assert.match(code, /fetchWithTimeout/, 'Indeed crawler must use fetchWithTimeout');
    assert.match(code, /while\s*\(\s*modalActive\s*&&\s*attempts\s*<\s*7\s*\)/, 'Indeed steps must be bounded to 7');
  });

  await t.test('verifies naukri-crawler.js and unstop-crawler.js implement 35s watchdog protection', () => {
    assert.ok(fs.existsSync(naukriPath), 'naukri-crawler.js must exist');
    assert.ok(fs.existsSync(unstopPath), 'unstop-crawler.js must exist');

    const naukriCode = fs.readFileSync(naukriPath, 'utf8');
    const unstopCode = fs.readFileSync(unstopPath, 'utf8');

    assert.match(naukriCode, /35000/, 'Naukri must have 35s watchdog');
    assert.match(naukriCode, /fetchWithTimeout/, 'Naukri must have fetchWithTimeout');

    assert.match(unstopCode, /35000/, 'Unstop must have 35s watchdog');
    assert.match(unstopCode, /fetchWithTimeout/, 'Unstop must have fetchWithTimeout');
  });
});
