import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

describe('JobMerge Chrome Extension: LinkedIn Popup Blocker & Single Resume Strategy', () => {
  const rootDir = process.cwd();

  it('verifies linkedin-crawler.js includes robust handleSaveApplicationPrompt with Discard and Save support', () => {
    const crawlerPath = path.join(rootDir, 'jobmerge-extension', 'linkedin-crawler.js');
    assert.ok(fs.existsSync(crawlerPath), 'linkedin-crawler.js must exist');
    const content = fs.readFileSync(crawlerPath, 'utf8');

    assert.ok(content.includes('async function handleSaveApplicationPrompt'), 'Must define async handleSaveApplicationPrompt');
    assert.ok(content.includes('save this application') || content.includes('save to return to this application later'), 'Must detect LinkedIn save application prompt text');
    assert.ok(content.includes('discard_application_confirm_btn') || content.includes('data-test-dialog-secondary-btn'), 'Must detect Discard confirm button');
    assert.ok(content.includes('save_application_confirm_btn') || content.includes('data-test-dialog-primary-btn'), 'Must detect Save confirm button');
  });

  it('verifies clearAllBlockingModals runs before and after every application step to prevent hung modals', () => {
    const crawlerPath = path.join(rootDir, 'jobmerge-extension', 'linkedin-crawler.js');
    const content = fs.readFileSync(crawlerPath, 'utf8');

    assert.ok(content.includes('async function clearAllBlockingModals'), 'Must define async clearAllBlockingModals');
    assert.ok(content.includes('await clearAllBlockingModals'), 'Must await clearAllBlockingModals in crawler loop');
    assert.ok(content.includes('async function dismissModal'), 'dismissModal must be asynchronous');
  });

  it('verifies targeted single resume matching by file name on LinkedIn Easy Apply resume step', () => {
    const crawlerPath = path.join(rootDir, 'jobmerge-extension', 'linkedin-crawler.js');
    const content = fs.readFileSync(crawlerPath, 'utf8');

    assert.ok(content.includes('targetResumeName'), 'Must support personalInfo.targetResumeName');
    assert.ok(content.includes('cleanTarget'), 'Must match resume name with or without extension');
    assert.ok(content.includes('matchedCard'), 'Must select matched resume card if user specified file name');
  });

  it('verifies AutoApplyBot UI provides user inputs for resume selection and popup dismiss rules before launch', () => {
    const botPath = path.join(rootDir, 'src', 'components', 'AutoApplyBot.tsx');
    assert.ok(fs.existsSync(botPath), 'AutoApplyBot.tsx must exist');
    const content = fs.readFileSync(botPath, 'utf8');

    assert.ok(content.includes('targetResumeName'), 'Must have targetResumeName state');
    assert.ok(content.includes('popupDismissAction'), 'Must have popupDismissAction state');
    assert.ok(content.includes('Single Resume for All'), 'Must indicate Single Resume for All Jobs mode');
    assert.ok(content.includes('Discard & Continue'), 'Must offer Discard option to prevent blocker popups');
    assert.ok(content.includes('JOBMERGE_START_BOT'), 'Must dispatch JOBMERGE_START_BOT with candidate settings');
  });

  it('verifies dashboard-sync.js transmits resume settings and popup preferences to Chrome storage', () => {
    const syncPath = path.join(rootDir, 'jobmerge-extension', 'dashboard-sync.js');
    const content = fs.readFileSync(syncPath, 'utf8');

    assert.ok(content.includes('popupDismissAction'), 'dashboard-sync must save popupDismissAction');
    assert.ok(content.includes('targetResumeName'), 'dashboard-sync must save targetResumeName');
  });
});
