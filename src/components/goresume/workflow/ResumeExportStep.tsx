import React, { useState, useMemo } from 'react';
import { 
  Download, FileText, Printer, ShieldCheck, AlertCircle, CheckCircle2, 
  ArrowLeft, Sparkles, Save, Check, RefreshCw, Eye, ExternalLink, 
  Share2, Award, Info
} from 'lucide-react';
import GoResumeTemplateRenderer, { ResumeData } from '../GoResumeTemplateRenderer';
import { GoResumeTemplate } from '../../../data/goresumeTemplates';
import { computeAtsScore } from '../GoResumeAtsChecker';
import { downloadResumePdf, generatePureVectorPdf, generateResumeDocxBlob } from '../../../utils/resumeExportEngine';

interface ResumeExportStepProps {
  data: ResumeData;
  selectedTemplate: GoResumeTemplate;
  accentColor: string;
  documentTitle: string;
  onSaveToCloud: () => Promise<void>;
  onNavigateToStep: (step: 'review' | 'design') => void;
  onStartNewResume: () => void;
  onBack: () => void;
}

export default function ResumeExportStep({
  data,
  selectedTemplate,
  accentColor,
  documentTitle,
  onSaveToCloud,
  onNavigateToStep,
  onStartNewResume,
  onBack
}: ResumeExportStepProps) {
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isExportingDocx, setIsExportingDocx] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Compute live ATS score
  const atsReport = useMemo(() => {
    return computeAtsScore(data, selectedTemplate);
  }, [data, selectedTemplate]);

  // Validation checks (Actionable warnings, do not block export)
  const validationWarnings = useMemo(() => {
    const warnings: { field: string; message: string; severity: 'warning' | 'info'; step: 'review' | 'design' }[] = [];

    if (!data.personal.name || data.personal.name.trim().length < 2) {
      warnings.push({
        field: 'Candidate Name',
        message: 'Name is empty or very short. Adding your name is essential.',
        severity: 'warning',
        step: 'review'
      });
    }

    if (!data.personal.email || !data.personal.email.includes('@')) {
      warnings.push({
        field: 'Email Address',
        message: 'A valid contact email is missing from your header.',
        severity: 'warning',
        step: 'review'
      });
    }

    if (!data.personal.phone || data.personal.phone.trim().length < 6) {
      warnings.push({
        field: 'Phone Number',
        message: 'No contact phone number provided. Recruiters may prefer phone outreach.',
        severity: 'info',
        step: 'review'
      });
    }

    if (!data.summary || data.summary.trim().length < 20) {
      warnings.push({
        field: 'Professional Summary',
        message: 'No summary section included. A brief overview helps recruiters scan your profile.',
        severity: 'info',
        step: 'review'
      });
    }

    const skillsCount = Array.isArray(data.skills) 
      ? data.skills.length 
      : Object.values(data.skills || {}).join(',').split(',').filter(Boolean).length;

    if (skillsCount < 3) {
      warnings.push({
        field: 'Skills Section',
        message: 'You have fewer than 3 skills listed. Consider adding relevant tools and competencies.',
        severity: 'info',
        step: 'review'
      });
    }

    if (data.experience.length === 0 && data.projects.length === 0) {
      warnings.push({
        field: 'Experience & Projects',
        message: 'No work experience or projects listed. Adding at least one project boosts ATS scores.',
        severity: 'warning',
        step: 'review'
      });
    }

    return warnings;
  }, [data]);

  // Handle PDF Export (Direct file download with exact embedded metadata)
  const handleDownloadPdf = async () => {
    setIsExportingPdf(true);
    try {
      const element = document.getElementById('resume-document');
      await downloadResumePdf(
        element, 
        data as any, 
        {
          paperSize: 'A4',
          margins: { top: 0, right: 0, bottom: 0, left: 0 },
          bodyFontSize: 10
        }, 
        { 
          name: data.personal?.name || 'Candidate', 
          email: data.personal?.email || '' 
        }
      );
    } catch (err) {
      console.warn('PDF export fallback to pure vector:', err);
      generatePureVectorPdf(data as any, undefined, { 
        name: data.personal?.name || 'Candidate', 
        email: data.personal?.email || '' 
      });
    } finally {
      setIsExportingPdf(false);
    }
  };

  // Handle DOCX Export
  const handleDownloadDocx = async () => {
    setIsExportingDocx(true);
    try {
      const result = await generateResumeDocxBlob(data as any, {
        paperSize: 'A4',
        margins: { top: 14.4, right: 14.4, bottom: 14.4, left: 14.4 },
        bodyFontSize: 10
      });
      const url = URL.createObjectURL(result.blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = result.fileName || `${(data.personal.name || 'Resume').replace(/\s+/g, '_')}_JobMerge.docx`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Docx export error:', err);
      alert('Could not export to DOCX. Please try PDF export.');
    } finally {
      setIsExportingDocx(false);
    }
  };

  // Handle Save
  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSaveToCloud();
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error('Save error:', err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col animate-fade-in text-slate-800">
      
      {/* Back button */}
      <div className="mb-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Design
        </button>
      </div>

      {/* Header */}
      <div className="text-center max-w-xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black uppercase tracking-wider mb-2">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Ready for Export
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Review, Validate & Download
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-600">
          Your resume is formatted with the <span className="font-bold text-[#635ba9]">{selectedTemplate.name}</span> template. Check the ATS score and export in high-resolution vector PDF or Word.
        </p>
      </div>

      {/* Main Download Actions Card */}
      <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm mb-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-black text-slate-900">
              {documentTitle || `${data.personal.name || 'Candidate'} Resume`}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Template: {selectedTemplate.name} ({selectedTemplate.category}) • A4 Page Standard
            </p>
          </div>

          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition"
          >
            {saveSuccess ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700">Saved to Cloud</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4 text-slate-500" />
                <span>{isSaving ? 'Saving...' : 'Save Draft'}</span>
              </>
            )}
          </button>
        </div>

        {/* 3 Export Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
          
          {/* 1. PDF Export (Primary) */}
          <button
            onClick={handleDownloadPdf}
            disabled={isExportingPdf}
            className="p-5 rounded-2xl bg-[#635ba9] hover:bg-[#524a91] text-white flex flex-col items-center justify-center text-center shadow-md hover:shadow-lg transition-all active:scale-98 group"
          >
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <Download className="w-6 h-6 text-white" />
            </div>
            <span className="text-sm font-black">Download PDF</span>
            <span className="text-[11px] text-purple-200 mt-0.5">
              {isExportingPdf ? 'Rendering PDF...' : 'Vector A4 Print-Ready'}
            </span>
          </button>

          {/* 2. Word (.docx) Export */}
          <button
            onClick={handleDownloadDocx}
            disabled={isExportingDocx}
            className="p-5 rounded-2xl bg-white border-2 border-slate-200 hover:border-[#635ba9] text-slate-900 flex flex-col items-center justify-center text-center shadow-xs hover:shadow-md transition-all active:scale-98 group"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <FileText className="w-6 h-6" />
            </div>
            <span className="text-sm font-black">Download Word (.docx)</span>
            <span className="text-[11px] text-slate-500 mt-0.5">
              {isExportingDocx ? 'Generating Word...' : 'Editable OOXML Document'}
            </span>
          </button>

          {/* 3. Print Resume */}
          <button
            onClick={() => window.print()}
            className="p-5 rounded-2xl bg-white border-2 border-slate-200 hover:border-slate-400 text-slate-900 flex flex-col items-center justify-center text-center shadow-xs hover:shadow-md transition-all active:scale-98 group"
          >
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <Printer className="w-6 h-6" />
            </div>
            <span className="text-sm font-black">Print Document</span>
            <span className="text-[11px] text-slate-500 mt-0.5">
              1-to-1 Page Print Dialog
            </span>
          </button>

        </div>
      </div>

      {/* ATS Health & Scoring Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        {/* ATS Score Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col items-center text-center justify-center">
          <div className="relative mb-3">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center font-black text-2xl shadow-inner ${
              atsReport.overallScore >= 80 
                ? 'bg-emerald-50 text-emerald-700 border-4 border-emerald-400' 
                : atsReport.overallScore >= 60 
                  ? 'bg-amber-50 text-amber-700 border-4 border-amber-400' 
                  : 'bg-rose-50 text-rose-700 border-4 border-rose-400'
            }`}>
              {atsReport.overallScore}%
            </div>
          </div>
          <h3 className="font-black text-sm text-slate-900">Live ATS Score</h3>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {atsReport.overallScore >= 80 ? 'Excellent ATS Readability' : 'Good standard, review suggestions below'}
          </p>
        </div>

        {/* ATS Categories breakdown */}
        <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div className="space-y-3">
            <h3 className="font-black text-xs uppercase tracking-wider text-slate-400">
              Score Breakdown
            </h3>
            
            {/* Score Category Meters */}
            {[
              { category: 'Parsability & Formatting', score: atsReport.parsabilityScore, maxScore: 100 },
              { category: 'Profile Completeness', score: atsReport.completenessScore, maxScore: 100 },
              { category: 'Measurable Impact', score: atsReport.impactScore, maxScore: 100 },
              { category: 'Skills Coverage', score: atsReport.skillsScore, maxScore: 100 },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>{item.category}</span>
                  <span>{item.score} / {item.maxScore}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      (item.score / item.maxScore) >= 0.8 
                        ? 'bg-emerald-500' 
                        : (item.score / item.maxScore) >= 0.5 
                          ? 'bg-amber-500' 
                          : 'bg-rose-500'
                    }`}
                    style={{ width: `${(item.score / item.maxScore) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Selected template compatibility:</span>
            <span className="font-bold text-[#635ba9]">{selectedTemplate.name} ({selectedTemplate.isAts ? '100% ATS Safe' : 'Visual Layout'})</span>
          </div>
        </div>

      </div>

      {/* Actionable Warnings / Suggestions (Never blocking) */}
      {validationWarnings.length > 0 && (
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 mb-8 space-y-3">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-indigo-600" />
            <h3 className="font-black text-xs uppercase tracking-wider text-slate-700">
              Recommended Polish ({validationWarnings.length})
            </h3>
          </div>
          <p className="text-[11px] text-slate-500">
            These are suggestions to increase callback rates. They do not block export.
          </p>

          <div className="space-y-2 pt-1">
            {validationWarnings.map((w, idx) => (
              <div 
                key={idx} 
                className="bg-white p-3 rounded-xl border border-slate-200/80 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className={`w-4 h-4 shrink-0 mt-0.5 ${
                    w.severity === 'warning' ? 'text-amber-500' : 'text-blue-500'
                  }`} />
                  <div>
                    <span className="font-bold text-slate-800">{w.field}: </span>
                    <span className="text-slate-600">{w.message}</span>
                  </div>
                </div>

                <button
                  onClick={() => onNavigateToStep(w.step)}
                  className="px-2.5 py-1 text-[11px] font-bold text-[#635ba9] hover:bg-purple-50 rounded-lg shrink-0 transition"
                >
                  Edit Field
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Hub Nav */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200">
        <button
          onClick={onStartNewResume}
          className="text-xs font-bold text-slate-500 hover:text-slate-800 transition"
        >
          Create Another Resume
        </button>

        <button
          onClick={() => onNavigateToStep('design')}
          className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition"
        >
          <span>Modify Design / Template</span>
          <ArrowLeft className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Hidden Render Target for Vector Canvas PDF Generation */}
      <div className="sr-only opacity-0 pointer-events-none fixed -left-[9999px]" aria-hidden="true">
        <GoResumeTemplateRenderer
          template={selectedTemplate}
          data={data}
          color={accentColor}
        />
      </div>

    </div>
  );
}
