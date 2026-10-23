import { classifyResumeText, segmentResumeSections } from '../src/utils/resumeClassifier';
import { detectSections } from '../services/deterministicExtractor/sectionDetector';
import { parseProjects } from '../services/deterministicExtractor/otherParsers';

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

async function runResumeFieldMappingTests() {
  console.log('========================================================================');
  console.log(' JOBMERGE — RESUME FIELD MAPPING & SECTION CLASSIFICATION TESTS');
  console.log('========================================================================\n');

  // --------------------------------------------------------------------------
  // TEST SCENARIO 1: Education Before Experience with Unusual Section Headings
  // --------------------------------------------------------------------------
  console.log('1. TEST 1: Education before Experience with "Scholastic Record" & "Technical Initiatives"');
  const resume1 = `
ALEXANDER WANG
alex.wang@gatech.edu | +1 (404) 555-0199 | Atlanta, GA
linkedin.com/in/alexwang-dev | github.com/alexwang-code | alexwang.dev

PROFESSIONAL SUMMARY
High-performance systems engineer with extensive background in distributed systems and cloud infrastructure.

SCHOLASTIC RECORD
Georgia Institute of Technology
Master of Science in Computer Science | 2021 - 2023
CGPA: 3.92 / 4.0
Relevant Coursework: Advanced Distributed Systems, Cloud Computing Architecture, Database Internals

Boston College
Bachelor of Science in Computer Engineering | 2017 - 2021
GPA: 3.85

EMPLOYMENT HISTORY
Boston Consulting Group (BCG)
Senior Cloud Infrastructure Engineer | July 2023 - Present
• Designed fault-tolerant Kubernetes orchestration layer supporting 10M daily transactions.
• Reduced infrastructure compute cost by 32% by automating multi-cloud spot instance failover.

Stripe
Software Engineering Intern | May 2022 - August 2022
• Implemented idempotent webhook delivery pipeline handling 5,000 events/sec.
• Collaborated with core payment team on distributed ledger auditing.

TECHNICAL INITIATIVES
AutoKube: Autonomous Kubernetes Scaling Controller
Go, Kubernetes, Prometheus | 2023
github.com/alexwang-code/autokube
• Authored custom Kubernetes controller that auto-tunes cluster capacity using p99 request latency.
• Benchmarked cluster scale-out response times under simulated traffic spikes.

Distributed KV Store: High-throughput Raft consensus store
Rust, gRPC, RocksDB | 2022
• Implemented Raft leader election, log replication, and snapshotting from scratch in Rust.
• Achieved 45,000 write ops/sec with linearizable consistency.

AREAS OF EXPERTISE
Languages: Go, Rust, Python, C++, SQL, TypeScript
Frameworks & Libraries: React, Node.js, gRPC, Tokio
Databases: PostgreSQL, RocksDB, Redis, DynamoDB
Tools & Platforms: Docker, Kubernetes, Terraform, AWS, Prometheus, Git, Linux
Core Competencies: Distributed Systems, Raft Consensus, Microservices, CI/CD, System Design

LICENSES & CERTIFICATIONS
AWS Certified Solutions Architect - Professional | Amazon Web Services | 2023
https://aws.amazon.com/verify/12345
CKA: Certified Kubernetes Administrator | Cloud Native Computing Foundation | 2022
`;

  const parsed1 = classifyResumeText(resume1);

  // A. Personal Information
  assert(parsed1.personal.name === 'ALEXANDER WANG', 'Contact: parsed candidate name "ALEXANDER WANG"');
  assert(parsed1.personal.email === 'alex.wang@gatech.edu', 'Contact: parsed candidate email');
  assert(parsed1.personal.phone.includes('404'), 'Contact: parsed candidate phone');
  assert(parsed1.personal.location === 'Atlanta, GA', 'Contact: parsed location "Atlanta, GA"');
  assert(parsed1.personal.linkedin.includes('alexwang-dev'), 'Contact: parsed LinkedIn URL');
  assert(parsed1.personal.github.includes('alexwang-code'), 'Contact: parsed GitHub URL');
  assert(parsed1.personal.portfolio.includes('alexwang.dev'), 'Contact: parsed portfolio URL');

  // B. Professional Summary
  assert(parsed1.summary.includes('distributed systems'), 'Summary: parsed professional summary');

  // C. Education (Scholastic Record)
  assert(parsed1.education.length === 2, `Education: extracted exactly 2 distinct records (found ${parsed1.education.length})`);
  assert(parsed1.education[0].school.includes('Georgia Institute of Technology'), 'Education 1: Institution is Georgia Institute of Technology');
  assert(parsed1.education[0].degree.includes('Master of Science'), 'Education 1: Degree is Master of Science in Computer Science');
  assert(parsed1.education[0].gpa.includes('3.92'), 'Education 1: Extracted CGPA 3.92');
  assert(parsed1.education[0].coursework?.includes('Advanced Distributed Systems'), 'Education 1: Extracted relevant coursework');
  
  // Boundary check: Boston College must be in Education, NOT Employment!
  assert(parsed1.education[1].school.includes('Boston College'), 'Education 2: Boston College is classified as Education');
  assert(parsed1.education[1].degree.includes('Bachelor of Science'), 'Education 2: Degree is Bachelor of Science');

  // D. Work Experience vs. Education isolation
  assert(parsed1.experience.length === 2, `Experience: extracted exactly 2 distinct employment records (found ${parsed1.experience.length})`);
  // Boston Consulting Group is an employer, Boston College is a university
  assert(parsed1.experience[0].company.includes('Boston Consulting Group'), 'Experience 1: Company is Boston Consulting Group (NOT confused with Boston College)');
  assert(parsed1.experience[0].role.includes('Senior Cloud Infrastructure Engineer'), 'Experience 1: Role is Senior Cloud Infrastructure Engineer');
  assert(parsed1.experience[0].employmentType === 'Full-time', 'Experience 1: Employment type is Full-time');

  // Internship identification
  assert(parsed1.experience[1].company.includes('Stripe'), 'Experience 2: Company is Stripe');
  assert(parsed1.experience[1].role.includes('Software Engineering Intern'), 'Experience 2: Role is Software Engineering Intern');
  assert(parsed1.experience[1].employmentType === 'Internship', 'Experience 2: Correctly tagged employmentType as "Internship"');

  // E. Projects ("Technical Initiatives")
  assert(parsed1.projects.length === 2, `Projects: extracted exactly 2 distinct project records from "Technical Initiatives" (found ${parsed1.projects.length})`);
  assert(parsed1.projects[0].title.includes('AutoKube'), 'Project 1: Title contains AutoKube');
  assert(parsed1.projects[0].technologies.includes('Kubernetes'), 'Project 1: Technologies contains Kubernetes');
  assert(parsed1.projects[0].url?.includes('github.com/alexwang-code/autokube'), 'Project 1: URL contains GitHub repository');
  assert(parsed1.projects[1].title.includes('Distributed KV Store'), 'Project 2: Title contains Distributed KV Store');
  assert(parsed1.projects[1].description.includes('Raft leader election'), 'Project 2: Description contains Raft bullet');

  // Projects must NOT leak into Work Experience
  assert(!parsed1.experience.some(e => e.company.includes('AutoKube')), 'Projects isolation: AutoKube did NOT leak into Work Experience');

  // F. Skills Categorization & Deduplication
  assert(parsed1.skills.languages.includes('Go'), 'Skills: Languages includes Go');
  assert(parsed1.skills.languages.includes('Rust'), 'Skills: Languages includes Rust');
  assert(parsed1.skills.frameworks.includes('React'), 'Skills: Frameworks includes React');
  assert(parsed1.skills.databases.includes('PostgreSQL'), 'Skills: Databases includes PostgreSQL');
  assert(parsed1.skills.tools.includes('Kubernetes'), 'Skills: Tools includes Kubernetes');
  assert(parsed1.skills.competencies.includes('Distributed Systems'), 'Skills: Competencies includes Distributed Systems');

  // G. Certifications
  assert(parsed1.certifications.length === 2, `Certifications: extracted exactly 2 certifications (found ${parsed1.certifications.length})`);
  assert(parsed1.certifications[0].name.includes('AWS Certified Solutions Architect'), 'Certification 1: AWS Solutions Architect');
  assert(parsed1.certifications[0].issuer?.includes('Amazon Web Services') || parsed1.certifications[0].issuer?.includes('AWS'), 'Certification 1: Issuer detected');

  // --------------------------------------------------------------------------
  // TEST SCENARIO 2: Resumes with Multiple Internships and Multiple Projects
  // --------------------------------------------------------------------------
  console.log('\n2. TEST 2: 2 Internships + 2 Distinct Projects (Boundary Preservation)');
  const resume2 = `
PRIYA SHARMA
priya.sharma@gmail.com | 9876543210 | Bangalore, Karnataka
linkedin.com/in/priyasharma-ai | github.com/priyasharma

EDUCATION
B.Tech in Artificial Intelligence, National Institute of Technology Karnataka | 2020 - 2024
CGPA: 8.95 / 10

EXPERIENCE
Microsoft
Data Science Intern | Jan 2024 - June 2024
• Fine-tuned Llama-3 8B model using QLoRA for financial document information extraction.
• Improved classification accuracy by 14% over baseline models.

Google
Software Engineering Intern | May 2023 - July 2023
• Built real-time indexing pipeline in C++ and Go for internal developer search.
• Reduced query latency by 40% across 50,000 repositories.

PROJECTS
MedVision: Autonomous Chest X-Ray Diagnosis System
Python, PyTorch, FastAPl, Docker | 2023
• Built end-to-end multi-label classification model achieving 0.93 AUC-ROC on CheXpert dataset.
• Deployed microservice with sub-200ms inference time using ONNX runtime.

SmartResume: Resume Tailoring & Parsing Engine
Next.js, TypeScript, Supabase, Tailwind CSS | 2024
• Implemented client-side PDF document parsing with Flate stream decompression.
• Built deterministic section segmentation and keyword matching algorithms.
`;

  const parsed2 = classifyResumeText(resume2);

  assert(parsed2.experience.length === 2, `Experience: precisely 2 internships parsed as distinct entries (found ${parsed2.experience.length})`);
  assert(parsed2.experience[0].company === 'Microsoft', 'Experience 1: Microsoft');
  assert(parsed2.experience[0].employmentType === 'Internship', 'Experience 1: Correctly classified as Internship');
  assert(parsed2.experience[1].company === 'Google', 'Experience 2: Google');
  assert(parsed2.experience[1].employmentType === 'Internship', 'Experience 2: Correctly classified as Internship');

  assert(parsed2.projects.length === 2, `Projects: precisely 2 projects parsed as distinct entries (found ${parsed2.projects.length})`);
  assert(parsed2.projects[0].title.includes('MedVision'), 'Project 1: MedVision');
  assert(parsed2.projects[1].title.includes('SmartResume'), 'Project 2: SmartResume');

  // Crucial rule: 2 internships + 2 projects = 4 separate records, NEVER merged into 1 or 2 combined blocks
  const totalEntries = parsed2.experience.length + parsed2.projects.length;
  assert(totalEntries === 4, `Boundary Preservation: Exactly 4 separate entries (2 internships + 2 projects) preserved (got ${totalEntries})`);

  // --------------------------------------------------------------------------
  // TEST SCENARIO 3: University Name Near Date Must NEVER Route to Work Experience
  // --------------------------------------------------------------------------
  console.log('\n3. TEST 3: University Name Near Dates Never Routing to Work Experience');
  const resume3 = `
DAVID MILLER
david.miller@alumni.harvard.edu | (617) 555-0144 | Cambridge, MA

EDUCATION
Harvard University | Cambridge, MA
Bachelor of Arts in Applied Mathematics | 2018 - 2022
GPA: 3.91

PROFESSIONAL EXPERIENCE
Amazon Web Services | Seattle, WA
Software Development Engineer | 2022 - Present
• Engineered low-latency telemetry ingestion pipeline processing 2M events/sec.
`;

  const parsed3 = classifyResumeText(resume3);
  assert(parsed3.education.length === 1, 'Education: exactly 1 education record');
  assert(parsed3.education[0].school.includes('Harvard University'), 'Education: Harvard University');
  assert(parsed3.experience.length === 1, 'Experience: exactly 1 experience record');
  assert(parsed3.experience[0].company.includes('Amazon Web Services'), 'Experience: Amazon Web Services');
  assert(!parsed3.experience.some(e => e.company.includes('Harvard')), 'Rule Verified: Harvard University NEVER classified as an employer');

  // --------------------------------------------------------------------------
  // TEST SCENARIO 4: Provenance and Confidence Scores
  // --------------------------------------------------------------------------
  console.log('\n4. TEST 4: Provenance & Confidence Calculation');
  assert(parsed1.confidence.overall >= 85, `Overall confidence high for complete resume (${parsed1.confidence.overall}%)`);
  assert(parsed1.experience.every(e => e.provenance === 'verified'), 'All verified experience entries marked with provenance: "verified"');
  assert(parsed1.education.every(e => e.provenance === 'verified'), 'All verified education entries marked with provenance: "verified"');

  // Ambiguous test: entry with missing company name
  const ambiguousText = `
SARAH CONNOR
sarah@resistance.org

EXPERIENCE
Software Developer | 2021 - 2023
• Wrote code and built systems.
`;
  const parsedAmbiguous = classifyResumeText(ambiguousText);
  assert(parsedAmbiguous.experience.length === 1, 'Extracted ambiguous experience entry');
  assert(parsedAmbiguous.experience[0].provenance === 'needs_review', 'Ambiguous entry without company marked as "needs_review"');

  // --------------------------------------------------------------------------
  // TEST SCENARIO 5: Project Title vs Description Boundary (Bug Fix Verification)
  // --------------------------------------------------------------------------
  console.log('\n5. TEST 5: Project Title & Non-Bullet Description Boundary (No Splitting into Ghost Projects)');
  const resume5 = `
DEVENDER SINGH
devender@example.com | 9876543210 | Bangalore, Karnataka
github.com/devendersingh | linkedin.com/in/devendersingh

PROJECTS
JobMerge Resume Studio
Built an intelligent resume tailoring platform using Next.js and Supabase.
• Reduced processing latency by 35% through worker threads.
• Enabled real-time dual-pane side-by-side comparison.

Autonomous Drone Fleet Tracker
Architected IoT edge gateway routing 25,000 telemetry packets per second.
• Deployed microservices to AWS ECS with zero-downtime rolling upgrades.
`;

  const parsed5 = classifyResumeText(resume5);

  // Exactly 2 projects, NOT 4 projects!
  assert(parsed5.projects.length === 2, `Projects: precisely 2 projects extracted (found ${parsed5.projects.length}, no extra split projects)`);
  assert(parsed5.projects[0].title.trim() === 'JobMerge Resume Studio', `Project 1: Title is "JobMerge Resume Studio" (got "${parsed5.projects[0].title}")`);
  assert(parsed5.projects[0].description.includes('Built an intelligent resume tailoring platform'), 'Project 1: Description contains the first sentence ("Built an intelligent...")');
  assert(parsed5.projects[0].description.includes('Reduced processing latency'), 'Project 1: Description contains bullet points');

  assert(parsed5.projects[1].title.trim() === 'Autonomous Drone Fleet Tracker', `Project 2: Title is "Autonomous Drone Fleet Tracker" (got "${parsed5.projects[1].title}")`);
  assert(parsed5.projects[1].description.includes('Architected IoT edge gateway routing'), 'Project 2: Description contains initial action sentence');

  // Also test deterministicExtractor parseProjects with raw blocks
  const pages5 = [{ page: 1, text: resume5, blocks: resume5.split('\n').map((t, i) => ({ id: `b_${i}`, text: t, line: i + 1 })) }];
  const sections5 = detectSections(pages5);
  const detProjects = parseProjects(resume5, pages5, sections5);
  assert(detProjects.length === 2, `Deterministic Parser: exactly 2 projects (got ${detProjects.length})`);
  assert(detProjects[0].name === 'JobMerge Resume Studio', `Deterministic Parser: Project 1 title is "${detProjects[0].name}"`);
  assert(detProjects[0].description.some(d => d.includes('Built an intelligent resume tailoring platform')), 'Deterministic Parser: Project 1 description preserves non-bullet sentence');

  // --------------------------------------------------------------------------
  // TEST SCENARIO 6: Personal Information Field Mapping (GitHub & Location Placement)
  // --------------------------------------------------------------------------
  console.log('\n6. TEST 6: Personal Information Field Mapping (GitHub & Location Placement)');
  assert(parsed5.personal.location === 'Bangalore, Karnataka', `Personal: Location extracted as "Bangalore, Karnataka" (got "${parsed5.personal.location}")`);
  assert(parsed5.personal.github.includes('devendersingh'), `Personal: GitHub URL preserved as "${parsed5.personal.github}"`);
  assert(parsed5.personal.linkedin.includes('devendersingh'), `Personal: LinkedIn URL preserved as "${parsed5.personal.linkedin}"`);

  console.log('\n========================================================================');
  console.log(` RESULTS: ${passed} / ${total} TESTS PASSED`);
  if (passed === total) {
    console.log(' ALL FIELD MAPPING & SECTION CLASSIFICATION TESTS PASSED! 🚀');
    console.log('========================================================================');
    process.exit(0);
  } else {
    console.error(` TEST SUITE FAILED: ${total - passed} failures`);
    console.log('========================================================================');
    process.exit(1);
  }
}

runResumeFieldMappingTests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
