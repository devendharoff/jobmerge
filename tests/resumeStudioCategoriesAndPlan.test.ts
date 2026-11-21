/**
 * tests/resumeStudioCategoriesAndPlan.test.ts
 * 
 * Verifies Resume Studio two-category architecture:
 * 1. Category 1 (Manual Resume) vs Category 2 (AI-Generated Resume) classification and filtering.
 * 2. Backwards compatibility for existing saved resumes without explicit category field.
 * 3. Step-by-Step ATS Optimization & Tailoring Plan data flow and invariants.
 * 4. Non-destructive master resume preservation when applying tailored plan.
 */

import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { SavedResume, getResumeCategory } from '../src/components/goresume/GoResumeDashboard';
import { ResumeData } from '../src/components/goresume/GoResumeTemplateRenderer';
import { generateDeterministicTailoring } from '../services/tailoring/tailoringEngine';

async function runCategoriesAndPlanTestSuite() {
  console.log("========================================================================");
  console.log(" RESUME STUDIO TWO-CATEGORY & ATS OPTIMIZATION PLAN TEST SUITE ");
  console.log("========================================================================\n");

  let passedTests = 0;
  let totalTests = 0;

  function test(description: string, fn: () => void | Promise<void>) {
    totalTests++;
    try {
      fn();
      console.log(`  [PASS] ${description}`);
      passedTests++;
    } catch (e: any) {
      console.error(`  [FAIL] ${description}:`, e.message);
      throw e;
    }
  }

  const sampleResumeData: ResumeData = {
    personal: {
      name: "Siddharth Verma",
      title: "Senior Full Stack Engineer",
      email: "siddharth@example.com",
      phone: "+91 98765 00000",
      location: "Bengaluru, India"
    },
    summary: "Senior Full Stack Engineer with 5 years of experience building high-throughput web applications in React and Node.js.",
    experience: [
      {
        id: "exp-1",
        company: "Swiggy",
        role: "Senior Software Engineer",
        dates: "2021 - Present",
        description: "Architected microservices handling 25,000 orders/minute. Optimized SQL query latency by 40%."
      }
    ],
    education: [
      {
        id: "edu-1",
        school: "IIT Madras",
        degree: "B.Tech in Computer Science",
        year: "2017 - 2021"
      }
    ],
    skills: ["React", "TypeScript", "JavaScript", "Node.js", "PostgreSQL", "Redis", "Docker"],
    projects: [
      {
        id: "proj-1",
        title: "Distributed Cache Proxy",
        technologies: "Node.js, Redis",
        description: "Implemented low-latency cache invalidation daemon."
      }
    ]
  };

  // -------------------------------------------------------------------------
  // TEST GROUP 1: CATEGORY CLASSIFICATION & BACKWARDS COMPATIBILITY
  // -------------------------------------------------------------------------
  console.log("--- [TEST GROUP 1: CATEGORY CLASSIFICATION & BACKWARDS COMPATIBILITY] ---");

  test("Identifies explicit Category 1 (Manual) resume", () => {
    const resume: SavedResume = {
      id: "res-1",
      title: "Siddharth's Master Resume",
      templateId: "auckland",
      color: "#00416A",
      fontFamily: "dmsans",
      updatedAt: "Just now",
      isMaster: true,
      category: "manual",
      data: sampleResumeData
    };

    assert.strictEqual(getResumeCategory(resume), "manual");
  });

  test("Identifies explicit Category 2 (AI) resume", () => {
    const resume: SavedResume = {
      id: "res-2",
      title: "Google - Senior Full Stack Engineer (Tailored)",
      templateId: "auckland",
      color: "#00416A",
      fontFamily: "dmsans",
      updatedAt: "Just now",
      isMaster: false,
      category: "ai",
      targetCompany: "Google",
      targetJobTitle: "Senior Full Stack Engineer",
      tailoredAt: new Date().toISOString(),
      data: sampleResumeData
    };

    assert.strictEqual(getResumeCategory(resume), "ai");
  });

  test("Infers Category 2 (AI) from tailoredAt or targetJobId when category field is omitted", () => {
    const legacyTailoredResume: SavedResume = {
      id: "res-3",
      title: "Stripe - Staff Engineer (Tailored)",
      templateId: "puffin",
      color: "#4f46e5",
      fontFamily: "inter",
      updatedAt: "2 hours ago",
      isMaster: false,
      targetJobId: "job-stripe-123",
      tailoredAt: "2026-11-20T10:00:00.000Z",
      data: sampleResumeData
    };

    assert.strictEqual(getResumeCategory(legacyTailoredResume), "ai");
  });

  test("Defaults legacy master resume without category field to Category 1 (Manual)", () => {
    const legacyMasterResume: SavedResume = {
      id: "res-4",
      title: "General Master Resume",
      templateId: "auckland",
      color: "#00416A",
      fontFamily: "dmsans",
      updatedAt: "Yesterday",
      isMaster: true,
      data: sampleResumeData
    };

    assert.strictEqual(getResumeCategory(legacyMasterResume), "manual");
  });

  // -------------------------------------------------------------------------
  // TEST GROUP 2: CATEGORY FILTERING & COUNTS
  // -------------------------------------------------------------------------
  console.log("\n--- [TEST GROUP 2: CATEGORY FILTERING & COUNTS] ---");

  test("Accurately counts and filters resumes by Category 1 and Category 2", () => {
    const resumesList: SavedResume[] = [
      { id: "m-1", title: "Master 1", templateId: "a", color: "#000", fontFamily: "dmsans", updatedAt: "now", isMaster: true, category: "manual", data: sampleResumeData },
      { id: "m-2", title: "Master 2", templateId: "b", color: "#000", fontFamily: "dmsans", updatedAt: "now", isMaster: false, category: "manual", data: sampleResumeData },
      { id: "a-1", title: "Job A Tailored", templateId: "c", color: "#000", fontFamily: "dmsans", updatedAt: "now", isMaster: false, category: "ai", tailoredAt: "2026-11-20", data: sampleResumeData },
      { id: "a-2", title: "Job B Tailored", templateId: "d", color: "#000", fontFamily: "dmsans", updatedAt: "now", isMaster: false, category: "ai", tailoredAt: "2026-11-20", data: sampleResumeData },
      { id: "a-3", title: "Job C Tailored", templateId: "e", color: "#000", fontFamily: "dmsans", updatedAt: "now", isMaster: false, category: "ai", tailoredAt: "2026-11-20", data: sampleResumeData },
    ];

    const manualResumes = resumesList.filter(r => getResumeCategory(r) === "manual");
    const aiResumes = resumesList.filter(r => getResumeCategory(r) === "ai");

    assert.strictEqual(manualResumes.length, 2, "Must count exactly 2 manual resumes");
    assert.strictEqual(aiResumes.length, 3, "Must count exactly 3 AI-generated resumes");
  });

  // -------------------------------------------------------------------------
  // TEST GROUP 3: 4-PHASE ATS OPTIMIZATION PLAN GENERATION
  // -------------------------------------------------------------------------
  console.log("\n--- [TEST GROUP 3: 4-PHASE ATS OPTIMIZATION PLAN GENERATION] ---");

  const targetJobDescription = `
    We are looking for a Senior Full Stack Engineer at Stripe.
    Must have hands-on experience in React, TypeScript, and Node.js.
    Preferred: Docker, Kubernetes, AWS, and Distributed Systems.
    Responsibilities:
    - Build scalable APIs handling millions of financial events.
    - Improve frontend page performance and Core Web Vitals.
  `;

  test("Generates 4-phase optimization plan with requirements and verified suggestions", () => {
    const plan = generateDeterministicTailoring(
      sampleResumeData,
      targetJobDescription,
      "Senior Full Stack Engineer",
      "Stripe"
    );

    // Phase 1: Diagnostic & Insights
    assert.ok(plan.insights, "Must include Phase 1 Insights Diagnostic");
    assert.ok(plan.insights.jobAlignment.matchedMustHave.length > 0, "Must detect verified matches");
    assert.ok(plan.insights.jobAlignment.matchedMustHave.includes("React"), "React must be verified match");
    assert.ok(plan.insights.atsReadability.formatScore > 0, "Must evaluate ATS structural readability");

    // Phase 2: Requirements Strategy
    assert.ok(plan.requirements.length > 0, "Must extract and classify job requirements");
    const reactReq = plan.requirements.find(r => r.name.toLowerCase() === "react");
    assert.ok(reactReq, "React must exist in requirements");
    assert.strictEqual(reactReq.matchStatus, "verified_match", "React must be verified from candidate text");

    // Phase 3: Itemized Optimization Steps
    assert.ok(plan.suggestions.length > 0, "Must generate actionable optimization suggestions");
    const summaryStep = plan.suggestions.find(s => s.section === "summary");
    assert.ok(summaryStep, "Must provide Summary optimization step");
    assert.ok(summaryStep.suggestedText.includes("React"), "Suggested summary must integrate verified skills");
    assert.ok(
      summaryStep.verificationStatus === "verified" || summaryStep.verificationStatus === "needs_clarification",
      "Step must have valid verified or clarification status"
    );
  });

  test("Optimization plan preserves master resume and produces separate linked tailored resume", () => {
    const masterResume: SavedResume = {
      id: "res-master-001",
      title: "Siddharth's Master Resume",
      templateId: "auckland",
      color: "#00416A",
      fontFamily: "dmsans",
      updatedAt: "Just now",
      isMaster: true,
      category: "manual",
      data: JSON.parse(JSON.stringify(sampleResumeData))
    };

    const plan = generateDeterministicTailoring(
      masterResume.data,
      targetJobDescription,
      "Senior Full Stack Engineer",
      "Stripe"
    );

    // Simulate applying the plan steps
    const tailoredResumeData: ResumeData = JSON.parse(JSON.stringify(masterResume.data));
    const summaryStep = plan.suggestions.find(s => s.section === "summary");
    if (summaryStep) {
      tailoredResumeData.summary = summaryStep.suggestedText;
    }

    const newTailoredResume: SavedResume = {
      id: `res-tailored-${Date.now()}`,
      title: "Stripe - Senior Full Stack Engineer (Tailored)",
      templateId: masterResume.templateId,
      color: masterResume.color,
      fontFamily: masterResume.fontFamily,
      updatedAt: "Just now",
      isMaster: false,
      masterResumeId: masterResume.id,
      category: "ai",
      targetCompany: "Stripe",
      targetJobTitle: "Senior Full Stack Engineer",
      tailoredAt: new Date().toISOString(),
      data: tailoredResumeData
    };

    // Verify master resume data was NOT mutated
    assert.strictEqual(
      masterResume.data.summary,
      sampleResumeData.summary,
      "Master resume summary must remain unmodified"
    );
    assert.strictEqual(masterResume.category, "manual", "Master resume remains Category 1 (Manual)");
    assert.strictEqual(masterResume.isMaster, true, "Master resume maintains isMaster: true");

    // Verify new tailored resume
    assert.strictEqual(newTailoredResume.category, "ai", "Tailored resume must be Category 2 (AI)");
    assert.strictEqual(newTailoredResume.masterResumeId, masterResume.id, "Tailored resume links to master resume ID");
    assert.notStrictEqual(newTailoredResume.data.summary, masterResume.data.summary, "Tailored resume holds optimized summary");
  });

  // -------------------------------------------------------------------------
  // TEST GROUP 4: UI COMPONENT CODE INTEGRITY
  // -------------------------------------------------------------------------
  console.log("\n--- [TEST GROUP 4: UI COMPONENT CODE INTEGRITY] ---");

  test("GoResumeDashboard contains Category 1 & Category 2 cards and filter pills", () => {
    const dashCode = fs.readFileSync(path.resolve("src/components/goresume/GoResumeDashboard.tsx"), "utf8");
    assert.match(dashCode, /Category 1 • Manual Resume/i, "Must contain Category 1 card header");
    assert.match(dashCode, /Category 2 • AI Resume Builder/i, "Must contain Category 2 card header");
    assert.match(dashCode, /selectedCategory === 'manual'/, "Must support manual category filter");
    assert.match(dashCode, /selectedCategory === 'ai'/, "Must support AI category filter");
    assert.match(dashCode, /getResumeCategory/, "Must export and use getResumeCategory helper");
  });

  test("GoResumeStudio keeps manual resume building pure (Content, Design & Fonts, ATS Review)", () => {
    const studioCode = fs.readFileSync(path.resolve("src/components/goresume/GoResumeStudio.tsx"), "utf8");
    assert.ok(!studioCode.includes('Optimization Plan'), "Must not include Optimization Plan in manual resume building");
    assert.match(studioCode, /<span>Content<\/span>/, "Must label editor tab as Content");
    assert.match(studioCode, /Design & Fonts/, "Must contain Design & Fonts tab");
    assert.match(studioCode, /ATS Review/, "Must contain ATS Review tab");
  });

  test("SmartTailorEngine presents 4-phase step-by-step optimization plan structure", () => {
    const tailorCode = fs.readFileSync(path.resolve("src/components/SmartTailorEngine.tsx"), "utf8");
    assert.match(tailorCode, /Phase 1: Gap Analysis & Diagnostic/i, "Must render Phase 1 Diagnostic");
    assert.match(tailorCode, /Phase 2: Strategic Keyword & Placement Plan/i, "Must render Phase 2 Keyword Strategy");
    assert.match(tailorCode, /Phase 3: Itemized Optimization Steps/i, "Must render Phase 3 Action Steps");
    assert.match(tailorCode, /Phase 4: Plan Execution & Commitment/i, "Must render Phase 4 Commitment");
    assert.match(tailorCode, /Step \{idx \+ 1\}/, "Must number individual optimization steps");
    assert.match(tailorCode, /Accept Step/i, "Must offer Accept Step action");
  });

  console.log("\n========================================================================");
  console.log(` RESULTS: ${passedTests} / ${totalTests} TESTS PASSED (100%)`);
  console.log(" RESUME STUDIO TWO-CATEGORY & ATS OPTIMIZATION PLAN VERIFIED! 🚀");
  console.log("========================================================================\n");
}

runCategoriesAndPlanTestSuite().catch((err) => {
  console.error("Test suite failed:", err);
  process.exit(1);
});
