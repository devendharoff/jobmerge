import React, { useRef } from 'react';
import { 
  UploadCloud, FilePlus2, Clock, Trash2, ArrowRight, Sparkles, 
  ShieldCheck, FileText, CheckCircle2, ChevronRight, Layers, FileUp
} from 'lucide-react';
import { GoResumeTemplate, GORESUME_TEMPLATES_CATALOG } from '../../../data/goresumeTemplates';
import { ResumeData } from '../GoResumeTemplateRenderer';

export interface SavedResumeRecord {
  id: string;
  title: string;
  updatedAt: string;
  templateId: string;
  candidateName: string;
  data: ResumeData;
}

interface CreateResumeHubProps {
  savedResumes: SavedResumeRecord[];
  onSelectUpload: (file?: File) => void;
  onSelectScratch: () => void;
  onSelectSaved: (saved: SavedResumeRecord) => void;
  onDeleteSaved: (id: string) => void;
}

export default function CreateResumeHub({
  savedResumes,
  onSelectUpload,
  onSelectScratch,
  onSelectSaved,
  onDeleteSaved
}: CreateResumeHubProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onSelectUpload(file);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getTemplateName = (templateId: string) => {
    const tpl = GORESUME_TEMPLATES_CATALOG.find(t => t.id === templateId || t.templateId === templateId);
    return tpl?.name || 'Auckland';
  };

  return (
    <div className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col justify-center animate-fade-in text-slate-800">
      
      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept=".pdf,.docx,.doc,.txt" 
        className="hidden" 
      />

      {/* Hero Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-[#635ba9] text-xs font-black uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          Unified Resume Studio
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
          Create an ATS-Optimized, Job-Winning Resume
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Choose how you would like to begin. Upload an existing document for deterministic parsing, start fresh with one of 99 curated templates, or continue a saved draft.
        </p>
      </div>

      {/* Main 3 Action Paths */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        
        {/* Option 1: Upload Existing */}
        <div className="bg-white rounded-2xl border-2 border-slate-200/90 hover:border-[#635ba9] hover:shadow-xl transition-all duration-200 p-6 sm:p-7 flex flex-col justify-between group">
          <div>
            <div className="w-14 h-14 rounded-2xl bg-purple-50 text-[#635ba9] flex items-center justify-center mb-5 group-hover:scale-105 group-hover:bg-[#635ba9] group-hover:text-white transition-all shadow-xs">
              <UploadCloud className="w-7 h-7" />
            </div>
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-xl font-black text-slate-900 tracking-tight">Upload Resume</h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                Fastest
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Upload your current PDF or Word resume. Our parser accurately extracts all sections into editable fields with zero mock fallback.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <FileUp className="w-4 h-4 text-[#635ba9]" />
              <span>Supports PDF, DOCX, and DOC</span>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-3 px-4 rounded-xl bg-[#635ba9] hover:bg-[#524a91] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-98"
            >
              <UploadCloud className="w-4 h-4" />
              <span>Select File to Upload</span>
            </button>
            <button
              onClick={() => onSelectUpload()}
              className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 transition"
            >
              Open Drag & Drop Uploader
            </button>
          </div>
        </div>

        {/* Option 2: Start from Scratch */}
        <div className="bg-white rounded-2xl border-2 border-slate-200/90 hover:border-[#635ba9] hover:shadow-xl transition-all duration-200 p-6 sm:p-7 flex flex-col justify-between group">
          <div>
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-5 group-hover:scale-105 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-xs">
              <FilePlus2 className="w-7 h-7" />
            </div>
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-xl font-black text-slate-900 tracking-tight">Start from Scratch</h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-[#635ba9]">
                99 Templates
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Select your favorite layout from 99 ATS-safe and executive templates, then enter your experience step-by-step with structured guidance.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>Guided section wizard & live preview</span>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-100">
            <button
              onClick={onSelectScratch}
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-98"
            >
              <span>Choose Template & Begin</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Option 3: Continue Saved Resumes */}
        <div className="bg-white rounded-2xl border-2 border-slate-200/90 hover:border-[#635ba9] hover:shadow-xl transition-all duration-200 p-6 sm:p-7 flex flex-col justify-between group">
          <div>
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5 group-hover:scale-105 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-xs">
              <Clock className="w-7 h-7" />
            </div>
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-xl font-black text-slate-900 tracking-tight">Continue Saved</h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                {savedResumes.length} Available
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              {savedResumes.length > 0 
                ? 'Pick up where you left off. All your content, design choices, and tailored versions are safely preserved.'
                : 'No saved drafts found yet. Once you start or upload a resume, your work will be automatically saved here.'}
            </p>
            <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Cloud autosave & local recovery</span>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-100">
            {savedResumes.length > 0 ? (
              <button
                onClick={() => onSelectSaved(savedResumes[0])}
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-98"
              >
                <span>Resume Latest Draft</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={onSelectScratch}
                className="w-full py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition"
              >
                <span>Create Your First Resume</span>
              </button>
            )}
          </div>
        </div>

      </div>

      {/* Saved Resumes Section (Only when saved resumes are actually available) */}
      {savedResumes.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <Layers className="w-5 h-5 text-[#635ba9]" />
              <h3 className="text-lg font-black text-slate-900 tracking-tight">Your Saved Resumes</h3>
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                {savedResumes.length}
              </span>
            </div>
            <span className="text-xs text-slate-500">Auto-saved to your browser & profile</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedResumes.map((item) => (
              <div 
                key={item.id}
                className="p-4 rounded-xl border border-slate-200 hover:border-[#635ba9] bg-slate-50/50 hover:bg-white transition-all duration-150 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-bold text-sm text-slate-900 truncate group-hover:text-[#635ba9] transition-colors">
                      {item.title || 'Untitled Resume'}
                    </h4>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Delete "${item.title}"?`)) {
                          onDeleteSaved(item.id);
                        }
                      }}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50 transition"
                      title="Delete resume"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-600 mb-2">
                    {item.candidateName || item.data?.personal?.name || 'Candidate'}
                  </p>

                  <div className="flex items-center gap-2 text-[10px] text-slate-500">
                    <span className="px-2 py-0.5 rounded bg-purple-50 text-[#635ba9] font-bold">
                      {getTemplateName(item.templateId)}
                    </span>
                    <span>•</span>
                    <span>{new Date(item.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-200/60 flex items-center justify-between">
                  <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Ready
                  </span>
                  <button
                    onClick={() => onSelectSaved(item)}
                    className="text-xs font-bold text-[#635ba9] hover:underline flex items-center gap-1"
                  >
                    <span>Edit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Trust & Guarantee Banner */}
      <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-2xs">
          <p className="text-2xl font-black text-slate-900">99</p>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Curated Templates</p>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-2xs">
          <p className="text-2xl font-black text-emerald-600">100%</p>
          <p className="text-xs text-slate-500 font-medium mt-0.5">ATS Compatible</p>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-2xs">
          <p className="text-2xl font-black text-indigo-600">0</p>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Fabricated Data</p>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-2xs">
          <p className="text-2xl font-black text-[#635ba9]">A4</p>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Vector PDF & DOCX</p>
        </div>
      </div>

    </div>
  );
}
