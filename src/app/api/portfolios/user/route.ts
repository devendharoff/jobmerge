import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { checkRateLimit, RATE_LIMIT_PROFILES } from '@/src/utils/rateLimiter';

export interface SavedUserPortfolio {
  id: string;
  user_id: string;
  username_slug: string;
  template_slug: string;
  title: string;
  resume_input: string;
  text_slots: Record<string, string>;
  media_overrides: Record<string, string>;
  link_overrides?: Record<string, string>;
  is_published: boolean;
  updated_at: string;
}

const LOCAL_FALLBACK_PATH = path.join(process.cwd(), 'data', 'user_portfolios.json');

function getAdminSupabase() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function readLocalPortfolios(): SavedUserPortfolio[] {
  try {
    if (fs.existsSync(LOCAL_FALLBACK_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(LOCAL_FALLBACK_PATH, 'utf8'));
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}
  return [];
}

function writeLocalPortfolios(items: SavedUserPortfolio[]) {
  try {
    const dir = path.dirname(LOCAL_FALLBACK_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(LOCAL_FALLBACK_PATH, JSON.stringify(items, null, 2), 'utf8');
  } catch (err) {
    console.warn('[user_portfolios local fallback] write failed:', err);
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const publicSlug = searchParams.get('slug')?.trim().toLowerCase();
    const templateSlug = searchParams.get('template')?.trim();
    const adminSupabase = getAdminSupabase();

    // Public lookup by username_slug for /p/[slug] — strictly omit private user_id and resume_input
    if (publicSlug) {
      if (adminSupabase) {
        const { data, error } = await adminSupabase
          .from('user_portfolios')
          .select('username_slug, template_slug, title, text_slots, media_overrides, link_overrides')
          .eq('username_slug', publicSlug)
          .eq('is_published', true)
          .maybeSingle();

        if (!error && data) {
          return NextResponse.json({ success: true, data });
        }
      }

      const local = readLocalPortfolios().find(
        (p) => p.username_slug === publicSlug && p.is_published
      );
      if (!local) {
        return NextResponse.json({ success: false, error: 'Portfolio not found.' }, { status: 404 });
      }
      return NextResponse.json({
        success: true,
        data: {
          username_slug: local.username_slug,
          template_slug: local.template_slug,
          title: local.title,
          text_slots: local.text_slots,
          media_overrides: local.media_overrides,
          link_overrides: local.link_overrides || {},
        },
      });
    }

    // Authenticated user lookup
    const session = await auth();
    if (!session?.userId) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    if (adminSupabase) {
      let query = adminSupabase
        .from('user_portfolios')
        .select('*')
        .eq('user_id', session.userId)
        .order('updated_at', { ascending: false });

      if (templateSlug) {
        query = query.eq('template_slug', templateSlug);
      }

      const { data, error } = await query;
      if (!error && Array.isArray(data)) {
        return NextResponse.json({ success: true, data });
      }
    }

    let localItems = readLocalPortfolios().filter((p) => p.user_id === session.userId);
    if (templateSlug) {
      localItems = localItems.filter((p) => p.template_slug === templateSlug);
    }
    return NextResponse.json({ success: true, data: localItems });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Failed to load portfolios.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.userId) {
      return NextResponse.json({ success: false, error: 'Sign in required to save your portfolio.' }, { status: 401 });
    }

    const rateCheck = checkRateLimit(`portfolio-save:${session.userId}`, RATE_LIMIT_PROFILES.portfolioSave);
    if (!rateCheck.success) {
      return NextResponse.json(
        { success: false, error: `Too many saves. Please wait ${rateCheck.retryAfterSeconds}s.` },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      );
    }

    const body = await request.json();
    const rawSlug = typeof body?.username_slug === 'string' ? body.username_slug.trim().toLowerCase() : '';
    const cleanSlug = rawSlug.replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
    const templateSlug = typeof body?.template_slug === 'string' ? body.template_slug.trim() : '';

    if (!cleanSlug || cleanSlug.length < 3) {
      return NextResponse.json(
        { success: false, error: 'Please choose a portfolio URL slug (at least 3 letters/numbers).' },
        { status: 400 }
      );
    }

    if (!templateSlug) {
      return NextResponse.json({ success: false, error: 'Template slug is required.' }, { status: 400 });
    }

    const payload: Omit<SavedUserPortfolio, 'id'> = {
      user_id: session.userId,
      username_slug: cleanSlug,
      template_slug: templateSlug,
      title: typeof body?.title === 'string' ? body.title.slice(0, 120) : 'My Portfolio',
      resume_input: typeof body?.resume_input === 'string' ? body.resume_input.slice(0, 10000) : '',
      text_slots: body?.text_slots && typeof body.text_slots === 'object' ? body.text_slots : {},
      media_overrides: body?.media_overrides && typeof body.media_overrides === 'object' ? body.media_overrides : {},
      link_overrides: body?.link_overrides && typeof body.link_overrides === 'object' ? body.link_overrides : {},
      is_published: body?.is_published !== false,
      updated_at: new Date().toISOString(),
    };

    const adminSupabase = getAdminSupabase();
    if (adminSupabase) {
      // Check slug ownership if it already exists
      const { data: existing } = await adminSupabase
        .from('user_portfolios')
        .select('id, user_id')
        .eq('username_slug', cleanSlug)
        .maybeSingle();

      if (existing && existing.user_id !== session.userId) {
        return NextResponse.json(
          { success: false, error: 'That portfolio URL slug is already taken. Please pick another.' },
          { status: 409 }
        );
      }

      if (existing) {
        const { data: updated, error } = await adminSupabase
          .from('user_portfolios')
          .update(payload)
          .eq('id', existing.id)
          .select()
          .single();

        if (!error && updated) {
          return NextResponse.json({ success: true, data: updated });
        }
      } else {
        const { data: inserted, error } = await adminSupabase
          .from('user_portfolios')
          .insert(payload)
          .select()
          .single();

        if (!error && inserted) {
          return NextResponse.json({ success: true, data: inserted });
        }
      }
    }

    // Local fallback
    const all = readLocalPortfolios();
    const existingIdx = all.findIndex((p) => p.username_slug === cleanSlug);
    if (existingIdx !== -1 && all[existingIdx].user_id !== session.userId) {
      return NextResponse.json(
        { success: false, error: 'That portfolio URL slug is already taken. Please pick another.' },
        { status: 409 }
      );
    }

    const saved: SavedUserPortfolio = {
      id: existingIdx !== -1 ? all[existingIdx].id : `local-${Date.now()}`,
      ...payload,
    };

    if (existingIdx !== -1) {
      all[existingIdx] = saved;
    } else {
      all.unshift(saved);
    }
    writeLocalPortfolios(all);

    return NextResponse.json({ success: true, data: saved });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Failed to save portfolio.' }, { status: 500 });
  }
}
