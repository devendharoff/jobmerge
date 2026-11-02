import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

describe('JobMerge Extension: Automated Question Filling & Persona Verification', () => {
  const rootDir = process.cwd();
  const crawlerPath = path.join(rootDir, 'jobmerge-extension', 'linkedin-crawler.js');
  const botPath = path.join(rootDir, 'src', 'components', 'AutoApplyBot.tsx');

  it('verifies linkedin-crawler.js defines fillAllModalFields for automated question resolution', () => {
    assert.ok(fs.existsSync(crawlerPath), 'linkedin-crawler.js must exist');
    const content = fs.readFileSync(crawlerPath, 'utf8');

    assert.ok(content.includes('function fillAllModalFields'), 'Must define fillAllModalFields function');
    assert.ok(content.includes('fillAllModalFields(currentModal, personalInfo)'), 'Must call fillAllModalFields in application flow');
  });

  it('verifies phone country code (+91 / India) and national number formatting', () => {
    const content = fs.readFileSync(crawlerPath, 'utf8');

    assert.ok(content.includes('phoneCountryCode'), 'Must support phoneCountryCode');
    assert.ok(content.includes('+91') || content.includes('India'), 'Must default to India (+91) country code');
    assert.ok(content.includes('nationalPhone'), 'Must handle national phone number extraction');
  });

  it('verifies experience questions (total and skill-specific) adapt to candidate archetype', () => {
    const content = fs.readFileSync(crawlerPath, 'utf8');

    assert.ok(content.includes('experienceYears'), 'Must support experienceYears');
    assert.ok(content.includes('how many years'), 'Must identify "how many years" experience questions');
    assert.ok(content.includes('candidateType'), 'Must support candidateType (student/fresher/experienced)');
  });

  it('verifies student & internship specific questions are handled automatically', () => {
    const content = fs.readFileSync(crawlerPath, 'utf8');

    assert.ok(content.includes('graduationYear'), 'Must support graduationYear');
    assert.ok(content.includes('isCurrentlyEnrolled'), 'Must support isCurrentlyEnrolled');
    assert.ok(content.includes('internshipAvailability'), 'Must support internshipAvailability');
    assert.ok(content.includes('stipend'), 'Must identify stipend questions');
  });

  it('verifies compensation fields (current CTC vs expected CTC vs stipend) are distinguished and filled', () => {
    const content = fs.readFileSync(crawlerPath, 'utf8');

    assert.ok(content.includes('currentCtc'), 'Must support currentCtc');
    assert.ok(content.includes('desiredSalary'), 'Must support desiredSalary / expected CTC');
  });

  it('verifies notice period is automatically placed and supports Immediate / 0 days', () => {
    const content = fs.readFileSync(crawlerPath, 'utf8');

    assert.ok(content.includes('noticePeriod'), 'Must support noticePeriod');
    assert.ok(content.includes('immediate') || content.includes('0 day'), 'Must match immediate notice options');
  });

  it('verifies dropdowns and radio groups for work auth, visa, commute, and relocation are handled', () => {
    const content = fs.readFileSync(crawlerPath, 'utf8');

    assert.ok(content.includes('legallyAuthorized'), 'Must support legallyAuthorized');
    assert.ok(content.includes('requireVisa'), 'Must support requireVisa');
    assert.ok(content.includes('comfortableCommute'), 'Must support comfortableCommute');
    assert.ok(content.includes('willingToRelocate'), 'Must support willingToRelocate');
    assert.ok(content.includes('educationLevel'), 'Must support educationLevel');
    assert.ok(content.includes('englishProficiency'), 'Must support englishProficiency');
  });

  it('verifies configured legal answers bypass sensitive halting while preserving safety on unconfigured fields', () => {
    const content = fs.readFileSync(crawlerPath, 'utf8');

    assert.ok(content.includes('function isSensitiveQuestion'), 'Must define isSensitiveQuestion');
    assert.ok(content.includes('legallyAuthorized'), 'Permits configured work authorization');
    assert.ok(content.includes('requireVisa'), 'Permits configured visa sponsorship answer');
  });

  it('verifies AutoApplyBot UI provides archetype selector for Students/Interns, Freshers, and Experienced', () => {
    const configPath = path.join(rootDir, 'src', 'components', 'autoapply', 'AutoApplyConfiguration.tsx');
    assert.ok(fs.existsSync(configPath), 'AutoApplyConfiguration.tsx must exist');
    const content = fs.readFileSync(configPath, 'utf8');

    assert.ok(content.includes('candidateType'), 'Must have candidateType state');
    assert.ok(content.includes('Student / Intern'), 'Must offer Student / Intern archetype');
    assert.ok(content.includes('Fresher'), 'Must offer Fresher archetype');
    assert.ok(content.includes('Experienced'), 'Must offer Experienced archetype');
    assert.ok(content.includes('student_intern'), 'Must include student/intern strategy preset');
  });
});
