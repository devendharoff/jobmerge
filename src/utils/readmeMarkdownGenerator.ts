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
  const parts: string[] = [];
  const themeHex = theme.color.replace('#', '');
  const bgHex = theme.bgDark.replace('#', '');
  const username = profile.username || 'developer';
  const name = profile.fullName || username;
  const isTerminal = template.id.includes('terminal') || template.category === 'open-source';
  const isRecruiter = template.category === 'recruiter' || template.id === 'case-file';
  const isCreative = template.category === 'creative';

  // 1. HEADER SECTION
  if (profile.enabledSections.header) {
    if (isTerminal) {
      parts.push(`\`\`\`bash
$ whoami
# > ${name} | ${profile.title || 'Full Stack Engineer'}
# > Location: ${profile.location || 'Remote'}
# > Status: Building ambitious software
\`\`\`\n`);
    } else {
      parts.push(`<div align="center">\n`);
      parts.push(`  <img src="https://capsule-render.vercel.app/api?type=waving&color=${themeHex}&height=200&section=header&text=${encodeURIComponent(name)}&fontSize=42&fontAlignY=38&desc=${encodeURIComponent(profile.title || 'Full Stack Software Engineer')}&descAlignY=58&descAlign=50" alt="${sanitize(name)} Banner" width="100%" />\n`);
      parts.push(`  \n  <p align="center">`);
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

  // 2. ABOUT SECTION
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
    if (profile.company) bullets.push(`- 💼 **Current Role:** ${profile.company}`);
    if (profile.location) bullets.push(`- 📍 **Based In:** ${profile.location}`);
    if (profile.currentFocus) bullets.push(`- 🔭 **Current Focus:** ${profile.currentFocus}`);
    if (profile.learning) bullets.push(`- 🌱 **Currently Exploring:** ${profile.learning}`);
    if (profile.socials.portfolio) bullets.push(`- 🌐 **Portfolio & Case Studies:** [${profile.socials.portfolio}](${profile.socials.portfolio})`);
    if (profile.socials.email) bullets.push(`- 📬 **Reach Me At:** [${profile.socials.email}](mailto:${profile.socials.email})`);

    if (bullets.length > 0) {
      parts.push(bullets.join('\n') + '\n');
    }
  }

  // 3. SKILLS / TECH STACK SECTION
  if (profile.enabledSections.skills && profile.skills.length > 0) {
    if (isTerminal) {
      parts.push(`### ⚡ \`cat /usr/bin/tech-stack.sh\``);
    } else {
      parts.push(`## 🛠️ Tech Stack & Proficiencies\n`);
    }

    const badges = profile.skills.map(s => generateSkillBadge(s, theme));
    parts.push(`<p align="${isTerminal ? 'left' : 'center'}">\n  ${badges.join('\n  ')}\n</p>\n`);
  }

  // 4. STATS & STREAK SECTION
  if (profile.enabledSections.stats) {
    if (isTerminal) {
      parts.push(`### 📊 \`sysinfo --github-metrics\``);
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

  // 5. FEATURED PROJECTS SECTION
  if (profile.enabledSections.projects && profile.projects.length > 0) {
    if (isTerminal) {
      parts.push(`### 🚀 \`git log --branches --projects\``);
    } else {
      parts.push(`## 🚀 Featured Deployments & Projects\n`);
    }

    for (const proj of profile.projects) {
      const projTitle = proj.url ? `### [${sanitize(proj.name)}](${proj.url})` : `### ${sanitize(proj.name)}`;
      parts.push(`${projTitle}`);
      if (proj.description) {
        parts.push(`${proj.description}\n`);
      }
      if (proj.tech && proj.tech.length > 0) {
        const techBadges = proj.tech.map(t => `\`${t}\``).join(' • ');
        parts.push(`**Stack:** ${techBadges}\n`);
      }
    }
  }

  // 6. ARCHITECTURE DIAGRAM SECTION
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

  // 7. HIGHLIGHTS & ACHIEVEMENTS SECTION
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
