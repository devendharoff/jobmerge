import { calculateTraceableJobScore, inspectDocumentFormatting, findSkillEvidenceInText, normalizeSkillName } from "../services/scoring/scoringEngine.js";
import { parseDocx } from "../services/resumeParser.js";
import fs from "fs";
import path from "path";

async function runTests() {
  console.log("========================================================================");
  console.log(" RUNNING JOBMERGE TRACEABLE SCORING ENGINE TEST SUITE ");
  console.log("========================================================================\n");

  let passedCount = 0;
  let totalCount = 0;

  function assert(condition: boolean, testName: string) {
    totalCount++;
    if (condition) {
      console.log(` ✅ PASS: ${testName}`);
      passedCount++;
    } else {
      console.error(` ❌ FAIL: ${testName}`);
      throw new Error(`Test failed: ${testName}`);
    }
  }

  // ── TEST 1: SYNONYM MATCHING WITHOUT PENALTY ──────────────────────────────
  console.log("\n--- [TEST GROUP 1: SYNONYMS & NORMALIZATION] ---");
  const testTextWithSynonyms = `
    Experienced backend architect specialized in k8s deployment pipelines, 
    managing Postgres clusters, deploying on AWS, and writing microservices in Golang.
  `;

  const k8sMatch = findSkillEvidenceInText("Kubernetes", testTextWithSynonyms);
  assert(k8sMatch.found === true && k8sMatch.isSynonym === true && k8sMatch.synonymUsed === 'k8s', 
    "Recognizes 'k8s' as valid synonym for 'Kubernetes'");

  const postgresMatch = findSkillEvidenceInText("PostgreSQL", testTextWithSynonyms);
  assert(postgresMatch.found === true && postgresMatch.isSynonym === true && postgresMatch.synonymUsed === 'postgres', 
    "Recognizes 'postgres' as valid synonym for 'PostgreSQL'");

  const golangMatch = findSkillEvidenceInText("Go", testTextWithSynonyms);
  assert(golangMatch.found === true && golangMatch.isSynonym === true && golangMatch.synonymUsed === 'golang', 
    "Recognizes 'golang' as valid synonym for 'Go'");

  const awsMatch = findSkillEvidenceInText("AWS", testTextWithSynonyms);
  assert(awsMatch.found === true && awsMatch.isSynonym === false, 
    "Direct exact match for 'AWS'");

  // ── TEST 2: CLEAN TEXT RESUME & 100-POINT TRACEABLE SCORING ───────────────
  console.log("\n--- [TEST GROUP 2: CLEAN RESUME & 100-POINT SCORING] ---");
  const cleanResume = {
    rawText: `
      Aditya Srikar
      Email: aditya.srikar@example.com | Phone: +1 555-0199 | San Francisco, CA
      LinkedIn: linkedin.com/in/adityasrikar

      Professional Summary
      Senior Full Stack Engineer with 5+ years of experience designing scalable distributed web platforms 
      using React, TypeScript, Next.js, and PostgreSQL. Proven track record of improving latency by 45%.

      Technical Skills
      React, TypeScript, Next.js, Node.js, PostgreSQL, Docker, AWS, GraphQL, Jest, Tailwind CSS

      Work Experience
      Senior Frontend Engineer | TechCorp Labs | 2021 - Present
      • Engineered Next.js and React enterprise portals serving 150,000 daily active users, reducing load time by 42%.
      • Architected automated CI/CD deployment pipelines using Docker and AWS ECS, accelerating release velocity by 3x.
      • Refactored legacy monolithic services into GraphQL microservices, saving $40,000 in monthly compute costs.

      Software Engineer | Innovatech Systems | 2018 - 2021
      • Developed high-throughput REST APIs in Node.js and PostgreSQL.
      • Led automated testing efforts using Jest and Cypress, boosting test coverage to 92%.

      Education
      Bachelor of Science in Computer Science | University of California, Berkeley | 2018
    `,
    personal: {
      name: "Aditya Srikar",
      email: "aditya.srikar@example.com",
      phone: "+1 555-0199",
      linkedin: "linkedin.com/in/adityasrikar"
    },
    sectionsDetected: ['Summary', 'Skills', 'Experience', 'Education'],
    experience: [
      {
        role: "Senior Frontend Engineer",
        company: "TechCorp Labs",
        dates: "2021 - Present",
        description: "Engineered Next.js and React enterprise portals serving 150,000 daily active users.\nArchitected automated CI/CD deployment pipelines using Docker and AWS ECS."
      },
      {
        role: "Software Engineer",
        company: "Innovatech Systems",
        dates: "2018 - 2021",
        description: "Developed high-throughput REST APIs in Node.js and PostgreSQL."
      }
    ]
  };

  const targetJD = `
    Senior React & TypeScript Developer
    Requirements:
    - 4+ years of professional software engineering experience.
    - Deep expertise in React, TypeScript, and Next.js.
    - Strong database skills with PostgreSQL.
    - Hands-on experience with Docker and AWS cloud services.
    - Unit testing experience with Jest.
    - Preferred: Knowledge of Kubernetes and Python.
  `;

  const cleanScoreResult = await calculateTraceableJobScore({
    resume: cleanResume,
    jobDescription: targetJD,
    targetRoleTitle: "Senior React & TypeScript Developer"
  });

  assert(cleanScoreResult.overallScore >= 75, `High job match score for qualified resume (${cleanScoreResult.overallScore}/100)`);
  assert(cleanScoreResult.categoryBreakdown.skillsAlignment.score >= 25, `High skills alignment score (${cleanScoreResult.categoryBreakdown.skillsAlignment.score}/35)`);
  assert(cleanScoreResult.categoryBreakdown.experienceRelevance.score >= 18, `Strong experience relevance score (${cleanScoreResult.categoryBreakdown.experienceRelevance.score}/25)`);
  assert(cleanScoreResult.categoryBreakdown.semanticFit.score >= 12, `Substantial semantic fit score (${cleanScoreResult.categoryBreakdown.semanticFit.score}/20)`);
  assert(cleanScoreResult.categoryBreakdown.projectsAchievements.score >= 7, `High achievements score with quantified metrics (${cleanScoreResult.categoryBreakdown.projectsAchievements.score}/10)`);
  assert(cleanScoreResult.categoryBreakdown.parsingStructure.score >= 8, `Clean single-column parsing score (${cleanScoreResult.categoryBreakdown.parsingStructure.score}/10)`);
  assert(cleanScoreResult.resumeQualityScore >= 80, `Separate general resume quality score (${cleanScoreResult.resumeQualityScore}/100)`);
  assert(cleanScoreResult.parsingConfidence >= 90, `Separate parsing confidence (${cleanScoreResult.parsingConfidence}%)`);
  assert(cleanScoreResult.traceabilityMatrix.length >= 5, "Traceability matrix contains evidence for every category");

  // Verify evidence links
  const reactMatch = cleanScoreResult.matchedSkills.find(s => s.normalizedSkill === 'React');
  assert(reactMatch !== undefined && reactMatch.rawEvidenceText.length > 0, "Matched skill 'React' has traceable raw evidence");

  // ── TEST 3: REAL DOCX PARSING AND SCORING ─────────────────────────────────
  console.log("\n--- [TEST GROUP 3: ACTUAL DOCX DOCUMENT EXTRACTION] ---");
  const docxPath = path.resolve(process.cwd(), "public/resume_templates_all/aditya_srikar.docx");
  if (fs.existsSync(docxPath)) {
    const docxBuffer = fs.readFileSync(docxPath);
    const extractedDocxText = await parseDocx(docxBuffer);
    assert(extractedDocxText.length > 100, `DOCX parser extracted ${extractedDocxText.length} characters cleanly`);

    const docxScore = await calculateTraceableJobScore({
      resume: { rawText: extractedDocxText },
      jobDescription: targetJD
    });
    assert(docxScore.overallScore > 40, `DOCX score calculated successfully: ${docxScore.overallScore}/100`);
    assert(docxScore.traceabilityMatrix.length > 0, "DOCX evaluation has evidence in traceability matrix");
  } else {
    console.log("ℹ️ Skipping DOCX file test (file not found on disk)");
  }

  // ── TEST 4: SCANNED DOCUMENT / LOW CHAR COUNT DETECTION ────────────────────
  console.log("\n--- [TEST GROUP 4: SCANNED PDF DETECTION & OCR FALLBACK] ---");
  const scannedPdfText = "     "; // practically empty text stream
  const scannedAudit = inspectDocumentFormatting(scannedPdfText, 500); // 500 byte file, 0 chars
  assert(scannedAudit.isScannedPdf === true, "Accurately detects scanned/flattened PDF image");
  assert(scannedAudit.warnings.some(w => w.code === 'SCANNED_IMAGE'), "Issues SCANNED_IMAGE critical warning with OCR guidance");

  const scannedScore = await calculateTraceableJobScore({
    resume: { rawText: scannedPdfText },
    jobDescription: targetJD
  });
  assert(scannedScore.categoryBreakdown.parsingStructure.score <= 3, "Penalizes parsing layer for unreadable scanned PDF");
  assert(scannedScore.parsingConfidence < 30, "Shows low parsing confidence (<30%) for scanned PDF");
  assert(scannedScore.parsingWarnings.some(w => w.code === 'SCANNED_IMAGE'), "Includes OCR recommendation in warnings");

  // ── TEST 5: MULTI-COLUMN LAYOUT DETECTION ─────────────────────────────────
  console.log("\n--- [TEST GROUP 5: MULTI-COLUMN LAYOUT WARNINGS] ---");
  const multiColText = `
    Name: John Doe
    Skill 1       | Skill 2       | Skill 3
    Frontend      | Backend       | DevOps
    React         | Node          | Docker
    TypeScript    | Express       | K8s
    Tailwind      | Postgres      | AWS
    Git           | GraphQL       | CI/CD
    Jest          | Redis         | Linux
    CSS           | SQL           | Nginx
  `;
  const multiColAudit = inspectDocumentFormatting(multiColText, multiColText.length);
  assert(multiColAudit.multiColumnDetected === true, "Detects multi-column tabular layout");
  assert(multiColAudit.warnings.some(w => w.code === 'COLUMN_DETECTED'), "Flags COLUMN_DETECTED warning");

  // ── TEST 6: DISTINGUISHING MISSING REQUIRED VS UNVERIFIED PREFERRED ───────
  console.log("\n--- [TEST GROUP 6: MISSING REQUIRED VS UNVERIFIED PREFERRED] ---");
  // Candidate lacks Python and Kubernetes
  assert(cleanScoreResult.unverifiedPreferredSkills.some(s => s.skill.toLowerCase().includes('python') || s.skill.toLowerCase().includes('kubernetes')),
    "Unmentioned preferred skills are classified as 'unverified preferred' rather than confirmed negative flaws");

  // ── TEST 7: CAREER GAPS ARE NOT PENALIZED ─────────────────────────────────
  console.log("\n--- [TEST GROUP 7: CAREER GAPS ARE NOT PENALIZED] ---");
  const resumeWithGap = {
    rawText: `
      Senior Engineer with experience.
      Work Experience:
      Senior Developer | Alpha Inc | 2022 - 2024
      • Built microservices.
      Developer | Beta LLC | 2018 - 2020
      • Developed web applications.
    `,
    experience: [
      { role: "Senior Developer", company: "Alpha Inc", dates: "2022 - 2024", description: "Built microservices." },
      { role: "Developer", company: "Beta LLC", dates: "2018 - 2020", description: "Developed web applications." }
    ]
  };

  const resumeWithoutGap = {
    rawText: `
      Senior Engineer with experience.
      Work Experience:
      Senior Developer | Alpha Inc | 2022 - 2024
      • Built microservices.
      Developer | Beta LLC | 2020 - 2022
      • Developed web applications.
    `,
    experience: [
      { role: "Senior Developer", company: "Alpha Inc", dates: "2022 - 2024", description: "Built microservices." },
      { role: "Developer", company: "Beta LLC", dates: "2020 - 2022", description: "Developed web applications." }
    ]
  };

  const gapScore = await calculateTraceableJobScore({ resume: resumeWithGap, jobDescription: targetJD });
  const noGapScore = await calculateTraceableJobScore({ resume: resumeWithoutGap, jobDescription: targetJD });

  assert(gapScore.categoryBreakdown.experienceRelevance.score === noGapScore.categoryBreakdown.experienceRelevance.score,
    "Experience score does not penalize career gap (2020-2022 gap receives equal relevance credit for equal work)");

  // ── TEST 8: ACTIONABLE SUGGESTIONS (BEFORE & AFTER BULLETS) ───────────────
  console.log("\n--- [TEST GROUP 8: ACTIONABLE BEFORE & AFTER SUGGESTIONS] ---");
  assert(cleanScoreResult.suggestedImprovements.length > 0, "Provides actionable suggested improvements");
  const metricSug = cleanScoreResult.suggestedImprovements.find(s => s.type === 'QUANTIFY_METRIC');
  assert(metricSug !== undefined && metricSug.suggestedBullet.length > metricSug.originalBullet.length, 
    "Quantify metric improvement transforms original bullet into high-impact outcome");

  console.log("\n========================================================================");
  console.log(` TEST SUMMARY: ${passedCount} / ${totalCount} TESTS PASSED SUCCESSFULLY `);
  console.log("========================================================================\n");
}

runTests().catch(err => {
  console.error("Test execution failed:", err);
  process.exit(1);
});
