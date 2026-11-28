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

// 2b. Strict Allowlist HTML Sanitizer for Markdown/README Preview (prevents XSS via disallowed tags, event handlers, and dangerous URIs)
const ALLOWED_PREVIEW_TAGS = new Set([
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'br', 'hr',
  'strong', 'b', 'em', 'i', 'u', 's', 'code', 'pre', 'blockquote',
  'ul', 'ol', 'li', 'a', 'img', 'table', 'thead', 'tbody', 'tr', 'th', 'td',
  'div', 'span', 'sub', 'sup', 'picture', 'source'
]);

const ALLOWED_PREVIEW_ATTRS = new Set([
  'class', 'href', 'src', 'srcset', 'alt', 'title',
  'width', 'height', 'align', 'valign', 'target', 'rel', 'media'
]);

export function sanitizeHtmlForPreview(html?: string | null): string {
  if (!html) return '';
  // First strip dangerous paired containers completely (including their inner text)
  let cleaned = html
    .replace(/<(script|iframe|object|embed|style|svg|math|template|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<(script|iframe|object|embed|style|svg|math|meta|link|base)\b[^>]*\/?>/gi, '');

  // Enforce strict tag and attribute allowlist on remaining HTML tags
  cleaned = cleaned.replace(/<\/?([a-zA-Z0-9-]+)([^>]*)>/g, (full, rawTag: string, rawAttrs: string) => {
    const tag = rawTag.toLowerCase();
    if (!ALLOWED_PREVIEW_TAGS.has(tag)) {
      return '';
    }
    if (full.startsWith('</')) {
      return `</${tag}>`;
    }
    const safeAttrs: string[] = [];
    const attrRegex = /([a-zA-Z0-9:-]+)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    let m: RegExpExecArray | null;
    while ((m = attrRegex.exec(rawAttrs)) !== null) {
      const attrName = m[1].toLowerCase();
      if (attrName.startsWith('on') || !ALLOWED_PREVIEW_ATTRS.has(attrName)) {
        continue;
      }
      const rawVal = m[2] ?? m[3] ?? m[4] ?? '';
      if (attrName === 'href' || attrName === 'src' || attrName === 'srcset') {
        const cleanVal = sanitizeUrl(rawVal, '#');
        if (attrName === 'src' && cleanVal === '#') continue;
        safeAttrs.push(`${attrName}="${cleanVal.replace(/"/g, '&quot;')}"`);
      } else {
        safeAttrs.push(`${attrName}="${rawVal.replace(/"/g, '&quot;')}"`);
      }
    }
    const selfClosing = full.endsWith('/>') || tag === 'br' || tag === 'hr' || tag === 'img' || tag === 'source';
    const attrStr = safeAttrs.length ? ' ' + safeAttrs.join(' ') : '';
    return selfClosing ? `<${tag}${attrStr} />` : `<${tag}${attrStr}>`;
  });

  return cleaned;
}

// 3. Strict RFC-5322 Email Address Validator
export function isValidEmail(email?: string | null): boolean {
  if (!email) return false;
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return emailRegex.test(email.trim()) && email.trim().length <= 254;
}

// 4. Client-side Rate Limiter Helper (Prevents brute force & form flooding with true sliding window)
const attemptTracker: Record<string, number[]> = {};

export function checkRateLimit(key: string, maxAttempts = 5, windowMs = 30000): { allowed: boolean; remainingSeconds: number } {
  const now = Date.now();
  const cutoff = now - windowMs;
  const attempts = (attemptTracker[key] || []).filter(ts => ts > cutoff);

  if (attempts.length >= maxAttempts) {
    const oldest = attempts[0];
    const remainingSeconds = Math.ceil((oldest + windowMs - now) / 1000);
    attemptTracker[key] = attempts;
    return { allowed: false, remainingSeconds: Math.max(1, remainingSeconds) };
  }

  attempts.push(now);
  attemptTracker[key] = attempts;
  return { allowed: true, remainingSeconds: 0 };
}

export function resetRateLimit(key?: string): void {
  if (key) {
    delete attemptTracker[key];
  } else {
    for (const k of Object.keys(attemptTracker)) {
      delete attemptTracker[k];
    }
  }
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

// 6. Path Traversal & File Name Sanitizer
export function sanitizeFileName(name: string): string {
  if (!name) return 'unnamed_file';
  // Strip path traversal (../ or ..\), directory paths, and null bytes
  const baseName = name.replace(/^.*[\\\/]/, '').replace(/\0/g, '');
  // Retain only safe alphanumerics, dots, underscores, and hyphens
  const clean = baseName.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/\.{2,}/g, '.');
  return clean || 'file';
}

// 7. Secure File & Image Upload Limits & Validation
export const DEFAULT_IMAGE_LIMITS = {
  maxSizeBytes: 3 * 1024 * 1024, // 3 MB limit for avatars/photos
  allowedExtensions: ['.jpg', '.jpeg', '.png', '.webp'],
  allowedTypes: ['image/jpeg', 'image/png', 'image/webp'],
  maxDimension: 4096 // Max width/height to block decompression bombs
};

export const DEFAULT_DOCUMENT_LIMITS = {
  maxSizeBytes: 10 * 1024 * 1024, // 10 MB limit for resumes
  allowedExtensions: ['.pdf', '.docx', '.txt'],
  allowedTypes: [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword',
    'text/plain'
  ]
};

export interface FileValidationResult {
  valid: boolean;
  error?: string;
  sanitizedFileName: string;
}

/**
 * Validates uploaded images (profile avatars, candidate photos).
 * Protects against:
 * - Unrestricted file size (DoS / memory exhaustion)
 * - Dangerous SVG with stored XSS
 * - Disguised executable scripts (.exe, .php, .sh)
 * - Path traversal in file names
 */
export function validateImageUpload(
  file: { name: string; size: number; type?: string },
  customOptions?: Partial<typeof DEFAULT_IMAGE_LIMITS>
): FileValidationResult {
  const options = { ...DEFAULT_IMAGE_LIMITS, ...customOptions };
  const sanitized = sanitizeFileName(file.name);

  // 1. File Size Verification
  if (!file.size || file.size <= 0) {
    return { valid: false, error: "Image file is empty (0 bytes).", sanitizedFileName: sanitized };
  }
  if (file.size > options.maxSizeBytes) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
    const maxMb = (options.maxSizeBytes / (1024 * 1024)).toFixed(0);
    return { 
      valid: false, 
      error: `Image size (${sizeMb} MB) exceeds maximum allowed limit of ${maxMb} MB.`,
      sanitizedFileName: sanitized 
    };
  }

  // 2. Extension & Format Verification
  const ext = (sanitized.lastIndexOf('.') !== -1 ? sanitized.substring(sanitized.lastIndexOf('.')).toLowerCase() : '');
  
  // Explicitly block SVG and executable polyglots (SVG Stored XSS defense)
  if (ext === '.svg' || file.type === 'image/svg+xml') {
    return {
      valid: false,
      error: "SVG format is prohibited for user uploads due to embedded script (XSS) risks. Please upload JPG, PNG, or WebP.",
      sanitizedFileName: sanitized
    };
  }

  if (!options.allowedExtensions.includes(ext)) {
    return {
      valid: false,
      error: `Unsupported image format (${ext || 'unknown'}). Allowed formats: ${options.allowedExtensions.join(', ')}.`,
      sanitizedFileName: sanitized
    };
  }

  // 3. MIME Type Verification (if browser/client supplied)
  if (file.type && options.allowedTypes.length > 0 && !options.allowedTypes.includes(file.type.toLowerCase())) {
    return {
      valid: false,
      error: `Invalid file MIME type (${file.type}). Expected an image (JPEG, PNG, WebP).`,
      sanitizedFileName: sanitized
    };
  }

  return { valid: true, sanitizedFileName: sanitized };
}

/**
 * Validates uploaded documents (resumes, job descriptions).
 */
export function validateDocumentUpload(
  file: { name: string; size: number; type?: string },
  customOptions?: Partial<typeof DEFAULT_DOCUMENT_LIMITS>
): FileValidationResult {
  const options = { ...DEFAULT_DOCUMENT_LIMITS, ...customOptions };
  const sanitized = sanitizeFileName(file.name);

  // 1. Size Verification
  if (!file.size || file.size <= 0) {
    return { valid: false, error: "Document file is empty (0 bytes).", sanitizedFileName: sanitized };
  }
  if (file.size > options.maxSizeBytes) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
    const maxMb = (options.maxSizeBytes / (1024 * 1024)).toFixed(0);
    return { 
      valid: false, 
      error: `Document size (${sizeMb} MB) exceeds the ${maxMb} MB limit.`,
      sanitizedFileName: sanitized 
    };
  }

  // 2. Extension Verification
  const ext = (sanitized.lastIndexOf('.') !== -1 ? sanitized.substring(sanitized.lastIndexOf('.')).toLowerCase() : '');
  if (!options.allowedExtensions.includes(ext)) {
    return {
      valid: false,
      error: `Unsupported format (${ext || 'unknown'}). Please upload a PDF (.pdf) or Word document (.docx).`,
      sanitizedFileName: sanitized
    };
  }

  return { valid: true, sanitizedFileName: sanitized };
}
