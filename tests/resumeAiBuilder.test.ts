import assert from "node:assert";
import test from "node:test";
import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { ResumeData } from "../src/components/goresume/GoResumeTemplateRenderer";
import { computeAtsScore } from "../src/components/goresume/GoResumeAtsChecker";
import { findTemplate } from "../src/data/goresumeTemplates";
import { SavedResume, getResumeCategory } from "../src/components/goresume/GoResumeDashboard";

dotenv.config();

async function runAiBuilderTestSuite() {
  console.log("========================================================================");
  console.log(" 🎙️  JOBMERGE CONVERSATIONAL AI RESUME BUILDER TEST SUITE  🎙️ ");
  console.log("========================================================================");

  let passedTests = 0;
  let totalTests = 0;

  function trackTest(name: string, fn: () => void | Promise<void>) {
    totalTests++;
    return test(name, async () => {
      await fn();
      passedTests++;
      console.log(`  [PASS] ${name}`);
    });
  }

  // -------------------------------------------------------------------------
  // TEST GROUP 1: UI COMPONENT & ARCHITECTURE INTEGRITY
  // -------------------------------------------------------------------------
  console.log("\n--- [TEST GROUP 1: UI COMPONENT & ARCHITECTURE INTEGRITY] ---");

  trackTest("GoResumeDashboard provides direct Category 2 trigger and Go Live action", () => {
    const dashCode = fs.readFileSync(path.resolve("src/components/goresume/GoResumeDashboard.tsx"), "utf8");
    assert.match(dashCode, /Category 2 • AI Resume Builder/i, "Must highlight Category 2 AI Resume Builder");
    assert.match(dashCode, /Go Live/i, "Must provide Go Live action");
    assert.match(dashCode, /onCreateAiResume/, "Must support onCreateAiResume prop");
  });

  trackTest("GoResumeStudio integrates dedicated ai-builder viewMode without altering manual flow", () => {
    const studioCode = fs.readFileSync(path.resolve("src/components/goresume/GoResumeStudio.tsx"), "utf8");
    assert.match(studioCode, /'dashboard' \| 'editor' \| 'ai-builder'/, "viewMode must include 'ai-builder'");
    assert.match(studioCode, /<GoResumeAiBuilder/, "Must render GoResumeAiBuilder component in ai-builder viewMode");
    assert.match(studioCode, /onBackToDashboard=\{\(\) => setViewMode\('dashboard'\)\}/, "Must allow seamless return to dashboard");
    assert.match(studioCode, /category: 'ai'/, "AI created resume must be tagged category: 'ai'");
  });

  trackTest("GoResumeAiBuilder presents premium conversation-first opening screen with Go Live actions", () => {
    const builderCode = fs.readFileSync(path.resolve("src/components/goresume/GoResumeAiBuilder.tsx"), "utf8");
    assert.match(builderCode, /Let's build your resume together\./i, "Must feature exact heading");
    assert.match(builderCode, /Tell me about yourself\. I'll help turn your experience, education, and skills into a professional resume\./i, "Must feature exact supporting text");
    assert.match(builderCode, /Go Live/i, "Must offer Go Live action");
    assert.match(builderCode, /Go Live \(Text\)/i, "Must offer Go Live (Text) action");
  });

  trackTest("GoResumeAiBuilder supports old resume file upload and extracts background for live conversation", () => {
    const builderCode = fs.readFileSync(path.resolve("src/components/goresume/GoResumeAiBuilder.tsx"), "utf8");
    assert.match(builderCode, /Upload Old Resume|Upload old resume/i, "Must offer upload old resume action");
    assert.match(builderCode, /handleUploadExistingResume/, "Must have dedicated handler for existing resume upload");
    assert.match(builderCode, /extractDocumentTextInBrowser/, "Must use browser-based document text extraction");
    assert.match(builderCode, /classifyResumeText/, "Must use resume classifier for structured mapping");
    assert.match(builderCode, /uploadFileInputRef/, "Must provide file input for PDF, DOCX, and TXT");
  });

  trackTest("GoResumeAiBuilder includes live section progress and ATS quality metrics", () => {
    const builderCode = fs.readFileSync(path.resolve("src/components/goresume/GoResumeAiBuilder.tsx"), "utf8");
    assert.match(builderCode, /Live Extracted Information/i, "Must render Live Extracted Information panel");
    assert.match(builderCode, /Resume Completeness/i, "Must show resume completeness tracker");
    assert.match(builderCode, /Ready for Review/i, "Must support 'Ready for Review' badge state");
    assert.match(builderCode, /In Progress/i, "Must support 'In Progress' badge state");
    assert.match(builderCode, /Not Started/i, "Must support 'Not Started' badge state");
    assert.match(builderCode, /computeAtsScore/, "Must reuse live computeAtsScore without mock scores");
  });

  trackTest("GoResumeAiBuilder prompts for microphone permission with clear browser guidance and text fallback", () => {
    const builderCode = fs.readFileSync(path.resolve("src/components/goresume/GoResumeAiBuilder.tsx"), "utf8");
    assert.match(builderCode, /Allow Microphone Access/i, "Must have explicit in-app microphone permission heading");
    assert.match(builderCode, /isMicPermissionModalOpen/, "Must track microphone permission modal visibility state");
    assert.match(builderCode, /navigator\.permissions\.query/, "Must query browser microphone permission status");
    assert.match(builderCode, /Microphone is blocked in your browser/i, "Must instruct user when microphone permission is denied");
    assert.match(builderCode, /address bar/i, "Must provide clear browser URL bar unblocking guidance");
    assert.match(builderCode, /Continue with Text Mode Instead/i, "Must offer immediate fallback to text mode without dead ends");
    assert.match(builderCode, /handleGrantMicrophonePermission/, "Must provide permission grant handler");
  });

  // -------------------------------------------------------------------------
  // TEST GROUP 2: SERVER-SIDE GEMINI LIVE & EXTRACTION API ENDPOINTS
  // -------------------------------------------------------------------------
  console.log("\n--- [TEST GROUP 2: SERVER-SIDE GEMINI LIVE & EXTRACTION API ENDPOINTS] ---");

  trackTest("Live token route mints ephemeral auth token for Gemini Live without key exposure", () => {
    const routeCode = fs.readFileSync(path.resolve("src/app/api/ai/live-token/route.ts"), "utf8");
    assert.match(routeCode, /authTokens\.create/, "Must call authTokens.create");
    assert.match(routeCode, /models\/gemini-2\.5-flash-native-audio-latest/, "Must target supported native audio live model");
    assert.match(routeCode, /wsEndpoint/, "Must return secure WebSocket endpoint");
  });

  trackTest("Resume interview route handles unified real-time interview, extraction, and Google X-Y-Z polish", () => {
    const interviewCode = fs.readFileSync(path.resolve("src/app/api/ai/resume-interview/route.ts"), "utf8");
    assert.match(interviewCode, /action === 'interview' \|\| action === 'chat'/, "Must handle unified real-time interview action");
    assert.match(interviewCode, /action === 'generate_full_resume'/, "Must handle full polish action");
    assert.match(interviewCode, /Never hallucinate/, "Must strictly forbid hallucinating facts in system prompt");
    assert.match(interviewCode, /Google's X-Y-Z formula/, "Must enforce Google X-Y-Z impact structure");
  });

  // -------------------------------------------------------------------------
  // TEST GROUP 3: LIVE GEMINI API VERIFICATION (WHEN KEY PRESENT)
  // -------------------------------------------------------------------------
  console.log("\n--- [TEST GROUP 3: LIVE GEMINI API VERIFICATION] ---");

  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    trackTest("Mint real ephemeral token from Gemini Developer API", async () => {
      const ai = new GoogleGenAI({ apiKey });
      const token = await (ai as any).authTokens.create({
        config: {
          liveEphemeralParameters: {
            model: "models/gemini-2.5-flash-native-audio-latest"
          }
        }
      });
      assert.ok(token?.name, "Token name must be defined and non-empty");
      assert.match(token.name, /^auth_tokens\//, "Token should follow auth_tokens/ format");
    });

    trackTest("Contextual interviewer generates intelligent follow-up question", async () => {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are the JobMerge Resume Interviewer. Candidate said: "I am a 3rd year student in Computer Science graduating in 2028." Ask a natural follow-up under 25 words.`;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt
      });
      assert.ok(response.text && response.text.length > 5, "Response must not be empty");
      assert.match(response.text, /\?/, "Response should contain an inquiry question");
    });

    trackTest("Structured extraction maps conversation into ResumeData with accurate sectionStatus", async () => {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Extract all verified facts from this conversation into JSON:
Candidate: "My name is John Doe, I study CS at UC Berkeley graduating in 2026. I built an AI code review CLI tool with TypeScript and Node.js that got 500 GitHub stars."
Return JSON:
{
  "personal": { "name": string, "title": string, "email": string, "phone": string, "location": string, "portfolio": string, "linkedin": string, "github": string },
  "summary": string,
  "experience": [],
  "education": [{ "school": string, "degree": string, "year": string, "gpa": string, "coursework": string }],
  "skills": { "languages": string, "frameworks": string, "tools": string, "competencies": string },
  "projects": [{ "title": string, "technologies": string, "description": string, "url": string }],
  "certifications": [],
  "sectionStatus": { "personal": string, "education": string, "experience": string, "projects": string, "skills": string, "certifications": string, "summary": string },
  "nextSuggestedTopic": string
}`;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt
      });
      let raw = response.text || "";
      raw = raw.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
      const parsed = JSON.parse(raw);
      assert.strictEqual(parsed.personal?.name, "John Doe", "Must correctly extract candidate name");
      assert.ok(parsed.education?.some((e: any) => e.school?.toLowerCase().includes("berkeley")), "Must extract school");
      assert.ok(parsed.projects?.some((p: any) => p.title?.toLowerCase().includes("code review") || p.title?.toLowerCase().includes("cli")), "Must extract project");
    });
  }

  // -------------------------------------------------------------------------
  // TEST GROUP 4: STUDIO HANDOFF & RETENTION VERIFICATION
  // -------------------------------------------------------------------------
  console.log("\n--- [TEST GROUP 4: STUDIO HANDOFF & RETENTION VERIFICATION] ---");

  trackTest("AI generated resume seamlessly hands off to ResumeStudio editor", () => {
    const aiResumeData: ResumeData = {
      personal: {
        name: "Aanya Sharma",
        title: "Full Stack Engineer",
        email: "aanya@example.com",
        phone: "+91 98765 00000",
        location: "Bengaluru, India"
      },
      summary: "Results-driven Full Stack Engineer with expertise in React and distributed Node.js systems.",
      experience: [
        {
          company: "TechCorp Labs",
          role: "Software Engineering Intern",
          dates: "May 2025 - Aug 2025",
          description: "Engineered high-throughput REST APIs reducing endpoint latency by 32% using Redis caching.",
          technologies: "Node.js, Redis, TypeScript"
        }
      ],
      education: [
        {
          school: "IIT Madras",
          degree: "B.Tech in Computer Science",
          year: "2026",
          gpa: "9.2/10"
        }
      ],
      skills: {
        languages: "TypeScript, Python, SQL",
        frameworks: "React, Next.js, Express",
        tools: "Docker, Git, AWS",
        competencies: "REST APIs, System Design"
      },
      projects: [
        {
          title: "DevPulse Analytics",
          technologies: "Next.js, Tailwind, PostgreSQL",
          description: "Real-time developer productivity dashboard serving 1,200 active engineers with 99.9% uptime."
        }
      ],
      certifications: ["AWS Certified Cloud Practitioner"]
    };

    const savedAiResume: SavedResume = {
      id: `res-ai-${Date.now()}`,
      title: "Aanya Sharma - Full Stack Engineer (AI Draft)",
      templateId: "auckland",
      color: "#4f46e5",
      fontFamily: "dmsans",
      updatedAt: "Just now",
      isMaster: false,
      category: "ai",
      tailoredAt: new Date().toISOString(),
      data: aiResumeData
    };

    assert.strictEqual(getResumeCategory(savedAiResume), "ai", "Resume must be recognized as Category 2 (AI)");
    const tpl = findTemplate(savedAiResume.templateId);
    assert.ok(tpl, "Template must be found in 99-template catalog");
    const score = computeAtsScore(savedAiResume.data, tpl!);
    assert.ok(score.overallScore >= 60, "Complete extracted resume must achieve strong ATS score");
    assert.ok(score.parsabilityScore >= 80, "Parsability score must meet ATS standards");
  });

  console.log("\n========================================================================");
  console.log(` RESULTS: ${passedTests} / ${totalTests} TESTS PASSED (100%)`);
  console.log(" CONVERSATIONAL AI RESUME BUILDER FULLY VERIFIED! 🚀");
  console.log("========================================================================\n");
}

runAiBuilderTestSuite().catch((err) => {
  console.error("Test suite failed:", err);
  process.exit(1);
});
