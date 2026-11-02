import React, { useState } from 'react';
import { 
  Sparkles, Check, X, Edit3, ArrowRight, ArrowLeft, RotateCcw, 
  AlertTriangle, ShieldCheck, CheckCircle2, ChevronRight, FileText, 
  Briefcase, Building2, HelpCircle, Eye
} from 'lucide-react';
import { ResumeData } from '../GoResumeTemplateRenderer';
import { 
  generateDeterministicTailoring, 
  extractClassifiedRequirements 
} from '../../../../services/tailoring/tailoringEngine';
import { 
  TailoringResponse, 
  TailoringSuggestion 
} from '../../../../services/tailoring/types';

interface ResumeTailorStepProps {
  data: ResumeData;
  onApplyTailoring: (tailoredData: ResumeData) => void;
  onProceedToDesign: () => void;
  onBack: () => void;
}

export default function ResumeTailorStep({
  data,
  onApplyTailoring,
  onProceedToDesign,
  onBack
}: ResumeTailorStepProps) {
  const [targetRole, setTargetRole] = useState(data.personal.title || 'Software Engineer');
  const [targetCompany, setTargetCompany] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [tailoringResult, setTailoringResult] = useState<TailoringResponse | null>(null);

  // Track user actions on suggestions: record of suggestion ID -> 'accepted' | 'rejected'
  const [suggestionStatus, setSuggestionStatus] = useState<Record<string, 'accepted' | 'rejected'>>({});
  const [editedSuggestions, setEditedSuggestions] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleGenerate = () => {
    if (!jobDescription.trim() && !targetRole.trim()) {
      alert('Please provide a target role or paste a job description.');
      return;
    }

    setIsGenerating(true);

    try {
      // 1. Build context & extract requirements
      const candidateFullText = `${data.summary}\n${(data.experience || []).map(e => e.description).join('\n')}\n${Array.isArray(data.skills) ? data.skills.join(', ') : ''}`;
      const requirements = extractClassifiedRequirements(jobDescription, candidateFullText);

      // 2. Run deterministic tailoring engine (strictly grounded, no hallucinations)
      const res = generateDeterministicTailoring(
        data,
        jobDescription,
        targetRole,
        targetCompany,
        requirements,
        {}
      );

      setTailoringResult(res);

      // Set defaults for suggestions
      const initialStatus: Record<string, 'accepted' | 'rejected'> = {};
      res.suggestions.forEach(s => {
        initialStatus[s.id] = 'accepted'; // default suggested as approved
      });
      setSuggestionStatus(initialStatus);

    } catch (err) {
      console.error('Tailoring error:', err);
      alert('Could not generate tailoring suggestions. You can proceed directly to Design.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApplyChanges = () => {
    if (!tailoringResult) {
      onProceedToDesign();
      return;
    }

    let updated = { ...data };

    tailoringResult.suggestions.forEach(sug => {
      const status = suggestionStatus[sug.id];
      if (status !== 'accepted') return; // skip rejected

      const finalContent = editedSuggestions[sug.id] || sug.suggestedText;

      if (sug.section === 'summary') {
        updated.summary = finalContent;
      } else if (sug.section === 'experience') {
        // match target experience entry
        const matchIdx = updated.experience.findIndex(e => 
          (sug.itemId && e.id === sug.itemId) || 
          (sug.title && e.company && e.company.toLowerCase().includes(sug.title.toLowerCase()))
        );
        if (matchIdx !== -1) {
          const exp = [...updated.experience];
          exp[matchIdx] = { ...exp[matchIdx], description: finalContent };
          updated.experience = exp;
        } else if (updated.experience.length > 0) {
          // apply to first experience if specific one not keyed
          const exp = [...updated.experience];
          exp[0] = { ...exp[0], description: finalContent };
          updated.experience = exp;
        }
      }
    });

    onApplyTailoring(updated);
  };

  const suggestions = tailoringResult?.suggestions || [];
  const acceptedCount = Object.values(suggestionStatus).filter(s => s === 'accepted').length;

  return (
    <div className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col animate-fade-in text-slate-800">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 mb-1 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Review
          </button>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Smart Resume Tailoring
            </h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-[#4f46e5]">
              Optional
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Align your verified accomplishments with target employer requirements with zero invented qualifications.
          </p>
        </div>

        <button
          onClick={onProceedToDesign}
          className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition self-start sm:self-auto"
        >
          Skip Tailoring & Go to Design
        </button>
      </div>

      {/* Input Form Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs mb-8 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Target Role / Job Title *
            </label>
            <input
              type="text"
              placeholder="e.g. Senior Full-Stack Engineer"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Target Company (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Stripe, Airbnb, Scale AI"
              value={targetCompany}
              onChange={(e) => setTargetCompany(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-bold text-slate-700">
              Paste Target Job Description (Optional but recommended)
            </label>
            <span className="text-[11px] text-slate-400">Extracts keyword requirements</span>
          </div>
          <textarea
            rows={4}
            placeholder="Paste job posting text here to extract exact technical requirements, competencies, and role priorities..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="w-full p-3 text-xs bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-[#4f46e5] leading-relaxed"
          />
        </div>

        <div className="pt-2 flex items-center justify-between">
          <span className="text-xs text-slate-500 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Strictly grounded in your actual background — zero false claims</span>
          </span>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="px-5 py-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold text-xs flex items-center gap-2 shadow-md transition disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isGenerating ? 'Analyzing Requirements...' : 'Generate Tailoring Suggestions'}</span>
          </button>
        </div>
      </div>

      {/* Tailoring Suggestions Review List */}
      {tailoringResult && (
        <div className="space-y-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#4f46e5]" />
              <h2 className="text-base font-black text-slate-900">
                Tailoring Recommendations ({suggestions.length})
              </h2>
            </div>
            <span className="text-xs font-bold text-slate-500">
              {acceptedCount} of {suggestions.length} approved
            </span>
          </div>

          <div className="space-y-4">
            {suggestions.map((sug) => {
              const status = suggestionStatus[sug.id] || 'accepted';
              const isEditing = editingId === sug.id;
              const displayText = editedSuggestions[sug.id] || sug.suggestedText;

              return (
                <div 
                  key={sug.id}
                  className={`bg-white rounded-2xl border-2 p-5 transition-all shadow-xs ${
                    status === 'accepted' 
                      ? 'border-indigo-200 ring-1 ring-[#4f46e5]/20' 
                      : 'border-slate-200 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-100 text-[#4f46e5]">
                        {sug.section}
                      </span>
                      {sug.title && (
                        <span className="text-xs font-bold text-slate-700">
                          {sug.title}
                        </span>
                      )}
                      <span className="text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Grounded
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {status === 'accepted' ? (
                        <>
                          <button
                            onClick={() => {
                              if (isEditing) {
                                setEditingId(null);
                              } else {
                                setEditingId(sug.id);
                              }
                            }}
                            className="px-2.5 py-1 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 rounded-lg flex items-center gap-1"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>{isEditing ? 'Done' : 'Edit'}</span>
                          </button>
                          <button
                            onClick={() => {
                              setSuggestionStatus(prev => ({ ...prev, [sug.id]: 'rejected' }));
                            }}
                            className="px-2.5 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-lg flex items-center gap-1"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => {
                            setSuggestionStatus(prev => ({ ...prev, [sug.id]: 'accepted' }));
                          }}
                          className="px-2.5 py-1 text-xs font-bold text-[#4f46e5] bg-indigo-50 hover:bg-indigo-100 rounded-lg flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Accept</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Before / After Comparison */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    {/* Original */}
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                        Original
                      </span>
                      <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                        {sug.originalText || '(Section was empty or minimal)'}
                      </p>
                    </div>

                    {/* Suggested */}
                    <div className="bg-indigo-50/60 p-3 rounded-xl border border-indigo-200">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#4f46e5] block mb-1 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Tailored Recommendation
                      </span>
                      {isEditing ? (
                        <textarea
                          rows={4}
                          value={displayText}
                          onChange={(e) => {
                            setEditedSuggestions(prev => ({ ...prev, [sug.id]: e.target.value }));
                          }}
                          className="w-full p-2 bg-white rounded-lg border border-[#4f46e5] text-xs leading-relaxed"
                        />
                      ) : (
                        <p className="text-slate-900 font-medium leading-relaxed whitespace-pre-wrap">
                          {displayText}
                        </p>
                      )}
                    </div>
                  </div>

                  {sug.explanation && (
                    <p className="text-[11px] text-slate-500 mt-2 italic">
                      Why: {sug.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold">Apply changes and view your tailored resume</p>
              <p className="text-xs text-slate-400 mt-0.5">
                {acceptedCount} suggestion(s) will be merged into your document.
              </p>
            </div>

            <button
              onClick={handleApplyChanges}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-black shadow-md flex items-center justify-center gap-2"
            >
              <span>Apply & Go to Design</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Footer Nav */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <button
          onClick={onBack}
          className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs transition"
        >
          Back to Review
        </button>

        <button
          onClick={onProceedToDesign}
          className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition"
        >
          <span>Continue to Design</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
