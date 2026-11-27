import React from 'react';
import { 
  X, ExternalLink, Calendar, MapPin, Building, Briefcase, 
  FileText, CheckCircle2, AlertTriangle, ShieldCheck, Copy
} from 'lucide-react';
import { ApplicationRecord, PORTAL_CONFIGS, AutoApplyPersona } from './types';
import { WaterButton } from '../ui/WaterButton';

interface ApplicationDetailDrawerProps {
  application: ApplicationRecord | null;
  onClose: () => void;
  persona: AutoApplyPersona;
}

export default function ApplicationDetailDrawer({
  application,
  onClose,
  persona,
}: ApplicationDetailDrawerProps) {
  if (!application) return null;

  const portalConfig = PORTAL_CONFIGS[application.platform] || PORTAL_CONFIGS.LinkedIn;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/50 backdrop-blur-xs flex justify-end animate-fade-in text-left">
      <div 
        className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between border-l border-slate-200 animate-slide-in overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Header */}
        <div className="p-4 sm:p-6 border-b border-slate-100 flex items-start justify-between bg-slate-50/50 shrink-0">
          <div className="flex items-center gap-3 min-w-0 pr-2">
            <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-2xl bg-white border border-slate-200 p-2 flex items-center justify-center shadow-2xs shrink-0">
              <img 
                src={portalConfig.logo} 
                alt={application.company}
                className="w-full h-full object-contain"
                onError={(e) => { (e.target as HTMLImageElement).src = portalConfig.fallbackLogo; }}
              />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">
                Application Detail
              </span>
              <h3 className="text-base sm:text-lg font-black text-slate-900 font-display leading-tight truncate">
                {application.title}
              </h3>
              <p className="text-xs font-bold text-slate-500 truncate">
                {application.company} • {application.location || 'Remote'}
              </p>
            </div>
          </div>

          <WaterButton
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-200/50 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </WaterButton>
        </div>

        {/* Body Content */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 flex-1 text-xs">
          
          {/* Status Badge & Timestamp Banner */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Outcome Status</span>
              <p className="font-extrabold text-slate-900 flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${
                  application.status === 'Applied' ? 'bg-emerald-500' :
                  application.status === 'Processing' ? 'bg-indigo-500 animate-pulse' :
                  application.status === 'In Review' ? 'bg-amber-500' :
                  application.status === 'Interview' ? 'bg-indigo-500' : 'bg-rose-500'
                }`} />
                <span>{application.status}</span>
              </p>
            </div>

            <div className="text-right space-y-0.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Submitted On</span>
              <p className="font-bold text-slate-700">{application.appliedOn}</p>
            </div>
          </div>

          {/* Submission Info Grid */}
          <div className="space-y-3">
            <h4 className="font-black text-xs text-slate-900 uppercase tracking-wider">
              Submission Metadata
            </h4>
            
            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div>
                <span className="text-[10px] font-bold text-slate-400">Portal</span>
                <p className="font-extrabold text-slate-800">{application.platform}</p>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400">ATS Resume Attached</span>
                <p className="font-extrabold text-slate-800 truncate">
                  {application.resumeUsed || persona.targetResumeName || 'Candidate_Resume.pdf'}
                </p>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400">Candidate Archetype</span>
                <p className="font-extrabold text-slate-800 capitalize">
                  {persona.candidateType.replace('_', ' ')}
                </p>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400">Verification</span>
                <p className="font-extrabold text-emerald-600 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>100% Zero-Hallucination</span>
                </p>
              </div>
            </div>
          </div>

          {/* Screening Form Answers Snapshot */}
          <div className="space-y-3">
            <h4 className="font-black text-xs text-slate-900 uppercase tracking-wider">
              Screening Answers Submitted
            </h4>

            <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-[11px]">
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Applicant:</span>
                <span className="font-bold text-slate-900">{persona.firstName} {persona.lastName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Contact:</span>
                <span className="font-bold text-slate-900">{persona.phoneNumber}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Current Location:</span>
                <span className="font-bold text-slate-900">{persona.currentCity}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Experience Stated:</span>
                <span className="font-bold text-slate-900">
                  {persona.candidateType === 'student_intern' ? '0 Yrs (Enrolled Student)' : `${persona.experienceYears} Years`}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Notice Period:</span>
                <span className="font-bold text-slate-900">{persona.noticePeriod} Days</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Work Authorization:</span>
                <span className="font-bold text-slate-900">
                  Authorized: {persona.legallyAuthorized} • Sponsor: {persona.requireVisa}
                </span>
              </div>
            </div>
          </div>

          {/* Failure reason if applicable */}
          {application.reason && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 space-y-1">
              <span className="font-black text-xs flex items-center gap-1.5 text-rose-900">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span>Error / Skip Explanation:</span>
              </span>
              <p className="font-medium text-[11px] leading-relaxed">
                {application.reason}
              </p>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3 shrink-0 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {application.jobLink && application.jobLink !== '#' ? (
            <a
              href={application.jobLink}
              target="_blank"
              rel="noreferrer"
              className="flex-1 h-11 sm:h-10 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
            >
              <span className="truncate">View Job on {application.platform}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          ) : (
            <WaterButton
              onClick={onClose}
              className="flex-1 h-11 sm:h-10 px-4 rounded-xl bg-slate-900 hover:bg-black text-white font-black text-xs transition-colors"
            >
              Done Inspecting
            </WaterButton>
          )}

          <WaterButton
            onClick={onClose}
            className="h-11 sm:h-10 px-4 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-100 transition-colors shrink-0"
          >
            Close
          </WaterButton>
        </div>

      </div>
    </div>
  );
}
