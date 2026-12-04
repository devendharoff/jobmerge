import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  Table,
  TableRow,
  TableCell,
  WidthType
} from 'docx';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { getTemplateArchetype } from '../components/goresume/GoResumeTemplateRenderer';

export interface ResumeExportData {
  personal: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    github?: string;
    linkedin?: string;
    portfolio?: string;
  };
  summary: string;
  skills: {
    languages?: string;
    frameworks?: string;
    tools?: string;
    competencies?: string;
    databases?: string;
    [key: string]: any;
  } | any;
  experience: Array<{
    company: string;
    role: string;
    dates: string;
    description: string;
    technologies?: string;
    location?: string;
  }>;
  education: Array<{
    school: string;
    degree: string;
    year: string;
    gpa?: string;
    coursework?: string;
  }>;
  projects: Array<{
    title: string;
    technologies?: string;
    description: string;
    url?: string;
  }>;
  certifications?: string[];
  targetRole?: string;
  targetCompany?: string;
}

export interface ResumeExportSettings {
  paperSize: 'A4' | 'LETTER';
  margins: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
  bodyFontSize: number;
}

/**
 * Builds a valid, standard Microsoft Word (.docx) binary document
 * with user details embedded into the document properties/metadata.
 */
export async function generateResumeDocxBlob(
  data: ResumeExportData,
  settings: ResumeExportSettings,
  userProfile?: { name?: string; email?: string },
  template?: any,
  accentColor?: string
): Promise<{ blob: Blob; fileName: string }> {
  const userName = data.personal.name || userProfile?.name || 'Candidate';
  const roleTitle = data.personal.title || data.targetRole || 'Professional';
  const fileName = `${userName.replace(/[^a-zA-Z0-9_\-]/g, '_')}_Resume.docx`;

  const topDxa = Math.round((settings.margins.top || 0.6) * 1440);
  const rightDxa = Math.round((settings.margins.right || 0.6) * 1440);
  const bottomDxa = Math.round((settings.margins.bottom || 0.6) * 1440);
  const leftDxa = Math.round((settings.margins.left || 0.6) * 1440);

  const isLetter = settings.paperSize === 'LETTER';
  const pageWidthDxa = isLetter ? 12240 : 11906; // 8.5in or 210mm
  const pageHeightDxa = isLetter ? 15840 : 16838; // 11in or 297mm

  const hexColor = (accentColor || template?.defaultColor || '#00416A').replace('#', '');

  const contactItems = [
    data.personal.phone && `Phone: ${data.personal.phone}`,
    data.personal.email && `Email: ${data.personal.email}`,
    data.personal.location && `Location: ${data.personal.location}`,
    data.personal.linkedin && `LinkedIn: ${data.personal.linkedin}`,
    data.personal.github && `GitHub: ${data.personal.github}`,
    data.personal.portfolio && `Portfolio: ${data.personal.portfolio}`
  ].filter(Boolean);

  const children: Paragraph[] = [];

  // Header: Candidate Name
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 80 },
      children: [
        new TextRun({
          text: userName,
          bold: true,
          size: 36, // 18pt
          font: 'Calibri',
          color: hexColor
        })
      ]
    })
  );

  // Subtitle / Title
  if (roleTitle) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 100 },
        children: [
          new TextRun({
            text: roleTitle,
            size: 22, // 11pt
            color: '4B5563',
            font: 'Calibri'
          })
        ]
      })
    );
  }

  // Contact line
  if (contactItems.length > 0) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 240 },
        children: [
          new TextRun({
            text: contactItems.join('   |   '),
            size: 19, // 9.5pt
            color: '64748B',
            font: 'Calibri'
          })
        ]
      })
    );
  }

  // Section Heading Helper
  const createSectionHeader = (title: string): Paragraph => {
    return new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 200, after: 100 },
      border: {
        bottom: {
          color: hexColor || 'CBD5E1',
          space: 2,
          style: BorderStyle.SINGLE,
          size: 6
        }
      },
      children: [
        new TextRun({
          text: title.toUpperCase(),
          bold: true,
          size: 23, // 11.5pt
          color: hexColor || '1E3A8A',
          font: 'Calibri'
        })
      ]
    });
  };

  // 1. Professional Summary
  if (data.summary && data.summary.trim()) {
    children.push(createSectionHeader('Professional Summary'));
    children.push(
      new Paragraph({
        spacing: { before: 60, after: 160 },
        children: [
          new TextRun({
            text: data.summary.trim(),
            size: 21, // 10.5pt
            font: 'Calibri'
          })
        ]
      })
    );
  }

  // 2. Core Competencies & Skills
  const s = data.skills;
  const hasSkills = s && (s.languages || s.frameworks || s.tools || s.competencies || s.databases);
  if (hasSkills) {
    children.push(createSectionHeader('Core Competencies & Skills'));

    const addSkillRow = (label: string, value?: string) => {
      if (!value || !value.trim()) return;
      children.push(
        new Paragraph({
          spacing: { before: 40, after: 40 },
          children: [
            new TextRun({
              text: `${label}: `,
              bold: true,
              size: 21,
              font: 'Calibri',
              color: '0F172A'
            }),
            new TextRun({
              text: value.trim(),
              size: 21,
              font: 'Calibri',
              color: '334155'
            })
          ]
        })
      );
    };

    addSkillRow('Languages', s.languages);
    addSkillRow('Frameworks & Libraries', s.frameworks);
    addSkillRow('Tools & Platforms', s.tools);
    addSkillRow('Databases', s.databases);
    addSkillRow('Methodologies & Concepts', s.competencies);
  }

  // 3. Work Experience
  if (data.experience && data.experience.length > 0) {
    children.push(createSectionHeader('Work Experience'));
    for (const exp of data.experience) {
      // Role & Company + Dates
      children.push(
        new Paragraph({
          spacing: { before: 120, after: 40 },
          children: [
            new TextRun({
              text: exp.role || 'Position',
              bold: true,
              size: 22,
              font: 'Calibri',
              color: '0F172A'
            }),
            new TextRun({
              text: ` — ${exp.company || 'Company'}`,
              bold: true,
              size: 22,
              font: 'Calibri',
              color: '334155'
            }),
            new TextRun({
              text: exp.dates ? `\t${exp.dates}` : '',
              italics: true,
              size: 20,
              font: 'Calibri',
              color: '64748B'
            })
          ]
        })
      );

      if (exp.technologies && exp.technologies.trim()) {
        children.push(
          new Paragraph({
            spacing: { before: 20, after: 60 },
            children: [
              new TextRun({
                text: `Technologies: ${exp.technologies}`,
                bold: true,
                size: 19,
                font: 'Calibri',
                color: '0F766E'
              })
            ]
          })
        );
      }

      if (exp.description) {
        const bullets = exp.description
          .split(/\r?\n/)
          .map(b => b.replace(/^[•\-\*]\s*/, '').trim())
          .filter(Boolean);

        for (const bullet of bullets) {
          children.push(
            new Paragraph({
              bullet: { level: 0 },
              spacing: { before: 20, after: 30 },
              children: [
                new TextRun({
                  text: bullet,
                  size: 21,
                  font: 'Calibri',
                  color: '334155'
                })
              ]
            })
          );
        }
      }
    }
  }

  // 4. Projects
  if (data.projects && data.projects.length > 0) {
    children.push(createSectionHeader('Key Projects'));
    for (const proj of data.projects) {
      children.push(
        new Paragraph({
          spacing: { before: 120, after: 40 },
          children: [
            new TextRun({
              text: proj.title || 'Project',
              bold: true,
              size: 22,
              font: 'Calibri',
              color: '0F172A'
            }),
            new TextRun({
              text: proj.technologies ? `\t${proj.technologies}` : '',
              italics: true,
              size: 20,
              font: 'Calibri',
              color: '0F766E'
            })
          ]
        })
      );

      if (proj.description) {
        const bullets = proj.description
          .split(/\r?\n/)
          .map(b => b.replace(/^[•\-\*]\s*/, '').trim())
          .filter(Boolean);

        for (const bullet of bullets) {
          children.push(
            new Paragraph({
              bullet: { level: 0 },
              spacing: { before: 20, after: 30 },
              children: [
                new TextRun({
                  text: bullet,
                  size: 21,
                  font: 'Calibri',
                  color: '334155'
                })
              ]
            })
          );
        }
      }
    }
  }

  // 5. Education
  if (data.education && data.education.length > 0) {
    children.push(createSectionHeader('Education'));
    for (const edu of data.education) {
      children.push(
        new Paragraph({
          spacing: { before: 100, after: 20 },
          children: [
            new TextRun({
              text: edu.degree || 'Degree',
              bold: true,
              size: 22,
              font: 'Calibri',
              color: '0F172A'
            }),
            new TextRun({
              text: edu.year ? `\t${edu.year}` : '',
              size: 20,
              font: 'Calibri',
              color: '64748B'
            })
          ]
        })
      );

      children.push(
        new Paragraph({
          spacing: { before: 0, after: edu.coursework || edu.gpa ? 20 : 60 },
          children: [
            new TextRun({
              text: edu.school || 'University',
              italics: true,
              size: 21,
              font: 'Calibri',
              color: '475569'
            }),
            new TextRun({
              text: edu.gpa ? `  |  GPA: ${edu.gpa}` : '',
              bold: true,
              size: 20,
              font: 'Calibri',
              color: '334155'
            })
          ]
        })
      );

      if (edu.coursework && edu.coursework.trim()) {
        children.push(
          new Paragraph({
            spacing: { before: 0, after: 60 },
            children: [
              new TextRun({
                text: `Relevant Coursework: ${edu.coursework}`,
                size: 19,
                font: 'Calibri',
                color: '64748B'
              })
            ]
          })
        );
      }
    }
  }

  // 6. Certifications
  if (data.certifications && data.certifications.length > 0) {
    const validCerts = data.certifications.filter(c => c && c.trim());
    if (validCerts.length > 0) {
      children.push(createSectionHeader('Certifications'));
      for (const cert of validCerts) {
        children.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { before: 20, after: 30 },
            children: [
              new TextRun({
                text: cert.trim(),
                size: 21,
                font: 'Calibri',
                color: '334155'
              })
            ]
          })
        );
      }
    }
  }

  // Document Properties / Metadata with user details
  const keywordsList = [
    'Resume',
    roleTitle,
    s?.languages,
    s?.frameworks,
    s?.tools
  ].filter(Boolean).join(', ');

  const doc = new Document({
    creator: userName,
    title: `${userName} - Resume`,
    description: `Tailored Resume for ${userName} (${data.personal.email || userProfile?.email || ''})`,
    subject: `${roleTitle} Resume`,
    keywords: keywordsList,
    lastModifiedBy: userName,
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: topDxa,
              right: rightDxa,
              bottom: bottomDxa,
              left: leftDxa
            },
            size: {
              width: pageWidthDxa,
              height: pageHeightDxa
            }
          }
        },
        children
      }
    ]
  });

  const blob = await Packer.toBlob(doc);
  return { blob, fileName };
}

/**
 * Captures the resume DOM element into a high-fidelity PDF file
 * with embedded document metadata (author, title, keywords, etc.)
 * and automatically triggers download.
 *
 * Guarantees crisp rendering without blank page artifacts by capturing
 * in-place with unscaled transform and waiting for web fonts to load.
 */
function parseHexColor(hex?: string): [number, number, number] {
  if (!hex) return [15, 23, 42];
  const cleaned = hex.replace('#', '').trim();
  if (cleaned.length === 6) {
    return [
      parseInt(cleaned.slice(0, 2), 16) || 15,
      parseInt(cleaned.slice(2, 4), 16) || 23,
      parseInt(cleaned.slice(4, 6), 16) || 42
    ];
  }
  if (cleaned.length === 3) {
    return [
      parseInt(cleaned[0] + cleaned[0], 16) || 15,
      parseInt(cleaned[1] + cleaned[1], 16) || 23,
      parseInt(cleaned[2] + cleaned[2], 16) || 42
    ];
  }
  return [15, 23, 42];
}

function cleanVectorText(t?: string): string {
  if (!t) return '';
  return t
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/#{1,6}\s+/g, '')
    .replace(/[`~_]/g, '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/•/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseVectorBullets(desc?: string): string[] {
  if (!desc) return [];
  return desc
    .split(/\r?\n|•|▪|\* /)
    .map(line => line.replace(/^[-*•▪\s]+/, '').trim())
    .filter(line => line.length > 0);
}

/**
 * 1. TABLE GRID ARCHETYPE VECTOR PDF RENDERER (Caddisfly, Stonefly, Mayfly)
 * Structured 2-column table grid with bordered cells, shaded left column,
 * vertical column divider line, and clear tabular layout.
 */
function renderTableGridVectorPdf(
  pdf: jsPDF,
  data: ResumeExportData,
  userName: string,
  roleTitle: string,
  brandRgb: [number, number, number],
  templateName: string
) {
  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 36;
  const leftColWidth = 135;
  const tableWidth = pageWidth - (margin * 2);
  const rightColX = margin + leftColWidth;
  const rightColWidth = tableWidth - leftColWidth;
  let y = 36;

  // Header Box
  pdf.setFillColor(248, 250, 252);
  pdf.rect(margin, y, tableWidth, 54, 'F');
  pdf.setDrawColor(203, 213, 225);
  pdf.setLineWidth(1);
  pdf.rect(margin, y, tableWidth, 54, 'S');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(20);
  pdf.setTextColor(brandRgb[0], brandRgb[1], brandRgb[2]);
  pdf.text(cleanVectorText(userName).toUpperCase(), margin + 14, y + 24);

  if (roleTitle) {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9.5);
    pdf.setTextColor(71, 85, 105);
    pdf.text(cleanVectorText(roleTitle).toUpperCase(), margin + 14, y + 42);
  }

  const contacts = [data.personal?.email, data.personal?.phone, data.personal?.location, data.personal?.linkedin]
    .filter(Boolean)
    .map(c => cleanVectorText(c!));
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor(100, 116, 139);
  pdf.text(contacts.slice(0, 2).join('   |   '), pageWidth - margin - 14, y + 22, { align: 'right' });
  if (contacts.length > 2) {
    pdf.text(contacts.slice(2).join('   |   '), pageWidth - margin - 14, y + 38, { align: 'right' });
  }

  y += 66;

  // Helper to draw a table row with shaded left category and bordered cells
  const drawTableRow = (label: string, renderContent: (cx: number, cy: number, cw: number) => number) => {
    if (y > 720) {
      pdf.addPage();
      y = 38;
    }

    const rowStartY = y;
    const contentEndY = renderContent(rightColX + 12, rowStartY + 12, rightColWidth - 24);
    const rowHeight = Math.max(contentEndY - rowStartY + 10, 32);

    // Left column background (Slate-50)
    pdf.setFillColor(248, 250, 252);
    pdf.rect(margin, rowStartY, leftColWidth, rowHeight, 'F');

    // Outer row box
    pdf.setDrawColor(203, 213, 225);
    pdf.setLineWidth(0.75);
    pdf.rect(margin, rowStartY, tableWidth, rowHeight, 'S');

    // Vertical column divider line
    pdf.line(rightColX, rowStartY, rightColX, rowStartY + rowHeight);

    // Left category label
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9.5);
    pdf.setTextColor(brandRgb[0], brandRgb[1], brandRgb[2]);
    pdf.text(label.toUpperCase(), margin + 12, rowStartY + 18);

    y = rowStartY + rowHeight;
  };

  // 1. Profile / Summary
  if (data.summary) {
    drawTableRow('Profile', (cx, cy, cw) => {
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8.5);
      pdf.setTextColor(51, 65, 85);
      const lines = pdf.splitTextToSize(cleanVectorText(data.summary), cw);
      pdf.text(lines, cx, cy);
      return cy + (lines.length * 11);
    });
  }

  // 2. Experience
  if (Array.isArray(data.experience) && data.experience.length > 0) {
    drawTableRow('Experience', (cx, cy, cw) => {
      let curY = cy;
      for (const exp of data.experience) {
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(9.5);
        pdf.setTextColor(15, 23, 42);
        pdf.text(cleanVectorText(exp.role || 'Role'), cx, curY);

        if (exp.dates) {
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(8);
          pdf.setTextColor(100, 116, 139);
          pdf.text(cleanVectorText(exp.dates), cx + cw, curY, { align: 'right' });
        }
        curY += 12;

        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(8.5);
        pdf.setTextColor(brandRgb[0], brandRgb[1], brandRgb[2]);
        pdf.text(cleanVectorText(exp.company || 'Company'), cx, curY);
        curY += 11;

        if (exp.description) {
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(8);
          pdf.setTextColor(51, 65, 85);
          const bullets = parseVectorBullets(exp.description);
          if (bullets.length > 0) {
            for (const b of bullets) {
              const bLines = pdf.splitTextToSize(`•  ${cleanVectorText(b)}`, cw - 4);
              pdf.text(bLines, cx + 4, curY);
              curY += (bLines.length * 10);
            }
          } else {
            const descLines = pdf.splitTextToSize(cleanVectorText(exp.description), cw);
            pdf.text(descLines, cx, curY);
            curY += (descLines.length * 10);
          }
        }
        curY += 8;
      }
      return curY;
    });
  }

  // 3. Education
  if (Array.isArray(data.education) && data.education.length > 0) {
    drawTableRow('Education', (cx, cy, cw) => {
      let curY = cy;
      for (const edu of data.education) {
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(9);
        pdf.setTextColor(15, 23, 42);
        pdf.text(cleanVectorText(edu.degree || 'Degree'), cx, curY);

        if (edu.year) {
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(8);
          pdf.setTextColor(100, 116, 139);
          pdf.text(cleanVectorText(edu.year), cx + cw, curY, { align: 'right' });
        }
        curY += 11;

        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8.5);
        pdf.setTextColor(71, 85, 105);
        pdf.text(cleanVectorText(edu.school || 'University'), cx, curY);
        if (edu.gpa) {
          pdf.text(`GPA: ${cleanVectorText(edu.gpa)}`, cx + cw, curY, { align: 'right' });
        }
        curY += 14;
      }
      return curY;
    });
  }

  // 4. Skills / Expertise
  const skillsList = typeof data.skills === 'object' && data.skills !== null
    ? Object.values(data.skills).filter(v => typeof v === 'string').join(', ')
    : Array.isArray(data.skills) ? data.skills.join(', ') : '';

  if (skillsList) {
    drawTableRow('Expertise', (cx, cy, cw) => {
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8.5);
      pdf.setTextColor(51, 65, 85);
      const items = skillsList.split(/[,•\n]+/).map(s => cleanVectorText(s)).filter(Boolean);
      const splitSkills = pdf.splitTextToSize(items.join('   •   '), cw);
      pdf.text(splitSkills, cx, cy);
      return cy + (splitSkills.length * 11);
    });
  }

  // 5. Projects
  if (Array.isArray(data.projects) && data.projects.length > 0) {
    drawTableRow('Projects', (cx, cy, cw) => {
      let curY = cy;
      for (const proj of data.projects) {
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(9);
        pdf.setTextColor(15, 23, 42);
        pdf.text(cleanVectorText(proj.title || 'Project'), cx, curY);
        if (proj.technologies) {
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(8);
          pdf.setTextColor(100, 116, 139);
          pdf.text(`[${cleanVectorText(proj.technologies)}]`, cx + cw, curY, { align: 'right' });
        }
        curY += 11;
        if (proj.description) {
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(8);
          pdf.setTextColor(51, 65, 85);
          const pLines = pdf.splitTextToSize(cleanVectorText(proj.description), cw);
          pdf.text(pLines, cx, curY);
          curY += (pLines.length * 10);
        }
        curY += 6;
      }
      return curY;
    });
  }

  // 6. Certifications
  if (Array.isArray(data.certifications) && data.certifications.length > 0) {
    drawTableRow('Certifications', (cx, cy, cw) => {
      let curY = cy;
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8.5);
      pdf.setTextColor(51, 65, 85);
      for (const cert of data.certifications) {
        pdf.text(`•  ${cleanVectorText(cert)}`, cx, curY);
        curY += 11;
      }
      return curY;
    });
  }
}

/**
 * 2. SIDEBAR ARCHETYPE VECTOR PDF RENDERER (Auckland, Stockholm, Puffin, Cambridge, etc.)
 */
function renderSidebarVectorPdf(
  pdf: jsPDF,
  data: ResumeExportData,
  userName: string,
  roleTitle: string,
  brandRgb: [number, number, number],
  archetype: string,
  templateName: string
) {
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const sidebarWidth = 195;
  const isDarkSidebar = archetype === 'sidebar-dark';
  const isAcademicSidebar = archetype === 'sidebar-academic';

  const drawSidebarBg = () => {
    if (isDarkSidebar) {
      pdf.setFillColor(24, 32, 47);
    } else if (isAcademicSidebar) {
      pdf.setFillColor(245, 245, 240);
    } else {
      pdf.setFillColor(248, 250, 252);
    }
    pdf.rect(0, 0, sidebarWidth, pageHeight, 'F');
    pdf.setDrawColor(isDarkSidebar ? 51 : 226, isDarkSidebar ? 65 : 232, isDarkSidebar ? 85 : 240);
    pdf.setLineWidth(1);
    pdf.line(sidebarWidth, 0, sidebarWidth, pageHeight);
  };

  drawSidebarBg();

  let sy = 35;
  const sbMargin = 18;
  const sbTextWidth = sidebarWidth - (sbMargin * 2);

  // Initials Avatar Circle
  pdf.setFillColor(brandRgb[0], brandRgb[1], brandRgb[2]);
  pdf.circle(sidebarWidth / 2, sy + 18, 20, 'F');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(13);
  pdf.setTextColor(255, 255, 255);
  const initials = userName.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase() || 'CV';
  pdf.text(initials, sidebarWidth / 2, sy + 23, { align: 'center' });
  sy += 52;

  const drawSbHeader = (title: string) => {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9);
    if (isDarkSidebar) {
      pdf.setTextColor(brandRgb[0] > 180 ? brandRgb[0] : 147, 197, 253);
    } else {
      pdf.setTextColor(brandRgb[0], brandRgb[1], brandRgb[2]);
    }
    pdf.text(title.toUpperCase(), sbMargin, sy);
    sy += 4;
    pdf.setDrawColor(isDarkSidebar ? 51 : 203, isDarkSidebar ? 65 : 213, isDarkSidebar ? 85 : 225);
    pdf.setLineWidth(0.5);
    pdf.line(sbMargin, sy, sidebarWidth - sbMargin, sy);
    sy += 11;
  };

  // Contacts
  drawSbHeader('Contact Details');
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor(isDarkSidebar ? 226 : 51, isDarkSidebar ? 232 : 65, isDarkSidebar ? 240 : 85);

  const contactList = [
    data.personal?.email && `Email: ${cleanVectorText(data.personal.email)}`,
    data.personal?.phone && `Phone: ${cleanVectorText(data.personal.phone)}`,
    data.personal?.location && `Location: ${cleanVectorText(data.personal.location)}`,
    data.personal?.linkedin && `LinkedIn: ${cleanVectorText(data.personal.linkedin)}`,
    data.personal?.portfolio && `Web: ${cleanVectorText(data.personal.portfolio)}`,
    data.personal?.github && `GitHub: ${cleanVectorText(data.personal.github)}`
  ].filter(Boolean) as string[];

  contactList.forEach(c => {
    const splitC = pdf.splitTextToSize(c, sbTextWidth);
    pdf.text(splitC, sbMargin, sy);
    sy += splitC.length * 10 + 2;
  });
  sy += 8;

  // Skills
  const skillsKeywords = typeof data.skills === 'object' && data.skills !== null
    ? Object.values(data.skills).filter(v => typeof v === 'string').join(', ')
    : Array.isArray(data.skills) ? data.skills.join(', ') : '';

  if (skillsKeywords) {
    drawSbHeader('Core Competencies');
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    pdf.setTextColor(isDarkSidebar ? 203 : 71, isDarkSidebar ? 213 : 85, isDarkSidebar ? 225 : 105);
    const skillsArr = skillsKeywords.split(/[,•\n]+/).map(s => cleanVectorText(s)).filter(Boolean);
    skillsArr.slice(0, 15).forEach(s => {
      pdf.text(`•  ${s}`, sbMargin, sy);
      sy += 10;
    });
    sy += 8;
  }

  // Education in Sidebar
  if (Array.isArray(data.education) && data.education.length > 0) {
    drawSbHeader('Education');
    for (const edu of data.education) {
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8.5);
      pdf.setTextColor(isDarkSidebar ? 248 : 30, isDarkSidebar ? 250 : 41, isDarkSidebar ? 252 : 59);
      const splitDeg = pdf.splitTextToSize(cleanVectorText(edu.degree || 'Degree'), sbTextWidth);
      pdf.text(splitDeg, sbMargin, sy);
      sy += splitDeg.length * 9 + 2;

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7.5);
      pdf.setTextColor(isDarkSidebar ? 148 : 100, isDarkSidebar ? 163 : 116, isDarkSidebar ? 184 : 139);
      pdf.text(cleanVectorText(edu.school || 'University'), sbMargin, sy);
      sy += 9;
      if (edu.year) {
        pdf.text(cleanVectorText(edu.year), sbMargin, sy);
        sy += 11;
      }
    }
  }

  // --- RIGHT MAIN BODY CONTENT ---
  const mainX = sidebarWidth + 24;
  const mainWidth = pageWidth - mainX - 30;
  let my = 40;

  // Candidate Name
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(22);
  pdf.setTextColor(brandRgb[0], brandRgb[1], brandRgb[2]);
  pdf.text(cleanVectorText(userName), mainX, my);
  my += 18;

  // Role Title
  if (roleTitle) {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    pdf.setTextColor(71, 85, 105);
    pdf.text(cleanVectorText(roleTitle).toUpperCase(), mainX, my);
    my += 14;
  }

  // Accent divider line
  pdf.setDrawColor(brandRgb[0], brandRgb[1], brandRgb[2]);
  pdf.setLineWidth(1.5);
  pdf.line(mainX, my, pageWidth - 30, my);
  my += 16;

  const drawMainHeader = (title: string) => {
    if (my > 730) {
      pdf.addPage();
      drawSidebarBg();
      my = 40;
    }
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10.5);
    pdf.setTextColor(brandRgb[0], brandRgb[1], brandRgb[2]);
    pdf.text(title.toUpperCase(), mainX, my);
    my += 4;
    pdf.setDrawColor(226, 232, 240);
    pdf.setLineWidth(0.75);
    pdf.line(mainX, my, pageWidth - 30, my);
    my += 12;
  };

  // Summary
  if (data.summary) {
    drawMainHeader('Professional Profile');
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    pdf.setTextColor(51, 65, 85);
    const splitSumm = pdf.splitTextToSize(cleanVectorText(data.summary), mainWidth);
    pdf.text(splitSumm, mainX, my);
    my += splitSumm.length * 11 + 12;
  }

  // Experience
  if (Array.isArray(data.experience) && data.experience.length > 0) {
    drawMainHeader('Work Experience');
    for (const exp of data.experience) {
      if (my > 720) {
        pdf.addPage();
        drawSidebarBg();
        my = 40;
      }
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(10);
      pdf.setTextColor(15, 23, 42);
      pdf.text(cleanVectorText(exp.role || 'Role'), mainX, my);

      if (exp.dates) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8.5);
        pdf.setTextColor(100, 116, 139);
        pdf.text(cleanVectorText(exp.dates), pageWidth - 30, my, { align: 'right' });
      }
      my += 12;

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9);
      pdf.setTextColor(brandRgb[0], brandRgb[1], brandRgb[2]);
      pdf.text(cleanVectorText(exp.company || 'Company'), mainX, my);
      my += 10;

      if (exp.description) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8.5);
        pdf.setTextColor(51, 65, 85);
        const bullets = parseVectorBullets(exp.description);
        if (bullets.length > 0) {
          for (const b of bullets) {
            if (my > 740) {
              pdf.addPage();
              drawSidebarBg();
              my = 40;
            }
            const bLines = pdf.splitTextToSize(`•  ${cleanVectorText(b)}`, mainWidth - 4);
            pdf.text(bLines, mainX + 4, my);
            my += bLines.length * 10;
          }
        } else {
          const splitDesc = pdf.splitTextToSize(cleanVectorText(exp.description), mainWidth);
          pdf.text(splitDesc, mainX, my);
          my += splitDesc.length * 10;
        }
        my += 8;
      }
    }
  }

  // Projects
  if (Array.isArray(data.projects) && data.projects.length > 0) {
    drawMainHeader('Key Projects');
    for (const proj of data.projects) {
      if (my > 720) {
        pdf.addPage();
        drawSidebarBg();
        my = 40;
      }
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text(cleanVectorText(proj.title || 'Project'), mainX, my);
      if (proj.technologies) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8);
        pdf.setTextColor(100, 116, 139);
        pdf.text(`[${cleanVectorText(proj.technologies)}]`, pageWidth - 30, my, { align: 'right' });
      }
      my += 12;
      if (proj.description) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8.5);
        pdf.setTextColor(51, 65, 85);
        const pLines = pdf.splitTextToSize(cleanVectorText(proj.description), mainWidth);
        pdf.text(pLines, mainX, my);
        my += pLines.length * 10 + 6;
      }
    }
  }

  // Certifications
  if (Array.isArray(data.certifications) && data.certifications.length > 0) {
    drawMainHeader('Certifications');
    for (const cert of data.certifications) {
      if (my > 740) {
        pdf.addPage();
        drawSidebarBg();
        my = 40;
      }
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8.5);
      pdf.setTextColor(51, 65, 85);
      pdf.text(`•  ${cleanVectorText(cert)}`, mainX + 4, my);
      my += 11;
    }
  }
}

/**
 * 3. MODERN BANNER ARCHETYPE VECTOR PDF RENDERER (Chafer, Osprey, Kestrel, Budgie, etc.)
 */
function renderModernBannerVectorPdf(
  pdf: jsPDF,
  data: ResumeExportData,
  userName: string,
  roleTitle: string,
  brandRgb: [number, number, number],
  templateName: string
) {
  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 40;
  const contentWidth = pageWidth - (margin * 2);

  // Top Full-Width Banner
  pdf.setFillColor(brandRgb[0], brandRgb[1], brandRgb[2]);
  pdf.rect(0, 0, pageWidth, 85, 'F');

  // Candidate Name in Banner
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(22);
  pdf.setTextColor(255, 255, 255);
  pdf.text(cleanVectorText(userName).toUpperCase(), margin, 42);

  // Role Title
  if (roleTitle) {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10.5);
    pdf.setTextColor(240, 240, 240);
    pdf.text(cleanVectorText(roleTitle).toUpperCase(), margin, 60);
  }

  // Sub-banner Contact Bar
  pdf.setFillColor(248, 250, 252);
  pdf.rect(0, 85, pageWidth, 26, 'F');
  pdf.setDrawColor(226, 232, 240);
  pdf.setLineWidth(0.75);
  pdf.line(0, 111, pageWidth, 111);

  const contacts = [data.personal?.email, data.personal?.phone, data.personal?.location, data.personal?.linkedin]
    .filter(Boolean)
    .map(c => cleanVectorText(c!));
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor(71, 85, 105);
  pdf.text(contacts.join('   •   '), margin, 101);

  let y = 132;

  const drawBannerSection = (title: string) => {
    if (y > 730) { pdf.addPage(); y = 45; }
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10.5);
    pdf.setTextColor(brandRgb[0], brandRgb[1], brandRgb[2]);
    pdf.text(title.toUpperCase(), margin, y);
    y += 4;
    pdf.setDrawColor(brandRgb[0], brandRgb[1], brandRgb[2]);
    pdf.setLineWidth(1.2);
    pdf.line(margin, y, margin + 45, y);
    pdf.setDrawColor(226, 232, 240);
    pdf.setLineWidth(0.5);
    pdf.line(margin + 45, y, pageWidth - margin, y);
    y += 14;
  };

  // Summary
  if (data.summary) {
    drawBannerSection('Professional Summary');
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    pdf.setTextColor(51, 65, 85);
    const splitSumm = pdf.splitTextToSize(cleanVectorText(data.summary), contentWidth);
    pdf.text(splitSumm, margin, y);
    y += splitSumm.length * 11 + 10;
  }

  // Experience
  if (Array.isArray(data.experience) && data.experience.length > 0) {
    drawBannerSection('Work Experience');
    for (const exp of data.experience) {
      if (y > 720) { pdf.addPage(); y = 45; }
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(10);
      pdf.setTextColor(15, 23, 42);
      pdf.text(cleanVectorText(exp.role || 'Role'), margin, y);

      if (exp.dates) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8.5);
        pdf.setTextColor(100, 116, 139);
        pdf.text(cleanVectorText(exp.dates), pageWidth - margin, y, { align: 'right' });
      }
      y += 12;

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9);
      pdf.setTextColor(brandRgb[0], brandRgb[1], brandRgb[2]);
      pdf.text(cleanVectorText(exp.company || 'Company'), margin, y);
      y += 10;

      if (exp.description) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8.5);
        pdf.setTextColor(51, 65, 85);
        const bullets = parseVectorBullets(exp.description);
        if (bullets.length > 0) {
          for (const b of bullets) {
            if (y > 740) { pdf.addPage(); y = 45; }
            const bLines = pdf.splitTextToSize(`•  ${cleanVectorText(b)}`, contentWidth - 4);
            pdf.text(bLines, margin + 4, y);
            y += bLines.length * 10;
          }
        } else {
          const splitDesc = pdf.splitTextToSize(cleanVectorText(exp.description), contentWidth);
          pdf.text(splitDesc, margin, y);
          y += splitDesc.length * 10;
        }
        y += 8;
      }
    }
  }

  // Projects
  if (Array.isArray(data.projects) && data.projects.length > 0) {
    drawBannerSection('Key Projects');
    for (const proj of data.projects) {
      if (y > 720) { pdf.addPage(); y = 45; }
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text(cleanVectorText(proj.title || 'Project'), margin, y);
      if (proj.technologies) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8);
        pdf.setTextColor(100, 116, 139);
        pdf.text(`[${cleanVectorText(proj.technologies)}]`, pageWidth - margin, y, { align: 'right' });
      }
      y += 12;
      if (proj.description) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8.5);
        pdf.setTextColor(51, 65, 85);
        const pLines = pdf.splitTextToSize(cleanVectorText(proj.description), contentWidth);
        pdf.text(pLines, margin, y);
        y += pLines.length * 10 + 6;
      }
    }
  }

  // Education
  if (Array.isArray(data.education) && data.education.length > 0) {
    drawBannerSection('Education');
    for (const edu of data.education) {
      if (y > 720) { pdf.addPage(); y = 45; }
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text(`${cleanVectorText(edu.degree || 'Degree')}  —  ${cleanVectorText(edu.school || 'University')}`, margin, y);
      if (edu.year) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8.5);
        pdf.setTextColor(100, 116, 139);
        pdf.text(cleanVectorText(edu.year), pageWidth - margin, y, { align: 'right' });
      }
      y += 14;
    }
  }

  // Skills
  const skillsKeywords = typeof data.skills === 'object' && data.skills !== null
    ? Object.values(data.skills).filter(v => typeof v === 'string').join(', ')
    : Array.isArray(data.skills) ? data.skills.join(', ') : '';

  if (skillsKeywords) {
    drawBannerSection('Core Competencies');
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.5);
    pdf.setTextColor(51, 65, 85);
    const splitSk = pdf.splitTextToSize(cleanVectorText(skillsKeywords), contentWidth);
    pdf.text(splitSk, margin, y);
    y += splitSk.length * 11 + 10;
  }

  // Certifications
  if (Array.isArray(data.certifications) && data.certifications.length > 0) {
    drawBannerSection('Certifications');
    for (const cert of data.certifications) {
      if (y > 740) { pdf.addPage(); y = 45; }
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8.5);
      pdf.setTextColor(51, 65, 85);
      pdf.text(`•  ${cleanVectorText(cert)}`, margin + 4, y);
      y += 11;
    }
  }
}

/**
 * 4. ACADEMIC FORMAL ARCHETYPE VECTOR PDF RENDERER (Harvard, Oxford, etc.)
 */
function renderAcademicFormalVectorPdf(
  pdf: jsPDF,
  data: ResumeExportData,
  userName: string,
  roleTitle: string,
  brandRgb: [number, number, number],
  templateName: string
) {
  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 45;
  const contentWidth = pageWidth - (margin * 2);
  let y = 45;

  // Masthead: Centered Serif Name
  pdf.setFont('times', 'bold');
  pdf.setFontSize(22);
  pdf.setTextColor(20, 20, 20);
  pdf.text(cleanVectorText(userName).toUpperCase(), pageWidth / 2, y, { align: 'center' });
  y += 18;

  if (roleTitle) {
    pdf.setFont('times', 'italic');
    pdf.setFontSize(10.5);
    pdf.setTextColor(60, 60, 60);
    pdf.text(cleanVectorText(roleTitle), pageWidth / 2, y, { align: 'center' });
    y += 14;
  }

  // Centered Contact Strip
  const contacts = [data.personal?.email, data.personal?.phone, data.personal?.location, data.personal?.linkedin]
    .filter(Boolean)
    .map(c => cleanVectorText(c!));
  pdf.setFont('times', 'normal');
  pdf.setFontSize(8.5);
  pdf.setTextColor(80, 80, 80);
  pdf.text(contacts.join('   |   '), pageWidth / 2, y, { align: 'center' });
  y += 12;

  // Double horizontal rule (separated by 3.5pt so they never touch or cut text)
  pdf.setDrawColor(brandRgb[0], brandRgb[1], brandRgb[2]);
  pdf.setLineWidth(1);
  pdf.line(margin, y, pageWidth - margin, y);
  y += 3.5;
  pdf.setLineWidth(0.5);
  pdf.line(margin, y, pageWidth - margin, y);
  y += 16;

  const drawAcademicHeader = (title: string) => {
    if (y > 720) { pdf.addPage(); y = 45; }
    pdf.setFont('times', 'bold');
    pdf.setFontSize(10.5);
    pdf.setTextColor(brandRgb[0], brandRgb[1], brandRgb[2]);
    pdf.text(title.toUpperCase(), margin, y);
    y += 4;
    pdf.setDrawColor(200, 200, 200);
    pdf.setLineWidth(0.5);
    pdf.line(margin, y, pageWidth - margin, y);
    y += 12;
  };

  // Education First (Ivy League / Academic standard)
  if (Array.isArray(data.education) && data.education.length > 0) {
    drawAcademicHeader('Education');
    for (const edu of data.education) {
      if (y > 720) { pdf.addPage(); y = 45; }
      pdf.setFont('times', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(20, 20, 20);
      pdf.text(cleanVectorText(edu.school || 'University'), margin, y);
      if (edu.year) {
        pdf.setFont('times', 'normal');
        pdf.setFontSize(8.5);
        pdf.text(cleanVectorText(edu.year), pageWidth - margin, y, { align: 'right' });
      }
      y += 11;
      pdf.setFont('times', 'italic');
      pdf.setFontSize(8.5);
      pdf.setTextColor(50, 50, 50);
      pdf.text(cleanVectorText(edu.degree || 'Degree'), margin + 8, y);
      if (edu.gpa) {
        pdf.text(`GPA: ${cleanVectorText(edu.gpa)}`, pageWidth - margin, y, { align: 'right' });
      }
      y += 14;
    }
  }

  // Work Experience
  if (Array.isArray(data.experience) && data.experience.length > 0) {
    drawAcademicHeader('Experience');
    for (const exp of data.experience) {
      if (y > 720) { pdf.addPage(); y = 45; }
      pdf.setFont('times', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(20, 20, 20);
      pdf.text(cleanVectorText(exp.role || 'Role'), margin, y);
      if (exp.dates) {
        pdf.setFont('times', 'normal');
        pdf.setFontSize(8.5);
        pdf.text(cleanVectorText(exp.dates), pageWidth - margin, y, { align: 'right' });
      }
      y += 11;
      pdf.setFont('times', 'italic');
      pdf.setFontSize(9);
      pdf.setTextColor(brandRgb[0], brandRgb[1], brandRgb[2]);
      pdf.text(cleanVectorText(exp.company || 'Company'), margin + 8, y);
      y += 10;

      if (exp.description) {
        pdf.setFont('times', 'normal');
        pdf.setFontSize(8.5);
        pdf.setTextColor(50, 50, 50);
        const bullets = parseVectorBullets(exp.description);
        if (bullets.length > 0) {
          for (const b of bullets) {
            if (y > 740) { pdf.addPage(); y = 45; }
            const bLines = pdf.splitTextToSize(`•  ${cleanVectorText(b)}`, contentWidth - 12);
            pdf.text(bLines, margin + 8, y);
            y += bLines.length * 10;
          }
        } else {
          const splitD = pdf.splitTextToSize(cleanVectorText(exp.description), contentWidth - 8);
          pdf.text(splitD, margin + 8, y);
          y += splitD.length * 10;
        }
        y += 8;
      }
    }
  }

  // Projects
  if (Array.isArray(data.projects) && data.projects.length > 0) {
    drawAcademicHeader('Projects & Publications');
    for (const proj of data.projects) {
      if (y > 720) { pdf.addPage(); y = 45; }
      pdf.setFont('times', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(20, 20, 20);
      pdf.text(cleanVectorText(proj.title || 'Project'), margin, y);
      if (proj.technologies) {
        pdf.setFont('times', 'normal');
        pdf.setFontSize(8);
        pdf.text(`[${cleanVectorText(proj.technologies)}]`, pageWidth - margin, y, { align: 'right' });
      }
      y += 11;
      if (proj.description) {
        pdf.setFont('times', 'normal');
        pdf.setFontSize(8.5);
        pdf.setTextColor(50, 50, 50);
        const pLines = pdf.splitTextToSize(cleanVectorText(proj.description), contentWidth - 8);
        pdf.text(pLines, margin + 8, y);
        y += pLines.length * 10 + 6;
      }
    }
  }

  // Skills
  const skillsKeywords = typeof data.skills === 'object' && data.skills !== null
    ? Object.values(data.skills).filter(v => typeof v === 'string').join(', ')
    : Array.isArray(data.skills) ? data.skills.join(', ') : '';

  if (skillsKeywords) {
    drawAcademicHeader('Skills & Competencies');
    pdf.setFont('times', 'normal');
    pdf.setFontSize(8.5);
    pdf.setTextColor(50, 50, 50);
    const splitSk = pdf.splitTextToSize(cleanVectorText(skillsKeywords), contentWidth);
    pdf.text(splitSk, margin, y);
    y += splitSk.length * 11 + 10;
  }

  // Certifications
  if (Array.isArray(data.certifications) && data.certifications.length > 0) {
    drawAcademicHeader('Certifications & Honors');
    for (const cert of data.certifications) {
      if (y > 740) { pdf.addPage(); y = 45; }
      pdf.setFont('times', 'normal');
      pdf.setFontSize(8.5);
      pdf.setTextColor(50, 50, 50);
      pdf.text(`•  ${cleanVectorText(cert)}`, margin + 8, y);
      y += 11;
    }
  }
}

/**
 * 5. SINGLE-COLUMN ATS ACCENT-BAR RENDERER (Shark, Falcon, Canary, Wolf, Cheetah, etc.)
 */
function renderAtsVectorPdf(
  pdf: jsPDF,
  data: ResumeExportData,
  userName: string,
  roleTitle: string,
  brandRgb: [number, number, number],
  archetype: string,
  templateName: string
) {
  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 40;
  const contentWidth = pageWidth - (margin * 2);
  let y = 45;

  // Header: Name in template brand color
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(20);
  pdf.setTextColor(brandRgb[0], brandRgb[1], brandRgb[2]);
  pdf.text(cleanVectorText(userName).toUpperCase(), margin, y);
  y += 16;

  // Role Title
  if (roleTitle) {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10.5);
    pdf.setTextColor(71, 85, 105);
    pdf.text(cleanVectorText(roleTitle).toUpperCase(), margin, y);
    y += 14;
  }

  // Contact line
  const contacts = [data.personal?.email, data.personal?.phone, data.personal?.location, data.personal?.linkedin]
    .filter(Boolean)
    .map(c => cleanVectorText(c!));
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor(100, 116, 139);
  pdf.text(contacts.join('   •   '), margin, y);
  y += 10;

  // Thin dividing line
  pdf.setDrawColor(226, 232, 240);
  pdf.setLineWidth(0.75);
  pdf.line(margin, y, pageWidth - margin, y);
  y += 16;

  const drawAtsHeader = (title: string) => {
    if (y > 730) { pdf.addPage(); y = 45; }
    // Solid vertical accent bar
    pdf.setFillColor(brandRgb[0], brandRgb[1], brandRgb[2]);
    pdf.rect(margin, y - 9, 3.5, 12, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10.5);
    pdf.setTextColor(brandRgb[0], brandRgb[1], brandRgb[2]);
    pdf.text(title.toUpperCase(), margin + 9, y);
    y += 4;
    pdf.setDrawColor(226, 232, 240);
    pdf.setLineWidth(0.5);
    pdf.line(margin, y, pageWidth - margin, y);
    y += 12;
  };

  // Summary
  if (data.summary) {
    drawAtsHeader('Professional Summary');
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.5);
    pdf.setTextColor(51, 65, 85);
    const splitSumm = pdf.splitTextToSize(cleanVectorText(data.summary), contentWidth);
    pdf.text(splitSumm, margin, y);
    y += splitSumm.length * 11 + 10;
  }

  // Experience
  if (Array.isArray(data.experience) && data.experience.length > 0) {
    drawAtsHeader('Work Experience');
    for (const exp of data.experience) {
      if (y > 720) { pdf.addPage(); y = 45; }
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text(cleanVectorText(exp.role || 'Role'), margin, y);

      if (exp.dates) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8);
        pdf.setTextColor(100, 116, 139);
        pdf.text(cleanVectorText(exp.dates), pageWidth - margin, y, { align: 'right' });
      }
      y += 12;

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8.5);
      pdf.setTextColor(brandRgb[0], brandRgb[1], brandRgb[2]);
      pdf.text(cleanVectorText(exp.company || 'Company'), margin, y);
      y += 10;

      if (exp.description) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8);
        pdf.setTextColor(51, 65, 85);
        const bullets = parseVectorBullets(exp.description);
        if (bullets.length > 0) {
          for (const b of bullets) {
            if (y > 740) { pdf.addPage(); y = 45; }
            const bLines = pdf.splitTextToSize(`•  ${cleanVectorText(b)}`, contentWidth - 4);
            pdf.text(bLines, margin + 4, y);
            y += bLines.length * 10;
          }
        } else {
          const splitDesc = pdf.splitTextToSize(cleanVectorText(exp.description), contentWidth);
          pdf.text(splitDesc, margin, y);
          y += splitDesc.length * 10;
        }
        y += 8;
      }
    }
  }

  // Projects
  if (Array.isArray(data.projects) && data.projects.length > 0) {
    drawAtsHeader('Key Projects');
    for (const proj of data.projects) {
      if (y > 720) { pdf.addPage(); y = 45; }
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9);
      pdf.setTextColor(15, 23, 42);
      pdf.text(cleanVectorText(proj.title || 'Project'), margin, y);
      if (proj.technologies) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8);
        pdf.setTextColor(100, 116, 139);
        pdf.text(`[${cleanVectorText(proj.technologies)}]`, pageWidth - margin, y, { align: 'right' });
      }
      y += 12;
      if (proj.description) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8);
        pdf.setTextColor(51, 65, 85);
        const pLines = pdf.splitTextToSize(cleanVectorText(proj.description), contentWidth);
        pdf.text(pLines, margin, y);
        y += pLines.length * 10 + 6;
      }
    }
  }

  // Education
  if (Array.isArray(data.education) && data.education.length > 0) {
    drawAtsHeader('Education');
    for (const edu of data.education) {
      if (y > 720) { pdf.addPage(); y = 45; }
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9);
      pdf.setTextColor(15, 23, 42);
      pdf.text(`${cleanVectorText(edu.degree || 'Degree')}  —  ${cleanVectorText(edu.school || 'University')}`, margin, y);
      if (edu.year) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8);
        pdf.setTextColor(100, 116, 139);
        pdf.text(cleanVectorText(edu.year), pageWidth - margin, y, { align: 'right' });
      }
      y += 13;
    }
  }

  // Skills
  const skillsKeywords = typeof data.skills === 'object' && data.skills !== null
    ? Object.values(data.skills).filter(v => typeof v === 'string').join(', ')
    : Array.isArray(data.skills) ? data.skills.join(', ') : '';

  if (skillsKeywords) {
    drawAtsHeader('Core Competencies');
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    pdf.setTextColor(51, 65, 85);
    const splitSk = pdf.splitTextToSize(cleanVectorText(skillsKeywords), contentWidth);
    pdf.text(splitSk, margin, y);
    y += splitSk.length * 10 + 10;
  }

  // Certifications
  if (Array.isArray(data.certifications) && data.certifications.length > 0) {
    drawAtsHeader('Certifications');
    for (const cert of data.certifications) {
      if (y > 740) { pdf.addPage(); y = 45; }
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8);
      pdf.setTextColor(51, 65, 85);
      pdf.text(`•  ${cleanVectorText(cert)}`, margin + 4, y);
      y += 11;
    }
  }
}

/**
 * Direct programmatic vector PDF generator using jsPDF.
 * Tailored dynamically for all 99 GoResume templates according to their signature archetype,
 * colors, typography, and layout structure.
 */
export function generatePureVectorPdf(
  data: ResumeExportData,
  customFileName?: string,
  userProfile?: { name?: string; email?: string },
  template?: any,
  accentColor?: string
): string {
  const userName = (data.personal?.name || userProfile?.name || 'Candidate').trim();
  const roleTitle = (data.personal?.title || data.targetRole || 'Professional').trim();
  const fileName = customFileName || `${userName.replace(/[^a-zA-Z0-9_\-]/g, '_')}_Resume.pdf`;
  const templateName = template?.name || 'Standard';
  const brandRgb = parseHexColor(accentColor || template?.defaultColor || '#00416A');

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4'
  });

  const skillsKeywords = typeof data.skills === 'object' && data.skills !== null
    ? Object.values(data.skills).filter(v => typeof v === 'string').join(', ')
    : Array.isArray(data.skills) ? data.skills.join(', ') : '';

  pdf.setProperties({
    title: `${userName} - Professional Resume (${templateName})`,
    subject: `${roleTitle} Resume - ${templateName} Layout`,
    author: userName,
    keywords: ['Resume', roleTitle, userName, templateName, skillsKeywords].filter(Boolean).join(', '),
    creator: `JobMerge GoResume Pro - ${templateName}`
  });

  const archetype = template ? getTemplateArchetype(template) : 'ats-minimal';

  if (archetype === 'double-column' || archetype === 'creative' || ['sidebar-dark', 'sidebar-light', 'sidebar-academic'].includes(archetype as any)) {
    renderSidebarVectorPdf(pdf, data, userName, roleTitle, brandRgb, 'sidebar-dark', templateName);
  } else if (archetype === 'modern-header' || archetype === 'modern-banner') {
    renderModernBannerVectorPdf(pdf, data, userName, roleTitle, brandRgb, templateName);
  } else if (archetype === 'ivy-league' || archetype === 'classic' || archetype === 'academic-formal') {
    renderAcademicFormalVectorPdf(pdf, data, userName, roleTitle, brandRgb, templateName);
  } else if (archetype === 'table-grid') {
    renderTableGridVectorPdf(pdf, data, userName, roleTitle, brandRgb, templateName);
  } else {
    renderAtsVectorPdf(pdf, data, userName, roleTitle, brandRgb, archetype, templateName);
  }

  pdf.save(fileName);
  return fileName;
}

export async function downloadResumePdf(
  element: HTMLElement | null,
  data: ResumeExportData,
  settings: ResumeExportSettings,
  userProfile?: { name?: string; email?: string },
  template?: any,
  accentColor?: string
): Promise<string> {
  const userName = (data.personal?.name || userProfile?.name || 'Resume').trim();
  const roleTitle = (data.personal?.title || data.targetRole || 'Professional').trim();
  const fileName = `${userName.replace(/[^a-zA-Z0-9_\-]/g, '_')}_Resume.pdf`;

  let targetElement = element;
  if (!targetElement && typeof document !== 'undefined') {
    targetElement = document.getElementById('resume-export-document') ||
                    document.getElementById('resume-document') ||
                    document.getElementById('resume-print-wrapper');
  }

  if (!targetElement) {
    return generatePureVectorPdf(data, fileName, userProfile, template, accentColor);
  }

  const isLetter = settings.paperSize === 'LETTER';
  const pdfWidth = isLetter ? 612 : 595.28;
  const pdfHeight = isLetter ? 792 : 841.89;

  const printWrapper = typeof document !== 'undefined' ? document.getElementById('resume-print-wrapper') : null;
  const printOuter = typeof document !== 'undefined' ? document.getElementById('resume-print-outer') : null;
  const scaledPlaceholder = typeof document !== 'undefined' ? document.getElementById('resume-scaled-placeholder') : null;

  const prevWrapperTransform = printWrapper ? printWrapper.style.transform : '';
  const prevWrapperTransformOrigin = printWrapper ? printWrapper.style.transformOrigin : '';
  const prevOuterWidth = printOuter ? printOuter.style.width : '';
  const prevOuterMinHeight = printOuter ? printOuter.style.minHeight : '';
  const prevPlaceholderWidth = scaledPlaceholder ? scaledPlaceholder.style.width : '';
  const prevPlaceholderMinHeight = scaledPlaceholder ? scaledPlaceholder.style.minHeight : '';

  let tempContainer: HTMLElement | null = null;

  try {
    const exportHost = typeof document !== 'undefined' ? document.getElementById('resume-export-host') : null;
    if (exportHost) {
      exportHost.style.zIndex = '-99999';
      exportHost.style.opacity = '1';
      exportHost.style.visibility = 'visible';
      exportHost.style.left = '0';
      exportHost.style.top = '0';
    }

    if (targetElement.isConnected) {
      if (printWrapper) {
        printWrapper.style.transform = 'none';
        printWrapper.style.transformOrigin = 'top left';
      }
      if (scaledPlaceholder) {
        scaledPlaceholder.style.width = '794px';
        scaledPlaceholder.style.minHeight = '1123px';
      }
      if (printOuter) {
        printOuter.style.width = '794px';
        printOuter.style.minHeight = '1123px';
      }
    } else {
      tempContainer = document.createElement('div');
      tempContainer.style.position = 'fixed';
      tempContainer.style.left = '0';
      tempContainer.style.top = '0';
      tempContainer.style.width = '794px';
      tempContainer.style.opacity = '1';
      tempContainer.style.pointerEvents = 'none';
      tempContainer.style.zIndex = '-99999';
      tempContainer.style.backgroundColor = '#ffffff';
      tempContainer.appendChild(targetElement);
      document.body.appendChild(tempContainer);
    }

    if ((document as any).fonts && (document as any).fonts.ready) {
      try {
        await (document as any).fonts.ready;
      } catch (e) {}
    }

    await new Promise(resolve => setTimeout(resolve, 100));

    const renderWidth = 794;
    const renderHeight = targetElement.scrollHeight || targetElement.offsetHeight || 1123;

    const images = targetElement.querySelectorAll('img');
    images.forEach(img => {
      if (!img.crossOrigin) {
        img.crossOrigin = 'anonymous';
      }
    });

    const canvas = await html2canvas(targetElement, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: renderWidth,
      height: renderHeight,
      scrollX: 0,
      scrollY: 0,
      windowWidth: 794,
      windowHeight: renderHeight,
      imageTimeout: 15000,
      onclone: (clonedDoc: any, clonedEl: any) => {
        const target = clonedEl ||
                       clonedDoc.getElementById('resume-export-document') ||
                       clonedDoc.getElementById('resume-document') ||
                       clonedDoc.getElementById('resume-print-wrapper');
        if (target) {
          // Normalize Tailwind divide-y and divide-x borders for html2canvas
          const divideYElements = target.querySelectorAll('.divide-y');
          divideYElements.forEach((parent: any) => {
            const children = Array.from(parent.children);
            for (let i = 1; i < children.length; i++) {
              (children[i] as HTMLElement).style.borderTop = '1px solid #cbd5e1';
            }
          });
          const divideXElements = target.querySelectorAll('.divide-x');
          divideXElements.forEach((parent: any) => {
            const children = Array.from(parent.children);
            for (let i = 1; i < children.length; i++) {
              (children[i] as HTMLElement).style.borderLeft = '1px solid #cbd5e1';
            }
          });

          // Isolate target directly onto clonedDoc.body at (0, 0)
          clonedDoc.body.innerHTML = '';
          target.style.position = 'relative';
          target.style.left = '0px';
          target.style.top = '0px';
          target.style.margin = '0px';
          target.style.padding = '0px';
          target.style.width = '794px';
          target.style.minHeight = '1123px';
          target.style.transform = 'none';
          target.style.opacity = '1';
          target.style.visibility = 'visible';
          target.style.display = 'block';
          target.style.backgroundColor = '#ffffff';

          clonedDoc.body.style.margin = '0px';
          clonedDoc.body.style.padding = '0px';
          clonedDoc.body.style.width = '794px';
          clonedDoc.body.style.minHeight = '1123px';
          clonedDoc.body.style.backgroundColor = '#ffffff';
          clonedDoc.body.style.overflow = 'visible';
          clonedDoc.body.appendChild(target);
        }
      }
    });

    if (!canvas || canvas.width === 0 || canvas.height === 0) {
      throw new Error('Canvas rendering failed with zero dimensions');
    }

    const imgData = canvas.toDataURL('image/png');
    if (!imgData || imgData.length < 2000) {
      throw new Error('Canvas produced an empty or blank image');
    }

    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'pt',
      format: isLetter ? 'letter' : 'a4'
    });

    const skillsKeywords = typeof data.skills === 'object' && data.skills !== null
      ? Object.values(data.skills).filter(v => typeof v === 'string').join(', ')
      : Array.isArray(data.skills) ? data.skills.join(', ') : '';

    pdf.setProperties({
      title: `${userName} - Professional Resume (${template?.name || 'GoResume'})`,
      subject: `${roleTitle} Resume`,
      author: userName,
      keywords: ['Resume', roleTitle, userName, template?.name || 'GoResume', skillsKeywords].filter(Boolean).join(', '),
      creator: 'GoResume Pro - ATS Certified Builder'
    });

    let heightLeft = imgHeight;
    let position = 0;

    // First page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
    heightLeft -= pdfHeight;

    // Subsequent pages
    while (heightLeft > 25) {
      position = position - pdfHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
      heightLeft -= pdfHeight;
    }

    pdf.save(fileName);
    return fileName;
  } catch (canvasErr) {
    console.warn('html2canvas render encountered an error, falling back to tailored vector PDF export:', canvasErr);
    return generatePureVectorPdf(data, fileName, userProfile, template, accentColor);
  } finally {
    if (printWrapper) {
      printWrapper.style.transform = prevWrapperTransform;
      printWrapper.style.transformOrigin = prevWrapperTransformOrigin;
    }
    if (scaledPlaceholder) {
      scaledPlaceholder.style.width = prevPlaceholderWidth;
      scaledPlaceholder.style.minHeight = prevPlaceholderMinHeight;
    }
    if (printOuter) {
      printOuter.style.width = prevOuterWidth;
      printOuter.style.minHeight = prevOuterMinHeight;
    }
    if (tempContainer && document.body.contains(tempContainer)) {
      document.body.removeChild(tempContainer);
    }
  }
}


export function printResumeDocument(element: HTMLElement, title: string = 'Resume'): void {
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.style.zIndex = '-9999';
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow?.document;
  if (!doc) {
    window.print();
    return;
  }

  // 1. Gather all CSSOM rules from document.styleSheets (captures Tailwind CSS & Next.js compiled styles)
  let extractedCss = '';
  try {
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        const rules = sheet.cssRules;
        if (rules) {
          for (const rule of Array.from(rules)) {
            extractedCss += rule.cssText + '\n';
          }
        }
      } catch (e) {
        if (sheet.href) {
          extractedCss += `@import url("${sheet.href}");\n`;
        }
      }
    }
  } catch (err) {
    console.warn('Could not extract CSSOM rules for print iframe:', err);
  }

  // 2. Head link tags and preconnects
  const headLinks = Array.from(document.querySelectorAll('link[rel="stylesheet"], link[rel="preconnect"]'))
    .map(el => el.outerHTML)
    .join('\n');

  // 3. Complete Google Fonts families matching GoResume typography
  const fontLinks = `
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,700;0,800;1,400;1,700&family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&family=Merriweather:ital,wght@0,400;0,700;1,400&family=Poppins:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
  `;

  // 4. Mirror classes on <html> and <body>
  const htmlClasses = document.documentElement.className || '';
  const bodyClasses = document.body.className || '';

  doc.open();
  doc.write(`
    <!DOCTYPE html>
    <html lang="en" class="${htmlClasses}">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${title}</title>
        ${fontLinks}
        ${headLinks}
        <style>
          ${extractedCss}
        </style>
        <style>
          @page {
            size: A4 portrait;
            margin: 0;
          }
          *, *::before, *::after {
            box-sizing: border-box !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            width: 210mm !important;
            min-height: 297mm !important;
            font-family: inherit;
          }
          #resume-document {
            width: 210mm !important;
            max-width: 210mm !important;
            min-height: 297mm !important;
            box-shadow: none !important;
            border: none !important;
            margin: 0 auto !important;
            transform: none !important;
            page-break-after: avoid;
            page-break-inside: avoid;
          }
          .no-print {
            display: none !important;
          }
        </style>
      </head>
      <body class="${bodyClasses}">
        ${element.outerHTML}
      </body>
    </html>
  `);
  doc.close();

  setTimeout(() => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } catch (e) {
      console.error('Iframe print error, falling back:', e);
      window.print();
    } finally {
      setTimeout(() => {
        if (document.body.contains(iframe)) {
          document.body.removeChild(iframe);
        }
      }, 2500);
    }
  }, 350);
}
