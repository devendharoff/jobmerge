import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { checkRateLimit, RATE_LIMIT_PROFILES } from '@/src/utils/rateLimiter';

export async function GET(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || '127.0.0.1';
    
    // Identify authenticated caller to grant authorized quota and prevent IP spoofing
    let callerId = ip;
    let isAuthed = false;
    try {
      const session = await auth();
      if (session?.userId) {
        callerId = `usr:${session.userId}`;
        isAuthed = true;
      }
    } catch (_) {}

    const rateProfile = isAuthed ? RATE_LIMIT_PROFILES.api : RATE_LIMIT_PROFILES.ai;
    const rateCheck = checkRateLimit(`readme:${callerId}`, rateProfile);
    if (!rateCheck.success) {
      return NextResponse.json(
        { ok: false, error: 'Rate limit exceeded. Please wait a moment.' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      );
    }

    const { searchParams } = new URL(request.url);
    const username = searchParams.get('username')?.trim();

    if (!username || !/^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/.test(username)) {
      return NextResponse.json({ ok: false, error: 'A valid alphanumeric GitHub username is required' }, { status: 400 });
    }

    // 1. Try Onboarding API first (extracts complete computed stats, languages, pinned repos, and 78 personalized template markdowns)
    try {
      const gitskinsRes = await fetch(
        `https://www.gitskins.com/api/onboarding/templates?username=${encodeURIComponent(username)}`,
        {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'application/json'
          },
          cache: 'no-store'
        }
      );

      if (gitskinsRes.ok) {
        const data = await gitskinsRes.json();
        if (data.ok && data.profile) {
          const p = data.profile;
          const mdMap: Record<string, string> = {};
          if (Array.isArray(data.templates)) {
            data.templates.forEach((t: any) => {
              if (t.id && t.markdown) {
                mdMap[t.id] = t.markdown;
              }
            });
          }

          const pinnedRepos = (p.pinnedRepos || []).map((r: any, idx: number) => ({
            id: String(idx + 1),
            name: r.name,
            description: r.description || 'Public repository.',
            url: r.url || `https://github.com/${username}/${r.name}`,
            stars: Number(r.stars) || 0,
            forks: Number(r.forks) || 0,
            language: r.language || 'Code',
            tech: [r.language].filter(Boolean)
          }));

          return NextResponse.json({
            ok: true,
            source: 'sync-engine',
            profile: {
              username: p.username || username,
              fullName: p.name || username,
              bio: p.bio || `Developer building open source and web software with ${p.languages?.[0]?.name || 'modern tools'}.`,
              company: p.company || '',
              location: p.location || 'Remote',
              avatarUrl: p.avatarUrl || `https://github.com/${username}.png`,
              followers: Number(p.followers) || 0,
              totalContributions: Number(p.totalContributions) || 0,
              totalStars: Number(p.totalStars) || 0,
              totalRepos: Number(p.totalRepos) || 0,
              languages: Array.isArray(p.languages) ? p.languages : [],
              pinnedRepos
            },
            markdownMap: mdMap
          });
        }
      }
    } catch (e) {
      console.warn('Sync engine fetch failed, falling back to direct GitHub API', e);
    }

    // 2. Direct GitHub API Fallback (extracts profile and repos directly)
    try {
      const ghUserRes = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers: {
          'User-Agent': 'JobMerge-App'
        },
        cache: 'no-store'
      });

      if (!ghUserRes.ok) {
        return NextResponse.json(
          { ok: false, error: `GitHub user @${username} not found` },
          { status: ghUserRes.status }
        );
      }

      const ghUser = await ghUserRes.json();

      // Fetch user repos to compute stars, languages, and pinned repos
      let totalStars = 0;
      let repos: any[] = [];
      const langCounts: Record<string, number> = {};

      try {
        const ghReposRes = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=stars&direction=desc&per_page=30`,
          {
            headers: { 'User-Agent': 'JobMerge-App' },
            cache: 'no-store'
          }
        );
        if (ghReposRes.ok) {
          repos = await ghReposRes.json();
          if (Array.isArray(repos)) {
            repos.forEach((repo: any) => {
              totalStars += Number(repo.stargazers_count) || 0;
              if (repo.language) {
                langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
              }
            });
          }
        }
      } catch {
        // Continue with default repo stats
      }

      const totalLangs = Object.values(langCounts).reduce((a, b) => a + b, 0);
      const languages = Object.entries(langCounts)
        .map(([name, count]) => ({
          name,
          color: name === 'TypeScript' ? '#3178c6' : name === 'JavaScript' ? '#f1e05a' : name === 'Python' ? '#3572a5' : '#15803d',
          percentage: totalLangs > 0 ? Math.round((count / totalLangs) * 100) : 0
        }))
        .sort((a, b) => b.percentage - a.percentage)
        .slice(0, 6);

      const pinnedRepos = repos.slice(0, 4).map((r: any, idx: number) => ({
        id: String(idx + 1),
        name: r.name,
        description: r.description || 'Public repository.',
        url: r.html_url,
        stars: Number(r.stargazers_count) || 0,
        forks: Number(r.forks_count) || 0,
        language: r.language || 'Code',
        tech: [r.language].filter(Boolean)
      }));

      return NextResponse.json({
        ok: true,
        source: 'github-direct',
        profile: {
          username: ghUser.login,
          fullName: ghUser.name || ghUser.login,
          bio: ghUser.bio || `Developer building and shipping software on GitHub.`,
          company: ghUser.company || '',
          location: ghUser.location || 'Remote',
          avatarUrl: ghUser.avatar_url || `https://github.com/${username}.png`,
          followers: Number(ghUser.followers) || 0,
          totalContributions: Math.max(Number(ghUser.public_repos) * 12, 100),
          totalStars,
          totalRepos: Number(ghUser.public_repos) || 0,
          languages,
          pinnedRepos
        },
        markdownMap: {}
      });
    } catch (e: any) {
      return NextResponse.json(
        { ok: false, error: e?.message || 'Failed to extract GitHub user data' },
        { status: 500 }
      );
    }
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error?.message || 'Server error' }, { status: 500 });
  }
}
