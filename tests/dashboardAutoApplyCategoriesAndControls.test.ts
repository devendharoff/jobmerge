import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'fs';
import path from 'path';

test('JobMerge Dashboard Two-Category Auto-Apply & Full Control Sync', async (t) => {
  const managerPath = path.resolve('src/components/autoapply/AutoApplyResumeCategoryManager.tsx');
  const dashPath = path.resolve('src/components/autoapply/AutoApplySimpleDashboard.tsx');
  const botPath = path.resolve('src/components/AutoApplyBot.tsx');
  const syncPath = path.resolve('jobmerge-extension/dashboard-sync.js');
  const popupHtmlPath = path.resolve('jobmerge-extension/popup.html');

  await t.test('verifies AutoApplyResumeCategoryManager provides both Category 1 & Category 2', () => {
    assert.ok(fs.existsSync(managerPath), 'AutoApplyResumeCategoryManager.tsx must exist');
    const code = fs.readFileSync(managerPath, 'utf8');

    // Category 1: Single Master Resume
    assert.match(code, /Category 1/, 'Must support Category 1');
    assert.match(code, /One Resume for All Jobs/i, 'Must have description for single resume');
    assert.match(code, /single_master/, 'Must set resumeStrategy to single_master');

    // Category 2: Dynamic Tailoring per JD
    assert.match(code, /Category 2/, 'Must support Category 2');
    assert.match(code, /Tailor Per Job Description/i, 'Must have description for JD tailoring');
    assert.match(code, /tailored_per_job/, 'Must set resumeStrategy to tailored_per_job');

    // Workflow steps for Category 2
    assert.match(code, /Scrape JD/i, 'Must include JD scraping step in workflow');
    assert.match(code, /ATS Keyword/i, 'Must include ATS keywords step');

    // Resume upload & 0-token extraction
    assert.match(code, /extractDocumentTextInBrowser/, 'Must use local document extractor');
    assert.match(code, /classifyResumeText/, 'Must use local deterministic classifier');
    assert.match(code, /0 API tokens/i, 'Must highlight 0 API tokens cost');
  });

  await t.test('verifies dashboard provides direct Start & Stop automation controls', () => {
    assert.ok(fs.existsSync(dashPath), 'AutoApplySimpleDashboard.tsx must exist');
    const code = fs.readFileSync(dashPath, 'utf8');

    // Start & Stop triggers
    assert.match(code, /Start Automation/i, 'Dashboard must have Start Automation button');
    assert.match(code, /Stop/i, 'Dashboard must have Stop button');
    assert.match(code, /AutoApplyResumeCategoryManager/, 'Dashboard must render category manager');
    assert.match(code, /onStartAutomation=\{onStart\}/, 'Must connect Start Automation directly');
    assert.match(code, /onStopAutomation=\{onStop\}/, 'Must connect Stop Automation directly');
  });

  await t.test('verifies AutoApplyBot wires direct Start and Stop without modal barrier', () => {
    assert.ok(fs.existsSync(botPath), 'AutoApplyBot.tsx must exist');
    const code = fs.readFileSync(botPath, 'utf8');

    // Direct start without forcing modal open
    assert.match(code, /onStart=\{handleLaunchAutomation\}/, 'Must link onStart directly to handleLaunchAutomation');
    assert.match(code, /onStop=\{handleStopBot\}/, 'Must link onStop directly to handleStopBot');

    // DOM sync bridge includes category strategy
    assert.match(code, /data-resume-strategy=\{persona\.resumeStrategy/, 'Must sync resumeStrategy to DOM bridge');
    assert.match(code, /data-target-resume-name=\{persona\.targetResumeName/, 'Must sync targetResumeName to DOM bridge');
  });

  await t.test('verifies dashboard-sync.js transmits strategy & resume selection to extension storage', () => {
    assert.ok(fs.existsSync(syncPath), 'dashboard-sync.js must exist');
    const code = fs.readFileSync(syncPath, 'utf8');

    assert.match(code, /data-resume-strategy/, 'Extension bridge must read data-resume-strategy attribute');
    assert.match(code, /resumeStrategy/, 'Extension bridge must save resumeStrategy to chrome.storage');
    assert.match(code, /JOBMERGE_START_BOT/, 'Extension bridge must listen for START_BOT from dashboard');
    assert.match(code, /JOBMERGE_STOP_BOT/, 'Extension bridge must listen for STOP_BOT from dashboard');
  });

  await t.test('verifies extension popup also supports both Category 1 & Category 2 with resume selection', () => {
    assert.ok(fs.existsSync(popupHtmlPath), 'popup.html must exist');
    const code = fs.readFileSync(popupHtmlPath, 'utf8');

    assert.match(code, /single_master/, 'Extension popup must offer Category 1');
    assert.match(code, /tailored_per_job/, 'Extension popup must offer Category 2');
    assert.match(code, /pre_existing/, 'Extension popup must offer pre-existing resume');
    assert.match(code, /resumeFileInput/, 'Extension popup must offer resume upload');
    assert.match(code, /startBtn/, 'Extension popup must have Start button');
    assert.match(code, /stopBtn/, 'Extension popup must have Stop button');
  });
});
