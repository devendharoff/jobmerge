import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { supabase } from '@/src/supabaseClient';
import { PORTFOLIO_TEMPLATES, PortfolioTemplate } from '@/src/data/portfoliosData';

const GITHUB_PORTFOLIO_SLUGS = [
  'devendhar-portfolio-animated',
  'devendhar-portfolio-cinematic',
  'devendhar-portfolio-minimal',
  'devendhar-portfolio-3d',
  'maatoori-akshit-portfolio',
  'video-portfolio',
  'honey-creative-agency',
  'finethought-creative-technologist',
  'inacio-nakiti-portfolio'
];

function prioritizeGithubPortfolios(templates: PortfolioTemplate[]): PortfolioTemplate[] {
  return [...templates].sort((a, b) => {
    const aIndex = GITHUB_PORTFOLIO_SLUGS.indexOf(a.slug);
    const bIndex = GITHUB_PORTFOLIO_SLUGS.indexOf(b.slug);
    if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
    if (aIndex !== -1) return -1;
    if (bIndex !== -1) return 1;
    return 0;
  });
}

function getLocalFallbackTemplates(): PortfolioTemplate[] {
  try {
    const filePath = path.join(process.cwd(), 'data', 'portfolio_templates.json');
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('[Portfolios API] Error reading local fallback:', err);
  }
  return PORTFOLIO_TEMPLATES;
}

/**
 * GET /api/portfolios
 * Public endpoint to fetch active portfolio templates.
 * Queries Supabase first; falls back seamlessly to local JSON or data file.
 */
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const category = url.searchParams.get('category');
    const search = url.searchParams.get('q')?.toLowerCase().trim();

    // 1. Try querying Supabase
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      try {
        let query = supabase
          .from('portfolio_templates')
          .select('*')
          .order('created_at', { ascending: false });

        if (category && category !== 'All') {
          query = query.eq('role_category', category);
        }

        const { data, error } = await query;
        if (!error && Array.isArray(data) && data.length > 0) {
          // Map DB columns to client PortfolioTemplate shape
          let templates: PortfolioTemplate[] = data.map((item: any) => ({
            id: item.id,
            slug: item.slug,
            name: item.name,
            role: item.role,
            author: item.author || 'JobMerge Studio',
            category: item.category || 'Portfolio',
            roleCategory: item.role_category || 'Design & Creative',
            tags: Array.isArray(item.tags) ? item.tags : [],
            description: item.description || '',
            thumbnail: item.thumbnail,
            videoPreview: item.video_preview || null,
            previewUrl: item.preview_url || undefined,
            sourceZipPath: item.source_zip_path || undefined,
            sourceZipUrl: item.source_zip_url || undefined,
            priceInr: typeof item.price_inr === 'number' ? item.price_inr : 199,
            isPremium: Boolean(item.is_premium),
            isNew: Boolean(item.is_new),
            rating: item.rating || '4.9',
            reviewsCount: Number(item.reviews_count) || 10,
            accentColor: item.accent_color || '#4f46e5',
            prompt: item.prompt,
            code: item.code || ''
          }));

          // Merge any newly introduced local templates that are not yet in Supabase
          const localFallback = getLocalFallbackTemplates();
          for (const lt of localFallback) {
            if (!templates.some(t => t.slug === lt.slug)) {
              templates.push(lt);
            }
          }

          if (search) {
            templates = templates.filter(t => 
              t.name.toLowerCase().includes(search) ||
              t.role.toLowerCase().includes(search) ||
              t.author.toLowerCase().includes(search) ||
              t.tags.some(tag => tag.toLowerCase().includes(search))
            );
          }

          const prioritized = prioritizeGithubPortfolios(templates);

          return NextResponse.json({
            success: true,
            source: 'supabase',
            count: prioritized.length,
            data: prioritized
          });
        }
      } catch (dbErr) {
        console.warn('[Portfolios API] Supabase query failed, falling back:', dbErr);
      }
    }

    // 2. Fallback to dynamic local storage / static seed
    let fallback = getLocalFallbackTemplates();

    if (category && category !== 'All') {
      fallback = fallback.filter(t => t.roleCategory === category);
    }

    if (search) {
      fallback = fallback.filter(t => 
        t.name.toLowerCase().includes(search) ||
        t.role.toLowerCase().includes(search) ||
        t.author.toLowerCase().includes(search) ||
        t.tags.some(tag => tag.toLowerCase().includes(search))
      );
    }

    const prioritizedFallback = prioritizeGithubPortfolios(fallback);

    return NextResponse.json({
      success: true,
      source: 'local_fallback',
      count: prioritizedFallback.length,
      data: prioritizedFallback
    });
  } catch (error: any) {
    console.error('[Portfolios API] Failed to fetch portfolio templates:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch portfolio templates' },
      { status: 500 }
    );
  }
}
