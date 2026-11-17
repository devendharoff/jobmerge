import { ReadmeProfileData, ReadmeTemplate, ReadmeTheme } from '../types/readmeStudio';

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

export function generateReadmeMarkdown(
  profile: ReadmeProfileData,
  template: ReadmeTemplate,
  theme: ReadmeTheme
): string {
  // If we have a pre-generated template markdown from the user sync, we can apply dynamic theme replacements:
  const rawPreTemplate = profile.markdownMap?.[template.id] || template.markdown;
  if (rawPreTemplate && rawPreTemplate.length > 50) {
    // Replace theme query params to support instantaneous 1-click theme changing
    let dynamicMarkdown = rawPreTemplate.replace(/theme=[a-zA-Z0-9_\-]+/g, `theme=${theme.id}`);
    return dynamicMarkdown;
  }

  const parts: string[] = [];
  const themeHex = theme.color.replace('#', '');
  const bgHex = theme.bgDark.replace('#', '');
  const username = profile.username || 'developer';
  const name = profile.fullName || username;
  const isTerminal = template.id.includes('terminal') || template.category === 'open-source';

  // 1. HEADER HERO BANNER & IDENTITY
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

      // Quick 4-box stat table (GitSkins signature layout)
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

  // 2. ABOUT & CAREER FOCUS
  if (profile.enabledSections.about) {
    if (isTerminal) {
      parts.push(`### 🖥️ \`cat /etc/bio.txt\``);
    } else {
      parts.push(`## 💫 About Me`);
    }

    if (profile.bio) {
      parts.push(`> ${profile.bio}\n`);
    }

    const bullets: string[] = [];
    if (profile.company) bullets.push(`- 💼 **Current Organization:** ${profile.company}`);
    if (profile.location) bullets.push(`- 📍 **Location:** ${profile.location}`);
    if (profile.currentFocus) bullets.push(`- 🔭 **Current Focus:** ${profile.currentFocus}`);
    if (profile.learning) bullets.push(`- 🌱 **Currently Exploring:** ${profile.learning}`);
    if (profile.socials.portfolio) bullets.push(`- 🌐 **Portfolio & Web:** [${profile.socials.portfolio}](${profile.socials.portfolio})`);
    if (profile.socials.email) bullets.push(`- 📬 **Get In Touch:** [${profile.socials.email}](mailto:${profile.socials.email})`);

    if (bullets.length > 0) {
      parts.push(bullets.join('\n') + '\n');
    }
  }

  // 3. SKILLS / TECH STACK
  if (profile.enabledSections.skills && profile.skills.length > 0) {
    if (isTerminal) {
      parts.push(`### ⚡ \`cat /usr/bin/tech-stack.sh\``);
    } else {
      parts.push(`## 🛠️ Tech Stack & Proficiencies\n`);
    }

    const badges = profile.skills.map(s => generateSkillBadge(s, theme));
    parts.push(`<p align="${isTerminal ? 'left' : 'center'}">\n  ${badges.join('\n  ')}\n</p>\n`);
  }

  // 4. STATS TELEMETRY & ACTIVITY
  if (profile.enabledSections.stats) {
    if (isTerminal) {
      parts.push(`### 📊 \`sysinfo --github-telemetry\``);
    } else {
      parts.push(`## 📈 GitHub Telemetry & Velocity\n`);
    }

    const statsCards: string[] = [];
    const statsThemeParam = theme.statsTheme || 'tokyonight';

    if (profile.statsConfig.showStatsCard) {
      statsCards.push(
        `<img src="https://github-readme-stats.vercel.app/api?username=${encodeURIComponent(username)}&show_icons=true&theme=${statsThemeParam}&hide_border=true&title_color=${themeHex}&icon_color=${themeHex}&text_color=e6edf3&bg_color=${bgHex}" height="175" alt="${username}'s GitHub stats" />`
      );
    }

    if (profile.statsConfig.showStreak) {
      statsCards.push(
        `<img src="https://github-readme-streak-stats.herokuapp.com/?user=${encodeURIComponent(username)}&theme=${statsThemeParam}&hide_border=true&ring=${themeHex}&fire=${themeHex}&currStreakLabel=${themeHex}&background=${bgHex}" height="175" alt="${username}'s GitHub streak" />`
      );
    }

    if (profile.statsConfig.showTopLanguages) {
      statsCards.push(
        `<img src="https://github-readme-stats.vercel.app/api/top-langs/?username=${encodeURIComponent(username)}&layout=compact&theme=${statsThemeParam}&hide_border=true&title_color=${themeHex}&text_color=e6edf3&bg_color=${bgHex}" height="175" alt="Top Languages" />`
      );
    }

    if (statsCards.length > 0) {
      parts.push(`<div align="center">\n  ${statsCards.join('\n  &nbsp;&nbsp;\n  ')}\n</div>\n`);
    }

    if (profile.statsConfig.showHeatmap) {
      parts.push(
        `<div align="center">\n  <img src="https://github-readme-activity-graph.vercel.app/graph?username=${encodeURIComponent(username)}&theme=react-dark&color=${themeHex}&line=${themeHex}&point=${themeHex}&area=true&hide_border=true" width="100%" alt="Contribution Graph" />\n</div>\n`
      );
    }
  }

  // 5. FEATURED / PINNED REPOSITORIES
  if (profile.enabledSections.projects && profile.projects.length > 0) {
    if (isTerminal) {
      parts.push(`### 🚀 \`git log --branches --pinned\``);
    } else {
      parts.push(`## 🚀 Featured Deployments & Pinned Repos\n`);
    }

    parts.push(`<table width="100%">`);
    for (let i = 0; i < profile.projects.length; i += 2) {
      const p1 = profile.projects[i];
      const p2 = profile.projects[i + 1];

      parts.push(`  <tr>`);
      parts.push(`    <td width="50%" valign="top">`);
      parts.push(`      <h3><a href="${p1.url}">${sanitize(p1.name)}</a></h3>`);
      if (p1.description) parts.push(`      <p>${sanitize(p1.description)}</p>`);
      if (p1.stars !== undefined) parts.push(`      <p>⭐ <b>${p1.stars.toLocaleString()}</b> stars</p>`);
      if (p1.tech && p1.tech.length > 0) {
        parts.push(`      <p><code>${p1.tech.join('</code> · <code>')}</code></p>`);
      }
      parts.push(`    </td>`);

      if (p2) {
        parts.push(`    <td width="50%" valign="top">`);
        parts.push(`      <h3><a href="${p2.url}">${sanitize(p2.name)}</a></h3>`);
        if (p2.description) parts.push(`      <p>${sanitize(p2.description)}</p>`);
        if (p2.stars !== undefined) parts.push(`      <p>⭐ <b>${p2.stars.toLocaleString()}</b> stars</p>`);
        if (p2.tech && p2.tech.length > 0) {
          parts.push(`      <p><code>${p2.tech.join('</code> · <code>')}</code></p>`);
        }
        parts.push(`    </td>`);
      } else {
        parts.push(`    <td width="50%"></td>`);
      }
      parts.push(`  </tr>`);
    }
    parts.push(`</table>\n`);
  }

  // 6. ARCHITECTURE DIAGRAM (Mermaid)
  if (profile.enabledSections.architecture && profile.architectureDiagram?.enabled) {
    parts.push(`## 🏛️ System Architecture: \`${sanitize(profile.architectureDiagram.repoName || 'Primary Repository')}\`\n`);
    if (profile.architectureDiagram.explanation) {
      parts.push(`> ${profile.architectureDiagram.explanation}\n`);
    }
    parts.push(`\`\`\`mermaid
${profile.architectureDiagram.mermaidSyntax || `graph TD
  Client[Web Client] --> Gateway[API Gateway / Edge Router]
  Gateway --> Service[Core Application Microservice]
  Service --> Cache[(Redis Cache)]
  Service --> DB[(PostgreSQL Main)]`}
\`\`\`\n`);
  }

  // 7. HIGHLIGHTS & IMPACT
  if (profile.enabledSections.highlights && profile.achievements && profile.achievements.length > 0) {
    parts.push(`## 🏆 Key Milestones & Impact\n`);
    profile.achievements.forEach(ach => {
      parts.push(`- ⭐ ${ach}`);
    });
    parts.push('');
  }

  // 8. CONNECT / SOCIALS FOOTER
  if (profile.enabledSections.connect) {
    parts.push(`\n---\n`);
    parts.push(`<div align="center">\n  <h3>🤝 Let's Connect & Collaborate</h3>\n  <p>`);
    
    const socialLinks: string[] = [];
    if (profile.socials.github) {
      socialLinks.push(`<a href="${profile.socials.github}" target="_blank"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>`);
    }
    if (profile.socials.linkedin) {
      socialLinks.push(`<a href="${profile.socials.linkedin}" target="_blank"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>`);
    }
    if (profile.socials.portfolio) {
      socialLinks.push(`<a href="${profile.socials.portfolio}" target="_blank"><img src="https://img.shields.io/badge/Portfolio-${themeHex}?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio" /></a>`);
    }
    if (profile.socials.twitter) {
      socialLinks.push(`<a href="${profile.socials.twitter}" target="_blank"><img src="https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white" alt="Twitter" /></a>`);
    }
    if (profile.socials.email) {
      socialLinks.push(`<a href="mailto:${profile.socials.email}"><img src="https://img.shields.io/badge/Email-${themeHex}?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>`);
    }

    parts.push(`    ${socialLinks.join('\n    ')}`);
    parts.push(`  </p>`);
    parts.push(`  <br/>`);
    parts.push(`  <sub>Crafted with <a href="https://jobmerge.com">JobMerge README Studio</a> • Template: <b>${template.label}</b> • Skin: <b>${theme.name}</b></sub>`);
    parts.push(`</div>`);
  }

  return parts.join('\n\n');
}
