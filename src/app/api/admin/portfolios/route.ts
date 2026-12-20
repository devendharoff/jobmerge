import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { supabase } from '@/src/supabaseClient';
import { PortfolioTemplate, PORTFOLIO_TEMPLATES } from '@/src/data/portfoliosData';
import { sanitizeInput } from '@/src/utils/security';
import { requireAdmin } from '@/src/lib/adminAuth';

const FALLBACK_FILE = path.join(process.cwd(), 'data', 'portfolio_templates.json');

function readLocalTemplates(): PortfolioTemplate[] {
  try {
    if (fs.existsSync(FALLBACK_FILE)) {
      const data = fs.readFileSync(FALLBACK_FILE, 'utf8');
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {
    console.warn('[Admin Portfolios API] Failed reading fallback JSON:', err);
  }
  return [...PORTFOLIO_TEMPLATES];
}

function writeLocalTemplates(templates: PortfolioTemplate[]): void {
  try {
    const dir = path.dirname(FALLBACK_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(FALLBACK_FILE, JSON.stringify(templates, null, 2), 'utf8');
  } catch (err) {
    console.error('[Admin Portfolios API] Failed writing fallback JSON:', err);
  }
}

async function isAuthorizedAdmin(request: Request): Promise<boolean> {
  const auth = await requireAdmin(request);
  return auth.ok;
}

/**
 * POST /api/admin/portfolios
 * Creates a new portfolio template.
 */
export async function POST(request: Request) {
  try {
    if (!(await isAuthorizedAdmin(request))) {
      return NextResponse.json({ success: false, error: 'Unauthorized: Admin privileges required.' }, { status: 403 });
    }

    const body = await request.json();
    const name = sanitizeInput(body.name || '').trim();
    const role = sanitizeInput(body.role || '').trim();
    const prompt = (body.prompt || '').trim();
    const thumbnail = sanitizeInput(body.thumbnail || '').trim();

    if (!name || !role || !prompt || !thumbnail) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, role, prompt, and thumbnail are mandatory.' },
        { status: 400 }
      );
    }

    const roleCategory = sanitizeInput(body.roleCategory || 'Design & Creative').trim();
    const author = sanitizeInput(body.author || 'JobMerge Admin').trim();
    const description = sanitizeInput(body.description || '').trim();
    const previewUrl = body.previewUrl ? sanitizeInput(body.previewUrl).trim() : undefined;
    const sourceZipPath = body.sourceZipPath ? sanitizeInput(body.sourceZipPath).trim() : undefined;
    const sourceZipUrl = body.sourceZipUrl ? sanitizeInput(body.sourceZipUrl).trim() : undefined;
    const priceInr = body.priceInr !== undefined ? Math.max(0, Number(body.priceInr) || 0) : 199;
    const videoPreview = body.videoPreview ? sanitizeInput(body.videoPreview).trim() : null;
    const accentColor = sanitizeInput(body.accentColor || '#4f46e5').trim();
    const isPremium = Boolean(body.isPremium);
    const isNew = body.isNew !== undefined ? Boolean(body.isNew) : true;
    const rating = sanitizeInput(body.rating || '4.9').trim();
    const reviewsCount = Number(body.reviewsCount) || 15;
    
    // Parse tags
    let tags: string[] = [];
    if (Array.isArray(body.tags)) {
      tags = body.tags.map((t: any) => sanitizeInput(String(t)).trim()).filter(Boolean);
    } else if (typeof body.tags === 'string') {
      tags = body.tags.split(',').map((t: string) => sanitizeInput(t).trim()).filter(Boolean);
    }
    if (tags.length === 0) {
      tags = ['Portfolio', roleCategory, 'AI Prompt Ready'];
    }

    const timestamp = Date.now();
    const baseSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const slug = body.slug ? sanitizeInput(body.slug).trim() : `${baseSlug}-${timestamp.toString().slice(-4)}`;
    const id = body.id || `portfolio-${timestamp}`;

    const newTemplate: PortfolioTemplate = {
      id,
      slug,
      name,
      role,
      author,
      category: 'Portfolio',
      roleCategory,
      tags,
      description: description || `Professional portfolio template for ${role} with modern responsive UI and ready-to-use AI generation prompt.`,
      thumbnail,
      videoPreview,
      previewUrl,
      sourceZipPath,
      sourceZipUrl,
      priceInr,
      isPremium,
      isNew,
      rating,
      reviewsCount,
      accentColor,
      prompt,
      code: body.code || ''
    };

    // 1. Try Supabase insertion
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      try {
        await supabase.from('portfolio_templates').insert([{
          id: newTemplate.id,
          slug: newTemplate.slug,
          name: newTemplate.name,
          role: newTemplate.role,
          author: newTemplate.author,
          category: newTemplate.category,
          role_category: newTemplate.roleCategory,
          tags: newTemplate.tags,
          description: newTemplate.description,
          thumbnail: newTemplate.thumbnail,
          video_preview: newTemplate.videoPreview,
          preview_url: newTemplate.previewUrl || null,
          source_zip_path: newTemplate.sourceZipPath || null,
          source_zip_url: newTemplate.sourceZipUrl || null,
          price_inr: newTemplate.priceInr ?? 199,
          is_premium: newTemplate.isPremium,
          is_new: newTemplate.isNew,
          rating: newTemplate.rating,
          reviews_count: newTemplate.reviewsCount,
          accent_color: newTemplate.accentColor,
          prompt: newTemplate.prompt,
          code: newTemplate.code || null
        }]);
      } catch (dbErr) {
        console.warn('[Admin Portfolios API] Supabase write failed, keeping local fallback:', dbErr);
      }
    }

    // 2. Update local fallback JSON
    const localTemplates = readLocalTemplates();
    const updated = [newTemplate, ...localTemplates.filter(t => t.id !== newTemplate.id)];
    writeLocalTemplates(updated);

    return NextResponse.json({
      success: true,
      message: 'Portfolio template created successfully.',
      data: newTemplate
    });
  } catch (error: any) {
    console.error('[Admin Portfolios API] Creation failed:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}

/**
 * PATCH /api/admin/portfolios
 * Updates an existing portfolio template.
 */
export async function PATCH(request: Request) {
  try {
    if (!(await isAuthorizedAdmin(request))) {
      return NextResponse.json({ success: false, error: 'Unauthorized: Admin privileges required.' }, { status: 403 });
    }

    const body = await request.json();
    const id = sanitizeInput(body.id || '').trim();

    if (!id) {
      return NextResponse.json({ success: false, error: 'Missing required field: id' }, { status: 400 });
    }

    const localTemplates = readLocalTemplates();
    const existingIndex = localTemplates.findIndex(t => t.id === id);

    if (existingIndex === -1) {
      return NextResponse.json({ success: false, error: 'Portfolio template not found.' }, { status: 404 });
    }

    const existing = localTemplates[existingIndex];

    const updatedTemplate: PortfolioTemplate = {
      ...existing,
      name: body.name ? sanitizeInput(body.name).trim() : existing.name,
      role: body.role ? sanitizeInput(body.role).trim() : existing.role,
      author: body.author ? sanitizeInput(body.author).trim() : existing.author,
      roleCategory: body.roleCategory ? sanitizeInput(body.roleCategory).trim() : existing.roleCategory,
      description: body.description !== undefined ? sanitizeInput(body.description).trim() : existing.description,
      thumbnail: body.thumbnail ? sanitizeInput(body.thumbnail).trim() : existing.thumbnail,
      videoPreview: body.videoPreview !== undefined ? (body.videoPreview ? sanitizeInput(body.videoPreview).trim() : null) : existing.videoPreview,
      previewUrl: body.previewUrl !== undefined ? (body.previewUrl ? sanitizeInput(body.previewUrl).trim() : undefined) : existing.previewUrl,
      sourceZipPath: body.sourceZipPath !== undefined ? (body.sourceZipPath ? sanitizeInput(body.sourceZipPath).trim() : undefined) : existing.sourceZipPath,
      sourceZipUrl: body.sourceZipUrl !== undefined ? (body.sourceZipUrl ? sanitizeInput(body.sourceZipUrl).trim() : undefined) : existing.sourceZipUrl,
      priceInr: body.priceInr !== undefined ? Math.max(0, Number(body.priceInr) || 0) : (existing.priceInr ?? 199),
      prompt: body.prompt ? body.prompt.trim() : existing.prompt,
      accentColor: body.accentColor ? sanitizeInput(body.accentColor).trim() : existing.accentColor,
      isPremium: body.isPremium !== undefined ? Boolean(body.isPremium) : existing.isPremium,
      isNew: body.isNew !== undefined ? Boolean(body.isNew) : existing.isNew,
      rating: body.rating ? sanitizeInput(body.rating).trim() : existing.rating,
      reviewsCount: body.reviewsCount !== undefined ? Number(body.reviewsCount) : existing.reviewsCount,
      tags: body.tags 
        ? (Array.isArray(body.tags) ? body.tags : body.tags.split(',').map((s: string) => s.trim()).filter(Boolean))
        : existing.tags
    };

    // 1. Try Supabase update
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      try {
        await supabase
          .from('portfolio_templates')
          .update({
            name: updatedTemplate.name,
            role: updatedTemplate.role,
            author: updatedTemplate.author,
            role_category: updatedTemplate.roleCategory,
            description: updatedTemplate.description,
            thumbnail: updatedTemplate.thumbnail,
            video_preview: updatedTemplate.videoPreview,
            preview_url: updatedTemplate.previewUrl || null,
            source_zip_path: updatedTemplate.sourceZipPath || null,
            source_zip_url: updatedTemplate.sourceZipUrl || null,
            price_inr: updatedTemplate.priceInr ?? 199,
            prompt: updatedTemplate.prompt,
            accent_color: updatedTemplate.accentColor,
            is_premium: updatedTemplate.isPremium,
            is_new: updatedTemplate.isNew,
            rating: updatedTemplate.rating,
            reviews_count: updatedTemplate.reviewsCount,
            tags: updatedTemplate.tags,
            updated_at: new Date().toISOString()
          })
          .eq('id', id);
      } catch (dbErr) {
        console.warn('[Admin Portfolios API] Supabase update failed:', dbErr);
      }
    }

    // 2. Update local fallback JSON
    localTemplates[existingIndex] = updatedTemplate;
    writeLocalTemplates(localTemplates);

    return NextResponse.json({
      success: true,
      message: 'Portfolio template updated successfully.',
      data: updatedTemplate
    });
  } catch (error: any) {
    console.error('[Admin Portfolios API] Update failed:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}

/**
 * DELETE /api/admin/portfolios
 * Removes a portfolio template.
 */
export async function DELETE(request: Request) {
  try {
    if (!(await isAuthorizedAdmin(request))) {
      return NextResponse.json({ success: false, error: 'Unauthorized: Admin privileges required.' }, { status: 403 });
    }

    const url = new URL(request.url);
    let id = url.searchParams.get('id');

    if (!id) {
      try {
        const body = await request.json();
        id = body.id;
      } catch {
        // query param was undefined and no json body
      }
    }

    if (!id) {
      return NextResponse.json({ success: false, error: 'Missing required parameter: id' }, { status: 400 });
    }

    // 1. Try Supabase delete
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      try {
        await supabase.from('portfolio_templates').delete().eq('id', id);
      } catch (dbErr) {
        console.warn('[Admin Portfolios API] Supabase delete failed:', dbErr);
      }
    }

    // 2. Remove from local fallback
    const localTemplates = readLocalTemplates();
    const filtered = localTemplates.filter(t => t.id !== id);
    writeLocalTemplates(filtered);

    return NextResponse.json({
      success: true,
      message: 'Portfolio template deleted successfully.',
      deletedId: id
    });
  } catch (error: any) {
    console.error('[Admin Portfolios API] Deletion failed:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
