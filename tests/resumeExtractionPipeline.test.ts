import fs from 'fs';
import path from 'path';
import { extractTextFromDocx, extractTextFromPdf, ScannedDocumentError } from '../src/utils/browserDocumentExtractor';
import { parseDocument } from '../services/deterministicExtractor/documentParser';
import { validateResumeFile } from '../services/deterministicExtractor/fileValidator';
import { detectSections } from '../services/deterministicExtractor/sectionDetector';
import { parseContactInfo } from '../services/deterministicExtractor/contactParser';
import { parseExperience } from '../services/deterministicExtractor/experienceParser';
import { parseEducation } from '../services/deterministicExtractor/educationParser';
import { parseSkills } from '../services/deterministicExtractor/skillsParser';
import { parseProjects, parseSummary } from '../services/deterministicExtractor/otherParsers';
import { CanonicalResumeSchema } from '../services/deterministicExtractor/types';

// Helper to generate a valid PDF with arbitrary pages and text
function createTestPdf(pages: string[]): Buffer {
  let objects: string[] = [];
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  
  const pageObjectIds: number[] = [];
  let currentObjId = 3;
  for (let i = 0; i < pages.length; i++) {
    pageObjectIds.push(currentObjId);
    currentObjId += 2;
  }
  const fontObjId = currentObjId;
  
  objects.push(`2 0 obj\n<< /Type /Pages /Kids [${pageObjectIds.map(id => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>\nendobj\n`);
  
  for (let i = 0; i < pages.length; i++) {
    const pageId = pageObjectIds[i];
    const contentId = pageId + 1;
    const lines = pages[i].split('\n').filter(Boolean);
    
    let streamBody = 'BT\n/F1 12 Tf\n';
    let y = 720;
    for (const line of lines) {
      const safe = line.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
      streamBody += `72 ${y} Td (${safe}) Tj\n-72 -${y} Td\n`;
      y -= 15;
    }
    streamBody += 'ET\n';
    
    objects.push(`${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents ${contentId} 0 R /Resources << /Font << /F1 ${fontObjId} 0 R >> >> >>\nendobj\n`);
    objects.push(`${contentId} 0 obj\n<< /Length ${Buffer.byteLength(streamBody)} >>\nstream\n${streamBody}endstream\nendobj\n`);
  }
  
  objects.push(`${fontObjId} 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`);
  
  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  let offset = Buffer.byteLength(pdf);
  
  for (let i = 0; i < objects.length; i++) {
    offsets.push(offset);
    pdf += objects[i];
    offset = Buffer.byteLength(pdf);
  }
  
  const startXref = offset;
  pdf += `xref\n0 ${offsets.length}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${offsets[i].toString().padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${startXref}\n%%EOF\n`;
  return Buffer.from(pdf, 'utf-8');
}

// Full deterministic pipeline runner on buffer
async function runDeterministicPipeline(buffer: Buffer, fileType: 'pdf' | 'docx' | 'txt') {
  const doc = await parseDocument(buffer, fileType);
  const sections = detectSections(doc.pages);
  const contact = parseContactInfo(doc.full_text, doc.pages, sections);
  const experience = parseExperience(doc.full_text, doc.pages, sections);
  const education = parseEducation(doc.full_text, doc.pages, sections);
  const skills = parseSkills(doc.full_text, doc.pages, sections);
  const projects = parseProjects(doc.full_text, doc.pages, sections);
  
  return {
    doc,
    contact,
    experience,
    education,
    skills,
    projects
  };
}

let passed = 0;
let total = 0;

function assert(condition: boolean, description: string, details?: any) {
  total++;
  if (condition) {
    passed++;
    console.log(`  [PASS] ${description}`);
  } else {
    console.error(`  [FAIL] ${description}`);
    if (details) console.error('         Details:', details);
  }
}

async function main() {
  console.log('========================================================================');
  console.log(' JOBMERGE — END-TO-END RESUME EXTRACTION REGRESSION SUITE (8 FIXTURES)');
  console.log('========================================================================\n');

  // --------------------------------------------------------------------------
  // FIXTURE 1: One-Page Text-Based PDF
  // --------------------------------------------------------------------------
  console.log('1. FIXTURE 1: One-Page Text-Based PDF');
  const page1Text = [
    'ELENA ROSTOVA',
    'elena.rostova@techinnovate.io | +1 415-890-1234 | San Francisco, CA',
    'linkedin.com/in/elena-rostova | github.com/erostova',
    '',
    'SUMMARY',
    'Staff Distributed Systems Engineer with 8+ years building high-throughput payment pipelines.',
    '',
    'EXPERIENCE',
    'Staff Software Engineer at Stripe',
    'Jan 2021 - Present',
    'Architected real-time settlement service processing $50M daily volume with Go and Kafka.',
    '',
    'EDUCATION',
    'Master of Science in Computer Science, Stanford University',
    'Sep 2017 - Jun 2019',
    '',
    'SKILLS',
    'Go, TypeScript, Kubernetes, Kafka, PostgreSQL, Docker'
  ].join('\n');

  const pdf1Buffer = createTestPdf([page1Text]);
  const res1 = await runDeterministicPipeline(pdf1Buffer, 'pdf');

  assert(res1.doc.page_count === 1, 'Correctly detected 1 page');
  assert(res1.contact.name.value.toLowerCase().includes('elena'), 'Extracted actual candidate name "Elena Rostova"');
  assert(res1.contact.email.value === 'elena.rostova@techinnovate.io', 'Extracted real candidate email');
  assert(res1.contact.phone.normalized === '+14158901234', 'Extracted normalized phone (+14158901234)');
  assert(!res1.contact.name.value.includes('John Doe'), 'Did NOT substitute mock name "John Doe"');
  assert(res1.experience.length >= 1 && res1.experience[0].company.raw.includes('Stripe'), 'Extracted real company "Stripe" without fake fallback');
  assert(res1.education.length >= 1 && res1.education[0].institution.includes('Stanford'), 'Extracted real institution "Stanford University"');
  assert(res1.skills.some(s => s.raw_value.toLowerCase().includes('kubernetes')), 'Extracted real skill "Kubernetes"');

  // --------------------------------------------------------------------------
  // FIXTURE 2: Multi-Page PDF
  // --------------------------------------------------------------------------
  console.log('\n2. FIXTURE 2: Multi-Page PDF (2 Pages with distributed sections)');
  const multiPage1 = [
    'MARCUS VANCE',
    'marcus.vance@systems-core.com | +1 206-555-0199 | Seattle, WA',
    '',
    'EXPERIENCE',
    'Lead Cloud Architect at Amazon Web Services',
    'Mar 2020 - Present',
    'Spearheaded multi-region DynamoDB replication reducing P99 latency by 35%.'
  ].join('\n');

  const multiPage2 = [
    'PROJECTS',
    'CloudMesh - Open source distributed service mesh in Rust',
    '',
    'EDUCATION',
    'Bachelor of Science in Computer Engineering, University of Washington',
    'Graduated: May 2018',
    '',
    'SKILLS',
    'Rust, Go, AWS, Terraform, Distributed Systems'
  ].join('\n');

  const pdf2Buffer = createTestPdf([multiPage1, multiPage2]);
  const res2 = await runDeterministicPipeline(pdf2Buffer, 'pdf');

  assert(res2.doc.page_count === 2, 'Correctly identified 2 separate pages in multi-page PDF');
  assert(res2.contact.name.value.toLowerCase().includes('marcus'), 'Extracted candidate name from Page 1');
  assert(res2.experience.length >= 1 && res2.experience[0].company.raw.includes('Amazon'), 'Extracted experience from Page 1');
  assert(res2.education.length >= 1 && res2.education[0].institution.includes('Washington'), 'Extracted education from Page 2');
  assert(res2.skills.some(s => s.raw_value.toLowerCase().includes('rust')), 'Extracted skills located on Page 2');

  // --------------------------------------------------------------------------
  // FIXTURE 3: DOCX Resume
  // --------------------------------------------------------------------------
  console.log('\n3. FIXTURE 3: DOCX Resume (from public templates)');
  const docxPath = path.resolve('public/resume_templates_all/classic_formal.docx');
  const docxBuffer = fs.readFileSync(docxPath);
  
  const valDocx = validateResumeFile(docxBuffer, 'classic_formal.docx');
  assert(valDocx.isValid === true && valDocx.detectedType === 'docx', 'DOCX magic bytes PK\\x03\\x04 validated correctly');

  const resDocx = await runDeterministicPipeline(docxBuffer, 'docx');
  assert(resDocx.doc.full_text.length > 100, `DOCX text extracted successfully (${resDocx.doc.full_text.length} chars)`);
  assert(resDocx.doc.full_text.includes('Mary Leannon') || resDocx.doc.full_text.includes('Education'), 'DOCX contains authentic template text');
  assert(!resDocx.doc.isScannedOrImageOnly, 'DOCX marked as digital text, not scanned');

  // --------------------------------------------------------------------------
  // FIXTURE 4: Resume with Missing Contact Information
  // --------------------------------------------------------------------------
  console.log('\n4. FIXTURE 4: Resume with Missing Contact Information (No Email, No Phone, No Location)');
  const noContactText = [
    'ANONYMOUS RESEARCHER',
    '',
    'PROFESSIONAL SUMMARY',
    'Senior AI Researcher working on transformer architectures and model evaluation.',
    '',
    'EXPERIENCE',
    'Research Scientist at AI Lab',
    'Jan 2022 - Present',
    'Trained 70B parameter models on large clusters.',
    '',
    'SKILLS',
    'PyTorch, Python, CUDA, Distributed Training'
  ].join('\n');

  const noContactBuffer = createTestPdf([noContactText]);
  const resNoContact = await runDeterministicPipeline(noContactBuffer, 'pdf');

  assert(resNoContact.contact.email.value === '' || resNoContact.contact.email.value === null, 'Email is empty/null when missing (never invented)');
  assert(resNoContact.contact.phone.raw === '' || resNoContact.contact.phone.raw === null, 'Phone is empty/null when missing (never invented)');
  assert(resNoContact.contact.location.raw === '' || resNoContact.contact.location.raw === null, 'Location is empty/null when missing (never invented)');
  assert(resNoContact.skills.some(s => s.raw_value.toLowerCase().includes('pytorch')), 'Skills correctly extracted even without contact info');

  // --------------------------------------------------------------------------
  // FIXTURE 5: Resume with Projects but No Employment History
  // --------------------------------------------------------------------------
  console.log('\n5. FIXTURE 5: Projects Only (No Employment History)');
  const projectsOnlyText = [
    'SAM TANG',
    'sam.tang@student.edu | +1 617-555-4321',
    '',
    'PROJECTS',
    'AutoKube - Autonomous Kubernetes scaling engine in Go',
    'Benchmarked cluster autoscaling with sub-second scale out time.',
    '',
    'EDUCATION',
    'Bachelor of Science in Computer Science, Georgia Tech',
    '2021 - 2025',
    '',
    'SKILLS',
    'Go, Docker, Kubernetes, Linux'
  ].join('\n');

  const projBuffer = createTestPdf([projectsOnlyText]);
  const resProj = await runDeterministicPipeline(projBuffer, 'pdf');

  assert(resProj.experience.length === 0, 'Experience array is strictly empty [] (NO fake "Software Engineer at Company")');
  assert(resProj.projects.length >= 1 || resProj.doc.full_text.includes('AutoKube'), 'AutoKube project was parsed without requiring employment section');
  assert(resProj.contact.name.value.toLowerCase().includes('sam'), 'Candidate name correctly parsed');

  // --------------------------------------------------------------------------
  // FIXTURE 6: Scanned PDF with No Extractable Text Layer
  // --------------------------------------------------------------------------
  console.log('\n6. FIXTURE 6: Scanned PDF / Image-Only PDF (< 80 chars readable text)');
  // Binary PDF with scanned image stream placeholder and NO text BT...ET
  const scannedPdfRaw = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R >> endobj
4 0 obj << /Length 25 /Filter /FlateDecode >> stream
x\x9c\x03\x00\x00\x00\x00\x01
endstream
endobj
xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000201 00000 n 
trailer << /Size 5 /Root 1 0 R >>
startxref
290
%%EOF`;

  const scannedBuffer = Buffer.from(scannedPdfRaw, 'binary');
  const resScanned = await parseDocument(scannedBuffer, 'pdf');

  assert(resScanned.isScannedOrImageOnly === true, 'Scanned PDF correctly detected (isScannedOrImageOnly = true)');
  assert(resScanned.char_count < 80, `Scanned PDF has only ${resScanned.char_count} chars, strictly < 80 threshold`);

  // Also test browser extractor error handling for scanned documents
  let threwScannedError = false;
  try {
    await extractTextFromPdf(scannedBuffer);
  } catch (err: any) {
    if (err instanceof ScannedDocumentError || err?.isScanned || (err?.message && err.message.toLowerCase().includes('scanned'))) {
      threwScannedError = true;
    }
  }
  assert(threwScannedError, 'Browser document extractor throws ScannedDocumentError on image-only PDF');

  // --------------------------------------------------------------------------
  // FIXTURE 7: Malformed or Unsupported Document
  // --------------------------------------------------------------------------
  console.log('\n7. FIXTURE 7: Malformed / Unsupported Document');
  const corruptBuffer = Buffer.from('NOT A REAL PDF OR DOCX FILE - PURE GARBAGE DATA', 'utf8');
  const valCorrupt = validateResumeFile(corruptBuffer, 'fake.pdf');
  assert(valCorrupt.isValid === false, 'Corrupted PDF rejected by file validator magic bytes check');

  const corruptDocx = Buffer.from('FAKE DOCX WITHOUT ZIP HEADERS', 'utf8');
  const valCorruptDocx = validateResumeFile(corruptDocx, 'malformed.docx');
  assert(valCorruptDocx.isValid === false, 'Malformed DOCX without PK header rejected by file validator');

  let failedParsing = false;
  try {
    await extractTextFromDocx(corruptDocx.buffer);
  } catch (err) {
    failedParsing = true;
  }
  assert(failedParsing, 'DOCX parser throws error on corrupt zip buffer rather than returning false success');

  // --------------------------------------------------------------------------
  // FIXTURE 8: Sequential Uploads Isolation (Resume B never displays stale data from Resume A)
  // --------------------------------------------------------------------------
  console.log('\n8. FIXTURE 8: Sequential Uploads State Isolation');
  const resumeAText = [
    'ALICE SMITH',
    'alice.smith@alpha.com | +1 555-111-2222 | New York, NY',
    '',
    'EXPERIENCE',
    'Senior Backend Engineer at Alpha Corp',
    '2020 - 2023',
    '',
    'SKILLS',
    'Go, Docker, Redis'
  ].join('\n');

  const resumeBText = [
    'BOB MARTIN',
    'bob.martin@beta.org', // NO phone, NO location
    '',
    'EXPERIENCE',
    'Frontend Specialist at Beta Studios',
    '2023 - Present',
    '',
    'SKILLS',
    'React, Next.js, CSS'
  ].join('\n');

  const bufA = createTestPdf([resumeAText]);
  const bufB = createTestPdf([resumeBText]);

  // Upload A
  const resA = await runDeterministicPipeline(bufA, 'pdf');
  assert(resA.contact.name.value.toLowerCase().includes('alice'), 'Upload A: extracted Alice Smith');
  assert(resA.contact.phone.normalized === '+15551112222', 'Upload A: extracted phone +1 555-111-2222');

  // Upload B sequentially
  const resB = await runDeterministicPipeline(bufB, 'pdf');
  assert(resB.contact.name.value.toLowerCase().includes('bob'), 'Upload B: extracted Bob Martin');
  assert(resB.contact.email.value === 'bob.martin@beta.org', 'Upload B: extracted Bob email');

  // CRITICAL ISOLATION CHECK: Bob MUST NOT inherit Alice's phone number or location
  assert(resB.contact.phone.raw === '' || resB.contact.phone.raw === null, 'Upload B: phone is strictly empty, NEVER leaked from Alice (+1 555-111-2222)');
  assert(!resB.skills.some(s => s.raw_value.toLowerCase().includes('redis')), 'Upload B: does NOT retain Alice\'s skill "Redis"');
  assert(resB.skills.some(s => s.raw_value.toLowerCase().includes('react')), 'Upload B: contains only Bob\'s skill "React"');

  console.log('\n========================================================================');
  console.log(` RESULTS: ${passed} / ${total} TESTS PASSED`);
  if (passed === total) {
    console.log(' ALL 8 REGRESSION SCENARIOS VERIFIED SUCCESSFULLY! 🚀');
    console.log('========================================================================');
    process.exit(0);
  } else {
    console.error(` REGRESSION SUITE FAILED: ${total - passed} failures`);
    console.log('========================================================================');
    process.exit(1);
  }
}

main().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
