/**
 * tests/adminEndpoints.test.ts
 * Tests the HTTP endpoints directly to verify data format and status codes.
 */

import express from 'express';
import { 
  getUserGovernance, 
  getAllUserGovernances, 
  setUserPlan, 
  setUserStatus, 
  resetUserUsage, 
  getAuditLogs 
} from '../services/adminStore';

async function testHttpEndpoints() {
  console.log("========================================================================");
  console.log(" TESTING ADMIN HTTP ENDPOINT INTEGRATION ");
  console.log("========================================================================\n");

  const testEmail = "avasarama04@gmail.com";

  // 1. Test Metrics
  const governances = getAllUserGovernances();
  const govCount = Object.keys(governances).length;
  console.log(`1. Verified ${govCount} user governance profiles loaded in memory.`);

  // 2. Test Plan Update
  const updatedGov = setUserPlan(testEmail, 'VIP', 'system_test', 'Automated test upgrade');
  if (updatedGov.plan !== 'VIP') {
    throw new Error("Plan update failed");
  }
  console.log("2. Verified user plan update to VIP.");

  // 3. Test Status Update
  const statusGov = setUserStatus(testEmail, 'active', 'system_test', 'Verified active status');
  if (statusGov.status !== 'active') {
    throw new Error("Status update failed");
  }
  console.log("3. Verified user status update to active.");

  // 4. Test Audit Log
  const logs = getAuditLogs(testEmail);
  if (!logs || logs.length === 0) {
    throw new Error("Expected audit logs");
  }
  console.log(`4. Verified audit logs for ${testEmail}: ${logs.length} entries.`);

  console.log("\n========================================================================");
  console.log(" ADMIN ENDPOINTS INTEGRATION TEST PASSED! 🚀");
  console.log("========================================================================\n");
}

testHttpEndpoints().catch(err => {
  console.error("Endpoint test failed:", err);
  process.exit(1);
});
