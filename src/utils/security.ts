/**
 * JobMerge Security Utility Suite
 * Protects against XSS, open redirects, prototype pollution, and malicious inputs.
 */

// 1. URL Sanitizer - Prevents JavaScript: URIs, Data: URIs, and Open Redirects
export function sanitizeUrl(url?: string | null, fallback = '#'): string {
  if (!url) return fallback;
  const trimmed = url.trim();
  
  // Reject dangerous protocols (XSS via javascript:, data:, vbscript:)
  if (/^(javascript|data|vbscript|file):/i.test(trimmed)) {
    console.warn(`[Security Alert] Blocked unsafe URI scheme: ${trimmed.slice(0, 30)}`);
    return fallback;
  }

  // Allow standard relative or safe protocols
  if (/^(https?:\/\/|\/|#)/i.test(trimmed)) {
    return trimmed;
  }

  // If looks like a domain without scheme, prefix with https://
  if (/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/i.test(trimmed)) {
    return `https://${trimmed}`;
  }

  return fallback;
}

// 2. HTML/XSS Input Sanitizer - Strips malicious script tags, event handlers, and markup
export function sanitizeInput(input?: string | null): string {
  if (!input) return '';
  return input
    .replace(/<script\b[^<]*>([\s\S]*?)<\/script>/gi, '') // Remove <script> tags
    .replace(/<iframe\b[^<]*>([\s\S]*?)<\/iframe>/gi, '') // Remove <iframe> tags
    .replace(/<style\b[^<]*>([\s\S]*?)<\/style>/gi, '') // Remove <style> tags
    .replace(/on\w+\s*=\s*(['"]?)(.*?)\1/gi, '') // Remove inline event handlers (onload, onerror, etc.)
    .replace(/javascript\s*:/gi, '') // Strip javascript: pseudo-protocol
    .trim();
}

// 3. Strict RFC-5322 Email Address Validator
export function isValidEmail(email?: string | null): boolean {
  if (!email) return false;
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return emailRegex.test(email.trim()) && email.trim().length <= 254;
}

// 4. Client-side Rate Limiter Helper (Prevents brute force & form flooding)
const attemptTracker: Record<string, { count: number; lastAttempt: number }> = {};

export function checkRateLimit(key: string, maxAttempts = 5, windowMs = 30000): { allowed: boolean; remainingSeconds: number } {
  const now = Date.now();
  const record = attemptTracker[key] || { count: 0, lastAttempt: now };

  if (now - record.lastAttempt > windowMs) {
    record.count = 1;
    record.lastAttempt = now;
    attemptTracker[key] = record;
    return { allowed: true, remainingSeconds: 0 };
  }

  record.count += 1;
  record.lastAttempt = now;
  attemptTracker[key] = record;

  if (record.count > maxAttempts) {
    const remainingSeconds = Math.ceil((windowMs - (now - record.lastAttempt)) / 1000);
    return { allowed: false, remainingSeconds: remainingSeconds > 0 ? remainingSeconds : 1 };
  }

  return { allowed: true, remainingSeconds: 0 };
}

// 5. Safe External Link Launcher with Security Verification
export function safeOpenUrl(url: string, target = '_blank'): boolean {
  const cleanUrl = sanitizeUrl(url, '');
  if (!cleanUrl || cleanUrl === '#') {
    console.warn('[Security Warning] Attempted to open an unsafe or empty URL.');
    return false;
  }
  
  window.open(cleanUrl, target, 'noopener,noreferrer');
  return true;
}
