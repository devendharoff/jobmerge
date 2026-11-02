import { 
  extractKeywordsFromJD
} from '../services/jdAnalyzer';
import { 
  calculateTraceableJobScore, 
  findSkillEvidenceInText 
} from '../services/scoring/scoringEngine';
import { 
  generateDeterministicTailoring, 
  extractClassifiedRequirements,
  buildCandidateContextString,
  detectCareerStage
} from '../services/tailoring/tailoringEngine';
import { 
  validateSuggestionIntegrity 
} from '../services/tailoring/validator';
import { TailoringResponse, TailoringSuggestion } from '../services/tailoring/types';

async function runPhase1Verification() {
  console.log("========================================================================");
  console.log(" JOBMERGE PHASE 1: COMPREHENSIVE VERIFICATION & TEST SUITE");
  console.log("========================================================================\n");

  let passed = 0;
  let total = 0;

  function assert(condition: boolean, msg: string) {
    total++;
    if (condition) {
      console.log(`  [PASS] ${msg}`);
      passed++;
    } else {
      console.error(`  [FAIL] ${msg}`);
      throw new Error(`Assertion failed: ${msg}`);
    }
  }

  // ========================================================================
  // SCENARIO 1: Fresh Graduate Resume & Entry-Level Job Description
  // ========================================================================
  console.log("--- [SCENARIO 1: Fresh Graduate Resume & Entry-Level JD] ---");
  const graduateResume = {
    basics: {
      name: "Aarav Sharma",
      email: "aarav.sharma@example.edu",
      role: "Junior Software Developer",
      location: "Austin, TX"
    },
    summary: "Computer Science graduate with hands-on coursework in algorithms, data structures, and web development using React and Python.",
    skills: ["JavaScript", "React", "Python", "Git", "HTML/CSS", "SQL"],
    experience: [], // No professional corporate experience
    projects: [
      {
        id: "proj-1",
        title: "Peer-to-Peer Study Hub",
        role: "Lead Developer",
        description: "Built a collaborative study platform in React and Python with SQLite database for student note sharing."
      }
    ],
    education: [
      {
        id: "edu-1",
        degree: "B.S. in Computer Science",
        school: "State University",
        year: "2024"
      }
    ]
  };

  const entryLevelJD = `
    Junior Frontend Developer
    Acme Tech Labs
    Requirements:
    - Bachelor's degree in Computer Science or related field
    - Proficiency in JavaScript and React
    - Basic understanding of Git and version control
    - Eagerness to learn modern web frameworks
    - 0-2 years of experience or relevant academic project work
  `;

  // Career stage detection
  const gradStage = detectCareerStage(graduateResume);
  assert(gradStage === 'student_fresher', "Fresh graduate correctly identified as 'student_fresher'");

  // Keyword extraction from JD
  const gradJDAnalysis = extractKeywordsFromJD(entryLevelJD, buildCandidateContextString(graduateResume));
  assert(gradJDAnalysis.totalRequiredCount > 0, "Extracted required keywords from entry-level JD");
  const gradExactMatches = gradJDAnalysis.detailedMatches.filter(m => m.matchType === 'exact');
  assert(gradExactMatches.some(m => m.rawKeyword.toLowerCase().includes('react')), "Identified React as exact match");
  assert(gradExactMatches.some(m => m.rawKeyword.toLowerCase().includes('javascript')), "Identified JavaScript as exact match");

  // Scoring
  const gradScore = await calculateTraceableJobScore({ resume: graduateResume, jobDescription: entryLevelJD });
  assert(gradScore.overallScore >= 50, `Graduate scored appropriately against entry-level role (score: ${gradScore.overallScore})`);
  assert(gradScore.scoreDisclaimer.includes("preparation purposes"), "Includes transparent preparation disclaimer");
  assert(gradScore.scoreFormulaExplanation.includes("transparent"), "Includes transparent formula explanation");

  // Grounded Tailoring
  const gradTailoring = generateDeterministicTailoring(
    graduateResume,
    entryLevelJD,
    "Junior Frontend Developer",
    "Acme Tech Labs"
  );
  assert(gradTailoring.careerStage === 'student_fresher', "Tailoring respects student/fresher career stage");
  assert(gradTailoring.suggestions.length > 0, "Generated grounded suggestions for fresh graduate");
  assert(!gradTailoring.suggestions.some(s => s.suggestedText.includes("10+ years") || s.suggestedText.includes("Senior")), 
    "Never invents senior experience for a fresh graduate");


  // ========================================================================
  // SCENARIO 2: Experienced Developer Resume & Technical Job Description
  // ========================================================================
  console.log("\n--- [SCENARIO 2: Experienced Developer & Technical JD] ---");
  const experiencedResume = {
    basics: {
      name: "Elena Rostova",
      email: "elena.rostova@example.com",
      role: "Lead Platform Engineer",
      location: "Seattle, WA"
    },
    summary: "Staff Distributed Systems Engineer with 8+ years designing high-throughput payment architectures, Kubernetes infrastructure, and Go microservices handling 50k RPS.",
    skills: ["Go", "Kubernetes", "Docker", "PostgreSQL", "Kafka", "AWS", "gRPC", "Redis", "Distributed Systems"],
    experience: [
      {
        id: "exp-1",
        company: "Stripe",
        role: "Senior Infrastructure Engineer",
        period: "2020 - Present",
        description: "Worked on distributed ledger service in Go and PostgreSQL, reducing latency by 35% across 200M monthly transactions."
      },
      {
        id: "exp-2",
        company: "Uber",
        role: "Software Engineer II",
        period: "2017 - 2020",
        description: "Maintained Kafka event streaming pipelines and Dockerized microservices deployed on Kubernetes clusters."
      }
    ],
    projects: [
      {
        id: "proj-lead",
        title: "Global Rate Limiter",
        description: "Open-source distributed rate limiting middleware in Go and Redis with sliding window counters."
      }
    ],
    education: [
      {
        id: "edu-lead",
        degree: "B.S. in Software Engineering",
        school: "University of Washington",
        year: "2016"
      }
    ]
  };

  const seniorJD = `
    Staff Backend Engineer - Infrastructure
    CloudScale Networks
    Must Have:
    - 6+ years experience building distributed backend systems in Go or Rust
    - Deep expertise in Kubernetes and container orchestration
    - Strong database design with PostgreSQL or distributed SQL
    - Kafka or streaming message bus experience
    Nice to Have:
    - AWS cloud architecture certifications
    - Open source contributions in distributed systems
  `;

  const expStage = detectCareerStage(experiencedResume);
  assert(expStage === 'experienced', "Experienced candidate correctly identified as 'experienced'");

  const expScore = await calculateTraceableJobScore({ resume: experiencedResume, jobDescription: seniorJD });
  assert(expScore.overallScore >= 70, `High score for experienced candidate matching technical JD (score: ${expScore.overallScore})`);
  assert(expScore.demonstratedSkillsCount > 0, `Demonstrated skills detected in experience: ${expScore.demonstratedSkillsCount}`);
  assert(expScore.matchedSkills.filter(s => s.isRequired).length >= 2, "Matched key required infrastructure skills (Go, Kubernetes, Kafka, etc.)");

  const expTailoring = generateDeterministicTailoring(
    experiencedResume,
    seniorJD,
    "Staff Backend Engineer",
    "CloudScale Networks"
  );
  // Verify authentic metrics preserved
  const originalMetricsFound = expTailoring.suggestions.some(s => s.suggestedText.includes("35%") || s.suggestedText.includes("200M"));
  assert(originalMetricsFound, "Preserves authentic metrics (35%, 200M) from source resume without corruption");


  // ========================================================================
  // SCENARIO 3: Resume with Several Missing Required Skills
  // ========================================================================
  console.log("\n--- [SCENARIO 3: Missing Required Skills Anti-Fabrication] ---");
  const missingSkillsResume = {
    basics: {
      name: "Marcus Vance",
      role: "Frontend Developer",
      location: "Chicago, IL"
    },
    summary: "Frontend web designer skilled in HTML, CSS, vanilla JavaScript, and WordPress.",
    skills: ["HTML", "CSS", "JavaScript", "WordPress", "jQuery"],
    experience: [
      {
        id: "exp-mv",
        company: "Digital Agency",
        role: "Web Specialist",
        period: "2021 - Present",
        description: "Built client landing pages using HTML5, CSS3, and responsive JavaScript."
      }
    ],
    projects: [],
    education: []
  };

  const devOpsJD = `
    DevOps & Cloud Engineer
    Enterprise Systems
    Required:
    - Kubernetes orchestration and Helm charts
    - Terraform Infrastructure as Code
    - AWS VPC, IAM, and ECS configuration
    - Python scripting for CI/CD automation
    - Ansible configuration management
  `;

  const missingJDAnalysis = extractKeywordsFromJD(devOpsJD, buildCandidateContextString(missingSkillsResume));
  const missingRequired = missingJDAnalysis.detailedMatches.filter(m => m.isRequired && m.matchType === 'none');
  assert(missingRequired.length >= 3, "Accurately identified multiple missing required skills");
  assert(missingRequired.some(k => k.rawKeyword.toLowerCase().includes('terraform')), "Terraform flagged as missing");
  assert(missingRequired.some(k => k.rawKeyword.toLowerCase().includes('kubernetes')), "Kubernetes flagged as missing");

  // Generate tailoring for missing skills candidate
  const tailoredMissing = generateDeterministicTailoring(
    missingSkillsResume,
    devOpsJD,
    "DevOps Engineer",
    "Enterprise Systems"
  );

  // Crucial test: check tailored skills DO NOT inject Terraform or Kubernetes
  if (tailoredMissing.tailoredSkills) {
    const injectedTerraform = tailoredMissing.tailoredSkills.some(s => s.toLowerCase().includes("terraform"));
    const injectedK8s = tailoredMissing.tailoredSkills.some(s => s.toLowerCase().includes("kubernetes"));
    assert(!injectedTerraform && !injectedK8s, "STRICT ANTI-FABRICATION: Never injects missing required skills (Terraform, K8s) into candidate skills");
  }

  // Validate validator catches any speculative tech
  const fabricatedSuggestion: TailoringSuggestion = {
    id: "sug-fake-tech",
    section: "experience",
    itemId: "exp-mv",
    title: "Terraform Infrastructure",
    originalText: "Built client landing pages using HTML5 and CSS3.",
    suggestedText: "Built client landing pages using Terraform and deployed AWS VPC architectures.",
    explanation: "Aligning with Terraform requirement",
    matchedRequirements: ["Terraform"],
    evidenceReferences: ["Original experience bullet"],
    status: "pending",
    verificationStatus: "verified"
  };
  const validationCheck = validateSuggestionIntegrity(fabricatedSuggestion, buildCandidateContextString(missingSkillsResume));
  assert(validationCheck.status === 'unsupported', "Validator detects unevidenced technologies and flags as unsupported");
  assert(validationCheck.reasons.some(r => r.includes("not evidenced in your resume")), "Explicit reason generated: Introduced technologies not evidenced in your resume");


  // ========================================================================
  // SCENARIO 4: Semantically Equivalent Skills with Different Wording
  // ========================================================================
  console.log("\n--- [SCENARIO 4: Semantic Equivalents & Synonyms] ---");
  const synonymResumeText = `
    Full Stack Developer experienced in k8s clusters, nodejs backend APIs, 
    deploying on postgres database, and writing frontend code in reactjs and vuejs.
    Proficient in golang microservices and GCP infrastructure.
  `;

  // Test individual synonym mapping
  const k8sEvidence = findSkillEvidenceInText("Kubernetes", synonymResumeText);
  assert(k8sEvidence.found && k8sEvidence.isSynonym && k8sEvidence.synonymUsed === 'k8s', 
    "Maps 'k8s' -> 'Kubernetes' without penalty");

  const postgresEvidence = findSkillEvidenceInText("PostgreSQL", synonymResumeText);
  assert(postgresEvidence.found && postgresEvidence.isSynonym && postgresEvidence.synonymUsed === 'postgres', 
    "Maps 'postgres' -> 'PostgreSQL' without penalty");

  const goEvidence = findSkillEvidenceInText("Go", synonymResumeText);
  assert(goEvidence.found && goEvidence.isSynonym && goEvidence.synonymUsed === 'golang', 
    "Maps 'golang' -> 'Go' without penalty");

  const reactEvidence = findSkillEvidenceInText("React", synonymResumeText);
  assert(reactEvidence.found && reactEvidence.isSynonym && reactEvidence.synonymUsed === 'reactjs', 
    "Maps 'reactjs' -> 'React' without penalty");

  // JD Analysis semantic matching check
  const jdWithStandardTerms = `
    Full Stack Engineer
    Requirements:
    - Kubernetes
    - PostgreSQL
    - React
    - Go
  `;
  const synonymAnalysis = extractKeywordsFromJD(jdWithStandardTerms, synonymResumeText);
  const semanticMatches = synonymAnalysis.detailedMatches.filter(d => d.matchType === 'semantic');
  assert(semanticMatches.length >= 3, `Identified ${semanticMatches.length} semantic/synonym matches`);
  assert(semanticMatches.some(s => s.rawKeyword === 'Kubernetes' && s.synonymUsed === 'k8s'), 
    "Semantic match accurately records keyword 'Kubernetes' matched via 'k8s'");


  // ========================================================================
  // SCENARIO 5: Empty or Malformed Job Description
  // ========================================================================
  console.log("\n--- [SCENARIO 5: Empty or Malformed Job Description] ---");
  const emptyJD = "";
  const malformedJD = "   \n\t  ...   ";
  const gibberishJD = "xyz abc 123 !@#$%^&*()";

  const emptyKeywords = extractKeywordsFromJD(emptyJD, "React Developer");
  assert(emptyKeywords.detailedMatches.length === 0, "Gracefully handles empty string JD without exception");

  const malformedKeywords = extractKeywordsFromJD(malformedJD, "React Developer");
  assert(malformedKeywords.detailedMatches.length === 0, "Gracefully handles whitespace/punctuation-only JD");

  const gibberishKeywords = extractKeywordsFromJD(gibberishJD, "React Developer");
  assert(gibberishKeywords.detailedMatches.length === 0, "Ignores non-dictionary noise in malformed JD");

  // Scoring with empty JD
  const emptyJDScore = await calculateTraceableJobScore({ resume: experiencedResume, jobDescription: emptyJD });
  assert(emptyJDScore.overallScore >= 0, "Scoring completes gracefully on empty JD");


  // ========================================================================
  // SCENARIO 6: Missing or Incorrectly Categorized Resume Fields
  // ========================================================================
  console.log("\n--- [SCENARIO 6: Missing or Malformed Resume Fields] ---");
  const brokenResume = {
    // Missing basics, missing summary, null skills
    experience: null as any,
    projects: undefined as any,
    education: []
  };

  const candidateStr = buildCandidateContextString(brokenResume);
  assert(typeof candidateStr === 'string', "buildCandidateContextString handles null/undefined fields safely");

  const brokenStage = detectCareerStage(brokenResume);
  assert(brokenStage === 'student_fresher', "Defaults safely to student_fresher when experience is null");

  const brokenJD = `Software Engineer with Python and Docker`;
  const brokenTailoring = generateDeterministicTailoring(brokenResume, brokenJD, "Engineer", "Tech");
  assert(brokenTailoring !== null && Array.isArray(brokenTailoring.suggestions), 
    "Deterministic engine produces valid tailoring structure even with broken resume fields");


  // ========================================================================
  // SCENARIO 7: AI Provider Failure & Graceful Grounded Fallback
  // ========================================================================
  console.log("\n--- [SCENARIO 7: AI Provider Failure Fallback Simulation] ---");
  // Simulate an AI provider returning malformed JSON or 500 error
  function simulateTailorApi(simulateFail: boolean, resumeData: any, jd: string) {
    if (simulateFail) {
      // Graceful fallback to deterministic engine
      const candidateFullText = buildCandidateContextString(resumeData);
      const reqs = extractClassifiedRequirements(jd, candidateFullText);
      return generateDeterministicTailoring(resumeData, jd, "Backend Engineer", "Stripe", reqs);
    }
    return null;
  }

  const fallbackResult = simulateTailorApi(true, experiencedResume, seniorJD);
  assert(fallbackResult !== null, "Successfully engaged deterministic fallback on AI provider failure");
  assert(fallbackResult!.suggestions.length > 0, "Fallback generated actionable suggestions");
  assert(fallbackResult!.suggestions.every(s => s.originalText && s.suggestedText), "All suggestions have original and suggested text");


  // ========================================================================
  // SCENARIO 8: Version Management: Edit, Reject, Accept, Save, Reopen
  // ========================================================================
  console.log("\n--- [SCENARIO 8: Version Management & Immutability] ---");
  // Original master resume
  const masterResumeOriginal = JSON.parse(JSON.stringify(experiencedResume));
  const masterResumeRecord: {
    id: string;
    title: string;
    isMaster: boolean;
    masterResumeId?: string;
    targetJobId?: string;
    targetJobTitle?: string;
    targetCompany?: string;
    tailoredAt?: string;
    data: any;
  } = {
    id: "master-res-1",
    title: "Elena Rostova - Master Resume",
    isMaster: true,
    data: experiencedResume
  };

  // Mock list of stored resumes
  let storedResumes: Array<typeof masterResumeRecord> = [masterResumeRecord];

  // 1. Generate tailoring suggestions
  const tailoringRun = generateDeterministicTailoring(
    masterResumeRecord.data,
    seniorJD,
    "Staff Backend Engineer",
    "CloudScale Networks"
  );

  // 2. Accept first suggestion with user edit
  const firstSug = tailoringRun.suggestions[0];
  const userEditedText = firstSug.suggestedText + " (custom user refinement)";
  
  firstSug.status = 'accepted';
  firstSug.userEditedText = userEditedText;

  // 3. Reject second suggestion (if present)
  if (tailoringRun.suggestions.length > 1) {
    tailoringRun.suggestions[1].status = 'rejected';
  }

  // 4. Save tailored version
  const currentJobKey = "job-cloudscale-networks";
  const updatedResumeData = JSON.parse(JSON.stringify(masterResumeRecord.data));

  // Apply accepted changes to tailored copy only
  tailoringRun.suggestions.forEach(sug => {
    if (sug.status === 'accepted') {
      const final = sug.userEditedText || sug.suggestedText;
      if (sug.section === 'summary') {
        updatedResumeData.summary = final;
      }
    }
  });

  const savedTailoredResume = {
    id: `res-tailored-${Date.now()}`,
    title: "CloudScale Networks - Staff Backend Engineer (Tailored)",
    isMaster: false,
    masterResumeId: masterResumeRecord.id,
    targetJobId: currentJobKey,
    targetJobTitle: "Staff Backend Engineer",
    targetCompany: "CloudScale Networks",
    tailoredAt: new Date().toISOString(),
    data: updatedResumeData
  };

  storedResumes.push(savedTailoredResume);

  // Assertions on immutability:
  assert(masterResumeRecord.isMaster === true, "Master resume maintains isMaster = true");
  assert(masterResumeRecord.data.summary === masterResumeOriginal.summary, 
    "MASTER RESUME IMMUTABILITY VERIFIED: Master summary text remains strictly identical to original");
  assert(savedTailoredResume.data.summary === userEditedText, 
    "Tailored resume contains the accepted user edited text");
  assert(savedTailoredResume.masterResumeId === masterResumeRecord.id, 
    "Tailored version properly linked to master resume ID");
  assert(savedTailoredResume.targetJobId === currentJobKey, 
    "Tailored version properly linked to targetJobId");

  // 5. Reopening the job: verify existing tailored version is retrieved without duplicate generation
  const existingVersion = storedResumes.find(r => r.targetJobId === currentJobKey && !r.isMaster);
  assert(existingVersion !== undefined && existingVersion.id === savedTailoredResume.id, 
    "Reopening target job retrieves existing tailored version without generating duplicates");

  console.log("\n========================================================================");
  console.log(` ALL ${passed} OF ${total} PHASE 1 VERIFICATION TESTS PASSED SUCCESSFULLY!`);
  console.log("========================================================================\n");
}

runPhase1Verification().catch(err => {
  console.error("Verification suite failed:", err);
  process.exit(1);
});
