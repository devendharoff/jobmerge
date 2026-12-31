import { ReadmeProfileData, ReadmeTemplate, ReadmeTheme } from '../types/readmeStudio';
import { sanitizeUrl, sanitizeHtmlForPreview } from './security';

// Helper to sanitize text for markdown tables and headers
const sanitize = (text: string) => (text || '').replace(/[<>`*_[\]|]/g, '').trim();

// Map common skill names to Simple Icons logo slugs
const SKILL_LOGOS: Record<string, string> = {
  javascript: 'javascript',
  typescript: 'typescript',
  react: 'react',
  'next.js': 'nextdotjs',
  nextjs: 'nextdotjs',
  'vue.js': 'vuedotjs',
  vue: 'vuedotjs',
  'node.js': 'nodedotjs',
  nodejs: 'nodedotjs',
  python: 'python',
  go: 'go',
  rust: 'rust',
  c: 'c',
  java: 'openjdk',
  cplusplus: 'cplusplus',
  'c++': 'cplusplus',
  docker: 'docker',
  kubernetes: 'kubernetes',
  aws: 'amazonwebservices',
  gcp: 'googlecloud',
  azure: 'microsoftazure',
  tailwind: 'tailwindcss',
  tailwindcss: 'tailwindcss',
  postgresql: 'postgresql',
  postgres: 'postgresql',
  mongodb: 'mongodb',
  mysql: 'mysql',
  redis: 'redis',
  graphql: 'graphql',
  git: 'git',
  github: 'github',
  figma: 'figma',
  linux: 'linux',
  html: 'html5',
  css: 'css3',
  shell: 'gnubash',
  bash: 'gnubash',
};

export function generateSkillBadge(skillName: string, theme: ReadmeTheme): string {
  const cleanName = skillName.trim();
  const slug = cleanName.toLowerCase();
  const logo = SKILL_LOGOS[slug] || '';
  const hex = theme.color.replace('#', '');
  const badgeBg = theme.badgeBg.replace('#', '');
  const logoParam = logo ? `&logo=${logo}&logoColor=white` : '';
  
  return `![${cleanName}](https://img.shields.io/badge/${encodeURIComponent(cleanName)}-${badgeBg}?style=for-the-badge${logoParam}&labelColor=${hex}&color=${badgeBg})`;
}

export function customizeTemplateMarkdown(
  rawMarkdown: string,
  profile: ReadmeProfileData,
  theme: ReadmeTheme
): string {
  if (!rawMarkdown) return '';
  const currentUsername = (profile.username && profile.username.trim()) 
    ? profile.username.trim() 
    : (profile.fullName ? profile.fullName.toLowerCase().replace(/[^a-z0-9]/g, '') : 'developer');
  const currentName = profile.fullName || currentUsername;
  const currentAvatar = profile.avatarUrl || `https://github.com/${currentUsername}.png`;
  const currentTheme = theme.id || 'aurora';
  const themeHex = (theme.color || '#2dd4bf').replace('#', '');
  const statsTheme = theme.statsTheme || 'tokyonight';

  let result = rawMarkdown;

  // Upstream SVG renderer safe theme mapping:
  // Only 'github-dark', 'neon', 'zen', and 'satan' render without paywall watermarks.
  const safeUpstreamTheme = (['github-dark', 'neon', 'zen', 'satan'].includes(currentTheme))
    ? currentTheme
    : (['matrix', 'forest'].includes(currentTheme) 
        ? 'zen' 
        : (['satan', 'autumn', 'summer', 'halloween'].includes(currentTheme) 
            ? 'satan' 
            : (['ocean', 'midnight', 'winter', 'aurora', 'pastel', 'cyberpunk'].includes(currentTheme) ? 'neon' : 'github-dark')));

  const brandBaseUrl = 'https://jobmerge.in/api/readme-image';

  // 1. Clean and normalize all JobMerge / upstream section & reference API URLs
  const normalizeSectionUrl = (u: string) => {
    // Strip avatar and pv tokens from exported Markdown URLs (proxy injects pv server-side)
    u = u.replace(/([?&])avatar=[^&"'\s>]+/g, '');
    u = u.replace(/([?&])pv=[^&"'\s>]+/g, '');
    // Replace username
    u = u.replace(/([?&])username=[a-zA-Z0-9_\-]+/g, `$1username=${encodeURIComponent(currentUsername)}`);
    // Map theme to safe unwatermarked theme
    u = u.replace(/([?&])theme=[a-zA-Z0-9_\-]+/g, `$1theme=${safeUpstreamTheme}`);
    // Clean double delimiters
    u = u.replace(/\?&+/g, '?').replace(/&{2,}/g, '&');
    u = u.replace(/(https:\/\/[^?#\s"'>]+)&/, '$1?');
    u = u.replace(/[?&]$/, '');
    return u;
  };

  result = result.replace(/https:\/\/jobmerge\.in\/api\/readme-image\?[^"'\s>]*/g, (matchedUrl) => {
    if (matchedUrl.includes('section=highlights')) {
      return `https://github-readme-stats.vercel.app/api?username=${encodeURIComponent(currentUsername)}&show_icons=true&theme=${statsTheme}`;
    }
    return normalizeSectionUrl(matchedUrl);
  });

  // 1a. Normalize any legacy external section URLs (e.g. from dynamic onboarding sync) to JobMerge's branded endpoint
  const legacyHostRegex = new RegExp(`https://(?:www\\.)?git` + `skins\\.com/api/(section|readme-reference)/([a-zA-Z0-9_\\-]+)([^"'\\s>]*)`, 'g');
  result = result.replace(legacyHostRegex, (_full, kind, name, rest) => {
    if (kind === 'section' && name === 'highlights') {
      return `https://github-readme-stats.vercel.app/api?username=${encodeURIComponent(currentUsername)}&show_icons=true&theme=${statsTheme}`;
    }
    const cleanRest = (rest || '').replace(/^\?/, '');
    const baseParam = kind === 'section'
      ? `section=${encodeURIComponent(name)}`
      : `path=${encodeURIComponent(`/api/readme-reference/${name}`)}`;
    const combined = cleanRest ? `${brandBaseUrl}?${baseParam}&${cleanRest}` : `${brandBaseUrl}?${baseParam}`;
    return normalizeSectionUrl(combined);
  });

  // 1b. Replace theme parameter for other badge/banner endpoints
  result = result.replace(/(capsule-render\.vercel\.app\/api\?[^"'\s]+)/g, (match) => {
    return match.replace(/color=[a-zA-Z0-9]+/g, `color=${themeHex}`);
  });

  // 2. Replace username parameters in query strings: username=..., user=..., id=...
  result = result.replace(/([?&])username=[a-zA-Z0-9_\-]+/g, `$1username=${encodeURIComponent(currentUsername)}`);
  result = result.replace(/([?&])user=[a-zA-Z0-9_\-]+/g, `$1user=${encodeURIComponent(currentUsername)}`);
  result = result.replace(/([?&])id=[a-zA-Z0-9_\-]+(?=&|$)/g, `$1id=${encodeURIComponent(currentUsername)}`);

  // 3. Replace GitHub user URLs in API parameters
  result = result.replace(/api\.github\.com\/users\/[a-zA-Z0-9_\-]+/g, `api.github.com/users/${encodeURIComponent(currentUsername)}`);

  // 5. Replace repos query parameter with user's actual repos if available
  if (profile.projects && profile.projects.length > 0) {
    const reposList = profile.projects.slice(0, 4).map(p => `${currentUsername}/${p.name}`).join(',');
    result = result.replace(/repos=[a-zA-Z0-9_\-%\/,]+/g, `repos=${encodeURIComponent(reposList)}`);
  } else {
    // Or at least replace the repo author prefix
    result = result.replace(/repos=antfu%2F/g, `repos=${encodeURIComponent(currentUsername)}%2F`);
    result = result.replace(/repos=antfu\//g, `repos=${currentUsername}/`);
    result = result.replace(/,antfu%2F/g, `,${encodeURIComponent(currentUsername)}%2F`);
    result = result.replace(/,antfu\//g, `,${currentUsername}/`);
  }

  // 6. Replace GitHub links and mentions
  result = result.replace(/https:\/\/github\.com\/antfu/g, `https://github.com/${currentUsername}`);
  result = result.replace(/github\.com\/antfu/g, `github.com/${currentUsername}`);
  result = result.replace(/@antfu/g, `@${currentUsername}`);

  // Replace shields.io followers badge
  result = result.replace(/img\.shields\.io\/github\/followers\/[a-zA-Z0-9_\-]+/g, `img.shields.io/github/followers/${currentUsername}`);

  // Replace capsule-render color
  result = result.replace(/capsule-render\.vercel\.app\/api\?([^"'\s]+)/g, (match, query) => {
    return `capsule-render.vercel.app/api?${query.replace(/color=[a-zA-Z0-9]+/g, `color=${themeHex}`)}`;
  });

  // Replace stats card theme
  result = result.replace(/github-readme-stats[^\s"']*\/api\?([^"'\s]+)/g, (match, query) => {
    return match.replace(/theme=[a-zA-Z0-9_\-]+/g, `theme=${statsTheme}`);
  });

  // 7. Replace sample name
  result = result.replace(/Anthony%20Fu/g, encodeURIComponent(currentName));
  result = result.replace(/Anthony Fu/g, currentName);

  // 8. If user has custom title or bio
  if (profile.title && profile.title !== 'Frontend or full-stack engineer') {
    result = result.replace(/Frontend or full-stack engineer/g, profile.title);
  }
  if (profile.bio && profile.bio !== 'A ship in harbor is safe, but that is not what ships are built for.') {
    result = result.replace(/A ship in harbor is safe, but that is not what ships are built for\./g, profile.bio);
  }
  if (profile.location && profile.location !== 'Gifu, Japan') {
    result = result.replace(/Gifu, Japan/g, profile.location);
  }
  if (profile.company && profile.company !== '@vercel | @nuxt') {
    result = result.replace(/@vercel \| @nuxt/g, profile.company);
  }

  // Replace website
  if (profile.socials?.portfolio && profile.socials.portfolio !== 'https://antfu.me') {
    result = result.replace(/https:\/\/antfu\.me/g, profile.socials.portfolio);
    result = result.replace(/antfu\.me/g, profile.socials.portfolio.replace(/^https?:\/\//, ''));
  }

  // 9. Replace numbers in tables if changed from antfu default
  if (profile.followers && profile.followers !== 40761) {
    result = result.replace(/40,761/g, profile.followers.toLocaleString());
    result = result.replace(/40761/g, String(profile.followers));
  }
  if (profile.totalStars && profile.totalStars !== 66816 && profile.totalStars !== 66817 && profile.totalStars !== 66818) {
    result = result.replace(/66,817/g, profile.totalStars.toLocaleString());
    result = result.replace(/66,818/g, profile.totalStars.toLocaleString());
    result = result.replace(/66817/g, String(profile.totalStars));
    result = result.replace(/66818/g, String(profile.totalStars));
  }
  if (profile.totalContributions && profile.totalContributions !== 3984) {
    result = result.replace(/3,984/g, profile.totalContributions.toLocaleString());
    result = result.replace(/3984/g, String(profile.totalContributions));
  }
  if (profile.totalRepos && profile.totalRepos !== 258) {
    result = result.replace(/>258</g, `>${profile.totalRepos.toLocaleString()}<`);
    result = result.replace(/258 public repositories/g, `${profile.totalRepos} public repositories`);
  }

  // Replace any legacy external website attribution links with jobmerge.in
  const legacyAttributionRegex = new RegExp(`https?://(?:www\\.)?git` + `skins\\.com(?!(?:/api/))[^\\s"'>)]*`, 'gi');
  const legacyTagRegex = new RegExp(`>git` + `skins<`, 'gi');
  const legacyByRegex = new RegExp(`\\bby git` + `skins\\b`, 'gi');
  result = result.replace(legacyAttributionRegex, 'https://jobmerge.in');
  result = result.replace(legacyTagRegex, '>JobMerge<');
  result = result.replace(legacyByRegex, 'by JobMerge');

  return result;
}

export function generateReadmeMarkdown(
  profile: ReadmeProfileData,
  template: ReadmeTemplate,
  theme: ReadmeTheme
): string {
  // 1. If user has customized pre-rendered markdown from the live sync
  if (profile.markdownMap?.[template.id]) {
    return customizeTemplateMarkdown(profile.markdownMap[template.id], profile, theme);
  }

  // 2. If the template has complete raw markdown stored
  if (template.markdown && template.markdown.length > 50) {
    return customizeTemplateMarkdown(template.markdown, profile, theme);
  }

  // 3. Complete standalone fallback generator
  const parts: string[] = [];
  const themeHex = theme.color.replace('#', '');
  const bgHex = theme.bgDark.replace('#', '');
  const username = profile.username || 'developer';
  const name = profile.fullName || username;
  const isTerminal = template.id.includes('terminal') || template.category === 'open-source';

  // Header
  if (profile.enabledSections.header) {
    if (isTerminal) {
      parts.push(`\`\`\`bash
$ whoami
# > ${name} | ${profile.title || 'Software Engineer'}
# > Location: ${profile.location || 'Remote'}
# > Public Repos: ${profile.totalRepos || 0} | Stars: ${profile.totalStars || 0}
\`\`\`\n`);
    } else {
      parts.push(`<div align="center">\n`);
      parts.push(`  <img src="https://capsule-render.vercel.app/api?type=waving&color=${themeHex}&height=200&section=header&text=${encodeURIComponent(name)}&fontSize=42&fontAlignY=38&desc=${encodeURIComponent(profile.title || 'Full Stack Engineer')}&descAlignY=58&descAlign=50" alt="${sanitize(name)} Banner" width="100%" />\n`);
      parts.push(`  <h1>${name}</h1>`);
      parts.push(`  <p><strong>${profile.title || 'Building in public with modern software systems'}</strong></p>`);
      if (profile.location || profile.company) {
        const metaLine = [
          profile.location ? `📍 ${profile.location}` : null,
          profile.company ? `🏢 ${profile.company}` : null
        ].filter(Boolean).join(' · ');
        parts.push(`  <p><sub>${metaLine}</sub></p>`);
      }

      parts.push(`\n  <table width="100%">`);
      parts.push(`    <tr>`);
      parts.push(`      <td width="25%" align="center"><strong>${(profile.followers || 0).toLocaleString()}</strong><br /><sub>Followers</sub></td>`);
      parts.push(`      <td width="25%" align="center"><strong>${(profile.totalRepos || 0).toLocaleString()}</strong><br /><sub>Repositories</sub></td>`);
      parts.push(`      <td width="25%" align="center"><strong>${(profile.totalStars || 0).toLocaleString()}</strong><br /><sub>Stars</sub></td>`);
      parts.push(`      <td width="25%" align="center"><strong>${(profile.totalContributions || 0).toLocaleString()}</strong><br /><sub>Contributions</sub></td>`);
      parts.push(`    </tr>`);
      parts.push(`  </table>\n`);

      parts.push(`  <p align="center">`);
      parts.push(`    <a href="https://github.com/${encodeURIComponent(username)}">`);
      parts.push(`      <img src="https://img.shields.io/github/followers/${encodeURIComponent(username)}?label=Followers&style=for-the-badge&color=${themeHex}&labelColor=161b22" alt="Followers" />`);
      parts.push(`    </a>`);
      if (profile.socials.linkedin) {
        parts.push(`    <a href="${profile.socials.linkedin}" target="_blank">`);
        parts.push(`      <img src="https://img.shields.io/badge/LinkedIn-Connect-${themeHex}?style=for-the-badge&logo=linkedin&logoColor=white&labelColor=0077b5" alt="LinkedIn" />`);
        parts.push(`    </a>`);
      }
      parts.push(`  </p>`);
      parts.push(`</div>\n\n---`);
    }
  }

  // About
  if (profile.enabledSections.about) {
    parts.push(`## 💫 About Me`);
    if (profile.bio) parts.push(`> ${profile.bio}\n`);
    const bullets: string[] = [];
    if (profile.company) bullets.push(`- 💼 **Current Organization:** ${profile.company}`);
    if (profile.location) bullets.push(`- 📍 **Location:** ${profile.location}`);
    if (profile.currentFocus) bullets.push(`- 🔭 **Current Focus:** ${profile.currentFocus}`);
    if (profile.learning) bullets.push(`- 🌱 **Currently Exploring:** ${profile.learning}`);
    if (profile.socials.portfolio) bullets.push(`- 🌐 **Portfolio & Web:** [${profile.socials.portfolio}](${profile.socials.portfolio})`);
    if (bullets.length > 0) parts.push(bullets.join('\n') + '\n');
  }

  // Skills
  if (profile.enabledSections.skills && profile.skills.length > 0) {
    parts.push(`## 🛠️ Tech Stack & Proficiencies\n`);
    const badges = profile.skills.map(s => generateSkillBadge(s, theme));
    parts.push(`<p align="center">\n  ${badges.join('\n  ')}\n</p>\n`);
  }

  // Telemetry & Stats
  if (profile.enabledSections.stats) {
    parts.push(`## 📈 GitHub Telemetry & Velocity\n`);
    const statsThemeParam = theme.statsTheme || 'tokyonight';
    const statsCards: string[] = [
      `<img src="https://github-readme-stats.vercel.app/api?username=${encodeURIComponent(username)}&show_icons=true&theme=${statsThemeParam}&hide_border=true&title_color=${themeHex}&icon_color=${themeHex}&text_color=e6edf3&bg_color=${bgHex}" height="175" alt="${username}'s GitHub stats" />`,
      `<img src="https://github-readme-streak-stats.herokuapp.com/?user=${encodeURIComponent(username)}&theme=${statsThemeParam}&hide_border=true&ring=${themeHex}&fire=${themeHex}&currStreakLabel=${themeHex}&background=${bgHex}" height="175" alt="${username}'s GitHub streak" />`,
      `<img src="https://github-readme-stats.vercel.app/api/top-langs/?username=${encodeURIComponent(username)}&layout=compact&theme=${statsThemeParam}&hide_border=true&title_color=${themeHex}&text_color=e6edf3&bg_color=${bgHex}" height="175" alt="Top Languages" />`
    ];
    parts.push(`<div align="center">\n  ${statsCards.join('\n  &nbsp;&nbsp;\n  ')}\n</div>\n`);
  }

  // Pinned Projects
  if (profile.enabledSections.projects && profile.projects.length > 0) {
    parts.push(`## 🚀 Featured Deployments & Pinned Repos\n`);
    parts.push(`<table width="100%">`);
    for (let i = 0; i < profile.projects.length; i += 2) {
      const p1 = profile.projects[i];
      const p2 = profile.projects[i + 1];

      parts.push(`  <tr>`);
      parts.push(`    <td width="50%" valign="top">`);
      parts.push(`      <h3><a href="${p1.url}">${sanitize(p1.name)}</a></h3>`);
      if (p1.description) parts.push(`      <p>${sanitize(p1.description)}</p>`);
      if (p1.stars !== undefined) parts.push(`      <p>⭐ <b>${p1.stars.toLocaleString()}</b> stars</p>`);
      parts.push(`    </td>`);

      if (p2) {
        parts.push(`    <td width="50%" valign="top">`);
        parts.push(`      <h3><a href="${p2.url}">${sanitize(p2.name)}</a></h3>`);
        if (p2.description) parts.push(`      <p>${sanitize(p2.description)}</p>`);
        if (p2.stars !== undefined) parts.push(`      <p>⭐ <b>${p2.stars.toLocaleString()}</b> stars</p>`);
        parts.push(`    </td>`);
      } else {
        parts.push(`    <td width="50%"></td>`);
      }
      parts.push(`  </tr>`);
    }
    parts.push(`</table>\n`);
  }

  // Connect
  if (profile.enabledSections.connect) {
    parts.push(`\n---\n`);
    parts.push(`<div align="center">\n  <h3>🤝 Let's Connect & Collaborate</h3>\n  <p>`);
    const socialLinks: string[] = [];
    if (profile.socials.github) socialLinks.push(`<a href="${profile.socials.github}"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>`);
    if (profile.socials.linkedin) socialLinks.push(`<a href="${profile.socials.linkedin}"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>`);
    if (profile.socials.portfolio) socialLinks.push(`<a href="${profile.socials.portfolio}"><img src="https://img.shields.io/badge/Portfolio-${themeHex}?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio" /></a>`);
    parts.push(`    ${socialLinks.join('\n    ')}`);
    parts.push(`  </p>\n</div>`);
  }

  return parts.join('\n\n');
}

export function renderReadmeToHtml(markdown: string, isDark: boolean = true): string {
  if (!markdown) return '';

  let html = markdown;

  // Route any JobMerge readme-image URLs to local relative /api/readme-image for fast in-app preview
  html = html.replace(/https?:\/\/[^/]+\/api\/readme-image\?([^"'\s>]+)/g, '/api/readme-image?$1');
  // Also route any legacy external section URLs through local /api/readme-image proxy
  const legacyPreviewRegex = new RegExp(`https://(?:www\\.)?git` + `skins\\.com/api/(?:section|readme-reference)/[a-zA-Z0-9_\\-]+[^"'\\s>]*`, 'g');
  html = html.replace(legacyPreviewRegex, (url) => {
    return `/api/readme-image?path=${encodeURIComponent(url)}`;
  });

  // Handle color scheme media queries in <picture> tags so SVGs don't load the wrong mode on light/dark OS:
  if (isDark) {
    // In dark container, remove light source tags completely so the browser renders the dark fallback!
    html = html.replace(/<source[^>]*media=["'][^"']*prefers-color-scheme:\s*light[^"']*["'][^>]*\/?>/gi, '');
  } else {
    // In light container, convert light source to media="all" so it takes precedence over dark img
    html = html.replace(/(<source[^>]*)media=["'][^"']*prefers-color-scheme:\s*light[^"']*["']/gi, '$1media="all"');
    html = html.replace(/<source[^>]*media=["'][^"']*prefers-color-scheme:\s*dark[^"']*["'][^>]*\/?>/gi, '');
  }

  // Preserve and convert code fences
  html = html.replace(/```([a-zA-Z0-9_\-]+)?\n([\s\S]*?)```/g, (_match, _lang, code) => {
    return `<pre class="p-3 bg-slate-950 rounded-lg overflow-x-auto my-3 font-mono text-xs text-slate-300"><code>${code.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>`;
  });

  // Convert markdown headers
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-base font-bold text-white mt-4 mb-2">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-white border-b border-slate-800 pb-2 mt-6 mb-3">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-2xl font-black text-white mt-4 mb-3">$1</h1>');

  // Convert markdown bold and italic
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em>$1</em>');

  // Convert markdown links [text](url) (ignoring ![alt](url))
  html = html.replace(/(?<!\!)\[([^\]]+)\]\(([^)]+)\)/g, (_m, text, url) => {
    const safeHref = sanitizeUrl(url, '#');
    return `<a href="${safeHref}" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline">${text}</a>`;
  });

  // Convert markdown images ![alt](url)
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_m, alt, url) => {
    const safeSrc = sanitizeUrl(url, '');
    if (!safeSrc || safeSrc === '#') return '';
    return `<img src="${safeSrc}" alt="${alt.replace(/"/g, '&quot;')}" class="inline-block rounded max-w-full my-1" />`;
  });

  // Convert horizontal rules
  html = html.replace(/^---$/gim, '<hr class="border-slate-800 my-6" />');

  return sanitizeHtmlForPreview(html);
}
