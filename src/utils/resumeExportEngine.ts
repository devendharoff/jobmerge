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

/**
 * Direct programmatic vector PDF generator using jsPDF.
 * Guarantees a direct .pdf file download with exact embedded metadata,
 * completely bypassing window.print().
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

  const cleanText = (t: string) => (t || '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/#{1,6}\s+/g, '')
    .replace(/[`~_]/g, '')
    .replace(/[^\x00-\x7F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const margin = 40;
  const pageWidth = pdf.internal.pageSize.getWidth();
  let y = 45;

  // Header: Name in template brand color
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(20);
  pdf.setTextColor(brandRgb[0], brandRgb[1], brandRgb[2]);
  pdf.text(cleanText(userName), pageWidth / 2, y, { align: 'center' });
  y += 18;

  // Role
  if (roleTitle) {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(11);
    pdf.setTextColor(80, 80, 80);
    pdf.text(cleanText(roleTitle).toUpperCase(), pageWidth / 2, y, { align: 'center' });
    y += 14;
  }

  // Contact Info
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.setTextColor(60, 60, 60);
  const contacts = [
    data.personal?.email || userProfile?.email,
    data.personal?.phone,
    data.personal?.location,
    data.personal?.linkedin,
    data.personal?.portfolio || data.personal?.github
  ].filter(Boolean).map(c => cleanText(c!));
  pdf.text(contacts.join('  •  '), pageWidth / 2, y, { align: 'center' });
  y += 18;

  // Template Accent Divider Bar
  pdf.setDrawColor(brandRgb[0], brandRgb[1], brandRgb[2]);
  pdf.setLineWidth(2);
  pdf.line(margin, y - 4, pageWidth - margin, y - 4);
  y += 12;

  // Summary
  if (data.summary) {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    pdf.setTextColor(brandRgb[0], brandRgb[1], brandRgb[2]);
    pdf.text('PROFESSIONAL SUMMARY', margin, y);
    y += 12;

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9.5);
    pdf.setTextColor(50, 50, 50);
    const splitSummary = pdf.splitTextToSize(cleanText(data.summary), pageWidth - (margin * 2));
    pdf.text(splitSummary, margin, y);
    y += splitSummary.length * 12 + 10;
  }

  // Skills
  if (skillsKeywords) {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    pdf.setTextColor(20, 20, 20);
    pdf.text('CORE COMPETENCIES & TECHNICAL SKILLS', margin, y);
    y += 12;

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9.5);
    pdf.setTextColor(50, 50, 50);
    const splitSkills = pdf.splitTextToSize(cleanText(skillsKeywords), pageWidth - (margin * 2));
    pdf.text(splitSkills, margin, y);
    y += splitSkills.length * 12 + 10;
  }

  // Experience
  if (Array.isArray(data.experience) && data.experience.length > 0) {
    if (y > 720) { pdf.addPage(); y = 45; }
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    pdf.setTextColor(20, 20, 20);
    pdf.text('WORK EXPERIENCE', margin, y);
    y += 12;

    for (const exp of data.experience) {
      if (y > 720) { pdf.addPage(); y = 45; }
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(10);
      pdf.setTextColor(30, 30, 30);
      pdf.text(`${cleanText(exp.role || 'Role')}  —  ${cleanText(exp.company || 'Company')}`, margin, y);
      if (exp.dates) {
        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(90, 90, 90);
        pdf.text(cleanText(exp.dates), pageWidth - margin, y, { align: 'right' });
      }
      y += 12;

      if (exp.description) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(9);
        pdf.setTextColor(60, 60, 60);
        const splitDesc = pdf.splitTextToSize(cleanText(exp.description), pageWidth - (margin * 2) - 10);
        pdf.text(splitDesc, margin + 6, y);
        y += splitDesc.length * 11 + 8;
      }
    }
  }

  // Education
  if (Array.isArray(data.education) && data.education.length > 0) {
    if (y > 720) { pdf.addPage(); y = 45; }
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    pdf.setTextColor(20, 20, 20);
    pdf.text('EDUCATION', margin, y);
    y += 12;

    for (const edu of data.education) {
      if (y > 720) { pdf.addPage(); y = 45; }
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(30, 30, 30);
      pdf.text(`${cleanText(edu.degree || 'Degree')}  —  ${cleanText(edu.school || 'University')}`, margin, y);
      if (edu.year) {
        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(90, 90, 90);
        pdf.text(cleanText(edu.year), pageWidth - margin, y, { align: 'right' });
      }
      y += 14;
    }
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

  // Robust element resolution: if null or not found, inspect unscaled export host, document, or print wrapper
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
  // Standard PDF dimensions in points (pt)
  const pdfWidth = isLetter ? 612 : 595.28;
  const pdfHeight = isLetter ? 792 : 841.89;

  // Locate outer container and wrapper to reset transform during capture
  const printWrapper = document.getElementById('resume-print-wrapper');
  const printOuter = document.getElementById('resume-print-outer');
  const scaledPlaceholder = document.getElementById('resume-scaled-placeholder');

  const prevWrapperTransform = printWrapper ? printWrapper.style.transform : '';
  const prevWrapperTransformOrigin = printWrapper ? printWrapper.style.transformOrigin : '';
  const prevOuterWidth = printOuter ? printOuter.style.width : '';
  const prevOuterMinHeight = printOuter ? printOuter.style.minHeight : '';
  const prevPlaceholderWidth = scaledPlaceholder ? scaledPlaceholder.style.width : '';
  const prevPlaceholderMinHeight = scaledPlaceholder ? scaledPlaceholder.style.minHeight : '';

  let tempContainer: HTMLElement | null = null;
  // targetElement already resolved above

  try {
    // If element is already in the live DOM, reset zoom scale temporarily for 1:1 crisp render
    if (element.isConnected) {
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
      // Element is detached; append to body at (0,0) with opacity 0 so html2canvas can measure bounds
      tempContainer = document.createElement('div');
      tempContainer.style.position = 'fixed';
      tempContainer.style.left = '0';
      tempContainer.style.top = '0';
      tempContainer.style.width = '794px';
      tempContainer.style.opacity = '0';
      tempContainer.style.pointerEvents = 'none';
      tempContainer.style.zIndex = '-9999';
      tempContainer.style.backgroundColor = '#ffffff';
      tempContainer.appendChild(element);
      document.body.appendChild(tempContainer);
      targetElement = element;
    }

    // Ensure all web fonts (DM Sans, Poppins, Inter, Merriweather, JetBrains Mono) are completely loaded
    if ((document as any).fonts && (document as any).fonts.ready) {
      try {
        await (document as any).fonts.ready;
      } catch (e) {
        // Continue if fonts API fails
      }
    }

    // Allow browser reflow
    await new Promise(resolve => setTimeout(resolve, 80));

    const renderWidth = targetElement.offsetWidth || 794;
    const renderHeight = targetElement.offsetHeight || 1123;

    // Ensure all <img> tags have crossOrigin set to prevent canvas tainting
    const images = targetElement.querySelectorAll('img');
    images.forEach(img => {
      if (!img.crossOrigin) {
        img.crossOrigin = 'anonymous';
      }
    });

    // Render canvas at 2x scale for crisp, professional print quality
    const canvas = await html2canvas(targetElement, {
      scale: 2,
      useCORS: true,
      allowTaint: false,
      logging: false,
      backgroundColor: '#ffffff',
      width: renderWidth,
      height: renderHeight,
      scrollX: 0,
      scrollY: 0,
      windowWidth: 1200,
      imageTimeout: 15000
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

    // Embed rich user metadata into PDF
    const skillsKeywords = typeof data.skills === 'object' && data.skills !== null
      ? Object.values(data.skills).filter(v => typeof v === 'string').join(', ')
      : Array.isArray(data.skills) ? data.skills.join(', ') : '';

    const keywordsList = [
      'Resume',
      roleTitle,
      userName,
      skillsKeywords
    ].filter(Boolean).join(', ');

    pdf.setProperties({
      title: `${userName} - Professional Resume`,
      subject: `${roleTitle} Resume`,
      author: userName,
      keywords: keywordsList,
      creator: 'GoResume Pro - ATS Certified Builder'
    });

    let heightLeft = imgHeight;
    let position = 0;

    // First page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
    heightLeft -= pdfHeight;

    // Subsequent pages only if resume content meaningfully overflows (> 25pt)
    while (heightLeft > 25) {
      position = position - pdfHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
      heightLeft -= pdfHeight;
    }

    pdf.save(fileName);
    return fileName;
  } catch (canvasErr) {
    console.warn('html2canvas render encountered an error, falling back to pure vector PDF export:', canvasErr);
    return generatePureVectorPdf(data, fileName, userProfile, template, accentColor);
  } finally {
    // Restore original zoom and wrapper styles immediately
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

/**
 * Isolated iframe printing for 100% vector, CSS-accurate print preview.
 * Prevents UI layout collapse, avoids blank page artifacts, and completely
 * strips out editor controls, inputs, headers, and navigation bars.
 */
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
