import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

test('JobMerge Extension Popup Minimalist UI & Two-Way Silent Sync', async (t) => {
  const popupHtmlPath = path.resolve('jobmerge-extension/popup.html');
  const popupJsPath = path.resolve('jobmerge-extension/popup.js');
  const dashboardSyncJsPath = path.resolve('jobmerge-extension/dashboard-sync.js');
  const autoApplyBotPath = path.resolve('src/components/AutoApplyBot.tsx');

  await t.test('verifies popup.html matches website minimalist design and avoids 3D orbiter', () => {
    assert.ok(fs.existsSync(popupHtmlPath), 'popup.html must exist');
    const html = fs.readFileSync(popupHtmlPath, 'utf8');

    // Asserts website minimalist color palette & clean styling
    assert.match(html, /#0f172a/, 'Must use dark slate typography matching website');
    assert.match(html, /#4f46e5/, 'Must use JobMerge indigo brand accent');
    assert.match(html, /#f8fafc/, 'Must use slate light background');

    // No 3D orbiter / floating platform chips
    assert.doesNotMatch(html, /orbiter/i, 'Must not include 3D orbiter');
    assert.doesNotMatch(html, /floating-platform/i, 'Must not include floating platform chips');

    // Clean 4-step linear stepper
    assert.match(html, /jm-stepper/, 'Must include linear stepper');
    assert.match(html, /Scanning/, 'Must have Scanning step');
    assert.match(html, /Filling/, 'Must have Filling step');
    assert.match(html, /Submitting/, 'Must have Submitting step');
    assert.match(html, /Next Job/, 'Must have Next Job step');

    // 3 clean stat metrics
    assert.match(html, /Jobs Scanned/, 'Must display Jobs Scanned metric');
    assert.match(html, /Applications Sent/, 'Must display Applications Sent metric');
    assert.match(html, /statCurrentJobTitle/, 'Must have current job display');

    // Synthetic minimalist questionnaire tab
    assert.match(html, /tabBtnQuestionnaire/, 'Must have Questionnaire tab button');
    assert.match(html, /qCandidateType/, 'Must have candidate archetype selector');
    assert.match(html, /qExperience/, 'Must have experience input');
    assert.match(html, /qNoticePeriod/, 'Must have notice period input');
    assert.match(html, /qCurrentCtc/, 'Must have current CTC input');
    assert.match(html, /qDesiredSalary/, 'Must have expected CTC input');
    assert.match(html, /qAuthorized/, 'Must have work authorization input');
    assert.match(html, /qVisa/, 'Must have visa sponsorship input');
    assert.match(html, /saveQuestionnaireBtn/, 'Must have save questionnaire button');
  });

  await t.test('verifies popup.js handles tab switching, live stepper, and silent sync broadcasts', () => {
    assert.ok(fs.existsSync(popupJsPath), 'popup.js must exist');
    const js = fs.readFileSync(popupJsPath, 'utf8');

    assert.match(js, /switchTab/, 'Must handle tab switching');
    assert.match(js, /setStepperState/, 'Must drive linear stepper progress');
    assert.match(js, /SYNC_CANDIDATE_TO_DASHBOARD/, 'Must broadcast questionnaire updates silently');
    assert.match(js, /START_BOT/, 'Must dispatch START_BOT to background runtime');
    assert.match(js, /STOP_BOT/, 'Must dispatch STOP_BOT to background runtime');
  });

  await t.test('verifies dashboard-sync.js receives SYNC_CANDIDATE_TO_DASHBOARD and updates DOM & localStorage', () => {
    assert.ok(fs.existsSync(dashboardSyncJsPath), 'dashboard-sync.js must exist');
    const syncJs = fs.readFileSync(dashboardSyncJsPath, 'utf8');

    assert.match(syncJs, /SYNC_CANDIDATE_TO_DASHBOARD/, 'Must listen to candidate sync message');
    assert.match(syncJs, /jobmerge_auto_apply_persona/, 'Must persist synced questionnaire in localStorage');
    assert.match(syncJs, /JOBMERGE_PERSONA_UPDATE/, 'Must dispatch JOBMERGE_PERSONA_UPDATE event to DOM');
  });

  await t.test('verifies AutoApplyBot.tsx listens to JOBMERGE_PERSONA_UPDATE for silent state synchronization', () => {
    assert.ok(fs.existsSync(autoApplyBotPath), 'AutoApplyBot.tsx must exist');
    const botTsx = fs.readFileSync(autoApplyBotPath, 'utf8');

    assert.match(botTsx, /JOBMERGE_PERSONA_UPDATE/, 'Must listen to JOBMERGE_PERSONA_UPDATE event');
    assert.match(botTsx, /setPersona/, 'Must update React state upon persona sync');
  });
});
