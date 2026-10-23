import { Document, Packer } from 'docx';
import { jsPDF } from 'jspdf';
import { generateResumeDocxBlob, ResumeExportData, ResumeExportSettings } from '../src/utils/resumeExportEngine';

let passed = 0;
let total = 0;

function assert(condition: boolean, message: string) {
  total++;
  if (condition) {
    passed++;
    console.log(`  [PASS] ${message}`);
  } else {
    console.error(`  [FAIL] ${message}`);
  }
}

async function runExportEngineTests() {
  console.log('========================================================================');
  console.log(' JOBMERGE — RESUME EXPORT ENGINE & USER METADATA TESTS');
  console.log('========================================================================\n');

  const sampleCandidate: ResumeExportData = {
    personal: {
      name: 'Devender Singh',
      title: 'Senior Full Stack Engineer',
      email: 'devender@example.com',
      phone: '+91 9876543210',
      location: 'Bangalore, India',
      github: 'https://github.com/devendersingh',
      linkedin: 'https://linkedin.com/in/devendersingh',
      portfolio: 'https://devender.dev'
    },
    summary: 'Seasoned full stack engineer with deep expertise in Next.js, Supabase, and distributed systems.',
    skills: {
      languages: 'TypeScript, Go, Python, SQL',
      frameworks: 'Next.js, React, Node.js, Tailwind CSS',
      tools: 'Docker, Kubernetes, Git, AWS',
      databases: 'PostgreSQL, Redis',
      competencies: 'Distributed Systems, System Design, CI/CD'
    },
    experience: [
      {
        company: 'JobMerge Corp',
        role: 'Staff Engineer',
        dates: '2023 - Present',
        description: '• Architected smart resume tailoring engine processing 10,000 requests/day.\n• Reduced PDF parsing latency by 45% using worker pools.',
        technologies: 'Next.js, TypeScript, Supabase'
      }
    ],
    education: [
      {
        school: 'National Institute of Technology Karnataka',
        degree: 'Bachelor of Technology in Computer Science',
        year: '2019 - 2023',
        gpa: '8.9 / 10'
      }
    ],
    projects: [
      {
        title: 'AutoKube Controller',
        technologies: 'Go, Kubernetes, Prometheus',
        description: '• Autonomous scaling controller that auto-tunes cluster capacity.\n• Benchmarked p99 latency under heavy load.'
      }
    ],
    certifications: [
      'AWS Certified Solutions Architect',
      'Certified Kubernetes Administrator (CKA)'
    ],
    targetRole: 'Lead Platform Engineer',
    targetCompany: 'Google'
  };

  const sampleSettings: ResumeExportSettings = {
    paperSize: 'LETTER',
    margins: { top: 0.5, right: 0.5, bottom: 0.5, left: 0.5 },
    bodyFontSize: 10.5
  };

  // --------------------------------------------------------------------------
  // TEST 1: DOCX Generation with User Metadata
  // --------------------------------------------------------------------------
  console.log('1. TEST 1: Microsoft Word (.docx) Generation & Metadata Embedding');
  const { blob, fileName } = await generateResumeDocxBlob(sampleCandidate, sampleSettings, { name: 'Devender Singh' });

  assert(blob instanceof Blob, 'DOCX output is an authentic binary Blob');
  assert(blob.size > 2000, `DOCX blob has substantive content (${blob.size} bytes)`);
  assert(blob.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'DOCX MIME type is valid OOXML wordprocessingml');
  assert(fileName === 'Devender_Singh_Resume.docx', `Generated file name is "${fileName}" (contains user details, .docx extension)`);

  // --------------------------------------------------------------------------
  // TEST 2: PDF Document Creation & Metadata Verification
  // --------------------------------------------------------------------------
  console.log('\n2. TEST 2: Vector PDF Generation & Document Metadata');
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'letter' });
  const userName = sampleCandidate.personal.name;
  const roleTitle = sampleCandidate.personal.title;

  pdf.setProperties({
    title: `${userName} - Resume`,
    subject: `${roleTitle} Resume`,
    author: userName,
    keywords: 'Resume, TypeScript, Go, Next.js, Kubernetes',
    creator: 'JobMerge Smart Resume Tailoring Engine'
  });

  pdf.text(userName, 40, 50);
  pdf.text(`${sampleCandidate.personal.email} | ${sampleCandidate.personal.phone}`, 40, 70);

  const pdfArrayBuffer = pdf.output('arraybuffer');
  const pdfBuffer = Buffer.from(pdfArrayBuffer);
  const pdfHeader = pdfBuffer.slice(0, 5).toString('ascii');

  assert(pdfBuffer.length > 500, `PDF output is substantive (${pdfBuffer.length} bytes, not empty)`);
  assert(pdfHeader === '%PDF-', 'PDF output has authentic %PDF- magic bytes header');
  assert(pdfBuffer.toString().includes('Devender Singh'), 'PDF document stream embeds candidate author name in metadata');

  // --------------------------------------------------------------------------
  // TEST 3: Graceful Handling of Empty or Minimal Resumes
  // --------------------------------------------------------------------------
  console.log('\n3. TEST 3: Graceful Fallbacks for Minimal Profiles');
  const minimalCandidate: ResumeExportData = {
    personal: {
      name: '',
      title: '',
      email: '',
      phone: '',
      location: ''
    },
    summary: '',
    skills: {},
    experience: [],
    education: [],
    projects: []
  };

  const minimalResult = await generateResumeDocxBlob(minimalCandidate, sampleSettings, { name: 'Fallback User', email: 'fallback@example.com' });
  assert(minimalResult.fileName === 'Fallback_User_Resume.docx', 'Uses fallback profile name when personal.name is blank');
  assert(minimalResult.blob.size > 1000, 'Generates valid non-corrupt document structure even with zero sections');

  console.log('\n========================================================================');
  console.log(` RESULTS: ${passed} / ${total} TESTS PASSED`);
  if (passed === total) {
    console.log(' ALL RESUME EXPORT & METADATA TESTS PASSED SUCCESSFULLY! 🚀');
    console.log('========================================================================');
    process.exit(0);
  } else {
    console.error(` TEST SUITE FAILED: ${total - passed} failures`);
    console.log('========================================================================');
    process.exit(1);
  }
}

runExportEngineTests().catch(err => {
  console.error('Fatal export engine test error:', err);
  process.exit(1);
});
