import crypto from 'crypto';

export function getAdminCredentials() {
  const email = (process.env.ADMIN_EMAIL || 'avasarama04@gmail.com').toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || 'admin123';
  return { email, password };
}

export function generateAdminToken(email: string): string {
  const { password: secret } = getAdminCredentials();
  const timestamp = Date.now();
  const signature = crypto.createHmac('sha256', secret).update(`${email}:${timestamp}`).digest('hex');
  return Buffer.from(JSON.stringify({ email, timestamp, signature })).toString('base64');
}

export function verifyAdminToken(tokenStr?: string): boolean {
  if (!tokenStr) return false;
  try {
    const raw = Buffer.from(tokenStr, 'base64').toString('utf8');
    const { email, timestamp, signature } = JSON.parse(raw);
    const { email: adminEmail, password: secret } = getAdminCredentials();

    if (email !== adminEmail) return false;
    // Expire token after 24 hours
    if (Date.now() - timestamp > 24 * 60 * 60 * 1000) return false;

    const expectedSig = crypto.createHmac('sha256', secret).update(`${email}:${timestamp}`).digest('hex');
    const sigBuf = Buffer.from(signature, 'utf8');
    const expBuf = Buffer.from(expectedSig, 'utf8');
    return sigBuf.length === expBuf.length && crypto.timingSafeEqual(sigBuf, expBuf);
  } catch {
    return false;
  }
}

export function verifyAdminRequest(req: Request): boolean {
  const authHeader = req.headers.get('authorization');
  const adminKey = req.headers.get('x-admin-key');

  let token = '';
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.slice(7).trim();
  } else if (adminKey) {
    token = adminKey.trim();
  }

  const { password: adminPass } = getAdminCredentials();
  const passBuf = Buffer.from(token || '');
  const expBuf = Buffer.from(adminPass);
  const isDirectPasswordValid = passBuf.length === expBuf.length && crypto.timingSafeEqual(passBuf, expBuf);

  return isDirectPasswordValid || verifyAdminToken(token);
}
