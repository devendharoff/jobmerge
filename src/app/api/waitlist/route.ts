import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import { sanitizeInput, isValidEmail } from '@/src/utils/security';

export const dynamic = 'force-dynamic';

const DATA_FILE = path.join(process.cwd(), 'data', 'waitlist_entries.json');

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '';
const supabase = (SUPABASE_URL && SUPABASE_KEY) ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

export interface WaitlistEntry {
  id: string;
  name: string;
  email: string;
  role: string;
  experienceLevel: string;
  interests: string[];
  referralCode: string;
  referredBy?: string;
  referralCount: number;
  position: number;
  createdAt: string;
}

interface WaitlistData {
  baselineOffset: number;
  entries: WaitlistEntry[];
}

const INITIAL_BASELINE = 14820;

function readData(): WaitlistData {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return { baselineOffset: INITIAL_BASELINE, entries: [] };
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      baselineOffset: parsed.baselineOffset || INITIAL_BASELINE,
      entries: Array.isArray(parsed.entries) ? parsed.entries : []
    };
  } catch (err) {
    console.error('[Waitlist] Error reading data:', err);
    return { baselineOffset: INITIAL_BASELINE, entries: [] };
  }
}

function writeData(data: WaitlistData) {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('[Waitlist] Error saving data:', err);
  }
}

function generateReferralCode(email: string): string {
  const prefix = email.split('@')[0].replace(/[^a-zA-Z0-9]/g, '').slice(0, 4).toUpperCase() || 'JOB';
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${rand}`;
}

// GET: Return aggregate count, recent joiners, and status check
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get('email');
    const data = readData();

    if (email) {
      const sanitizedEmail = sanitizeInput(email).toLowerCase();
      const existing = data.entries.find(e => e.email.toLowerCase() === sanitizedEmail);
      if (existing) {
        return NextResponse.json({
          success: true,
          found: true,
          entry: {
            position: existing.position,
            referralCode: existing.referralCode,
            referralCount: existing.referralCount,
            role: existing.role,
            createdAt: existing.createdAt
          }
        });
      }
      return NextResponse.json({ success: true, found: false });
    }

    const totalCount = data.baselineOffset + data.entries.length;

    // Recent anonymized ticker
    const recentJoiners = data.entries.slice(-6).reverse().map(e => ({
      initials: e.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'JM',
      role: e.role || 'Software Engineer',
      timeAgo: 'Recently'
    }));

    return NextResponse.json({
      success: true,
      totalCount,
      recentJoiners
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || 'Internal error' },
      { status: 500 }
    );
  }
}

// POST: Join Waitlist
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const rawEmail = sanitizeInput(body.email || '').toLowerCase().trim();
    const rawName = sanitizeInput(body.name || '').trim();
    const role = sanitizeInput(body.role || 'Software Engineer').trim();
    const experienceLevel = sanitizeInput(body.experienceLevel || '1-3 years').trim();
    const referredBy = sanitizeInput(body.referredBy || '').trim();
    const interests: string[] = Array.isArray(body.interests) 
      ? body.interests.map((i: string) => sanitizeInput(i)).filter(Boolean)
      : ['Auto-Apply Bot', '50+ Job Aggregator'];

    if (!rawEmail || !isValidEmail(rawEmail)) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (!rawName || rawName.length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please provide your full name.' },
        { status: 400 }
      );
    }

    const data = readData();

    // Check if already registered
    const existingIndex = data.entries.findIndex(e => e.email.toLowerCase() === rawEmail);
    if (existingIndex >= 0) {
      const existing = data.entries[existingIndex];
      return NextResponse.json({
        success: true,
        alreadyRegistered: true,
        message: "You're already on the waitlist! Here is your current position and referral code.",
        position: existing.position,
        referralCode: existing.referralCode,
        referralCount: existing.referralCount,
        totalCount: data.baselineOffset + data.entries.length
      });
    }

    // Handle referral boost if referredBy code exists
    let appliedReferrer: WaitlistEntry | undefined;
    if (referredBy) {
      appliedReferrer = data.entries.find(e => e.referralCode.toUpperCase() === referredBy.toUpperCase());
      if (appliedReferrer) {
        appliedReferrer.referralCount = (appliedReferrer.referralCount || 0) + 1;
        // Bump referrer position upwards by 25 spots (minimum spot #1)
        appliedReferrer.position = Math.max(1, appliedReferrer.position - 25);
      }
    }

    const newPosition = data.baselineOffset + data.entries.length + 1;
    const referralCode = generateReferralCode(rawEmail);

    const newEntry: WaitlistEntry = {
      id: `wl_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: rawName,
      email: rawEmail,
      role,
      experienceLevel,
      interests,
      referralCode,
      referredBy: appliedReferrer?.referralCode || (referredBy || undefined),
      referralCount: 0,
      position: newPosition,
      createdAt: new Date().toISOString()
    };

    data.entries.push(newEntry);
    writeData(data);

    // Sync to Supabase if configured
    if (supabase) {
      try {
        await supabase.from('waitlist').insert({
          email: rawEmail,
          name: rawName,
          role,
          experience_level: experienceLevel,
          interests,
          referral_code: referralCode,
          referred_by: newEntry.referredBy,
          position: newPosition,
          created_at: newEntry.createdAt
        });
      } catch (dbErr) {
        // Fallback to local data file succeeds gracefully
        console.warn('[Waitlist] Supabase optional sync bypassed:', dbErr);
      }
    }

    return NextResponse.json({
      success: true,
      alreadyRegistered: false,
      message: 'Welcome to the JobMerge 2.0 VIP waitlist!',
      position: newPosition,
      referralCode,
      referralCount: 0,
      totalCount: data.baselineOffset + data.entries.length
    });
  } catch (err: any) {
    console.error('[Waitlist] POST Error:', err);
    return NextResponse.json(
      { success: false, error: err.message || 'Failed to join waitlist. Please try again.' },
      { status: 500 }
    );
  }
}
