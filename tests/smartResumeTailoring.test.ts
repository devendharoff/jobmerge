import { 
  detectCareerStage, 
  extractClassifiedRequirements, 
  generateDeterministicTailoring, 
  buildCandidateContextString 
} from '../services/tailoring/tailoringEngine.js';
import { 
  validateSuggestionIntegrity, 
  extractMetricsFromText, 
  isTechEvidenced 
} from '../services/tailoring/validator.js';
import { TailoringSuggestion } from '../services/tailoring/types.js';

async function runTailoringTests() {
  console.log("========================================================================");
  console.log(" RUNNING SMART RESUME TAILORING ENGINE TEST SUITE ");
  console.log("========================================================================\n");

  let passed = 0;
  let total = 0;

  function assert(condition: boolean, msg: string) {
    total++;
    if (condition) {
      console.log(`  PASS: ${msg}`);
      passed++;
    } else {
      console.error(`  FAIL: ${msg}`);
      throw new Error(`Test failed: ${msg}`);
    }
  }

  // TEST 1: Career Stage Detection
  console.log("--- [TEST GROUP 1: CAREER STAGES] ---");
  const fresherResume = {
    experience: [],
    projects: [{ title: 'Campus Portal', description: 'Built in React' }],
    education: [{ degree: 'BS Computer Science', school: 'Tech University' }]
  };
  assert(detectCareerStage(fresherResume) === 'student_fresher', 'Detects student/fresher with no corporate experience');

  const experiencedResume = {
    experience: [
      { role: 'Senior Software Engineer', company: 'Acme Inc', description: 'Architected microservices' },
      { role: 'Software Engineer', company: 'Beta Corp', description: 'Built React apps' },
      { role: 'Junior Engineer', company: 'Gamma LLC', description: 'Backend APIs' }
    ]
  };
  assert(detectCareerStage(experiencedResume) === 'experienced', 'Detects experienced candidate with multiple roles');

  const careerChangerResume = {
    experience: [
      { role: 'High School Teacher', company: 'City Schools', description: 'Taught math and curriculum' },
      { role: 'Frontend Developer', company: 'Agency X', description: 'Built Next.js web applications' }
    ]
  };
  assert(detectCareerStage(careerChangerResume) === 'career_changer', 'Detects career changer transitioning from non-tech to tech');

  // TEST 2: Job Description Intelligence & Requirement Classification
  console.log("\n--- [TEST GROUP 2: JD INTELLIGENCE & REQUIREMENT CLASSIFICATION] ---");
  const sampleJd = `
    Job Title: Senior Frontend Engineer
    Requirements:
    - 5+ years experience with React and TypeScript (Must have)
    - Solid understanding of GraphQL and REST APIs (Required)
    - Experience with Docker is a plus (Preferred)
    - Nice to have: Kubernetes experience
    - Remote friendly work environment
  `;
  const candidateSource = "Experienced frontend engineer skilled in React, TypeScript, and REST APIs. Built multiple scalable applications.";
  const reqs = extractClassifiedRequirements(sampleJd, candidateSource);

  const reactReq = reqs.find(r => r.name === 'React');
  assert(!!reactReq && reactReq.category === 'must_have' && reactReq.matchStatus === 'verified_match', 'React classified as must_have and verified_match');

  const dockerReq = reqs.find(r => r.name === 'Docker');
  assert(!!dockerReq && dockerReq.category === 'preferred' && dockerReq.matchStatus === 'not_evidenced', 'Docker classified as preferred and not_evidenced in candidate text');

  const k8sReq = reqs.find(r => r.name === 'Kubernetes');
  assert(!!k8sReq && k8sReq.category === 'preferred' && k8sReq.matchStatus === 'not_evidenced', 'Kubernetes classified as preferred and absent');

  // TEST 3: Evidence Validation - Catching Fabricated Metrics
  console.log("\n--- [TEST GROUP 3: EVIDENCE VALIDATION - FABRICATED METRICS] ---");
  const unquantifiedOriginal = "Worked on web portal and maintained database queries.";
  const hallucinatedMetricSuggestion: TailoringSuggestion = {
    id: 'sug-fake-metric',
    section: 'experience',
    originalText: unquantifiedOriginal,
    suggestedText: "Engineered web portal reducing database latency by 85% and scaling to 500,000 active users.",
    explanation: 'High impact rewrite',
    matchedRequirements: ['React'],
    evidenceReferences: ['Work experience'],
    verificationStatus: 'verified',
    status: 'pending'
  };

  const validationResult1 = validateSuggestionIntegrity(
    hallucinatedMetricSuggestion,
    "Worked on web portal and maintained database queries at Beta Corp."
  );
  assert(validationResult1.status === 'needs_clarification', 'Flags unevidenced metrics (85%, 500,000) and prompts for candidate clarification');
  assert(!!validationResult1.question && validationResult1.question.includes('measure'), 'Generates a helpful candidate clarification question');

  // When candidate skips or denies metric:
  const validationWhenSkipped = validateSuggestionIntegrity(
    hallucinatedMetricSuggestion,
    "Worked on web portal and maintained database queries at Beta Corp.",
    { 'sug-fake-metric': 'skip' }
  );
  assert(validationWhenSkipped.status === 'unsupported', 'Transitions to unsupported if user skips or cannot verify metric');

  // When candidate confirms metric in clarification:
  const validationWhenConfirmed = validateSuggestionIntegrity(
    hallucinatedMetricSuggestion,
    "Worked on web portal and maintained database queries at Beta Corp.",
    { 'sug-fake-metric': 'Yes, we reached 500,000 users and reduced latency by 85%' }
  );
  assert(validationWhenConfirmed.status === 'verified', 'Approves suggestion when candidate verifies the metrics');

  // TEST 4: Evidence Validation - Catching Invented Technologies
  console.log("\n--- [TEST GROUP 4: EVIDENCE VALIDATION - INVENTED TECHNOLOGIES] ---");
  const candidateWithOnlyReact = "Frontend developer skilled in HTML, CSS, JavaScript, and React.";
  const inventedTechSuggestion: TailoringSuggestion = {
    id: 'sug-invented-tech',
    section: 'experience',
    originalText: "Built frontend forms in React.",
    suggestedText: "Architected microservices using Kubernetes, Go, and Kafka to process event streams.",
    explanation: 'Keyword optimization',
    matchedRequirements: ['Kubernetes', 'Go'],
    evidenceReferences: ['Experience'],
    verificationStatus: 'verified',
    status: 'pending'
  };

  const validationResult2 = validateSuggestionIntegrity(inventedTechSuggestion, candidateWithOnlyReact);
  assert(validationResult2.status === 'unsupported', 'Blocks invented technologies (Kubernetes, Go, Kafka) not evidenced by candidate');
  assert(validationResult2.reasons.some(r => r.toLowerCase().includes('kubernetes') || r.toLowerCase().includes('go')), 'Specifies exact invented technology names in rejection reasons');

  // TEST 5: Full Tailoring Flow for Fresher with Only Projects
  console.log("\n--- [TEST GROUP 5: FULL FLOW FOR FRESHER] ---");
  const fresherJd = "Looking for a Junior Frontend Developer with React, TypeScript and HTML/CSS knowledge.";
  const fresherResult = generateDeterministicTailoring(
    fresherResume,
    fresherJd,
    'Junior Frontend Developer',
    'TechStart Inc',
    reqs
  );
  assert(fresherResult.careerStage === 'student_fresher', 'Deterministic engine recognizes fresher stage');
  assert(fresherResult.suggestions.length > 0, 'Generates suggestions for student/fresher');
  const fresherSummarySug = fresherResult.suggestions.find(s => s.section === 'summary');
  assert(!!fresherSummarySug && fresherSummarySug.suggestedText.includes('Aspiring Junior Frontend Developer'), 'Generates fresher-appropriate summary without fake senior claims');

  // TEST 6: Preserves Candidate's Existing Valid Metrics
  console.log("\n--- [TEST GROUP 6: PRESERVE EXISTING VALID METRICS] ---");
  const genuineMetricText = "Reduced bundle size by 40% and improved lighthouse score to 95.";
  const genuineSuggestion: TailoringSuggestion = {
    id: 'sug-genuine',
    section: 'experience',
    originalText: genuineMetricText,
    suggestedText: "Optimized application assets, reducing bundle size by 40% and improving lighthouse score to 95 for responsive layouts.",
    explanation: 'Polishes phrasing while preserving candidate numbers',
    matchedRequirements: ['Performance'],
    evidenceReferences: ['Original resume'],
    verificationStatus: 'verified',
    status: 'pending'
  };

  const validationGenuine = validateSuggestionIntegrity(
    genuineSuggestion,
    `Experience:\n${genuineMetricText}`
  );
  assert(validationGenuine.status === 'verified', 'Allows metrics that were already present in the candidate resume');

  console.log("\n========================================================================");
  console.log(` ALL ${total} SMART TAILORING TESTS PASSED SUCCESSFULLY! (100%) `);
  console.log("========================================================================\n");
}

runTailoringTests().catch(err => {
  console.error("Test execution failed:", err);
  process.exit(1);
});
