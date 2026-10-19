/**
 * tests/applicationsSync.test.ts
 * Verifies that auto-apply sync writes cleanly to the authoritative 'applications' table.
 */

import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";

async function runTest() {
  console.log("========================================================================");
  console.log(" RUNNING APPLICATIONS SYNC SCHEMA VERIFICATION TEST ");
  console.log("========================================================================\n");

  const envPath = path.resolve(process.cwd(), ".env");
  const dotenv = fs.readFileSync(envPath, "utf8");
  const url = dotenv.match(/SUPABASE_URL=["']([^"']+)["']/)?.[1];
  const serviceKey = dotenv.match(/SUPABASE_SERVICE_ROLE_KEY=["']([^"']+)["']/)?.[1];

  if (!url || !serviceKey) {
    throw new Error("Missing Supabase credentials in .env");
  }

  const supabase = createClient(url, serviceKey);

  // Test payload matching the updated server.ts sync logic
  const testId = `test-sync-${Date.now()}`;
  const testPayload = {
    id: testId,
    job_id: testId,
    job_title: "Staff Software Engineer (Test)",
    company: "JobMerge QA Labs",
    applied_date: new Date().toISOString().split("T")[0],
    status: "Applied",
    notes: "Auto-applied on LinkedIn via JobMerge Chrome Extension [Automated Test]"
  };

  console.log("1. Inserting test record into 'applications' table...");
  const { data: insertData, error: insertError } = await supabase
    .from("applications")
    .insert([testPayload])
    .select();

  if (insertError) {
    console.error("FAILED to insert into 'applications':", insertError.message);
    process.exit(1);
  }
  console.log("   SUCCESS: Test application record inserted with ID:", testId);

  console.log("2. Verifying record persistence in 'applications'...");
  const { data: queryData, error: queryError } = await supabase
    .from("applications")
    .select("*")
    .eq("id", testId)
    .single();

  if (queryError || !queryData) {
    console.error("FAILED to query inserted application record:", queryError?.message);
    process.exit(1);
  }
  console.log("   SUCCESS: Verified persisted fields:");
  console.log("   - id:", queryData.id);
  console.log("   - company:", queryData.company);
  console.log("   - applied_date:", queryData.applied_date);
  console.log("   - status:", queryData.status);

  console.log("3. Cleaning up temporary test record...");
  const { error: deleteError } = await supabase
    .from("applications")
    .delete()
    .eq("id", testId);

  if (deleteError) {
    console.warn("   Notice: Could not delete test record:", deleteError.message);
  } else {
    console.log("   SUCCESS: Temporary test record cleaned up.");
  }

  console.log("\n========================================================================");
  console.log(" ALL APPLICATIONS SYNC TESTS PASSED! ");
  console.log("========================================================================\n");
}

runTest().catch(err => {
  console.error("Test execution failed:", err);
  process.exit(1);
});
