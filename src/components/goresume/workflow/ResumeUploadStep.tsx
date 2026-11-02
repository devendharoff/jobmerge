import React, { useState, useEffect, useRef } from 'react';
import { 
  UploadCloud, FileText, CheckCircle2, AlertCircle, ArrowRight, 
  ArrowLeft, RefreshCw, Sparkles, ShieldAlert, FileCode, Check
} from 'lucide-react';
import { extractDocumentTextInBrowser } from '../../../utils/browserDocumentExtractor';
import { classifyResumeText, ClassifiedResume } from '../../../utils/resumeClassifier';
import { ResumeData } from '../GoResumeTemplateRenderer';
import { GoResumeTemplate } from '../../../data/goresumeTemplates';

interface ResumeUploadStepProps {
  initialFile?: File | null;
  selectedTemplate: GoResumeTemplate;
  onExtractionComplete: (data: ResumeData, rawClassified: ClassifiedResume) => void;
  onSelectTemplateRequested: () => void;
  onSwitchToScratch: () => void;
  onBack: () => void;
}

type ExtractionStage = 'idle' | 'reading' | 'extracting' | 'classifying' | 'mapping' | 'success' | 'error';

export default function ResumeUploadStep({
  initialFile,
  selectedTemplate,
  onExtractionComplete,
  onSelectTemplateRequested,
  onSwitchToScratch,
  onBack
}: ResumeUploadStepProps) {
  const [file, setFile] = useState<File | null>(initialFile || null);
  const [stage, setStage] = useState<ExtractionStage>('idle');
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [extractedSummary, setExtractedSummary] = useState<{
    name?: string;
    expCount: number;
    eduCount: number;
    skillsCount: number;
    projCount: number;
  } | null>(null);
  const [extractedResult, setExtractedResult] = useState<{
    resumeData: ResumeData;
    classified: ClassifiedResume;
  } | null>(null);

  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Trigger processing when file changes
  useEffect(() => {
    if (file) {
      processFile(file);
    }
  }, [file]);

  const processFile = async (uploadedFile: File) => {
    setErrorMessage(null);
    setStage('reading');
    setProgressPercent(15);

    try {
      // 1. Reading & validation
      await new Promise(r => setTimeout(r, 200));
      setStage('extracting');
      setProgressPercent(40);

      // Extract raw text with authentic browser extractor
      const extractedText = await extractDocumentTextInBrowser(uploadedFile);

      if (!extractedText || extractedText.trim().length < 50) {
        throw new Error('Could not read legible text from this document. It may be scanned or empty.');
      }

      setStage('classifying');
      setProgressPercent(70);
      await new Promise(r => setTimeout(r, 250));

      // 2. Classify into structured sections
      const classified = classifyResumeText(extractedText);
      if (!classified) {
        throw new Error('Deterministic classifier could not identify structure in the provided text.');
      }

      setStage('mapping');
      setProgressPercent(90);
      await new Promise(r => setTimeout(r, 150));

      // 3. Map into ResumeData schema
      const mappedSkills: string[] = [];
      if (classified.skills) {
        if (Array.isArray(classified.skills.all) && classified.skills.all.length > 0) {
          mappedSkills.push(...classified.skills.all);
        } else {
          ['languages', 'frameworks', 'databases', 'tools', 'competencies'].forEach(k => {
            const val = (classified.skills as any)[k];
            if (typeof val === 'string' && val.trim()) {
              val.split(/[,•\n]+/).forEach((s: string) => {
                const clean = s.trim();
                if (clean && !mappedSkills.includes(clean)) mappedSkills.push(clean);
              });
            }
          });
        }
      }

      const formattedResume: ResumeData = {
        personal: {
          name: classified.personal?.name || '',
          title: classified.personal?.title || '',
          email: classified.personal?.email || '',
          phone: classified.personal?.phone || '',
          location: classified.personal?.location || '',
          linkedin: classified.personal?.linkedin || '',
          github: classified.personal?.github || '',
          portfolio: classified.personal?.portfolio || '',
          photoUrl: ''
        },
        summary: classified.summary || '',
        experience: (classified.experience || []).map((exp, idx) => ({
          id: exp.id || `exp-${Date.now()}-${idx}`,
          company: exp.company || 'Company',
          role: exp.role || 'Role',
          dates: exp.dates || '',
          location: exp.location || '',
          description: exp.description || '',
          technologies: exp.technologies || ''
        })),
        education: (classified.education || []).map((edu, idx) => ({
          id: edu.id || `edu-${Date.now()}-${idx}`,
          school: edu.school || 'University',
          degree: edu.degree || 'Degree',
          year: edu.year || '',
          gpa: edu.gpa || '',
          coursework: edu.coursework || ''
        })),
        projects: (classified.projects || []).map((proj, idx) => ({
          id: proj.id || `proj-${Date.now()}-${idx}`,
          title: proj.title || 'Project',
          technologies: proj.technologies || '',
          description: proj.description || '',
          url: proj.url || ''
        })),
        skills: mappedSkills,
        certifications: (classified.certifications || []).map(c => 
          typeof c === 'string' ? c : c.name ? `${c.name}${c.issuer ? ` (${c.issuer})` : ''}` : ''
        ).filter(Boolean),
        languages: []
      };

      // Set summary counts for preview
      setExtractedSummary({
        name: formattedResume.personal.name,
        expCount: formattedResume.experience.length,
        eduCount: formattedResume.education.length,
        skillsCount: mappedSkills.length,
        projCount: formattedResume.projects.length
      });

      setExtractedResult({
        resumeData: formattedResume,
        classified
      });

      setProgressPercent(100);
      setStage('success');

    } catch (err: any) {
      console.error('Resume extraction failed:', err);
      setStage('error');
      setErrorMessage(
        err.message || 
        'An error occurred while parsing the document. Please ensure it is a text-based PDF or DOCX file.'
      );
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      setFile(droppedFile);
    }
  };

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col justify-center animate-fade-in text-slate-800">
      
      {/* Back button */}
      <div className="mb-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Entry Hub
        </button>
      </div>

      {/* Header */}
      <div className="text-center max-w-xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-[#4f46e5] text-xs font-black uppercase tracking-wider mb-2">
          <UploadCloud className="w-3.5 h-3.5" />
          Real Document Ingestion
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Upload Existing Resume
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-600">
          Upload your existing PDF or DOCX resume. Our deterministic pipeline reads the document text and boundaries with zero mock hallucination.
        </p>
      </div>

      {/* Selected Template Preview & Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-13 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
            <img src={selectedTemplate.thumbnail} alt="" className="w-full h-full object-cover object-top" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Target Template</p>
            <p className="text-sm font-black text-slate-900 flex items-center gap-2">
              <span>{selectedTemplate.name}</span>
              <span className="text-[10px] px-2 py-0.5 rounded font-bold bg-indigo-50 text-[#4f46e5]">
                {selectedTemplate.isAts ? 'ATS Safe' : 'Visual'}
              </span>
            </p>
          </div>
        </div>

        <button
          onClick={onSelectTemplateRequested}
          className="px-3.5 py-1.5 rounded-xl border border-slate-200 hover:border-[#4f46e5] text-xs font-bold text-slate-700 hover:text-[#4f46e5] transition-all bg-slate-50 hover:bg-indigo-50/50"
        >
          Change Template (99)
        </button>
      </div>

      {/* Main Upload Dropzone or Processing View */}
      {stage === 'idle' && (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`bg-white rounded-2xl border-2 border-dashed p-8 sm:p-12 text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
            isDragOver 
              ? 'border-[#4f46e5] bg-indigo-50/40 shadow-lg scale-101' 
              : 'border-slate-300 hover:border-[#4f46e5] hover:bg-slate-50/60 shadow-xs'
          }`}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setFile(f);
            }} 
            accept=".pdf,.docx,.doc,.txt" 
            className="hidden" 
          />

          <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-[#4f46e5] flex items-center justify-center mb-4 shadow-xs">
            <UploadCloud className="w-8 h-8" />
          </div>

          <h3 className="text-base sm:text-lg font-black text-slate-900">
            Drag & drop your resume file here
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm">
            Or click to browse from your device. Supports standard PDF, DOCX, and DOC files up to 10MB.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600">
              PDF Format
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600">
              Microsoft Word (.docx)
            </span>
          </div>
        </div>
      )}

      {/* In-Progress Stages */}
      {['reading', 'extracting', 'classifying', 'mapping'].includes(stage) && (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-sm text-center">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-[#4f46e5] flex items-center justify-center mx-auto mb-4 animate-spin">
            <RefreshCw className="w-7 h-7" />
          </div>

          <h3 className="text-lg font-black text-slate-900">
            {stage === 'reading' && 'Reading file structure...'}
            {stage === 'extracting' && 'Extracting text streams from document...'}
            {stage === 'classifying' && 'Classifying resume sections & boundaries...'}
            {stage === 'mapping' && 'Mapping fields to ATS schema...'}
          </h3>

          <p className="text-xs text-slate-500 mt-1 mb-6">
            Parsing authentic content from {file?.name || 'document'}
          </p>

          {/* Progress bar */}
          <div className="w-full max-w-md mx-auto bg-slate-100 rounded-full h-2.5 overflow-hidden mb-4">
            <div 
              className="bg-[#4f46e5] h-full transition-all duration-300 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex items-center justify-center gap-4 text-xs font-semibold text-slate-500">
            <span className={stage === 'reading' ? 'text-[#4f46e5] font-bold' : ''}>1. Read</span>
            <span>•</span>
            <span className={stage === 'extracting' ? 'text-[#4f46e5] font-bold' : ''}>2. Extract</span>
            <span>•</span>
            <span className={stage === 'classifying' ? 'text-[#4f46e5] font-bold' : ''}>3. Classify</span>
            <span>•</span>
            <span className={stage === 'mapping' ? 'text-[#4f46e5] font-bold' : ''}>4. Map</span>
          </div>
        </div>
      )}

      {/* Success State */}
      {stage === 'success' && extractedSummary && extractedResult && (
        <div className="bg-white rounded-2xl border-2 border-emerald-500/50 p-6 sm:p-8 shadow-md">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900">
                Extraction Successful!
              </h3>
              <p className="text-xs text-slate-500">
                Extracted from <span className="font-semibold text-slate-700">{file?.name}</span>
              </p>
            </div>
          </div>

          {/* Extracted Stats Preview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Candidate</span>
              <span className="text-sm font-bold text-slate-900 truncate block">
                {extractedSummary.name || 'Not detected'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Work Experience</span>
              <span className="text-sm font-bold text-emerald-700 block">
                {extractedSummary.expCount} entries
              </span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Education</span>
              <span className="text-sm font-bold text-indigo-700 block">
                {extractedSummary.eduCount} records
              </span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Skills Extracted</span>
              <span className="text-sm font-bold text-indigo-700 block">
                {extractedSummary.skillsCount} skills
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100">
            <button
              onClick={() => {
                setFile(null);
                setStage('idle');
              }}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition"
            >
              Upload a different file
            </button>

            <button
              onClick={() => {
                onExtractionComplete(extractedResult.resumeData, extractedResult.classified);
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition active:scale-98"
            >
              <span>Review Extracted Data</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Error State */}
      {stage === 'error' && (
        <div className="bg-white rounded-2xl border-2 border-rose-300 p-6 sm:p-8 shadow-sm">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-rose-900">
                Extraction Failed
              </h3>
              <p className="text-xs text-rose-700 mt-1 leading-relaxed">
                {errorMessage}
              </p>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl text-xs text-slate-600 mb-6 space-y-1">
            <p className="font-bold text-slate-800">What you can do:</p>
            <p>• Make sure the file is not a scanned image or photograph without readable text.</p>
            <p>• Check that the file is not corrupted or password-protected.</p>
            <p>• Or start from scratch using our guided step-by-step editor.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                setStage('idle');
                setFile(null);
              }}
              className="py-2.5 px-4 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
            >
              Try Another File
            </button>

            <button
              onClick={onSwitchToScratch}
              className="py-2.5 px-4 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Start from Scratch Instead</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
