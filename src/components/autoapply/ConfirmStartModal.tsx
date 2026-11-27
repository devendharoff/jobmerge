import React from 'react';
import { X, ShieldCheck, Play, FileText, CheckCircle2 } from 'lucide-react';
import { TargetPortal, AutoApplyPersona } from './types';
import { WaterButton } from '../ui/WaterButton';

interface ConfirmStartModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  targetPortal: TargetPortal;
  targetJobTitles: string[];
  targetLocations: string[];
  totalLimit: number;
  persona: AutoApplyPersona;
  userEmail?: string;
}

export default function ConfirmStartModal({
  isOpen,
  onClose,
  onConfirm,
  targetPortal,
  targetJobTitles,
  targetLocations,
  totalLimit,
  persona,
  userEmail,
}: ConfirmStartModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fade-in text-left">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl border border-slate-200 animate-slide-in">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 font-display">
                Confirm Auto-Apply Submission
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Review search criteria & rules before starting automation
              </p>
            </div>
          </div>
          <WaterButton onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
            <X className="w-5 h-5" />
          </WaterButton>
        </div>

        {/* Criteria Summary Box */}
        <div className="space-y-2.5 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-700">
          <div className="flex justify-between py-1 border-b border-slate-200/60">
            <span className="font-bold text-slate-500">Applicant Stage:</span>
            <span className="font-black text-indigo-950 capitalize">
              {persona.candidateType === 'student_intern' 
                ? '🎓 Student / Intern (0 Yrs Exp)' 
                : persona.candidateType === 'fresher' 
                ? '🚀 Fresher (0–1 Yrs Exp)' 
                : '💼 Experienced Professional'}
            </span>
          </div>

          <div className="flex justify-between py-1 border-b border-slate-200/60">
            <span className="font-bold text-slate-500">Target Website:</span>
            <span className="font-black text-slate-900">{targetPortal} (Easy Apply)</span>
          </div>

          <div className="flex justify-between py-1 border-b border-slate-200/60">
            <span className="font-bold text-slate-500">Target Roles:</span>
            <span className="font-black text-slate-900 text-right truncate max-w-[240px]">
              {targetJobTitles.join(', ')}
            </span>
          </div>

          <div className="flex justify-between py-1 border-b border-slate-200/60">
            <span className="font-bold text-slate-500">Locations:</span>
            <span className="font-black text-slate-900">
              {targetLocations.join(', ')}
            </span>
          </div>

          <div className="flex justify-between py-1 border-b border-slate-200/60">
            <span className="font-bold text-slate-500">Application Limit:</span>
            <span className="font-black text-indigo-600">{totalLimit} applications</span>
          </div>

          <div className="flex justify-between py-1 border-b border-slate-200/60">
            <span className="font-bold text-slate-500">Target Resume Filename:</span>
            <span className="font-black text-slate-900 truncate max-w-[220px]">
              {persona.targetResumeName || 'Candidate_Resume.pdf'}
            </span>
          </div>

          <div className="flex justify-between py-1">
            <span className="font-bold text-slate-500">Candidate Identity:</span>
            <span className="font-black text-slate-900 truncate max-w-[220px]">
              {userEmail || `${persona.firstName} ${persona.lastName}`}
            </span>
          </div>
        </div>

        {/* Zero-Hallucination Policy Callout */}
        <div className="p-3.5 bg-indigo-50/70 border border-indigo-150 rounded-2xl text-[11px] text-indigo-950 space-y-1">
          <p className="font-black flex items-center gap-1.5 text-indigo-900">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            <span>Zero Hallucination Policy</span>
          </p>
          <p className="text-indigo-900/80 font-medium leading-relaxed">
            The extension only submits verified data from your candidate profile. Any unverified screening questions or legal attestations will pause for your confirmation.
          </p>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <WaterButton
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-colors cursor-pointer"
          >
            Cancel
          </WaterButton>
          <WaterButton
            onClick={onConfirm}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black shadow-md flex items-center gap-2 cursor-pointer active:scale-95 transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>Start Applications Now</span>
          </WaterButton>
        </div>

      </div>
    </div>
  );
}
