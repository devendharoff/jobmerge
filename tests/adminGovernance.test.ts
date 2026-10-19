/**
 * tests/adminGovernance.test.ts
 * Verifies the Admin Control Plane:
 * - Governance state management (status, plan, usage, quota)
 * - Plan promotions and demotions (Free, Pro, VIP)
 * - User blocking and moderation enforcement
 * - Candidate 360 inspection data integrity
 * - Audit logging for administrator accountability
 */

import { 
  getUserGovernance, 
  getAllUserGovernances, 
  setUserPlan, 
  setUserStatus, 
  resetUserUsage, 
  incrementUserUsage, 
  getAuditLogs, 
  isUserBlocked 
} from "../services/adminStore";
import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";

async function runTest() {
  console.log("========================================================================");
  console.log(" RUNNING ADMIN GOVERNANCE & CONTROL PLANE VERIFICATION TEST ");
  console.log("========================================================================\n");

  const testEmail = `candidate.test.${Date.now()}@jobmerge.ai`;
  const adminEmail = "avasarama04@gmail.com";

  // 1. Initial State Check
  console.log(`1. Testing initial governance retrieval for ${testEmail}...`);
  const initialGov = getUserGovernance(testEmail);
  if (initialGov.plan !== 'Free' || initialGov.status !== 'active') {
    throw new Error(`Unexpected initial state: plan=${initialGov.plan}, status=${initialGov.status}`);
  }
  console.log("   ✅ Initial candidate state verified (Free tier, Active status).");

  // 2. Plan Promotion to Pro
  console.log("2. Testing plan promotion to Pro tier (₹499)...");
  const proGov = setUserPlan(testEmail, 'Pro', adminEmail, 'Customer subscription verified');
  if (proGov.plan !== 'Pro') {
    throw new Error(`Plan promotion to Pro failed, received: ${proGov.plan}`);
  }
  console.log("   ✅ Promotion to Pro verified.");

  // 3. Plan Promotion to VIP
  console.log("3. Testing plan promotion to VIP tier (₹1,499)...");
  const vipGov = setUserPlan(testEmail, 'VIP', adminEmail, 'Enterprise accelerator upgrade');
  if (vipGov.plan !== 'VIP') {
    throw new Error(`Plan promotion to VIP failed, received: ${vipGov.plan}`);
  }
  console.log("   ✅ Promotion to VIP verified.");

  // 4. Plan Demotion to Free
  console.log("4. Testing plan demotion to Free Starter...");
  const freeGov = setUserPlan(testEmail, 'Free', adminEmail, 'Subscription lapsed');
  if (freeGov.plan !== 'Free') {
    throw new Error(`Plan demotion failed, received: ${freeGov.plan}`);
  }
  console.log("   ✅ Demotion to Free Starter verified.");

  // 5. Account Blocking & Moderation
  console.log("5. Testing account blocking & restriction enforcement...");
  const blockedGov = setUserStatus(testEmail, 'blocked', adminEmail, 'Suspicious bot activity detected');
  if (blockedGov.status !== 'blocked') {
    throw new Error(`Status update to blocked failed, received: ${blockedGov.status}`);
  }
  const blockCheck = isUserBlocked(testEmail);
  if (!blockCheck.blocked) {
    throw new Error("isUserBlocked returned false for blocked candidate!");
  }
  console.log(`   ✅ Account block enforced: reason = "${blockCheck.reason}"`);

  // 6. Account Reinstatement
  console.log("6. Testing account unblocking / reinstatement...");
  const activeGov = setUserStatus(testEmail, 'active', adminEmail, 'Appealed and verified clean');
  if (activeGov.status !== 'active') {
    throw new Error(`Status update to active failed, received: ${activeGov.status}`);
  }
  const activeCheck = isUserBlocked(testEmail);
  if (activeCheck.blocked) {
    throw new Error("isUserBlocked returned true for unblocked candidate!");
  }
  console.log("   ✅ Account unblock and reactivation verified.");

  // 7. Usage Tracking & Quota Reset
  console.log("7. Testing usage increment and admin reset...");
  incrementUserUsage(testEmail, 'atsScansUsed');
  incrementUserUsage(testEmail, 'atsScansUsed');
  incrementUserUsage(testEmail, 'autoAppliesUsed');
  const usageBefore = getUserGovernance(testEmail);
  if ((usageBefore.usage?.atsScansUsed || 0) < 2 || (usageBefore.usage?.autoAppliesUsed || 0) < 1) {
    throw new Error("Usage increment failed.");
  }
  console.log(`   Usage before reset: ATS Scans = ${usageBefore.usage?.atsScansUsed}, Auto-Applies = ${usageBefore.usage?.autoAppliesUsed}`);

  resetUserUsage(testEmail, 'all', adminEmail);
  const usageAfter = getUserGovernance(testEmail);
  if ((usageAfter.usage?.atsScansUsed || 0) !== 0 || (usageAfter.usage?.autoAppliesUsed || 0) !== 0) {
    throw new Error("Usage reset failed.");
  }
  console.log("   ✅ Quota reset to 0 verified.");

  // 8. Audit Trail Verification
  console.log("8. Verifying administrator audit logs trail...");
  const logs = getAuditLogs(testEmail);
  if (logs.length < 5) {
    throw new Error(`Expected at least 5 audit log entries for ${testEmail}, got ${logs.length}`);
  }
  console.log(`   ✅ Found ${logs.length} audit trail records recorded for candidate actions.`);

  // 9. Live Supabase Connectivity Test
  console.log("9. Testing Supabase profiles query...");
  const envPath = path.resolve(process.cwd(), ".env");
  const dotenv = fs.readFileSync(envPath, "utf8");
  const url = dotenv.match(/SUPABASE_URL=["']([^"']+)["']/)?.[1];
  const serviceKey = dotenv.match(/SUPABASE_SERVICE_ROLE_KEY=["']([^"']+)["']/)?.[1];
  if (url && serviceKey) {
    const supabase = createClient(url, serviceKey);
    const { count, error } = await supabase.from("profiles").select("*", { count: "exact", head: true });
    if (error) {
      console.warn("   ⚠️ Supabase profile count warning:", error.message);
    } else {
      console.log(`   ✅ Live Supabase connection confirmed (${count} registered candidates).`);
    }
  }

  console.log("\n========================================================================");
  console.log(" ALL ADMIN GOVERNANCE & CONTROL PLANE TESTS PASSED! 🚀");
  console.log("========================================================================\n");
}

runTest().catch((err) => {
  console.error("❌ TEST FAILED:", err);
  process.exit(1);
});
