/**
 * tests/resumePersistence.test.ts
 * Verifies create, read, version snapshot, and cascade delete on Supabase 'resumes' and 'resume_versions'.
 */

import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";

async function runTest() {
  console.log("========================================================================");
  console.log(" RUNNING RESUME & VERSION PERSISTENCE INTEGRATION TEST ");
  console.log("========================================================================\n");

  const envPath = path.resolve(process.cwd(), ".env");
  const dotenv = fs.readFileSync(envPath, "utf8");
  const url = dotenv.match(/SUPABASE_URL=["']([^"']+)["']/)?.[1];
  const serviceKey = dotenv.match(/SUPABASE_SERVICE_ROLE_KEY=["']([^"']+)["']/)?.[1];

  if (!url || !serviceKey) {
    throw new Error("Missing Supabase credentials in .env");
  }

  const supabase = createClient(url, serviceKey);

  // 1. Create a test resume with structured content
  const testResumePayload = {
    user_email: "avasarama04@gmail.com",
    title: "Senior Full Stack Architect (Test)",
    template_id: "modern",
    content: {
      personal: {
        name: "Test Candidate",
        email: "avasarama04@gmail.com",
        phone: "+1 555-0199",
        location: "San Francisco, CA"
      },
      summary: "Experienced software engineer with expertise in TypeScript, React, and Supabase.",
      skills: {
        languages: "TypeScript, Python, SQL",
        frameworks: "React, Next.js, Express",
        tools: "Docker, Git, Supabase",
        competencies: "System Design, Microservices"
      },
      experience: [
        {
          company: "CloudTech Labs",
          role: "Senior Engineer",
          dates: "2023 - Present",
          description: "Led database migration and architecture optimization."
        }
      ],
      education: [],
      projects: [],
      certifications: ["AWS Certified Solutions Architect"]
    },
    version: 1,
    is_primary: true
  };

  console.log("1. Creating resume in 'resumes' table...");
  const { data: resumeData, error: resumeError } = await supabase
    .from("resumes")
    .insert([testResumePayload])
    .select()
    .single();

  if (resumeError || !resumeData) {
    console.error("FAILED to insert resume:", resumeError?.message);
    process.exit(1);
  }
  const resumeId = resumeData.id;
  console.log("   SUCCESS: Resume created with UUID:", resumeId);
  console.log("   - Title:", resumeData.title);
  console.log("   - Candidate:", resumeData.content.personal.name);

  // 2. Create version snapshot in 'resume_versions'
  console.log("2. Creating snapshot in 'resume_versions' table...");
  const versionPayload = {
    resume_id: resumeId,
    version_number: 1,
    change_summary: "Initial verified draft snapshot",
    snapshot_content: resumeData.content
  };

  const { data: versionData, error: versionError } = await supabase
    .from("resume_versions")
    .insert([versionPayload])
    .select()
    .single();

  if (versionError || !versionData) {
    console.error("FAILED to insert resume version:", versionError?.message);
    process.exit(1);
  }
  console.log("   SUCCESS: Resume version snapshot created with UUID:", versionData.id);

  // 3. Verify relationships and querying
  console.log("3. Querying resume with related version snapshots...");
  const { data: queryData, error: queryError } = await supabase
    .from("resumes")
    .select("*, resume_versions(*)")
    .eq("id", resumeId)
    .single();

  if (queryError || !queryData) {
    console.error("FAILED to query resume with versions:", queryError?.message);
    process.exit(1);
  }
  console.log("   SUCCESS: Verified joined query returned 1 resume with", queryData.resume_versions.length, "version snapshot(s).");

  // 4. Test Cascade Delete
  console.log("4. Testing CASCADE delete (deleting resume must remove version snapshots)...");
  const { error: deleteResumeError } = await supabase
    .from("resumes")
    .delete()
    .eq("id", resumeId);

  if (deleteResumeError) {
    console.error("FAILED to delete resume:", deleteResumeError.message);
    process.exit(1);
  }

  const { data: orphanVersions } = await supabase
    .from("resume_versions")
    .select("*")
    .eq("resume_id", resumeId);

  if (orphanVersions && orphanVersions.length === 0) {
    console.log("   SUCCESS: Cascade delete verified. Zero orphaned version snapshots remain.");
  } else {
    console.error("   FAILED: Orphaned versions detected after resume deletion.");
    process.exit(1);
  }

  console.log("\n========================================================================");
  console.log(" ALL RESUME PERSISTENCE TESTS PASSED! ");
  console.log("========================================================================\n");
}

runTest().catch(err => {
  console.error("Test run error:", err);
  process.exit(1);
});
