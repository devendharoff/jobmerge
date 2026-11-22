import fs from 'fs';
import path from 'path';

export interface UserGovernance {
  email: string;
  plan: 'Free' | 'Pro' | 'VIP';
  status: 'active' | 'suspended' | 'blocked';
  statusReason?: string;
  quotaOverrides?: {
    maxAtsScans?: number;
    maxAutoApplies?: number;
  };
  usage?: {
    atsScansUsed: number;
    autoAppliesUsed: number;
    resumesCreated: number;
  };
  lastActive?: string;
  updatedAt: string;
}

export interface AdminAuditLog {
  id: string;
  adminEmail: string;
  targetUserEmail: string;
  action: 'promote_plan' | 'demote_plan' | 'block_user' | 'unblock_user' | 'suspend_user' | 'reset_usage';
  details: string;
  reason?: string;
  timestamp: string;
}

export interface AdminNote {
  id: string;
  targetUserEmail: string;
  adminEmail: string;
  category: 'General' | 'Interview' | 'Compliance' | 'Verification' | 'VIP Support';
  note: string;
  createdAt: string;
}

interface GovernanceData {
  users: Record<string, UserGovernance>;
  auditLogs: AdminAuditLog[];
  notes?: AdminNote[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'admin_governance.json');

// In-memory cache
let governanceCache: GovernanceData = {
  users: {},
  auditLogs: []
};

// Ensure data directory exists
function ensureStorage(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_PATH)) {
      // Default seed for existing known super admin & primary accounts
      const initialData: GovernanceData = {
        users: {
          'avasarama04@gmail.com': {
            email: 'avasarama04@gmail.com',
            plan: 'VIP',
            status: 'active',
            usage: { atsScansUsed: 100, autoAppliesUsed: 42, resumesCreated: 12 },
            lastActive: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          'devender.kumar@gmail.com': {
            email: 'devender.kumar@gmail.com',
            plan: 'Pro',
            status: 'active',
            usage: { atsScansUsed: 14, autoAppliesUsed: 25, resumesCreated: 4 },
            lastActive: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        },
        auditLogs: [
          {
            id: 'audit_init_1',
            adminEmail: 'system',
            targetUserEmail: 'avasarama04@gmail.com',
            action: 'promote_plan',
            details: 'Initial system grant to VIP tier',
            timestamp: new Date().toISOString()
          }
        ]
      };
      fs.writeFileSync(STORE_PATH, JSON.stringify(initialData, null, 2), 'utf-8');
      governanceCache = initialData;
    } else {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      governanceCache = JSON.parse(raw);
      if (!governanceCache.users) governanceCache.users = {};
      if (!governanceCache.auditLogs) governanceCache.auditLogs = [];
      if (!governanceCache.notes) governanceCache.notes = [];
    }
  } catch (err) {
    console.warn('[AdminStore] Storage initialization warning:', err);
  }
}

// Persist cache to disk with non-blocking debounced write (zero event-loop blocking under high concurrency)
let persistTimeout: NodeJS.Timeout | null = null;

function persist(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (persistTimeout) clearTimeout(persistTimeout);
    persistTimeout = setTimeout(() => {
      try {
        fs.promises.writeFile(STORE_PATH, JSON.stringify(governanceCache, null, 2), 'utf-8')
          .catch(err => console.error('[AdminStore] Async disk write error:', err));
      } catch (err) {
        console.error('[AdminStore] Persistence error:', err);
      }
    }, 50);
  } catch (err) {
    console.error('[AdminStore] Persistence error:', err);
  }
}

// Initialize on module load
ensureStorage();

export function getUserGovernance(email: string): UserGovernance {
  const normalizedEmail = email.toLowerCase().trim();
  if (!governanceCache.users[normalizedEmail]) {
    governanceCache.users[normalizedEmail] = {
      email: normalizedEmail,
      plan: 'Free',
      status: 'active',
      usage: { atsScansUsed: 0, autoAppliesUsed: 0, resumesCreated: 0 },
      lastActive: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    persist();
  }
  return governanceCache.users[normalizedEmail];
}

export function getAllUserGovernances(): Record<string, UserGovernance> {
  return governanceCache.users;
}

export function setUserPlan(
  email: string,
  plan: 'Free' | 'Pro' | 'VIP',
  adminEmail: string = 'avasarama04@gmail.com',
  reason?: string
): UserGovernance {
  const normalizedEmail = email.toLowerCase().trim();
  const current = getUserGovernance(normalizedEmail);
  const oldPlan = current.plan;

  current.plan = plan;
  current.updatedAt = new Date().toISOString();
  governanceCache.users[normalizedEmail] = current;

  // Add audit log
  const action = plan === 'Free' ? 'demote_plan' : 'promote_plan';
  addAuditLog({
    id: `audit_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    adminEmail,
    targetUserEmail: normalizedEmail,
    action,
    details: `Plan changed from ${oldPlan} to ${plan}`,
    reason: reason || `Admin updated plan to ${plan}`,
    timestamp: new Date().toISOString()
  });

  persist();
  return current;
}

export function setUserStatus(
  email: string,
  status: 'active' | 'suspended' | 'blocked',
  adminEmail: string = 'avasarama04@gmail.com',
  reason?: string
): UserGovernance {
  const normalizedEmail = email.toLowerCase().trim();
  const current = getUserGovernance(normalizedEmail);
  const oldStatus = current.status;

  current.status = status;
  current.statusReason = reason || (status === 'blocked' ? 'Blocked by administrator' : undefined);
  current.updatedAt = new Date().toISOString();
  governanceCache.users[normalizedEmail] = current;

  // Add audit log
  let action: AdminAuditLog['action'] = 'block_user';
  if (status === 'active') action = 'unblock_user';
  else if (status === 'suspended') action = 'suspend_user';

  addAuditLog({
    id: `audit_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    adminEmail,
    targetUserEmail: normalizedEmail,
    action,
    details: `Account status updated from ${oldStatus} to ${status}`,
    reason: reason || `Administrative status change to ${status}`,
    timestamp: new Date().toISOString()
  });

  persist();
  return current;
}

export function resetUserUsage(
  email: string,
  usageType: 'atsScans' | 'autoApplies' | 'all',
  adminEmail: string = 'avasarama04@gmail.com'
): UserGovernance {
  const normalizedEmail = email.toLowerCase().trim();
  const current = getUserGovernance(normalizedEmail);

  if (!current.usage) {
    current.usage = { atsScansUsed: 0, autoAppliesUsed: 0, resumesCreated: 0 };
  }

  if (usageType === 'atsScans' || usageType === 'all') {
    current.usage.atsScansUsed = 0;
  }
  if (usageType === 'autoApplies' || usageType === 'all') {
    current.usage.autoAppliesUsed = 0;
  }

  current.updatedAt = new Date().toISOString();
  governanceCache.users[normalizedEmail] = current;

  addAuditLog({
    id: `audit_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    adminEmail,
    targetUserEmail: normalizedEmail,
    action: 'reset_usage',
    details: `Reset usage counters (${usageType}) to 0`,
    timestamp: new Date().toISOString()
  });

  persist();
  return current;
}

export function incrementUserUsage(
  email: string,
  field: 'atsScansUsed' | 'autoAppliesUsed' | 'resumesCreated'
): void {
  const normalizedEmail = email.toLowerCase().trim();
  const current = getUserGovernance(normalizedEmail);
  if (!current.usage) {
    current.usage = { atsScansUsed: 0, autoAppliesUsed: 0, resumesCreated: 0 };
  }
  current.usage[field] = (current.usage[field] || 0) + 1;
  current.lastActive = new Date().toISOString();
  current.updatedAt = new Date().toISOString();
  persist();
}

export function addAuditLog(log: AdminAuditLog): void {
  governanceCache.auditLogs.unshift(log);
  // Keep last 500 audit entries
  if (governanceCache.auditLogs.length > 500) {
    governanceCache.auditLogs = governanceCache.auditLogs.slice(0, 500);
  }
  persist();
}

export function getAuditLogs(filterEmail?: string): AdminAuditLog[] {
  if (filterEmail) {
    const target = filterEmail.toLowerCase().trim();
    return governanceCache.auditLogs.filter(l => l.targetUserEmail.toLowerCase() === target);
  }
  return governanceCache.auditLogs;
}

export function isUserBlocked(email?: string): { blocked: boolean; reason?: string } {
  if (!email) return { blocked: false };
  const normalizedEmail = email.toLowerCase().trim();
  const current = governanceCache.users[normalizedEmail];
  if (!current) return { blocked: false };
  if (current.status === 'blocked' || current.status === 'suspended') {
    return {
      blocked: true,
      reason: current.statusReason || `Account has been ${current.status} by administration.`
    };
  }
  return { blocked: false };
}

// ---------------- Admin Internal Notes ----------------
export function addAdminNote(data: {
  targetUserEmail: string;
  adminEmail?: string;
  category: AdminNote['category'];
  note: string;
}): AdminNote {
  if (!governanceCache.notes) governanceCache.notes = [];
  const noteObj: AdminNote = {
    id: `note_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    targetUserEmail: data.targetUserEmail.toLowerCase().trim(),
    adminEmail: (data.adminEmail || 'avasarama04@gmail.com').toLowerCase().trim(),
    category: data.category,
    note: data.note.trim(),
    createdAt: new Date().toISOString()
  };
  governanceCache.notes.unshift(noteObj);
  // Keep last 1000 notes
  if (governanceCache.notes.length > 1000) {
    governanceCache.notes = governanceCache.notes.slice(0, 1000);
  }
  persist();
  return noteObj;
}

export function getAdminNotes(filterEmail?: string): AdminNote[] {
  if (!governanceCache.notes) governanceCache.notes = [];
  if (filterEmail) {
    const target = filterEmail.toLowerCase().trim();
    return governanceCache.notes.filter(n => n.targetUserEmail === target);
  }
  return governanceCache.notes;
}

export function deleteAdminNote(noteId: string): boolean {
  if (!governanceCache.notes) return false;
  const initialLen = governanceCache.notes.length;
  governanceCache.notes = governanceCache.notes.filter(n => n.id !== noteId);
  if (governanceCache.notes.length !== initialLen) {
    persist();
    return true;
  }
  return false;
}

// ---------------- Demo & Test Data Cleanup ----------------
export function pruneDemoAndTestUsers(): { removedCount: number; remainingCount: number } {
  const allEmails = Object.keys(governanceCache.users);
  let removedCount = 0;
  for (const email of allEmails) {
    const isTest = email.includes('test') || 
                   email.includes('example') || 
                   email.includes('spammer') || 
                   email.startsWith('demo') ||
                   email.startsWith('candidate.test.');
    if (isTest) {
      delete governanceCache.users[email];
      removedCount++;
    }
  }
  governanceCache.auditLogs = (governanceCache.auditLogs || []).filter(
    l => !l.targetUserEmail?.includes('test') && !l.targetUserEmail?.includes('example') && !l.targetUserEmail?.includes('spammer')
  );
  if (governanceCache.notes) {
    governanceCache.notes = governanceCache.notes.filter(
      n => !n.targetUserEmail?.includes('test') && !n.targetUserEmail?.includes('example')
    );
  }
  persist();
  return { removedCount, remainingCount: Object.keys(governanceCache.users).length };
}
