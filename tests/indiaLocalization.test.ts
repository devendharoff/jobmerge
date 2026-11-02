import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

describe('India Localization and Professional Vector Brand Verification', () => {
  const rootDir = process.cwd();

  it('verifies that jobmerge-icon.svg and jobmerge-logo.svg exist and are valid SVG vectors', () => {
    const iconSvgPath = path.join(rootDir, 'public', 'jobmerge-icon.svg');
    const logoSvgPath = path.join(rootDir, 'public', 'jobmerge-logo.svg');
    
    assert.ok(fs.existsSync(iconSvgPath), 'public/jobmerge-icon.svg must exist');
    assert.ok(fs.existsSync(logoSvgPath), 'public/jobmerge-logo.svg must exist');

    const iconContent = fs.readFileSync(iconSvgPath, 'utf8');
    const logoContent = fs.readFileSync(logoSvgPath, 'utf8');

    assert.ok(iconContent.includes('<svg') && iconContent.includes('</svg>'), 'icon SVG must contain valid svg root');
    assert.ok(iconContent.includes('viewBox="0 0 48 48"'), 'icon SVG must have proper viewBox');
    assert.ok(logoContent.includes('<svg') && logoContent.includes('</svg>'), 'logo SVG must contain valid svg root');
    assert.ok(logoContent.includes('Job') && logoContent.includes('Merge'), 'logo SVG must contain JobMerge wordmark');
  });

  it('ensures zero references to legacy AI-generated jobmerge-icon.png in active source and layout files', () => {
    const filesToCheck = [
      path.join(rootDir, 'index.html'),
      path.join(rootDir, 'src', 'app', 'layout.tsx'),
      path.join(rootDir, 'src', 'App.tsx'),
      path.join(rootDir, 'src', 'components', 'LandingPage.tsx'),
      path.join(rootDir, 'src', 'components', 'SignIn.tsx'),
      path.join(rootDir, 'src', 'components', 'SignUp.tsx')
    ];

    for (const filePath of filesToCheck) {
      const content = fs.readFileSync(filePath, 'utf8');
      assert.ok(
        !content.includes('/jobmerge-icon.png'),
        `${filePath} must not reference /jobmerge-icon.png`
      );
      assert.ok(
        !content.includes('/jobmerge-logo.png'),
        `${filePath} must not reference /jobmerge-logo.png`
      );
    }
  });

  it('verifies GoResumeTemplateRenderer defaults to Indian phone, location, and educational institutions', () => {
    const rendererPath = path.join(rootDir, 'src', 'components', 'goresume', 'GoResumeTemplateRenderer.tsx');
    const content = fs.readFileSync(rendererPath, 'utf8');

    // Phone checks
    assert.ok(content.includes('+91 98765 43210'), 'Must use Indian phone format (+91 98765 43210)');
    assert.ok(!content.includes('+1 (555) 000-0000'), 'Must NOT have US +1 555 mock phone number');

    // Location checks
    assert.ok(content.includes('Bengaluru, Karnataka'), 'Must include Bengaluru, Karnataka');
    assert.ok(content.includes('Hyderabad, Telangana'), 'Must include Hyderabad, Telangana');
    assert.ok(!content.includes("San Francisco, CA"), 'Must NOT have San Francisco, CA in sample experience');

    // Education checks
    assert.ok(content.includes('Indian Institute of Technology (IIT) Delhi'), 'Must feature IIT Delhi');
    assert.ok(!content.includes('State University of Technology'), 'Must NOT have generic state university');
  });

  it('verifies AutoApplyBot presets are localized to Indian tech ecosystems and Indian phone formats', () => {
    const autoApplyPath = path.join(rootDir, 'src', 'components', 'AutoApplyBot.tsx');
    const content = fs.readFileSync(autoApplyPath, 'utf8');

    assert.ok(content.includes('fullstack-india'), 'Must contain fullstack-india preset ID');
    assert.ok(content.includes('Bengaluru'), 'Must target Bengaluru as primary Indian hub');
    assert.ok(content.includes('+91 98765 43210'), 'Must default persona phone to +91 98765 43210');
    assert.ok(!content.includes("['United States']"), "Must NOT have targetLocations defaulting to ['United States']");
    assert.ok(!content.includes('+1 555-019-2834'), 'Must NOT have US mock persona phone');
  });

  it('verifies GoResumeEditor and ResumeScratchStep placeholders are localized to India', () => {
    const editorPath = path.join(rootDir, 'src', 'components', 'goresume', 'GoResumeEditor.tsx');
    const scratchStepPath = path.join(rootDir, 'src', 'components', 'goresume', 'workflow', 'ResumeScratchStep.tsx');

    const editorContent = fs.readFileSync(editorPath, 'utf8');
    const scratchContent = fs.readFileSync(scratchStepPath, 'utf8');

    assert.ok(editorContent.includes('+91 98765 43210'), 'GoResumeEditor must have Indian phone placeholder');
    assert.ok(editorContent.includes('Bengaluru, Karnataka'), 'GoResumeEditor must have Bengaluru placeholder');
    assert.ok(editorContent.includes('Indian Institute of Technology (IIT) Delhi'), 'GoResumeEditor must have IIT placeholder');

    assert.ok(scratchContent.includes('+91 98765 43210'), 'ResumeScratchStep must have Indian phone placeholder');
    assert.ok(scratchContent.includes('Bengaluru, Karnataka'), 'ResumeScratchStep must have Bengaluru placeholder');
    assert.ok(scratchContent.includes('Indian Institute of Technology (IIT) Delhi'), 'ResumeScratchStep must have IIT placeholder');
  });

  it('verifies Google Auth sync pulls real Google name, avatar, and phone in App.tsx', () => {
    const appPath = path.join(rootDir, 'src', 'App.tsx');
    const content = fs.readFileSync(appPath, 'utf8');

    assert.ok(content.includes('candidateGoogleName'), 'Must compute candidateGoogleName');
    assert.ok(content.includes('candidateGoogleAvatar'), 'Must extract candidateGoogleAvatar');
    assert.ok(content.includes('candidateGooglePhone'), 'Must extract candidateGooglePhone');
    assert.ok(content.includes('Bengaluru, India'), 'Must default location to Bengaluru, India');
  });
});
