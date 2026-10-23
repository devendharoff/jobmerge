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
  userProfile?: { name?: string; email?: string }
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
          font: 'Calibri'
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
          color: 'CBD5E1',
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
          color: '1E3A8A',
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
 */
export async function downloadResumePdf(
  element: HTMLElement,
  data: ResumeExportData,
  settings: ResumeExportSettings,
  userProfile?: { name?: string; email?: string }
): Promise<string> {
  const userName = data.personal.name || userProfile?.name || 'Candidate';
  const roleTitle = data.personal.title || data.targetRole || 'Professional';
  const fileName = `${userName.replace(/[^a-zA-Z0-9_\-]/g, '_')}_Resume.pdf`;

  const isLetter = settings.paperSize === 'LETTER';
  // Standard PDF dimensions in points (pt)
  const pdfWidth = isLetter ? 612 : 595.28;
  const pdfHeight = isLetter ? 792 : 841.89;

  // Render canvas at 2x scale for crisp, professional print quality
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff'
  });

  const imgData = canvas.toDataURL('image/png');
  const imgWidth = pdfWidth;
  const imgHeight = (canvas.height * pdfWidth) / canvas.width;

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: isLetter ? 'letter' : 'a4'
  });

  // Embed user details into PDF metadata
  const keywordsList = [
    'Resume',
    roleTitle,
    data.skills?.languages,
    data.skills?.frameworks
  ].filter(Boolean).join(', ');

  pdf.setProperties({
    title: `${userName} - Resume`,
    subject: `${roleTitle} Resume`,
    author: userName,
    keywords: keywordsList,
    creator: 'JobMerge Smart Resume Tailoring Engine'
  });

  let heightLeft = imgHeight;
  let position = 0;

  // First page
  pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
  heightLeft -= pdfHeight;

  // Subsequent pages if resume content flows across multiple pages
  while (heightLeft > 5) {
    position = position - pdfHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;
  }

  pdf.save(fileName);
  return fileName;
}
