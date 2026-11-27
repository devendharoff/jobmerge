import React, { useState } from 'react';
import { 
  Sparkles, Check, X, Edit3, ArrowRight, RotateCcw, AlertTriangle, 
  HelpCircle, ShieldCheck, CheckCircle2, ChevronRight, Info, Eye, Briefcase, FileText, LayoutList
} from 'lucide-react';
import { 
  TailoringSuggestion, 
  TailoringResponse, 
  VerificationStatus,
  CandidateClarificationInput 
} from '../../services/tailoring/types';
import { WaterButton } from './ui/WaterButton';

interface SmartTailorEngineProps {
  tailoringData: TailoringResponse | null;
  isLoading: boolean;
  onGenerate: () => void;
  onAcceptSuggestion: (id: string, updatedText?: string) => void;
  onRejectSuggestion: (id: string) => void;
  onRestoreOriginal: (id: string) => void;
  onAcceptAllVerified: () => void;
  onApplyChangesAndProceed: () => void;
  onProvideClarification: (suggestionId: string, answer: string, isSkipped?: boolean) => void;
  onReviewManually: () => void;
  targetRole: string;
  targetCompany: string;
}

export default function SmartTailorEngine({
  tailoringData,
  isLoading,
  onGenerate,
  onAcceptSuggestion,
  onRejectSuggestion,
  onRestoreOriginal,
  onAcceptAllVerified,
  onApplyChangesAndProceed,
  onProvideClarification,
  onReviewManually,
  targetRole,
  targetCompany
}: SmartTailorEngineProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState<string>('');
  const [clarificationAnswers, setClarificationAnswers] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<'all' | 'skills' | 'experience' | 'summary' | 'projects'>('all');
  const [activePlanPhase, setActivePlanPhase] = useState<'all' | 'diagnostic' | 'keywords' | 'actions' | 'commit'>('all');

  const suggestions = tailoringData?.suggestions || [];
  const requirements = tailoringData?.requirements || [];
  const acceptedCount = suggestions.filter(s => s.status === 'accepted').length;
  const verifiedCount = suggestions.filter(s => s.verificationStatus === 'verified' && s.status === 'pending').length;

  const filteredSuggestions = suggestions.filter(s => {
    if (activeTab === 'all') return true;
    return s.section === activeTab;
  });

  const handleStartEdit = (sug: TailoringSuggestion) => {
    setEditingId(sug.id);
    setEditingText(sug.userEditedText || sug.suggestedText);
  };

  const handleSaveEdit = (id: string) => {
    onAcceptSuggestion(id, editingText);
    setEditingId(null);
  };

  const handleClarificationSubmit = (id: string) => {
    const ans = clarificationAnswers[id] || '';
    if (ans.trim()) {
      onProvideClarification(id, ans.trim(), false);
    }
  };

  const handleClarificationSkip = (id: string) => {
    onProvideClarification(id, 'skip', true);
  };

  return (
    <div className="flex-grow flex flex-col min-h-0 bg-[#fafbfa] animate-fade-in text-left print:hidden">
      {/* Top Banner */}
      <div className="bg-slate-900 text-white px-6 py-4 flex flex-wrap justify-between items-center gap-4 border-b border-slate-800">
        <div>
          <span className="text-[10px] font-black tracking-widest uppercase text-indigo-400 block">Category 2 • ATS Optimization & Tailoring Plan</span>
          <h2 className="text-sm font-extrabold text-white flex items-center gap-2 mt-0.5">
            <span className="text-white">{targetCompany || 'Target Employer'}</span>
            <span className="text-slate-500">•</span>
            <span className="text-indigo-300">{targetRole || 'Target Role'}</span>
            {tailoringData?.careerStage && (
              <span className="text-[10px] bg-slate-800 text-slate-300 font-bold px-2 py-0.5 rounded-full border border-slate-700 ml-2">
                Stage: {tailoringData.careerStage.replace('_', ' ')}
              </span>
            )}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <WaterButton
            onClick={onGenerate}
            disabled={isLoading}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Sparkles className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            {isLoading ? 'Analyzing Qualifications...' : 'Regenerate Optimization Plan'}
          </WaterButton>
        </div>
      </div>

      {/* 4-Phase Plan Navigation Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
        <span className="text-[10px] font-extrabold uppercase text-gray-400 tracking-wider mr-2 hidden sm:inline">Plan Phases:</span>
        <WaterButton
          onClick={() => setActivePlanPhase('all')}
          className={`px-3 py-1 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer ${
            activePlanPhase === 'all'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          All Phases
        </WaterButton>
        <WaterButton
          onClick={() => setActivePlanPhase('diagnostic')}
          className={`px-3 py-1 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer ${
            activePlanPhase === 'diagnostic'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-indigo-700 hover:bg-indigo-50'
          }`}
        >
          1. Gap Diagnostic
        </WaterButton>
        <WaterButton
          onClick={() => setActivePlanPhase('keywords')}
          className={`px-3 py-1 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer ${
            activePlanPhase === 'keywords'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-indigo-700 hover:bg-indigo-50'
          }`}
        >
          2. Keyword Strategy
        </WaterButton>
        <WaterButton
          onClick={() => setActivePlanPhase('actions')}
          className={`px-3 py-1 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer ${
            activePlanPhase === 'actions'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-indigo-700 hover:bg-indigo-50'
          }`}
        >
          3. Action Steps ({suggestions.length})
        </WaterButton>
        <WaterButton
          onClick={() => setActivePlanPhase('commit')}
          className={`px-3 py-1 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer ${
            activePlanPhase === 'commit'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
          }`}
        >
          4. Execute Plan ({acceptedCount}/{suggestions.length})
        </WaterButton>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-8 max-w-6xl mx-auto w-full space-y-6">
        
        {/* PHASE 1: Tailoring Insights & Gap Diagnostic */}
        {(activePlanPhase === 'all' || activePlanPhase === 'diagnostic') && tailoringData?.insights && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px]">1</span>
                <span>Phase 1: Gap Analysis & Diagnostic</span>
              </h3>
            </div>

            <div className="bg-white border border-gray-200/90 rounded-2xl p-5 shadow-xs grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
              <div className="border-r border-gray-100 pr-3">
                <span className="text-[10px] font-extrabold uppercase text-gray-400 tracking-wider block mb-1">Job Alignment</span>
                <p className="font-extrabold text-slate-800 text-sm">
                  {tailoringData.insights.jobAlignment.matchedMustHave.length} Verified Match{tailoringData.insights.jobAlignment.matchedMustHave.length === 1 ? '' : 'es'}
                </p>
                <p className="text-[10px] text-gray-500 mt-0.5">
                  {tailoringData.insights.jobAlignment.matchedMustHave.join(', ') || 'No critical keywords'}
                </p>
              </div>

              <div className="border-r border-gray-100 pr-3">
                <span className="text-[10px] font-extrabold uppercase text-gray-400 tracking-wider block mb-1">Evidence Gaps</span>
                <p className="font-extrabold text-amber-700 text-sm">
                  {tailoringData.insights.jobAlignment.missingMustHave.length} Absent Qualification{tailoringData.insights.jobAlignment.missingMustHave.length === 1 ? '' : 's'}
                </p>
                <p className="text-[10px] text-gray-500 mt-0.5">
                  Preserved as gaps; never fabricated.
                </p>
              </div>

              <div className="border-r border-gray-100 pr-3">
                <span className="text-[10px] font-extrabold uppercase text-gray-400 tracking-wider block mb-1">Content Clarity</span>
                <p className="font-extrabold text-indigo-700 text-sm">
                  {tailoringData.suggestions.length} Targeted Refinements
                </p>
                <p className="text-[10px] text-gray-500 mt-0.5">
                  Vague passive phrases converted to direct action verbs.
                </p>
              </div>

              <div>
                <span className="text-[10px] font-extrabold uppercase text-gray-400 tracking-wider block mb-1">ATS Readability</span>
                <div className="flex items-center gap-1.5 font-extrabold text-emerald-700 text-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{tailoringData.insights.atsReadability.formatScore}/100 Structural Fit</span>
                </div>
                <p className="text-[10px] text-gray-500 mt-0.5">Standard single-column parseable headings.</p>
              </div>
            </div>
          </div>
        )}

        {/* PHASE 2: Keyword Strategy Roadmap */}
        {(activePlanPhase === 'all' || activePlanPhase === 'keywords') && requirements.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px]">2</span>
              <span>Phase 2: Strategic Keyword & Placement Plan</span>
            </h3>

            <div className="bg-white border border-gray-200/90 rounded-2xl p-5 shadow-xs space-y-3 text-xs">
              <div className="flex flex-wrap gap-2">
                {requirements.map((req) => (
                  <span
                    key={req.id}
                    className={`px-2.5 py-1 rounded-xl text-xs font-bold border flex items-center gap-1.5 ${
                      req.matchStatus === 'verified_match'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : req.matchStatus === 'partial_match'
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    <span>{req.name}</span>
                    <span className="text-[10px] opacity-75">
                      ({req.category.replace('_', ' ')})
                    </span>
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-slate-400">
                Keywords classified automatically from target job description and mapped to verified candidate evidence.
              </p>
            </div>
          </div>
        )}

        {/* PHASE 3: Itemized Optimization Steps */}
        {(activePlanPhase === 'all' || activePlanPhase === 'actions') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px]">3</span>
                <span>Phase 3: Itemized Optimization Steps</span>
              </h3>
            </div>

            {/* Section Filter Tabs & Batch Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-1.5 bg-gray-200/60 p-1 rounded-xl text-xs font-bold text-gray-600">
                {(['all', 'summary', 'skills', 'experience', 'projects'] as const).map(tab => (
                  <WaterButton
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 rounded-lg capitalize transition cursor-pointer ${
                      activeTab === tab ? 'bg-white text-slate-900 shadow-xs' : 'hover:text-slate-900'
                    }`}
                  >
                    {tab}
                  </WaterButton>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {verifiedCount > 0 && (
                  <WaterButton
                    onClick={onAcceptAllVerified}
                    className="px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-extrabold rounded-xl transition cursor-pointer"
                  >
                    Accept All Verified ({verifiedCount})
                  </WaterButton>
                )}
              </div>
            </div>

            {/* Suggestion Cards Stack */}
            {filteredSuggestions.length === 0 ? (
              <div className="bg-white border border-gray-200/80 rounded-3xl p-10 text-center space-y-3">
                <Sparkles className="w-8 h-8 text-indigo-500 mx-auto" />
                <h3 className="font-extrabold text-slate-800 text-sm">No optimization steps in this section</h3>
                <p className="text-xs text-gray-500 max-w-md mx-auto">
                  Your resume content in this section is already well-aligned or has no pending improvements.
                </p>
              </div>
            ) : (
              filteredSuggestions.map((sug, idx) => {
                const isEditing = editingId === sug.id;
                const isAccepted = sug.status === 'accepted';
                const isRejected = sug.status === 'rejected';

                return (
                  <div 
                    key={sug.id} 
                    className={`bg-white border rounded-2xl p-5 shadow-xs transition-all relative overflow-hidden space-y-4 ${
                      isAccepted ? 'border-emerald-300 ring-1 ring-emerald-200/50' :
                      isRejected ? 'border-red-200 opacity-60' :
                      'border-gray-200/90'
                    }`}
                  >
                    {/* Status Bar */}
                    <div className={`absolute top-0 left-0 right-0 h-1 ${
                      isAccepted ? 'bg-emerald-500' :
                      isRejected ? 'bg-red-400' :
                      sug.verificationStatus === 'needs_clarification' ? 'bg-amber-400' :
                      sug.verificationStatus === 'unsupported' ? 'bg-red-500' :
                      'bg-indigo-600'
                    }`} />

                    {/* Header row */}
                    <div className="flex flex-wrap justify-between items-start gap-2 pt-1">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-black uppercase text-white bg-indigo-600 px-2 py-0.5 rounded-full tracking-wider">
                            Step {idx + 1}
                          </span>
                          <span className="text-[10px] font-black uppercase text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200 tracking-wider">
                            {sug.section}
                          </span>
                          {sug.verificationStatus === 'verified' && (
                            <span className="text-[9px] bg-emerald-50 text-emerald-700 font-extrabold px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                              <Check className="w-2.5 h-2.5" /> Verified from Resume
                            </span>
                          )}
                          {sug.verificationStatus === 'needs_clarification' && (
                            <span className="text-[9px] bg-amber-50 text-amber-800 font-extrabold px-2 py-0.5 rounded-full border border-amber-200 flex items-center gap-1">
                              <HelpCircle className="w-2.5 h-2.5" /> Needs Clarification
                            </span>
                          )}
                          {sug.verificationStatus === 'unsupported' && (
                            <span className="text-[9px] bg-red-50 text-red-700 font-extrabold px-2 py-0.5 rounded-full border border-red-200 flex items-center gap-1">
                              <AlertTriangle className="w-2.5 h-2.5" /> Unsupported Detail
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm font-extrabold text-slate-800 mt-1.5">
                          {sug.title || `Optimization Step ${idx + 1}`}
                        </h4>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2">
                        {isAccepted ? (
                          <WaterButton
                            onClick={() => onRestoreOriginal(sug.id)}
                            className="px-3 py-1.5 text-xs font-bold text-gray-500 hover:text-slate-800 border border-gray-200 rounded-xl hover:bg-gray-50 flex items-center gap-1 cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" /> Restore Original
                          </WaterButton>
                        ) : (
                          <>
                            <WaterButton
                              onClick={() => onRejectSuggestion(sug.id)}
                              className={`px-3 py-1.5 border rounded-xl text-xs font-bold transition cursor-pointer ${
                                isRejected 
                                  ? 'bg-red-50 text-red-700 border-red-200' 
                                  : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                              }`}
                            >
                              Reject
                            </WaterButton>
                            {!isEditing && (
                              <WaterButton
                                onClick={() => handleStartEdit(sug)}
                                className="px-3 py-1.5 border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                              >
                                <Edit3 className="w-3 h-3" /> Edit
                              </WaterButton>
                            )}
                            <WaterButton
                              onClick={() => onAcceptSuggestion(sug.id)}
                              disabled={sug.verificationStatus === 'unsupported'}
                              className={`px-3.5 py-1.5 border rounded-xl text-xs font-extrabold transition cursor-pointer ${
                                sug.verificationStatus === 'unsupported'
                                  ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                                  : 'bg-indigo-600 hover:bg-indigo-700 text-white border-transparent'
                              }`}
                            >
                              Accept Step
                            </WaterButton>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Main 2-Column Comparison Layout (desktop: 2 cols, mobile: stacked) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Left Column: Original */}
                      <div className="bg-slate-50/70 p-4 rounded-xl border border-gray-200 space-y-1 text-xs">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Original Content</p>
                        <p className="text-gray-600 font-medium leading-relaxed whitespace-pre-line">
                          {sug.originalText || 'No previous content recorded.'}
                        </p>
                      </div>

                      {/* Right Column: Suggested Rewrite */}
                      <div className={`p-4 rounded-xl border space-y-2 text-xs ${
                        isAccepted ? 'bg-emerald-50/20 border-emerald-200' : 'bg-indigo-50/20 border-indigo-100'
                      }`}>
                        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">
                          Suggested Rewrite
                        </p>
                        
                        {isEditing ? (
                          <div className="space-y-2">
                            <textarea
                              value={editingText}
                              onChange={(e) => setEditingText(e.target.value)}
                              rows={3}
                              className="w-full text-xs font-medium text-slate-800 bg-white border border-indigo-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                            <div className="flex justify-end gap-2">
                              <WaterButton
                                onClick={() => setEditingId(null)}
                                className="px-2.5 py-1 text-xs text-gray-500 hover:text-gray-700 font-bold"
                              >
                                Cancel
                              </WaterButton>
                              <WaterButton
                                onClick={() => handleSaveEdit(sug.id)}
                                className="px-3 py-1 bg-indigo-600 text-white text-xs font-extrabold rounded-lg hover:bg-indigo-700"
                              >
                                Save & Accept
                              </WaterButton>
                            </div>
                          </div>
                        ) : (
                          <p className="text-slate-800 font-bold leading-relaxed whitespace-pre-line">
                            {sug.userEditedText || sug.suggestedText}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Clarification prompt (if missing metrics or details) */}
                    {sug.verificationStatus === 'needs_clarification' && sug.clarificationQuestion && (
                      <div className="bg-amber-50/80 border border-amber-200 p-3.5 rounded-xl space-y-2 text-xs">
                        <div className="flex items-center gap-1.5 font-bold text-amber-900">
                          <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
                          <span>Clarification Question:</span>
                          <span className="font-normal text-amber-800">{sug.clarificationQuestion}</span>
                        </div>

                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="e.g. Yes, reduced query time by ~20ms, or 10,000 requests"
                            value={clarificationAnswers[sug.id] || ''}
                            onChange={(e) => setClarificationAnswers({ ...clarificationAnswers, [sug.id]: e.target.value })}
                            className="flex-1 bg-white border border-amber-300 rounded-lg px-2.5 py-1 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500"
                          />
                          <WaterButton
                            onClick={() => handleClarificationSubmit(sug.id)}
                            className="px-3 py-1 bg-amber-600 text-white font-extrabold text-xs rounded-lg hover:bg-amber-700"
                          >
                            Submit
                          </WaterButton>
                          <WaterButton
                            onClick={() => handleClarificationSkip(sug.id)}
                            className="px-2.5 py-1 text-gray-500 hover:text-gray-700 font-bold text-xs"
                          >
                            Skip
                          </WaterButton>
                        </div>
                      </div>
                    )}

                    {/* Unsupported reasons warning */}
                    {sug.unsupportedReasons && sug.unsupportedReasons.length > 0 && (
                      <div className="bg-red-50/70 border border-red-200 p-3 rounded-xl text-xs text-red-800 flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold">Verification flag:</p>
                          <ul className="list-disc list-inside text-[11px] text-red-700 mt-0.5">
                            {sug.unsupportedReasons.map((r, i) => (
                              <li key={i}>{r}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {/* Explanation and Requirement Tags Footer */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 text-xs">
                      <div className="flex items-center gap-1.5 text-gray-500 text-[11px]">
                        <Info className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                        <span><strong className="text-gray-700">Why this helps:</strong> {sug.explanation}</span>
                      </div>

                      {sug.matchedRequirements.length > 0 && (
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] font-bold text-gray-400">Addresses:</span>
                          {sug.matchedRequirements.map((req, i) => (
                            <span key={i} className="text-[10px] bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded font-semibold">
                              {req}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>
                );
              })
            )}
          </div>
        )}

        {/* PHASE 4: Plan Execution & Commitment */}
        {(activePlanPhase === 'all' || activePlanPhase === 'commit') && (
          <div className="bg-white border border-emerald-200/80 rounded-2xl p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase text-slate-700 tracking-wider flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-[10px]">4</span>
                <span>Phase 4: Plan Execution & Commitment</span>
              </h3>
              <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                {acceptedCount} of {suggestions.length} Steps Accepted
              </span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Applying this plan generates a tailored resume draft linked to {targetCompany || 'Target Employer'}. Your master resume remains completely untouched and preserved.
            </p>
          </div>
        )}

        {/* Bottom Navigation & Commit Changes */}
        <div className="flex justify-between items-center pt-6 border-t border-gray-200">
          <WaterButton
            onClick={onReviewManually}
            className="px-4 py-2 text-gray-600 font-bold hover:underline text-xs cursor-pointer"
          >
            ← Back to Manual Content
          </WaterButton>

          <WaterButton
            onClick={onApplyChangesAndProceed}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <span>Apply Optimization Plan ({acceptedCount}) & Proceed to Design</span>
            <ArrowRight className="w-4 h-4" />
          </WaterButton>
        </div>

      </div>
    </div>
  );
}
