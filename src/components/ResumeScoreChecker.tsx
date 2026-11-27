import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldCheck, Sparkles, Upload, FileText, CheckCircle2, AlertTriangle, AlertCircle, 
  ArrowRight, RefreshCw, X, Copy, Check, Info, LayoutGrid, FileCheck, Layers, 
  Target, Zap, Award, ChevronDown, ChevronUp, ExternalLink, Briefcase, FileCode
} from 'lucide-react';
import { UserProfile, Job } from '../types';
import { extractDocumentTextInBrowser } from '../utils/browserDocumentExtractor';
import { validateDocumentUpload } from '../utils/security';
import { TraceableJobMatchScoreResult, CategoryBreakdown, SuggestedImprovement } from '../../services/scoring/types';
import { WaterButton } from './ui/WaterButton';

interface ResumeScoreCheckerProps {
  userProfile: UserProfile;
  availableJobs?: Job[];
  onNavigateToResumeStudio?: () => void;
  onUpdateUserProfile?: (updated: Partial<UserProfile>) => void;
  onOpenPricing?: () => void;
}

export default function ResumeScoreChecker({
  userProfile,
  availableJobs = [],
  onNavigateToResumeStudio,
  onUpdateUserProfile,
  onOpenPricing
}: ResumeScoreCheckerProps) {
  // Input tabs: 'file' | 'text'
  const [activeInputTab, setActiveInputTab] = useState<'file' | 'text'>('file');
  const [resumeText, setResumeText] = useState(userProfile.resumeText || '');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [fileBase64, setFileBase64] = useState<string | null>(null);
  const [isExtractingText, setIsExtractingText] = useState(false);

  // Target Job (Optional for job-specific 100-pt score)
  const [includeTargetJob, setIncludeTargetJob] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<string>('');
  const [targetRole, setTargetRole] = useState(userProfile.role || 'Software Engineer');
  const [targetCompany, setTargetCompany] = useState('');
  const [jobDescription, setJobDescription] = useState('');

  // Scanning journey & smooth loading states
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [activeScanPhase, setActiveScanPhase] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Evaluation Result state
  const [scoreResult, setScoreResult] = useState<TraceableJobMatchScoreResult | null>(null);
  const [showTraceabilityMatrix, setShowTraceabilityMatrix] = useState(false);
  const [copiedBulletId, setCopiedBulletId] = useState<string | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('ALL');

  // Drag & drop state
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const scanPhases = [
    { title: 'Stream Parsing & Document Layout', detail: 'Validating text stream, single vs multi-column layout, and PDF/DOCX structure' },
    { title: 'Contact Info & Header Verification', detail: 'Detecting email, phone, LinkedIn, and standard top header fields' },
    { title: 'Section Hierarchy & Parsing Integrity', detail: 'Checking Work Experience, Technical Skills, Education, and Projects sections' },
    { title: 'Technical Competency & Synonym Normalization', detail: 'Matching required/preferred skills with full synonym recognition (0 penalty)' },
    { title: 'Action Verb & Measurable Outcome Audit', detail: 'Inspecting numeric metrics, Google X-Y-Z formula bullets, and achievement density' },
    { title: '100-Point Mathematical Traceability Synthesis', detail: 'Linking every point awarded to concrete resume evidence and target requirements' }
  ];

  const handleFileDrop = async (file: File) => {
    setError(null);
    const validation = validateDocumentUpload(file);
    if (!validation.valid) {
      setError(validation.error || 'Invalid file uploaded.');
      return;
    }

    setSelectedFile(file);
    setFileName(validation.sanitizedFileName);
    setIsExtractingText(true);

    try {
      // Read as base64 for backend inspection
      const reader = new FileReader();
      reader.onload = () => {
        const b64 = (reader.result as string).split(',')[1];
        setFileBase64(b64);
      };
      reader.readAsDataURL(file);

      // Extract text in browser for immediate preview
      const extracted = await extractDocumentTextInBrowser(file);
      if (extracted && extracted.trim().length > 0) {
        setResumeText(extracted);
      }
    } catch (err: any) {
      console.warn('[ResumeScoreChecker] File extraction error:', err);
    } finally {
      setIsExtractingText(false);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileDrop(e.target.files[0]);
    }
  };

  const clearSelectedFile = () => {
    setSelectedFile(null);
    setFileName('');
    setFileBase64(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleCopyBullet = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedBulletId(id);
    setTimeout(() => setCopiedBulletId(null), 2500);
  };

  // Run the smooth animated scan
  const handleStartScan = async () => {
    const textToScan = resumeText.trim();
    if (!textToScan && !selectedFile) {
      setError('Please upload a PDF/DOCX resume file or paste your resume text to begin.');
      return;
    }

    setError(null);
    setIsScanning(true);
    setScanProgress(0);
    setActiveScanPhase(0);
    setScoreResult(null);

    // Save resume text in profile if present
    if (textToScan && onUpdateUserProfile) {
      onUpdateUserProfile({ resumeText: textToScan });
    }

    // Prepare payload
    const effectiveJd = includeTargetJob && jobDescription.trim().length > 20
      ? jobDescription.trim()
      : `Looking for an experienced ${targetRole || 'Software Professional'} with strong industry competencies, modern technical stack capabilities, architecture, testing, collaborative delivery, and proven track record of shipping scalable solutions.`;

    // Start smooth progress animation
    const startTime = Date.now();
    const duration = 2800; // 2.8 seconds smooth journey

    const progressTimer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(96, Math.floor((elapsed / duration) * 96));
      setScanProgress(progress);

      if (progress < 18) setActiveScanPhase(0);
      else if (progress < 36) setActiveScanPhase(1);
      else if (progress < 54) setActiveScanPhase(2);
      else if (progress < 72) setActiveScanPhase(3);
      else if (progress < 88) setActiveScanPhase(4);
      else setActiveScanPhase(5);
    }, 60);

    try {
      // Call backend /api/score-traceable
      const response = await fetch('/api/score-traceable', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText: textToScan,
          resumeFile: fileBase64,
          fileName: fileName || (selectedFile ? selectedFile.name : 'resume.txt'),
          jobDescription: effectiveJd,
          targetRoleTitle: targetRole || 'Software Professional',
          targetCompany: targetCompany || 'Target Employer',
          userSkills: userProfile.skills || []
        })
      });

      let data: TraceableJobMatchScoreResult;

      if (response.ok) {
        data = await response.json();
      } else {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || errJson.detail || `Server error (${response.status}) while evaluating resume.`);
      }

      // Finish smooth progress to 100%
      clearInterval(progressTimer);
      setScanProgress(100);
      setActiveScanPhase(5);

      setTimeout(() => {
        setIsScanning(false);
        setScoreResult(data);
      }, 500);

    } catch (err: any) {
      clearInterval(progressTimer);
      setIsScanning(false);
      setScoreResult(null);
      setError(`Scan evaluation encountered an error: ${err.message || 'Please check document format.'}`);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in text-left pb-16">
      
      {/* Top Banner Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-150 text-[10px] font-black uppercase text-indigo-700 tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
            <span>Verifiable 100-Point ATS Algorithm</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
            Resume Score Checker
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed">
            Scan your resume against real-world Applicant Tracking Systems. Every score point is explainable and traceable to verified text evidence in your document.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {scoreResult && (
            <WaterButton
              type="button"
              onClick={() => {
                setScoreResult(null);
                setScanProgress(0);
              }}
              className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>New Evaluation</span>
            </WaterButton>
          )}

          {scoreResult && onNavigateToResumeStudio && (
            <WaterButton
              type="button"
              onClick={() => {
                try {
                  sessionStorage.setItem('jobmerge_target_job_for_tailoring', JSON.stringify({
                    title: scoreResult.targetRole,
                    company: scoreResult.targetCompany,
                    description: jobDescription,
                    jobId: selectedJobId || 'job-' + Date.now()
                  }));
                } catch (e) {}
                onNavigateToResumeStudio();
              }}
              className="px-4 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-2xl text-xs font-black shadow-xs transition-all cursor-pointer flex items-center gap-2 active:scale-98"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Tailor Resume for this Job</span>
              <ArrowRight className="w-4 h-4" />
            </WaterButton>
          )}

          {onNavigateToResumeStudio && (
            <WaterButton
              type="button"
              onClick={onNavigateToResumeStudio}
              className="px-5 py-2.5 bg-[#4f46e5] hover:bg-[#3f37c9] text-white rounded-2xl text-xs font-black shadow-xs transition-all cursor-pointer flex items-center gap-2 active:scale-98"
            >
              <Zap className="w-4 h-4 text-amber-300" />
              <span>Open in Resume Studio</span>
              <ArrowRight className="w-4 h-4" />
            </WaterButton>
          )}
        </div>
      </div>

      {/* Main Grid: Upload & Controls on Left, Progress or Results on Right */}
      {!scoreResult && !isScanning && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT: Input Panel */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xs space-y-5">
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Select Resume Source</h3>
                  <p className="text-[11px] text-gray-500 font-medium">Upload your document or paste raw text</p>
                </div>

                {/* Input Method Switcher */}
                <div className="flex bg-gray-100 p-1 rounded-xl">
                  <WaterButton
                    type="button"
                    onClick={() => setActiveInputTab('file')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeInputTab === 'file' ? 'bg-white text-slate-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    File Upload
                  </WaterButton>
                  <WaterButton
                    type="button"
                    onClick={() => setActiveInputTab('text')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeInputTab === 'text' ? 'bg-white text-slate-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    Paste Text
                  </WaterButton>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 rounded-2xl text-xs font-semibold flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {/* Tab 1: File Upload */}
              {activeInputTab === 'file' && (
                <div className="space-y-3">
                  <div
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                        handleFileDrop(e.dataTransfer.files[0]);
                      }
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-3 ${
                      isDragging 
                        ? 'border-indigo-500 bg-indigo-50/50 scale-[1.01]' 
                        : selectedFile 
                        ? 'border-emerald-300 bg-emerald-50/30' 
                        : 'border-gray-200 hover:border-indigo-400 hover:bg-slate-50/50'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.docx,.doc,.txt"
                      onChange={handleFileInputChange}
                      className="hidden"
                    />

                    <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-xs">
                      {isExtractingText ? (
                        <RefreshCw className="w-6 h-6 animate-spin text-indigo-600" />
                      ) : selectedFile ? (
                        <FileCheck className="w-7 h-7 text-emerald-600" />
                      ) : (
                        <Upload className="w-7 h-7 text-indigo-600" />
                      )}
                    </div>

                    <div>
                      {selectedFile ? (
                        <div className="space-y-1">
                          <p className="font-extrabold text-slate-900 text-sm">{fileName}</p>
                          <p className="text-[11px] text-emerald-700 font-bold">
                            File loaded successfully • {(selectedFile.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <p className="font-extrabold text-slate-800 text-sm">
                            Click to upload or drag & drop resume
                          </p>
                          <p className="text-[11px] text-gray-500 font-medium">
                            Supports PDF, DOCX, and TXT files (Max 10 MB)
                          </p>
                        </div>
                      )}
                    </div>

                    {selectedFile && (
                      <WaterButton
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          clearSelectedFile();
                        }}
                        className="px-3 py-1 bg-white border border-gray-200 hover:bg-gray-100 text-gray-600 rounded-xl text-[10px] font-bold flex items-center gap-1 transition-all"
                      >
                        <X className="w-3 h-3" />
                        <span>Remove File</span>
                      </WaterButton>
                    )}
                  </div>

                  {resumeText && (
                    <div className="p-3 bg-slate-50 border border-gray-200/70 rounded-2xl flex justify-between items-center text-[11px] text-gray-500 font-medium">
                      <span>Extracted text preview ready ({resumeText.split(/\s+/).length} words)</span>
                      <span className="text-emerald-600 font-bold">✓ Parsed</span>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Paste Text */}
              {activeInputTab === 'text' && (
                <div className="space-y-2">
                  <textarea
                    rows={9}
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="Paste the full text of your resume here (Summary, Work Experience, Skills, Education)..."
                    className="w-full bg-slate-50/50 border border-gray-200 rounded-2xl p-4 text-xs font-mono leading-relaxed focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
                  />
                  <div className="flex justify-between items-center text-[10px] text-gray-400 font-semibold px-1">
                    <span>{resumeText.split(/\s+/).filter(Boolean).length} words • {resumeText.length} characters</span>
                    {resumeText && (
                      <WaterButton 
                        type="button" 
                        onClick={() => setResumeText('')}
                        className="text-gray-400 hover:text-red-500 cursor-pointer"
                      >
                        Clear text
                      </WaterButton>
                    )}
                  </div>
                </div>
              )}

              {/* Optional Target Job Matcher Accordion */}
              <div className="border border-gray-200 rounded-2xl overflow-hidden bg-slate-50/40">
                <WaterButton
                  type="button"
                  onClick={() => setIncludeTargetJob(!includeTargetJob)}
                  className="w-full p-4 flex items-center justify-between text-left cursor-pointer hover:bg-slate-100/60 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Target className="w-4 h-4 text-indigo-600" />
                    <div>
                      <span className="font-extrabold text-slate-800 text-xs">Match Against Specific Job (Optional)</span>
                      <p className="text-[10px] text-gray-500 font-medium">Calculate exact 100-point job match compatibility</p>
                    </div>
                  </div>
                  {includeTargetJob ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </WaterButton>

                {includeTargetJob && (
                  <div className="p-4 pt-1 space-y-3 border-t border-gray-200 bg-white">
                    {availableJobs && availableJobs.length > 0 && (
                      <div>
                        <label className="text-[10px] font-black uppercase text-indigo-600 tracking-wider block mb-1">
                          Select from Available JobMerge Roles
                        </label>
                        <select
                          value={selectedJobId}
                          onChange={(e) => {
                            const jId = e.target.value;
                            setSelectedJobId(jId);
                            const foundJob = availableJobs.find(j => j.id === jId);
                            if (foundJob) {
                              setTargetRole(foundJob.title);
                              setTargetCompany(foundJob.company);
                              setJobDescription(foundJob.description || (foundJob.requirements ? foundJob.requirements.join('\n') : ''));
                            }
                          }}
                          className="w-full px-3 py-2 bg-indigo-50/40 border border-indigo-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                        >
                          <option value="">-- Choose an active job posting, or paste below --</option>
                          {availableJobs.map(j => (
                            <option key={j.id} value={j.id}>{j.title} • {j.company}</option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider block mb-1">Target Role Title</label>
                        <input
                          type="text"
                          value={targetRole}
                          onChange={(e) => setTargetRole(e.target.value)}
                          placeholder="e.g. Senior Frontend Engineer"
                          className="w-full px-3 py-2 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider block mb-1">Target Company</label>
                        <input
                          type="text"
                          value={targetCompany}
                          onChange={(e) => setTargetCompany(e.target.value)}
                          placeholder="e.g. Google, Stripe, or Startup"
                          className="w-full px-3 py-2 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider block mb-1">Target Job Description</label>
                      <textarea
                        rows={4}
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                        placeholder="Paste target job requirements to compute exact keyword and semantic alignment..."
                        className="w-full px-3 py-2 bg-slate-50 border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Action Button */}
              <WaterButton
                type="button"
                onClick={handleStartScan}
                disabled={isScanning || (!resumeText.trim() && !selectedFile)}
                className="w-full py-4 bg-gradient-to-r from-[#4f46e5] to-[#4338ca] hover:from-[#4338ca] hover:to-[#3730a3] disabled:from-gray-200 disabled:to-gray-200 text-white rounded-2xl text-sm font-black shadow-md shadow-indigo-500/20 transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98"
              >
                <ShieldCheck className="w-5 h-5 text-amber-300" />
                <span>Run 100-Point Resume Audit</span>
                <ArrowRight className="w-4 h-4" />
              </WaterButton>

            </div>
          </div>

          {/* RIGHT: Feature Overview & What It Audits */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xs space-y-4">
              <div>
                <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Scoring Framework</span>
                <h3 className="font-extrabold text-slate-900 text-base">The 100-Point Traceable Model</h3>
                <p className="text-[11px] text-gray-500 font-medium mt-0.5">
                  Unlike black-box ATS checkers that penalize candidates for arbitrary formatting or missing synonyms, our engine scores based on verifiable evidence.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-indigo-50/50 border border-indigo-100 rounded-2xl space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-indigo-900">Skills Alignment</span>
                    <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 rounded-full text-[10px] font-black">35 Pts</span>
                  </div>
                  <p className="text-[11px] text-gray-500 font-medium">
                    Evaluates required vs preferred skills with full synonym recognition (e.g. k8s $\rightarrow$ Kubernetes).
                  </p>
                </div>

                <div className="p-3.5 bg-blue-50/50 border border-blue-100 rounded-2xl space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-blue-900">Experience Relevance</span>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full text-[10px] font-black">25 Pts</span>
                  </div>
                  <p className="text-[11px] text-gray-500 font-medium">
                    Measures role title alignment and responsibilities without penalizing career gaps.
                  </p>
                </div>

                <div className="p-3.5 bg-purple-50/50 border border-purple-100 rounded-2xl space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-purple-900">Semantic Job Fit</span>
                    <span className="px-2 py-0.5 bg-purple-100 text-purple-800 rounded-full text-[10px] font-black">20 Pts</span>
                  </div>
                  <p className="text-[11px] text-gray-500 font-medium">
                    Contextual embeddings matching your achievements against real job expectations.
                  </p>
                </div>

                <div className="p-3.5 bg-emerald-50/50 border border-emerald-100 rounded-2xl space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-emerald-900">Projects & Outcomes</span>
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-[10px] font-black">10 Pts</span>
                  </div>
                  <p className="text-[11px] text-gray-500 font-medium">
                    Action verbs, quantified metrics, and Google X-Y-Z formula outcomes.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1 sm:col-span-2">
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-slate-800">Parsing & Structure Quality</span>
                    <span className="px-2 py-0.5 bg-slate-200 text-slate-800 rounded-full text-[10px] font-black">10 Pts</span>
                  </div>
                  <p className="text-[11px] text-gray-500 font-medium">
                    Section hierarchy, clean single-column text stream, and scanned image detection.
                  </p>
                </div>
              </div>

              {/* Guardrail Checklist */}
              <div className="pt-2 border-t border-gray-100 space-y-2">
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Engine Guardrails</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-gray-600 font-medium">
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>0 penalty for synonyms</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>No career gap deductions</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>No AI hallucinated facts</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Separate parsing confidence</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ==================== SMOOTH LOADING ANIMATION STAGE ==================== */}
      {isScanning && (
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200/80 shadow-premium max-w-2xl mx-auto flex flex-col items-center text-center space-y-8 animate-fade-in">
          
          {/* Orbital Multi-Layer Pulsing Radar */}
          <div className="relative w-40 h-40 flex items-center justify-center">
            {/* Outer Slow Spinning Dashed Ring */}
            <div className="absolute inset-0 border-2 border-dashed border-indigo-200 rounded-full animate-spin [animation-duration:14s]"></div>
            
            {/* Concentric Pulsing Rings */}
            <div className="absolute inset-4 border border-indigo-100 rounded-full"></div>
            <div className="absolute inset-8 border border-dashed border-indigo-200/70 rounded-full"></div>
            <div className="absolute inset-12 border border-indigo-300/40 rounded-full"></div>
            
            {/* Radar Sweep Arc */}
            <div className="absolute inset-0 rounded-full border-t-4 border-r-2 border-t-[#4f46e5] border-r-indigo-400 border-b-transparent border-l-transparent animate-radar"></div>
            
            {/* Center Glowing Hub */}
            <div className="w-14 h-14 bg-gradient-to-tr from-[#3f37c9] to-[#4f46e5] text-white rounded-2xl flex flex-col items-center justify-center shadow-lg shadow-indigo-500/30 badge-pulse z-10">
              <ShieldCheck className="w-7 h-7 text-white" />
            </div>

            {/* Orbiting Sensor Nodes */}
            <div className="absolute top-2 left-6 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping"></div>
            <div className="absolute bottom-6 right-3 w-2 h-2 bg-[#4f46e5] rounded-full animate-ping [animation-delay:0.7s]"></div>
            <div className="absolute top-10 right-6 w-2 h-2 bg-blue-400 rounded-full animate-ping [animation-delay:1.4s]"></div>
          </div>

          {/* Headline & Dynamic Progress */}
          <div className="space-y-2 max-w-md">
            <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200/70 px-3.5 py-1.5 rounded-full text-xs font-black text-indigo-700">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-indigo-600" />
              <span>Multi-Layer ATS Audit in Progress</span>
              <span className="bg-[#4f46e5] text-white px-2 py-0.5 rounded-full text-[10px] ml-1 font-mono">
                {scanProgress}%
              </span>
            </div>
            <h3 className="text-xl font-extrabold font-display text-slate-900">
              Auditing Resume Against Applicant Tracking Standards
            </h3>
            <p className="text-xs text-gray-500 font-medium leading-relaxed">
              Synthesizing 5-layer evidence breakdown across section hierarchy, technical keywords, and metric impact formulas.
            </p>
          </div>

          {/* Smooth Gradient Progress Bar */}
          <div className="w-full max-w-md space-y-1.5">
            <div className="flex justify-between items-center text-[11px] font-bold text-gray-500">
              <span>Fidelity Scan Progress</span>
              <span className="text-indigo-600 font-black font-mono">{scanProgress}%</span>
            </div>
            <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden p-0.5 border border-gray-200/70">
              <div 
                className="h-full bg-gradient-to-r from-[#4f46e5] via-indigo-500 to-purple-500 rounded-full transition-all duration-300 shadow-sm"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
          </div>

          {/* Sequential Step Journey Cards */}
          <div className="w-full max-w-md space-y-2 text-left">
            {scanPhases.map((phase, idx) => {
              const isCompleted = idx < activeScanPhase;
              const isActive = idx === activeScanPhase;
              return (
                <div 
                  key={idx}
                  className={`p-3 rounded-2xl border transition-all duration-300 flex items-center justify-between ${
                    isCompleted 
                      ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900 shadow-2xs' 
                      : isActive 
                      ? 'bg-indigo-50/70 border-indigo-300 text-indigo-900 shadow-xs scale-[1.01]' 
                      : 'bg-gray-50/40 border-gray-100 text-gray-400 opacity-60'
                  }`}
                >
                  <div className="space-y-0.5 pr-2">
                    <p className={`text-xs ${isActive ? 'font-black text-indigo-900' : 'font-bold'}`}>
                      Phase {idx + 1}: {phase.title}
                    </p>
                    <p className="text-[10px] text-gray-500 leading-tight">
                      {phase.detail}
                    </p>
                  </div>

                  <div className="shrink-0">
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : isActive ? (
                      <div className="w-4 h-4 border-2 border-indigo-300 border-t-indigo-600 rounded-full animate-spin"></div>
                    ) : (
                      <div className="w-3.5 h-3.5 rounded-full bg-gray-200"></div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* ==================== AUDIT RESULTS STAGE ==================== */}
      {scoreResult && (
        <div className="space-y-6 animate-fade-in">
          
          {/* Main Score Hero Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-premium grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Left Radial Gauge */}
            <div className="md:col-span-4 flex flex-col items-center text-center md:border-r border-gray-100 py-2">
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle cx="72" cy="72" r="58" fill="none" stroke="#f1f5f9" strokeWidth="8" />
                  <circle 
                    cx="72" 
                    cy="72" 
                    r="58" 
                    fill="none" 
                    stroke="url(#scoreGrad)" 
                    strokeWidth="9" 
                    strokeDasharray={364} 
                    strokeDashoffset={364 - (364 * scoreResult.overallScore) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#4f46e5" />
                      <stop offset="100%" stopColor="#818cf8" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="text-center z-10">
                  <span className="text-4xl font-black text-slate-900 tracking-tight font-display">
                    {scoreResult.overallScore}
                  </span>
                  <span className="text-xs font-extrabold text-gray-400 block -mt-1">/ 100</span>
                </div>
              </div>

              <div className="mt-3 text-center space-y-1">
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                  scoreResult.overallScore >= 80 
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
                    : scoreResult.overallScore >= 65 
                    ? 'bg-indigo-50 text-indigo-800 border border-indigo-200' 
                    : 'bg-amber-50 text-amber-800 border border-amber-200'
                }`}>
                  {scoreResult.overallScore >= 80 ? 'High ATS Compatibility' : scoreResult.overallScore >= 65 ? 'Competitive Profile' : 'Needs Optimization'}
                </span>
                <p className="text-[10px] text-gray-400 font-semibold">100-Point Algorithmic Grade</p>
              </div>
            </div>

            {/* Right Metric Cards & Summary */}
            <div className="md:col-span-8 space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Evaluation Summary</span>
                <h2 className="text-xl font-extrabold text-slate-900 font-display">
                  {scoreResult.targetRole ? `${scoreResult.targetRole} Compatibility Profile` : 'ATS Readiness Analysis'}
                </h2>
                <p className="text-xs text-gray-600 font-medium leading-relaxed">
                  {scoreResult.summary}
                </p>
                {scoreResult.scoreFormulaExplanation && (
                  <div className="p-2.5 bg-indigo-50/60 border border-indigo-150 rounded-xl text-[11px] text-indigo-900 font-medium mt-1">
                    <strong>Score Calculation:</strong> {scoreResult.scoreFormulaExplanation}
                  </div>
                )}
                <div className="p-2 bg-amber-50/70 border border-amber-200 rounded-xl text-[10px] text-amber-900 font-medium flex items-center gap-2 mt-1">
                  <Info className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <span>{scoreResult.scoreDisclaimer || "This score evaluates job-description keyword and requirement alignment for preparation purposes. It does not represent an employer's actual ATS filter or guarantee shortlisting."}</span>
                </div>
              </div>

              {/* Triple Metric Separation */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 bg-indigo-50/50 border border-indigo-100 rounded-2xl">
                  <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Job Fit Score</span>
                  <div className="text-2xl font-black text-indigo-600 mt-1">
                    {scoreResult.overallScore}<span className="text-xs text-gray-400">/100</span>
                  </div>
                  <p className="text-[10px] text-gray-500 font-semibold mt-0.5">Weighted Compatibility</p>
                </div>

                <div className="p-3.5 bg-emerald-50/50 border border-emerald-100 rounded-2xl">
                  <span className="text-[10px] font-black uppercase text-emerald-700 tracking-wider">Resume Quality</span>
                  <div className="text-2xl font-black text-emerald-700 mt-1">
                    {scoreResult.resumeQualityScore}<span className="text-xs text-gray-400">/100</span>
                  </div>
                  <p className="text-[10px] text-gray-500 font-semibold mt-0.5">Intrinsic Structure</p>
                </div>

                <div className="p-3.5 bg-blue-50/50 border border-blue-100 rounded-2xl">
                  <span className="text-[10px] font-black uppercase text-blue-700 tracking-wider">Parsing Fidelity</span>
                  <div className="text-2xl font-black text-blue-700 mt-1">
                    {scoreResult.parsingConfidence}%
                  </div>
                  <p className="text-[10px] text-gray-500 font-semibold mt-0.5">Single-Stream Layout</p>
                </div>
              </div>
            </div>

          </div>

          {/* ATS Layout Warnings (if any) */}
          {scoreResult.parsingWarnings && scoreResult.parsingWarnings.length > 0 && (
            <div className="space-y-2">
              {scoreResult.parsingWarnings.map((w, idx) => (
                <div 
                  key={idx} 
                  className={`p-4 rounded-2xl border flex items-start gap-3 ${
                    w.severity === 'CRITICAL' ? 'bg-red-50/80 border-red-200 text-red-900' : 'bg-amber-50/80 border-amber-200 text-amber-900'
                  }`}
                >
                  <AlertTriangle className={`w-5 h-5 shrink-0 mt-0.5 ${w.severity === 'CRITICAL' ? 'text-red-600' : 'text-amber-600'}`} />
                  <div className="space-y-1">
                    <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-white/80 border border-current">
                      ATS {w.severity} • {w.code}
                    </span>
                    <p className="text-xs font-bold">{w.message}</p>
                    <p className="text-[11px] font-medium opacity-90"><strong>Actionable Fix:</strong> {w.fix}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 100-Point Evaluation Category Breakdown */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xs space-y-5">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Evaluation Breakdown</span>
                <h3 className="font-extrabold text-slate-900 text-base">5-Layer Category Analysis</h3>
              </div>
              <span className="text-xs font-black text-indigo-600">Total: {scoreResult.overallScore} / 100 pts</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Skills Alignment (35) */}
              <div className="p-4 bg-slate-50/60 rounded-2xl border border-gray-200/70 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-800">Skills Alignment (Weight: 35%)</span>
                  <span className="text-indigo-600 font-black">{scoreResult.categoryBreakdown.skillsAlignment.score} / 35 pts</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${(scoreResult.categoryBreakdown.skillsAlignment.score / 35) * 100}%` }} />
                </div>
                <p className="text-[10px] text-gray-500 font-medium">{scoreResult.categoryBreakdown.skillsAlignment.notes}</p>
              </div>

              {/* Experience Relevance (25) */}
              <div className="p-4 bg-slate-50/60 rounded-2xl border border-gray-200/70 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-800">Experience Relevance (Weight: 25%)</span>
                  <span className="text-indigo-600 font-black">{scoreResult.categoryBreakdown.experienceRelevance.score} / 25 pts</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${(scoreResult.categoryBreakdown.experienceRelevance.score / 25) * 100}%` }} />
                </div>
                <p className="text-[10px] text-gray-500 font-medium">{scoreResult.categoryBreakdown.experienceRelevance.notes}</p>
              </div>

              {/* Semantic Job Fit (20) */}
              <div className="p-4 bg-slate-50/60 rounded-2xl border border-gray-200/70 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-800">Semantic Job Fit (Weight: 20%)</span>
                  <span className="text-indigo-600 font-black">{scoreResult.categoryBreakdown.semanticFit.score} / 20 pts</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${(scoreResult.categoryBreakdown.semanticFit.score / 20) * 100}%` }} />
                </div>
                <p className="text-[10px] text-gray-500 font-medium">{scoreResult.categoryBreakdown.semanticFit.notes}</p>
              </div>

              {/* Projects & Achievements (10) */}
              <div className="p-4 bg-slate-50/60 rounded-2xl border border-gray-200/70 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-800">Projects & Measurable Metrics (Weight: 10%)</span>
                  <span className="text-indigo-600 font-black">{scoreResult.categoryBreakdown.projectsAchievements.score} / 10 pts</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${(scoreResult.categoryBreakdown.projectsAchievements.score / 10) * 100}%` }} />
                </div>
                <p className="text-[10px] text-gray-500 font-medium">{scoreResult.categoryBreakdown.projectsAchievements.notes}</p>
              </div>

              {/* Parsing Structure (10) */}
              <div className="p-4 bg-slate-50/60 rounded-2xl border border-gray-200/70 space-y-2 md:col-span-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-800">Document Parsing & Layout (Weight: 10%)</span>
                  <span className="text-indigo-600 font-black">{scoreResult.categoryBreakdown.parsingStructure.score} / 10 pts</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${(scoreResult.categoryBreakdown.parsingStructure.score / 10) * 100}%` }} />
                </div>
                <p className="text-[10px] text-gray-500 font-medium">{scoreResult.categoryBreakdown.parsingStructure.notes}</p>
              </div>
            </div>
          </div>

          {/* Skills Evidence & Synonym Highlights */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xs space-y-4">
            <div>
              <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Competency Mapping</span>
              <h3 className="font-extrabold text-slate-900 text-base">Skills Alignment & Synonym Recognition</h3>
              <p className="text-[11px] text-gray-500 font-medium mt-0.5">
                Recognized synonyms receive full credit without keyword penalties. Missing evidence is distinguished from confirmed qualification gaps.
              </p>
            </div>

            <div className="space-y-4 pt-1">
              {/* Matched Skills */}
              <div>
                <span className="text-[10px] font-black uppercase text-emerald-700 tracking-wider block mb-1.5">
                  Verified Skills Matched ({scoreResult.matchedSkills.length})
                </span>
                <div className="flex flex-wrap gap-2">
                  {scoreResult.matchedSkills.map((s, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1.5 rounded-xl border bg-emerald-50 text-emerald-800 border-emerald-200 text-xs font-bold flex items-center gap-1.5"
                      title={s.rawEvidenceText}
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{s.skill}</span>
                      {s.isSynonymMatch && (
                        <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 text-[9px] font-black uppercase">
                          synonym: {s.synonymUsed}
                        </span>
                      )}
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/80 border border-emerald-200 text-emerald-700 font-semibold">
                        {s.section}
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-600">+{s.pointsAwarded} pts</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing Required Skills */}
              {scoreResult.missingRequiredSkills && scoreResult.missingRequiredSkills.length > 0 && (
                <div>
                  <span className="text-[10px] font-black uppercase text-rose-700 tracking-wider block mb-1.5">
                    Missing Required Skills ({scoreResult.missingRequiredSkills.length})
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {scoreResult.missingRequiredSkills.map((s, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1.5 rounded-xl border bg-rose-50 text-rose-800 border-rose-200 text-xs font-bold flex items-center gap-1.5"
                        title={s.fix}
                      >
                        <span className="text-rose-500 font-black">✕</span>
                        <span>{s.skill}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 font-semibold">Required</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Unverified Preferred Skills */}
              {scoreResult.unverifiedPreferredSkills && scoreResult.unverifiedPreferredSkills.length > 0 && (
                <div>
                  <span className="text-[10px] font-black uppercase text-amber-700 tracking-wider block mb-1.5">
                    Unverified Preferred Skills ({scoreResult.unverifiedPreferredSkills.length})
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {scoreResult.unverifiedPreferredSkills.map((s, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1.5 rounded-xl border bg-amber-50 text-amber-800 border-amber-200 text-xs font-bold flex items-center gap-1.5"
                        title={s.note}
                      >
                        <span className="text-amber-500">~</span>
                        <span>{s.skill}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 font-semibold">Preferred Only</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Grounded Before-and-After Suggested Improvements */}
          {scoreResult.suggestedImprovements && scoreResult.suggestedImprovements.length > 0 && (
            <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xs space-y-4">
              <div>
                <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Actionable Fixes</span>
                <h3 className="font-extrabold text-slate-900 text-base">Grounded Before-and-After Bullet Rewrites</h3>
                <p className="text-[11px] text-gray-500 font-medium mt-0.5">
                  Engineered using the Google X-Y-Z formula based strictly on your actual resume history.
                </p>
              </div>

              <div className="space-y-3">
                {scoreResult.suggestedImprovements.map((imp) => (
                  <div key={imp.id} className="p-4 bg-slate-50/70 border border-gray-200 rounded-2xl space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="px-2 py-0.5 rounded-lg text-[9px] font-black uppercase bg-indigo-100 text-indigo-800">
                        {imp.type.replace('_', ' ')}
                      </span>
                      <WaterButton
                        type="button"
                        onClick={() => handleCopyBullet(imp.id, imp.suggestedBullet)}
                        className="px-2.5 py-1 bg-white border border-gray-200 hover:bg-gray-100 rounded-lg text-[10px] font-bold text-gray-700 flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedBulletId === imp.id ? 'Copied! ✓' : 'Copy'}</span>
                      </WaterButton>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 bg-white rounded-xl border border-gray-200 space-y-1">
                        <span className="text-[9px] font-black uppercase text-gray-400">Current Resume Bullet</span>
                        <p className="text-gray-700 font-medium leading-relaxed">{imp.originalBullet}</p>
                      </div>
                      <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-200 space-y-1">
                        <span className="text-[9px] font-black uppercase text-emerald-700">Recommended Grounded Rewrite</span>
                        <p className="text-slate-900 font-bold leading-relaxed">{imp.suggestedBullet}</p>
                      </div>
                    </div>

                    <div className="p-2.5 bg-white rounded-xl border border-gray-150 flex items-start gap-2 text-[10px] text-gray-600">
                      <Info className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                      <p><strong className="text-slate-800">Impact:</strong> {imp.rationale}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Expandable Traceability Matrix */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xs space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Verifiable Evidence Ledger</span>
                <h3 className="font-extrabold text-slate-900 text-base">Traceability Matrix Audit</h3>
                <p className="text-[11px] text-gray-500 font-medium mt-0.5">
                  Inspect the direct text quotes from your document that earned each score point.
                </p>
              </div>
              <WaterButton
                type="button"
                onClick={() => setShowTraceabilityMatrix(!showTraceabilityMatrix)}
                className="px-3.5 py-1.5 border border-indigo-200 bg-indigo-50/60 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>{showTraceabilityMatrix ? 'Hide Matrix' : 'View Full Matrix'}</span>
                {showTraceabilityMatrix ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </WaterButton>
            </div>

            {showTraceabilityMatrix && (
              <div className="space-y-3 pt-2">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-gray-200/70 text-[10px] uppercase font-black text-gray-500 tracking-wider">
                      <tr>
                        <th className="py-2.5 px-3">Category</th>
                        <th className="py-2.5 px-3">Criterion</th>
                        <th className="py-2.5 px-3 text-right">Points</th>
                        <th className="py-2.5 px-3">Verified Resume Evidence</th>
                        <th className="py-2.5 px-3">Traceability Rationale</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {scoreResult.traceabilityMatrix.map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                          <td className="py-2.5 px-3 align-top">
                            <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-indigo-50 text-indigo-700 border border-indigo-200">
                              {item.category}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 align-top font-bold text-slate-800">
                            {item.criterion}
                          </td>
                          <td className="py-2.5 px-3 align-top text-right font-black whitespace-nowrap text-emerald-600">
                            +{item.pointsAwarded} <span className="text-gray-400 font-normal">/ {item.maxPoints}</span>
                          </td>
                          <td className="py-2.5 px-3 align-top">
                            <div className="p-2 bg-slate-50 rounded-lg font-mono text-[10px] text-slate-700 max-w-xs break-words">
                              "{item.evidenceFound}"
                            </div>
                          </td>
                          <td className="py-2.5 px-3 align-top text-[11px] text-gray-600 font-normal">
                            {item.explanation}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Actions Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 bg-slate-900 text-white rounded-3xl shadow-lg">
            <div className="space-y-0.5 text-center sm:text-left">
              <h4 className="text-sm font-extrabold font-display">Ready to tailor and export this resume?</h4>
              <p className="text-[11px] text-slate-400 font-medium">
                Jump into Resume Studio with 17 ATS-optimized templates, real-time live editing, and instant PDF export.
              </p>
            </div>
            {onNavigateToResumeStudio && (
              <WaterButton
                type="button"
                onClick={onNavigateToResumeStudio}
                className="px-5 py-2.5 bg-[#4f46e5] hover:bg-[#3f37c9] text-white rounded-2xl text-xs font-black shadow-xs transition-all cursor-pointer flex items-center gap-2 shrink-0 active:scale-98"
              >
                <span>Open in Resume Studio</span>
                <ArrowRight className="w-4 h-4" />
              </WaterButton>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
