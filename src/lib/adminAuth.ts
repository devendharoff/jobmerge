import crypto from 'crypto';

export function getAdminCredentials(): { email: string; password: string; tokenSecret: string } | null {
  const email = (process.env.ADMIN_EMAIL || '').toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || '';
  if (!email || !password) {
    return null;
  }
  const tokenSecret =
    process.env.ADMIN_TOKEN_SECRET ||
    crypto.createHash('sha256').update(`${password}:jobmerge-admin-hmac-v1`).digest('hex');
  return { email, password, tokenSecret };
}

export function generateAdminToken(email: string): string {
  const creds = getAdminCredentials();
  if (!creds) {
    throw new Error('Admin credentials are not configured.');
  }
  const timestamp = Date.now();
  const signature = crypto
    .createHmac('sha256', creds.tokenSecret)
    .update(`${email}:${timestamp}`)
    .digest('hex');
  return Buffer.from(JSON.stringify({ email, timestamp, signature })).toString('base64');
}

export function verifyAdminToken(tokenStr?: string): boolean {
  if (!tokenStr) return false;
  try {
    const creds = getAdminCredentials();
    if (!creds) return false;

    const raw = Buffer.from(tokenStr, 'base64').toString('utf8');
    const { email, timestamp, signature } = JSON.parse(raw);

    if (typeof email !== 'string' || typeof timestamp !== 'number' || typeof signature !== 'string') {
      return false;
    }
    if (email !== creds.email) return false;
    // Expire token after 24 hours (and reject future-dated tokens > 5m)
    const age = Date.now() - timestamp;
    if (age < -5 * 60 * 1000 || age > 24 * 60 * 60 * 1000) return false;

    const expectedSig = crypto
      .createHmac('sha256', creds.tokenSecret)
      .update(`${email}:${timestamp}`)
      .digest('hex');
    const sigBuf = Buffer.from(signature, 'utf8');
    const expBuf = Buffer.from(expectedSig, 'utf8');
    return sigBuf.length === expBuf.length && crypto.timingSafeEqual(sigBuf, expBuf);
  } catch {
    return false;
  }
}

export function verifyAdminRequest(req: Request): boolean {
  const cookieHeader = req.headers.get('cookie') || '';
  const cookieMatch = cookieHeader.match(/(?:^|;\s*)jobmerge_admin_session=([^;]+)/);
  if (cookieMatch && cookieMatch[1]) {
    try {
      const decoded = decodeURIComponent(cookieMatch[1].trim());
      if (verifyAdminToken(decoded)) return true;
    } catch {}
  }

  const authHeader = req.headers.get('authorization');
  const adminKey = req.headers.get('x-admin-key');

  let token = '';
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.slice(7).trim();
  } else if (adminKey) {
    token = adminKey.trim();
  }

  return verifyAdminToken(token);
}
