import { currentUser } from '@clerk/nextjs/server';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

let cachedAdminSupabase: SupabaseClient | null | undefined;

/**
 * Returns a server-only Supabase client authenticated with SUPABASE_SERVICE_ROLE_KEY.
 * Never falls back to ANON_KEY for privileged admin operations.
 */
export function getAdminSupabase(): SupabaseClient | null {
  if (cachedAdminSupabase !== undefined) return cachedAdminSupabase;
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  if (!url || !serviceKey) {
    cachedAdminSupabase = null;
    return null;
  }
  cachedAdminSupabase = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return cachedAdminSupabase;
}

export interface RequireAdminResult {
  ok: boolean;
  email: string;
  clerkUserId: string;
  status: number;
  error: string;
}

/**
 * Pure Clerk RBAC admin verification:
 * Requires an active Clerk session where `publicMetadata.role === 'admin'`.
 * `publicMetadata` is server-managed in Clerk and cannot be modified by clients.
 */
export async function requireAdmin(_req?: Request): Promise<RequireAdminResult> {
  try {
    const clerkUser = await currentUser();
    if (!clerkUser) {
      return {
        ok: false,
        email: '',
        clerkUserId: '',
        status: 401,
        error: 'Unauthorized: Sign in with your Clerk administrator account.',
      };
    }

    const hasAdminRole = clerkUser.publicMetadata?.role === 'admin';
    if (!hasAdminRole) {
      return {
        ok: false,
        email: '',
        clerkUserId: clerkUser.id,
        status: 403,
        error: 'Forbidden: Clerk administrator role required.',
      };
    }

    const primaryEmail =
      clerkUser.primaryEmailAddress?.emailAddress ||
      clerkUser.emailAddresses[0]?.emailAddress ||
      '';

    return {
      ok: true,
      email: primaryEmail.toLowerCase().trim(),
      clerkUserId: clerkUser.id,
      status: 200,
      error: '',
    };
  } catch {
    return {
      ok: false,
      email: '',
      clerkUserId: '',
      status: 401,
      error: 'Unauthorized: Could not verify Clerk session.',
    };
  }
}

/**
 * Writes an append-only audit log entry to `admin_audit_logs`.
 */
export async function logAdminAction(params: {
  adminEmail: string;
  targetUserEmail: string;
  action: string;
  previousState?: Record<string, unknown> | null;
  newState?: Record<string, unknown> | null;
  reason?: string;
}): Promise<void> {
  const sb = getAdminSupabase();
  if (!sb) return;
  try {
    await sb.from('admin_audit_logs').insert({
      admin_email: params.adminEmail,
      target_user_email: params.targetUserEmail,
      action: params.action,
      previous_state: params.previousState ?? null,
      new_state: params.newState ?? null,
      reason: params.reason ?? null,
    });
  } catch (err) {
    console.warn('[AdminAuth] Failed to write audit log:', err);
  }
}
